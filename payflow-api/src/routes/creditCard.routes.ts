import { Router } from 'express';
import { authenticate } from '../middleware/authenticate';
import * as creditCardController from '../controllers/creditCard.controller';

const router = Router();

router.use(authenticate);

router.post('/', creditCardController.createCard);
router.get('/', creditCardController.listCards);
router.get('/:id', creditCardController.getCard);
router.put('/:id', creditCardController.updateCard);
router.delete('/:id', creditCardController.deleteCard);

export default router;
