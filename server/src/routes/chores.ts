import { Router } from "express";
import { z } from "zod";
import { authRequired, requireRole } from "../middleware/auth";
import { Family, Chore, ChoreSubmission, Wallet, LedgerEntry, Notification } from "../models";
import { AppError } from "../middleware/error";
import crypto from "crypto";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  if (!req.user?.familyId) throw new AppError(400, "Family membership required");
  const query: any = { familyId: req.user.familyId };
  if (req.user.role === "child") query.childId = req.user.id;
  res.json({ chores: await Chore.find(query).sort({ dueDate: 1, createdAt: -1 }).lean() });
});

router.post("/", requireRole("parent"), async (req, res, next) => {
  try {
    const data = z.object({
      childId: z.string(),
      title: z.string().min(2).max(100),
      description: z.string().optional(),
      instructions: z.string().optional(),
      rewardAmount: z.number().int().min(1),
      dueDate: z.string().optional(),
      frequency: z.enum(["once", "daily", "weekly", "monthly"])
    }).parse(req.body);
    const family = await Family.findOne({ parentId: req.user!.id });
    if (!family || !family.childIds.some((id) => id.toString() === data.childId)) throw new AppError(403, "Child is outside this family");
    const chore = await Chore.create({ ...data, dueDate: data.dueDate ? new Date(data.dueDate) : undefined, familyId: family._id, createdBy: req.user!.id });
    await Notification.create({ recipientId: data.childId, familyId: family._id, type: "chore_assigned", title: "New chore", message: `You were assigned: ${chore.title}` });
    res.status(201).json({ chore });
  } catch (error) { next(error); }
});

router.post("/:id/submit", requireRole("child"), async (req, res, next) => {
  try {
    const data = z.object({ submissionDetails: z.string().max(1000).optional() }).parse(req.body);
    const chore = await Chore.findOne({ _id: req.params.id, childId: req.user!.id, familyId: req.user!.familyId });
    if (!chore) throw new AppError(404, "Chore not found");
    if (chore.status !== "Assigned" && chore.status !== "Rejected") throw new AppError(409, "Chore cannot be submitted in its current state");
    chore.status = "Submitted";
    await chore.save();
    const submission = await ChoreSubmission.create({ choreId: chore._id, childId: req.user!.id, familyId: req.user!.familyId, submissionDetails: data.submissionDetails, status: "Submitted" });
    res.json({ submission });
  } catch (error) { next(error); }
});

router.post("/:id/approve", requireRole("parent"), async (req, res, next) => {
  try {
    const chore = await Chore.findOne({ _id: req.params.id, familyId: req.user!.familyId });
    if (!chore) throw new AppError(404, "Chore not found");
    if (chore.status === "Approved") throw new AppError(409, "Chore has already been approved");
    if (chore.status !== "Submitted") throw new AppError(409, "Chore must be submitted before approval");
    const wallet = await Wallet.findOne({ childId: chore.childId, familyId: chore.familyId });
    if (!wallet) throw new AppError(404, "Wallet not found");
    const key = `chore:${chore._id}:reward`;
    if (await LedgerEntry.findOne({ idempotencyKey: key })) throw new AppError(409, "Reward already recorded");
    wallet.availableBalance += chore.rewardAmount;
    await wallet.save();
    await LedgerEntry.create({ familyId: chore.familyId, childId: chore.childId, walletId: wallet._id, type: "chore_reward", amount: chore.rewardAmount, direction: "credit", description: `Reward for ${chore.title}`, referenceType: "Chore", referenceId: chore._id, idempotencyKey: key });
    await ChoreSubmission.findOneAndUpdate({ choreId: chore._id }, { status: "Approved", reviewedBy: req.user!.id, feedback: req.body.feedback });
    chore.status = "Approved";
    await chore.save();
    await Notification.create({ recipientId: chore.childId, familyId: chore.familyId, type: "chore_approved", title: "Chore approved", message: `You earned ${chore.rewardAmount} virtual coins!` });
    res.json({ chore, rewardAmount: chore.rewardAmount });
  } catch (error) { next(error); }
});

router.post("/:id/reject", requireRole("parent"), async (req, res, next) => {
  try {
    const chore = await Chore.findOne({ _id: req.params.id, familyId: req.user!.familyId });
    if (!chore) throw new AppError(404, "Chore not found");
    chore.status = "Rejected";
    await chore.save();
    await ChoreSubmission.findOneAndUpdate({ choreId: chore._id }, { status: "Rejected", reviewedBy: req.user!.id, feedback: z.string().max(1000).parse(req.body.feedback || "") });
    await Notification.create({ recipientId: chore.childId, familyId: chore.familyId, type: "chore_rejected", title: "Chore needs revision", message: req.body.feedback || "Your chore submission was not approved." });
    res.json({ chore });
  } catch (error) { next(error); }
});

export default router;
