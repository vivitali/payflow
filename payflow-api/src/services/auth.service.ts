import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { OAuth2Client } from 'google-auth-library';
import appleSignin from 'apple-signin-auth';
import { query } from '../config/database';
import { redis } from '../config/redis';
import { env } from '../config/environment';
import { AppError } from '../middleware/errorHandler';
import { TokenPayload, TokenPair, TokenResponse } from '../types/auth';

function parseDurationToSeconds(duration: string): number {
  const match = duration.match(/^(\d+)([smhd])$/);
  if (!match) throw new Error(`Invalid duration format: ${duration}`);
  const value = parseInt(match[1], 10);
  const multipliers: Record<string, number> = { s: 1, m: 60, h: 3600, d: 86400 };
  return value * multipliers[match[2]];
}

const REFRESH_TOKEN_TTL = parseDurationToSeconds(env.REFRESH_TOKEN_EXPIRES_IN);
const refreshKey = (token: string) => `auth:refresh:${token}`;

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

function generateAccessToken(userId: string, email: string): string {
  return jwt.sign(
    { sub: userId, email } satisfies TokenPayload,
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions,
  );
}

async function generateRefreshToken(userId: string): Promise<string> {
  const token = uuidv4();
  await redis.set(refreshKey(token), userId, 'EX', REFRESH_TOKEN_TTL);
  return token;
}

async function generateTokenPair(
  userId: string,
  email: string,
  displayName: string | null,
): Promise<TokenResponse> {
  const accessToken = generateAccessToken(userId, email);
  const refreshToken = await generateRefreshToken(userId);
  return { accessToken, refreshToken, user: { id: userId, email, displayName } };
}

// ─── Google Sign-In ───────────────────────────────────────────────────────────

export async function googleSignIn(idToken: string): Promise<TokenResponse> {
  let ticket;
  try {
    ticket = await googleClient.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID,
    });
  } catch {
    throw new AppError(401, 'Invalid Google token');
  }

  const payload = ticket.getPayload();
  if (!payload?.sub || !payload.email) {
    throw new AppError(401, 'Google token missing required fields');
  }

  const { sub: googleId, email, name } = payload;
  const displayName = name ?? null;

  const result = await query<{ id: string; email: string; display_name: string | null }>(
    `INSERT INTO users (email, google_id, oauth_provider, display_name, email_verified)
     VALUES ($1, $2, 'google', $3, TRUE)
     ON CONFLICT (email) DO UPDATE
       SET google_id = EXCLUDED.google_id,
           oauth_provider = EXCLUDED.oauth_provider,
           display_name = COALESCE(EXCLUDED.display_name, users.display_name),
           last_login = NOW()
     RETURNING id, email, display_name`,
    [email.toLowerCase(), googleId, displayName],
  );

  const user = result.rows[0];
  return generateTokenPair(user.id, user.email, user.display_name);
}

// ─── Apple Sign-In ────────────────────────────────────────────────────────────

export async function appleSignIn(identityToken: string): Promise<TokenResponse> {
  let applePayload: { sub: string; email?: string };
  try {
    applePayload = await appleSignin.verifyIdToken(identityToken, {
      audience: env.APPLE_BUNDLE_ID,
      ignoreExpiration: false,
    });
  } catch {
    throw new AppError(401, 'Invalid Apple token');
  }

  const appleId = applePayload.sub;
  const email = applePayload.email?.toLowerCase() ?? null;

  // Step 1: find by apple_id
  let userResult = await query<{ id: string; email: string; display_name: string | null }>(
    'SELECT id, email, display_name FROM users WHERE apple_id = $1',
    [appleId],
  );

  if (userResult.rows.length > 0) {
    // Existing Apple user — update last_login
    await query('UPDATE users SET last_login = NOW() WHERE id = $1', [userResult.rows[0].id]);
    const u = userResult.rows[0];
    return generateTokenPair(u.id, u.email, u.display_name);
  }

  if (!email) {
    // Re-login without email and no existing apple_id record — cannot identify user
    throw new AppError(401, 'Apple sign-in failed: email required for new accounts');
  }

  // Step 2: find by email (user signed in with Apple before but apple_id not stored)
  userResult = await query<{ id: string; email: string; display_name: string | null }>(
    'SELECT id, email, display_name FROM users WHERE email = $1',
    [email],
  );

  if (userResult.rows.length > 0) {
    // Link apple_id to existing account
    await query('UPDATE users SET apple_id = $1, last_login = NOW() WHERE id = $2', [
      appleId,
      userResult.rows[0].id,
    ]);
    const u = userResult.rows[0];
    return generateTokenPair(u.id, u.email, u.display_name);
  }

  // Step 3: new user
  const insertResult = await query<{ id: string; email: string; display_name: string | null }>(
    `INSERT INTO users (email, apple_id, oauth_provider, email_verified)
     VALUES ($1, $2, 'apple', TRUE)
     RETURNING id, email, display_name`,
    [email, appleId],
  );

  const u = insertResult.rows[0];
  return generateTokenPair(u.id, u.email, u.display_name);
}

// ─── Refresh tokens ───────────────────────────────────────────────────────────

export async function refreshTokens(refreshToken: string): Promise<TokenPair> {
  const userId = await redis.get(refreshKey(refreshToken));
  if (!userId) {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  const result = await query<{ id: string; email: string; is_active: boolean }>(
    'SELECT id, email, is_active FROM users WHERE id = $1',
    [userId],
  );

  const user = result.rows[0];
  if (!user || !user.is_active) {
    await redis.del(refreshKey(refreshToken));
    throw new AppError(401, 'User not found or disabled');
  }

  // Rotate: invalidate old token, issue new pair
  await redis.del(refreshKey(refreshToken));
  const accessToken = generateAccessToken(user.id, user.email);
  const newRefreshToken = await generateRefreshToken(user.id);

  return { accessToken, refreshToken: newRefreshToken };
}

// ─── Logout ───────────────────────────────────────────────────────────────────

export async function logout(refreshToken: string): Promise<void> {
  await redis.del(refreshKey(refreshToken));
}
