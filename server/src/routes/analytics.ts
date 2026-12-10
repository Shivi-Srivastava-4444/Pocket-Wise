import { Router } from "express";
import { authRequired, requireRole } from "../middleware/auth";
import { ChildProfile, Wallet, LedgerEntry, Chore, LessonProgress, SavingsGoal } from "../models";

const router = Router();
router.use(authRequired, requireRole("parent"));

router.get("/parent", async (req, res) => {
  const children = await ChildProfile.find({ familyId: req.user!.familyId }).lean();
  const childIds = children.map((c) => c.userId);
  const [wallets, chores, progress, goals, transactions] = await Promise.all([
    Wallet.find({ familyId: req.user!.familyId }).lean(),
    Chore.find({ familyId: req.user!.familyId }).lean(),
    LessonProgress.find({ childId: { $in: childIds } }).lean(),
    SavingsGoal.find({ familyId: req.user!.familyId }).lean(),
    LedgerEntry.find({ familyId: req.user!.familyId }).lean()
  ]);
  res.json({
    summary: {
      children: children.length,
      combinedBalance: wallets.reduce((sum, w) => sum + w.availableBalance + w.savedBalance, 0),
      totalSavings: wallets.reduce((sum, w) => sum + w.savedBalance, 0),
      pendingApprovals: chores.filter((c) => c.status === "Submitted").length,
      learningProgress: progress.length ? Math.round(progress.filter((p) => p.status === "completed").length / progress.length * 100) : 0
    },
    children, wallets, chores, progress, goals, transactions
  });
});

router.get("/savings", async (req, res) => res.json({ goals: await SavingsGoal.find({ familyId: req.user!.familyId }).lean() }));
router.get("/learning", async (req, res) => res.json({ progress: await LessonProgress.find({}).lean() }));
router.get("/children/:childId", async (req, res) => {
  const profile = await ChildProfile.findOne({ userId: req.params.childId, familyId: req.user!.familyId }).lean();
  if (!profile) return res.status(403).json({ message: "Child is outside this family" });
  res.json({ profile, wallet: await Wallet.findOne({ childId: req.params.childId, familyId: req.user!.familyId }).lean(), goals: await SavingsGoal.find({ childId: req.params.childId }).lean() });
});
export default router;
