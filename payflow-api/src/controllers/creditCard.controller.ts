import { Request, Response } from 'express';
import { z } from 'zod';
import * as creditCardService from '../services/creditCard.service';
import { AppError } from '../middleware/errorHandler';

const createSchema = z.object({
  cardName: z.string().min(1, 'Card name is required').max(255),
  issuer: z.string().min(1, 'Issuer/bank is required').max(100),
  dueDay: z
    .number({ required_error: 'dueDay is required' })
    .int()
    .min(1)
    .max(28, 'dueDay must be between 1 and 28'),
  currentBalance: z.number({ required_error: 'currentBalance is required' }).min(0),
  creditLimit: z.number({ required_error: 'creditLimit is required' }).min(0),
  minimumPayment: z.number().min(0).optional(),
  statementBalance: z.number().min(0).optional(),
  aprPurchase: z.number().min(0).max(100).optional(),
  aprCashAdvance: z.number().min(0).max(100).optional(),
  aprBalanceTransfer: z.number().min(0).max(100).optional(),
});

const updateSchema = z.object({
  cardName: z.string().min(1).max(255).optional(),
  issuer: z.string().min(1).max(100).optional(),
  dueDay: z.number().int().min(1).max(28).optional(),
  currentBalance: z.number().min(0).optional(),
  creditLimit: z.number().min(0).optional(),
  minimumPayment: z.number().min(0).optional(),
  statementBalance: z.number().min(0).optional(),
  aprPurchase: z.number().min(0).max(100).optional(),
  aprCashAdvance: z.number().min(0).max(100).optional(),
  aprBalanceTransfer: z.number().min(0).max(100).optional(),
});

function requireUser(req: Request): string {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  return req.user.id;
}

export async function createCard(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const result = createSchema.safeParse(req.body);
  if (!result.success) throw new AppError(400, result.error.errors[0].message);

  const card = await creditCardService.createCard(userId, result.data);
  res.status(201).json({ card });
}

export async function listCards(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const cards = await creditCardService.listCards(userId);
  res.json({ cards });
}

export async function getCard(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const card = await creditCardService.getCard(userId, req.params.id);
  res.json({ card });
}

export async function updateCard(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const result = updateSchema.safeParse(req.body);
  if (!result.success) throw new AppError(400, result.error.errors[0].message);

  const card = await creditCardService.updateCard(userId, req.params.id, result.data);
  res.json({ card });
}

export async function deleteCard(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  await creditCardService.deleteCard(userId, req.params.id);
  res.status(204).send();
}
