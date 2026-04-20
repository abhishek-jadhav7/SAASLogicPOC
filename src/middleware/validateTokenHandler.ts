// import {Request,Response,NextFunction} from "express";
// import asyncHandler from "express-async-handler";
// import jwt from "jsonwebtoken";

// export const validateToken = asyncHandler(async (req: any, res: Response, next: NextFunction) => {
//     console.log("Middleware triggered");
//     const authHeader = req.headers.authorization || req.headers.Authorization;
//     console.log("Authorization Header:", authHeader);
//   if (!authHeader || typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
//     res.status(401);
//     throw new Error("User is not authorized, token missing");
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string);
//     console.log("User data from token:", decoded);

//     req.user = decoded;
//     next();
//   } catch (err) {
//     console.error("JWT verification failed:", err);
//     res.status(401);
//     throw new Error("User is not authorized, token invalid");
//   }
// });

import express, { Response } from "express";
import {JWT} from "../utils/jwtOperations";
import { appError, resultResponse } from "../utils/response";
import { Request, NextFunction } from "express";
import dotenv from "dotenv";

dotenv.config();

class AuthenticateUser {
    
    private extractToken = (req: Request): string => {
        const authHeader = req.headers.authorization || (req.headers as any).Authorization;
        
        if (!authHeader || typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
            throw new appError(401, 'User is not authorized, token missing');
        }
        
        const token = authHeader.split(" ")[1];
        if (!token) {
            throw new appError(401, 'User is not authorized, token missing');
        }
        
        return token;
    };

    adminAuthenticate = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = this.extractToken(req);
            const decoded: any = await JWT.verifyToken(token);
            
            req.user = decoded;
            next();
        } catch (err: any) {
            const errorCode = err instanceof appError ? err.errorCode : 401;
            const errorMessage = err instanceof appError ? err.message : 'Invalid or expired token';
            return next(new appError(errorCode, errorMessage));
        }
    };

}


export const AuthenticateToken = new AuthenticateUser();

// var myHeaders = new Headers();
// myHeaders.append("Accept", "application/json");
// myHeaders.append("Content-Type", "application/json");

// var raw = JSON.stringify({
//    "accessKey": "AKIAIOSFODNN7EXAMPLE",
//    "secretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
// });

// var requestOptions = {
//    method: 'POST',
//    headers: myHeaders,
//    body: raw,
//    redirect: 'follow'
// };

// fetch("https://api-sandbox.saaslogic.io/v1/saaslogic/token", requestOptions)
//    .then(response => response.text())
//    .then(result => console.log(result))
//    .catch(error => console.log('error', error));
