import { ZodObject } from "zod";
import { Response, Request, NextFunction } from "express";
export const validate =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      next();
    } catch (err: any) {
      return res.status(400).json({
        message: "Validation Error",
        errors: err.errors,
      });
    }
  };
