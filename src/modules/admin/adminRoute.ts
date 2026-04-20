import express, { Request, Response,NextFunction } from 'express';
import {AdminController} from './adminController';
import { appError,resultResponse } from '../../utils/response';
import { AuthenticateToken } from '../../middleware/validateTokenHandler';

export const router = express.Router();

router.get('/admin-auth', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await AdminController.validateToken(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }
});
