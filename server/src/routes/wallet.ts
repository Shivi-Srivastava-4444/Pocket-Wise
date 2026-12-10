import { Router } from "express";
import { z } from "zod";
import { authRequired } from "../middleware/auth";
import { Wallet, LedgerEntry, Family } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  if (!childId) throw new AppError(400, "childId is required");
  const wallet = await Wallet.findOne({ childId, familyId: req.user!.familyId }).lean();
  if (!wallet) throw new AppError(404, "Wallet not found");
  res.json({ wallet });
});

router.get("/transactions", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  if (!childId) throw new AppError(400, "childId is required");
  const transactions = await LedgerEntry.find({ childId, familyId: req.user!.familyId }).sort({ createdAt: -1 }).limit(200).lean();
  res.json({ transactions });
});

router.get("/summary", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  if (!childId) throw new AppError(400, "childId is required");
  const wallet = await Wallet.findOne({ childId, familyId: req.user!.familyId }).lean();
  if (!wallet) throw new AppError(404, "Wallet not found");
  const transactions = await LedgerEntry.find({ childId, familyId: req.user!.familyId }).lean();
  const credits = transactions.filter((t) => t.direction === "credit").reduce((sum, t) => sum + t.amount, 0);
  const debits = transactions.filter((t) => t.direction === "debit").reduce((sum, t) => sum + t.amount, 0);
  res.json({ availableBalance: wallet.availableBalance, savedBalance: wallet.savedBalance, totalEarned: credits, totalSpent: debits });
});

export default router;
