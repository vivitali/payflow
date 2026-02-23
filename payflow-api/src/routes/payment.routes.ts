import { Router } from 'express';
import { authenticate } from '../middleware/authenticate';
import * as paymentController from '../controllers/payment.controller';

const router = Router();

router.use(authenticate);

router.get('/calendar', paymentController.getCalendar);
router.get('/upcoming', paymentController.getUpcoming);
router.get('/history', paymentController.getHistory);
router.put('/:id/status', paymentController.updateStatus);
router.put('/:id/undo', paymentController.undoPayment);

export default router;
