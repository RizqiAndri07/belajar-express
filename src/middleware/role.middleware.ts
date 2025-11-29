import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

export const onlyRole = (role: "ADMIN" | "CUSTOMER") => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Forbidden, Youre not allowed" });
    }
    next();
  };
};
