import { Request, Response } from 'express';
import { z } from 'zod';
import * as paymentService from '../services/payment.service';
import { AppError } from '../middleware/errorHandler';
import { PaymentStatus } from '../types/payment';

const monthSchema = z
  .string()
  .regex(/^\d{4}-\d{2}$/, 'month must be in YYYY-MM format')
  .optional();

const daysSchema = z
  .string()
  .optional()
  .transform((v) => (v ? parseInt(v, 10) : 60))
  .pipe(z.number().int().min(1).max(365));

function requireUser(req: Request): string {
  if (!req.user) throw new AppError(401, 'Unauthorized');
  return req.user.id;
}

export async function getCalendar(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);

  const monthResult = monthSchema.safeParse(req.query.month);
  if (!monthResult.success) throw new AppError(400, monthResult.error.errors[0].message);

  const month = monthResult.data ?? paymentService.currentMonth();
  const data = await paymentService.getCalendar(userId, month);
  res.json(data);
}

export async function getUpcoming(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);

  const daysResult = daysSchema.safeParse(req.query.days);
  if (!daysResult.success) throw new AppError(400, 'days must be an integer between 1 and 365');

  const data = await paymentService.getUpcoming(userId, daysResult.data);
  res.json(data);
}

const updateStatusSchema = z.object({
  status: z.enum(['pending', 'paid', 'partial', 'overdue']),
  amountPaid: z.number().min(0).optional(),
  paymentMethod: z.string().max(100).optional(),
  notes: z.string().max(500).optional(),
});

export async function updateStatus(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const { id } = req.params;

  const parsed = updateStatusSchema.safeParse(req.body);
  if (!parsed.success) throw new AppError(400, parsed.error.errors[0].message);

  const data = await paymentService.updatePaymentStatus(userId, id, {
    ...parsed.data,
    status: parsed.data.status as PaymentStatus,
  });
  res.json(data);
}

const historyQuerySchema = z.object({
  card_id: z.string().uuid().optional(),
  from: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'from must be YYYY-MM-DD')
    .optional(),
  to: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'to must be YYYY-MM-DD')
    .optional(),
});

export async function getHistory(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);

  const parsed = historyQuerySchema.safeParse(req.query);
  if (!parsed.success) throw new AppError(400, parsed.error.errors[0].message);

  const data = await paymentService.getHistory(
    userId,
    parsed.data.card_id,
    parsed.data.from,
    parsed.data.to,
  );
  res.json(data);
}

export async function undoPayment(req: Request, res: Response): Promise<void> {
  const userId = requireUser(req);
  const { id } = req.params;

  const data = await paymentService.undoPayment(userId, id);
  res.json(data);
}
