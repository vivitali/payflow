import { Request, Response } from 'express';
import { z } from 'zod';
import * as authService from '../services/auth.service';
import { AppError } from '../middleware/errorHandler';

const googleSignInSchema = z.object({
  idToken: z.string().min(1, 'idToken is required'),
});

const appleSignInSchema = z.object({
  identityToken: z.string().min(1, 'identityToken is required'),
});

const refreshSchema = z.object({
  refreshToken: z.string().uuid('Invalid refresh token format'),
});

const logoutSchema = z.object({
  refreshToken: z.string().min(1, 'refreshToken is required'),
});

export async function googleSignIn(req: Request, res: Response): Promise<void> {
  const result = googleSignInSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError(400, result.error.errors[0].message);
  }

  const tokenResponse = await authService.googleSignIn(result.data.idToken);
  res.json(tokenResponse);
}

export async function appleSignIn(req: Request, res: Response): Promise<void> {
  const result = appleSignInSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError(400, result.error.errors[0].message);
  }

  const tokenResponse = await authService.appleSignIn(result.data.identityToken);
  res.json(tokenResponse);
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const result = refreshSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError(400, 'refreshToken must be a valid UUID');
  }

  const tokens = await authService.refreshTokens(result.data.refreshToken);
  res.json(tokens);
}

export async function logout(req: Request, res: Response): Promise<void> {
  const result = logoutSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError(400, 'refreshToken is required');
  }

  await authService.logout(result.data.refreshToken);
  res.status(204).send();
}
