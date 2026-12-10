import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) return res.status(err.statusCode).json({ message: err.message });
  if (err?.code === 11000) return res.status(409).json({ message: "A record with that value already exists" });
  if (err?.name === "ZodError") return res.status(400).json({ message: "Validation failed", errors: err.errors });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
}
