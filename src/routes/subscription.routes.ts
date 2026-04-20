import express, { Request, Response } from "express";
import { saasLogicService } from '../services/saasLogic.service';

const router = express.Router();

router.post('/subscribe', async (req: Request, res: Response) => {
  try {
    const response = await saasLogicService.createSubscription(req.body);
    res.json(response);
  } catch (err: any) {
    res.status(500).json(err.response?.data || err.message);
  }
});

export default router;