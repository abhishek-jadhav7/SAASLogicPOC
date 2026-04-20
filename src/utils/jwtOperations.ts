import * as jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();
const secret: string = process.env.JWT_Secret as string;

interface TokenPayload {
  id: string;
  role?: string;
}

class JWTClass {
  async createToken(id: string): Promise<string> {
    const token = jwt.sign({ id }, secret, { expiresIn: '15d' });
    return token;
  }

  async verifyToken(token: string): Promise<TokenPayload> {
    try {
      const decoded = jwt.verify(token, secret) as TokenPayload;
      return decoded;
    } catch (error: any) {
      throw new Error(`Token verification failed: ${error.message}`);
    }
  }

  async createEmailVerifyToken(id: string, role: string): Promise<string> {
    const token = jwt.sign({ id, role }, secret, { expiresIn: '15m' });
    console.log("token", token);
    return token;
  }
}

export const JWT = new JWTClass();

