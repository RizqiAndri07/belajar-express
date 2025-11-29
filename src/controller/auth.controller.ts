import { Response, Request } from "express";
import { authService } from "../services/auth.service";

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({
        message: "Register succed",
        data: user,
      });
    } catch (err: any) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body);
      res.status(200).json({
        message: "Login success",
        token: result.token,
        user: result.user,
      });
    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  },
};
