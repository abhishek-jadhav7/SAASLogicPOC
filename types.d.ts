declare namespace Express {
    interface Request {
        user: any,
        saasLogicToken?: any;
    }
}