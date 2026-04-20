import express, { Request, Response,NextFunction } from 'express';
import {PlansController} from './plansController';
import { appError,resultResponse } from '../../utils/response';
import { AuthenticateToken } from '../../middleware/validateTokenHandler';

export const router = express.Router();

router.get('/get-all-plans/:productsId/plans', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await PlansController.getAllPlans(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }
});