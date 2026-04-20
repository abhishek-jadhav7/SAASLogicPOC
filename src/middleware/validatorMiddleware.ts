// import { Request, Response, NextFunction } from "express";
// import { appError } from "../utils/response";

// export const validate = (schema: any) =>
//     (req: Request, res: Response, next: NextFunction) => {

//         const result = schema.validate(req.body);

//         if (result.error) {
//             throw new appError(422, result.error.message);
//         }
//         next();
//     };
