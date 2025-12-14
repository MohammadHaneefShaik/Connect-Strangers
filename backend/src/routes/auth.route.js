import express from 'express';
import { login, signup, logout, onboard } from '../controllers/auth.controller.js'
import { protectRoute } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/login', login);

router.post('/signup', signup);

router.post('/logout', logout);

router.post('/onboarding', protectRoute, onboard);

router.get("/me", protectRoute, (req, res) => {
  res.status(200).json({ succes: true, user: req.user });
});

export default router;