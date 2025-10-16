import express from 'express';
import {
  register,
  login,
  getMe,
  logout,
  registerValidation,
  loginValidation,
} from '../controllers/authController';
import { validate } from '../middleware/validate';
import { protect } from '../middleware/auth';

const router = express.Router();

router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.post('/logout', logout);
router.get('/me', protect, getMe);

export default router;
