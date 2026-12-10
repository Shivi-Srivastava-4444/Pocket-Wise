import { Document, Types } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: "parent" | "child"; familyId?: string };
    }
  }
}
