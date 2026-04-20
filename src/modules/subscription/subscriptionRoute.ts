import express, { Request, Response,NextFunction } from 'express';
import {SubscriptionController} from './subscriptionController';
import { appError,resultResponse } from '../../utils/response';
import { AuthenticateToken } from '../../middleware/validateTokenHandler';

export const router = express.Router();

router.post('/create-subscription', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await SubscriptionController.createSubscription(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }
});