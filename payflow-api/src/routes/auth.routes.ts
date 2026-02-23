import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

router.post('/google', authController.googleSignIn);
router.post('/apple', authController.appleSignIn);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

export default router;
