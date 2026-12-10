import { Router } from "express";
import { z } from "zod";
import { authRequired } from "../middleware/auth";
import { SavingsGoal, Wallet, LedgerEntry } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.get("/goals", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  if (!childId) throw new AppError(400, "childId is required");
  res.json({ goals: await SavingsGoal.find({ childId, familyId: req.user!.familyId }).lean() });
});

router.post("/goals", async (req, res, next) => {
  try {
    if (req.user!.role !== "child") throw new AppError(403, "Only children can create savings goals");
    const data = z.object({ title: z.string().min(2).max(60), description: z.string().optional(), targetAmount: z.number().int().min(1), targetDate: z.string().optional(), icon: z.string().optional() }).parse(req.body);
    const goal = await SavingsGoal.create({ ...data, targetDate: data.targetDate ? new Date(data.targetDate) : undefined, familyId: req.user!.familyId, childId: req.user!.id });
    res.status(201).json({ goal });
  } catch (error) { next(error); }
});

router.post("/goals/:id/deposit", async (req, res, next) => {
  try {
    if (req.user!.role !== "child") throw new AppError(403, "Only children can move savings");
    const amount = z.object({ amount: z.number().int().min(1) }).parse(req.body).amount;
    const goal = await SavingsGoal.findOne({ _id: req.params.id, childId: req.user!.id, familyId: req.user!.familyId });
    if (!goal) throw new AppError(404, "Goal not found");
    if (goal.status !== "active") throw new AppError(409, "Goal is not active");
    const wallet = await Wallet.findOne({ childId: req.user!.id, familyId: req.user!.familyId });
    if (!wallet || wallet.availableBalance < amount) throw new AppError(400, "Insufficient wallet balance");
    if (goal.currentAmount + amount > goal.targetAmount) throw new AppError(400, "Deposit exceeds savings target");
    const key = `savings:${goal._id}:deposit:${Date.now()}:${amount}`;
    wallet.availableBalance -= amount;
    wallet.savedBalance += amount;
    await wallet.save();
    goal.currentAmount += amount;
    if (goal.currentAmount >= goal.targetAmount) goal.status = "completed";
    await goal.save();
    await LedgerEntry.create({ familyId: req.user!.familyId, childId: req.user!.id, walletId: wallet._id, type: "savings_deposit", amount, direction: "debit", description: `Deposit to ${goal.title}`, referenceType: "SavingsGoal", referenceId: goal._id, idempotencyKey: key });
    res.json({ goal, wallet });
  } catch (error) { next(error); }
});

router.post("/goals/:id/withdraw", async (req, res, next) => {
  try {
    if (req.user!.role !== "child") throw new AppError(403, "Only children can move savings");
    const amount = z.object({ amount: z.number().int().min(1) }).parse(req.body).amount;
    const goal = await SavingsGoal.findOne({ _id: req.params.id, childId: req.user!.id, familyId: req.user!.familyId });
    if (!goal) throw new AppError(404, "Goal not found");
    if (goal.currentAmount < amount) throw new AppError(400, "Withdrawal exceeds saved amount");
    const wallet = await Wallet.findOne({ childId: req.user!.id, familyId: req.user!.familyId });
    if (!wallet) throw new AppError(404, "Wallet not found");
    wallet.savedBalance -= amount;
    wallet.availableBalance += amount;
    await wallet.save();
    goal.currentAmount -= amount;
    if (goal.status === "completed") goal.status = "active";
    await goal.save();
    await LedgerEntry.create({ familyId: req.user!.familyId, childId: req.user!.id, walletId: wallet._id, type: "savings_withdrawal", amount, direction: "credit", description: `Withdrawal from ${goal.title}`, referenceType: "SavingsGoal", referenceId: goal._id, idempotencyKey: `savings:${goal._id}:withdraw:${Date.now()}:${amount}` });
    res.json({ goal, wallet });
  } catch (error) { next(error); }
});

export default router;
