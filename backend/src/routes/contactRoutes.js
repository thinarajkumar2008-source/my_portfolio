import { Router } from 'express';
import {
  createContactMessage,
  getContactMessages,
  updateContactStatus,
} from '../controllers/contactController.js';

const router = Router();

router.post('/', createContactMessage);
router.get('/', getContactMessages);
router.patch('/:id', updateContactStatus);

export default router;
