// import express from "express";
// // import { constants } from "../constants";

// enum constants {
//     VALIDATION_ERROR= 400,
//     NOT_FOUND= 404,
//     UNAUTHORIZED= 401,
//     FORBIDDEN= 403,
//     SERVER_ERROR= 500,
// }

// export const errorHandler= (err: any, res: express.Response) => {
//     const statusCode = res.statusCode ? res.statusCode : 500;
//     switch (statusCode) {
//         case constants.VALIDATION_ERROR:
//             res.json({
//                 title: "Validation Failed",
//                 message: err.message,
//                 stackTrace: err.stack
//             });
//             break;
//         case constants.NOT_FOUND:
//             res.json({
//                 title: "Not Found",
//                 message: err.message,
//                 stackTrace: err.stack
//             });
//             break;
//         case constants.UNAUTHORIZED:
//             res.json({
//                 title: "Unauthorized",
//                 message: err.message,
//                 stackTrace: err.stack
//             });
//             break;
//         case constants.FORBIDDEN:
//             res.json({
//                 title: "Forbidden",
//                 message: err.message,
//                 stackTrace: err.stack
//             });
//             break;
//         case constants.SERVER_ERROR:
//             res.json({
//                 title: "Server Error",
//                 message: err.message,
//                 stackTrace: err.stack
//             });
//             break;
//             default:
//             console.log("No Error, All Good");
//             break;
//     }
// };

import { Request, Response, NextFunction } from "express";
import { appError } from "../utils/response";

export const errorHandler = (err: appError,req: Request,res: Response,next: NextFunction): void => {

  const status = err instanceof appError ? err.httpStatus : "UNKNOWN_ERROR";
  const errorCode = err instanceof appError ? err.errorCode : 500;
  const errorMessage = err instanceof appError ? err.message: "Unexpected error occurred";

  res.status(errorCode).json({
    status: status,
    message: errorMessage,
    errorCode: errorCode
  });

};
