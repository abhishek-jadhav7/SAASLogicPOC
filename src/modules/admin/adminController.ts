import express from "express";
import { Request, Response, NextFunction } from "express";
import { appError, resultResponse } from "../../utils/response";
import { JWT } from "../../utils/jwtOperations";

class AdminUserController {
  async validateToken(req: Request): Promise<any> {
          try {
              // Validate with SaaSLogic API
              // const { accessKey, secretKey } = req.body;
              const response = await fetch('https://api-sandbox.saaslogic.io/v1/saaslogic/token', {
                  method: 'POST',
                  headers: {
                      'Accept': 'application/json',
                      'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({
                      accessKey: process.env.SAASLOGIC_ACCESS_KEY,
                      secretKey: process.env.SAASLOGIC_SECRET_KEY
                  })
              });
  
              const saasLogicData = await response.json();
              
              const adminId = "admin_001";
              const jwtToken = await JWT.createToken(adminId);
              
              const tokenData = {
                  accessToken: jwtToken,  
                  saasLogicToken: saasLogicData, 
                  message: "Authentication successful"
              };
              
              const result = new resultResponse(200, 'Token validated successfully', tokenData);
              return result;
          }
          catch (err:any) {
              throw new appError(err.errorCode || 500, err.message);
          }
  }
}

export const AdminController=new AdminUserController();
