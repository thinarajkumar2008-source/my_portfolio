import { Router } from 'express';
import {
  loginAdmin,
  listMessages,
  updateMessageStatus,
  deleteMessage,
} from '../controllers/adminController.js';
import { authRateLimiter, requireAdminAuth } from '../middleware/adminAuth.js';

const router = Router();

router.post('/login', authRateLimiter, loginAdmin);
router.get('/messages', requireAdminAuth, listMessages);
router.patch('/messages/:id', requireAdminAuth, updateMessageStatus);
router.delete('/messages/:id', requireAdminAuth, deleteMessage);

export default router;
