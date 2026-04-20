import express, { Request, Response,NextFunction } from 'express';
import {ClientController} from './clientController';
import { appError,resultResponse } from '../../utils/response';
import { AuthenticateToken } from '../../middleware/validateTokenHandler';

export const router = express.Router();

router.get('/get-all-clients', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await ClientController.getAllClients(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }
});

router.post('/create-client', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await ClientController.createClients(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }  
});

router.delete('/delete-client/:customerId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result: resultResponse = await ClientController.deleteSingleClient(req);
    res.status(result.status).json(result);
  } catch (err) {
    next(err);
  }  
});