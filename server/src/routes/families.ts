import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authRequired, requireRole } from "../middleware/auth";
import { User, Family, ChildProfile, Wallet, LearningStreak, InvestmentPortfolio } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.patch("/controls", requireRole("parent"), async (req, res) => {
  const family = await Family.findOne({ parentId: req.user!.id });
  if (!family) throw new AppError(404, "Family not found");
  const settings = family.familySettings;
  family.familySettings = {
    weeklyAllowanceEnabled: req.body.weeklyAllowanceEnabled ?? settings?.weeklyAllowanceEnabled ?? true,
    requireChoreApproval: req.body.requireChoreApproval ?? settings?.requireChoreApproval ?? true,
    investmentEnabled: req.body.investmentEnabled ?? settings?.investmentEnabled ?? true,
    notificationsEnabled: req.body.notificationsEnabled ?? settings?.notificationsEnabled ?? true
  };
  await family.save();
  res.json({ familySettings: family.familySettings });
});

router.get("/me", requireRole("parent"), async (req, res) => {
  const family = await Family.findOne({ parentId: req.user!.id }).lean();
  if (!family) throw new AppError(404, "Family not found");
  const profiles = await ChildProfile.find({ familyId: family._id }).lean();
  res.json({ family, children: profiles });
});

router.get("/children", requireRole("parent"), async (req, res) => {
  const family = await Family.findOne({ parentId: req.user!.id }).lean();
  if (!family) throw new AppError(404, "Family not found");
  res.json({ children: await ChildProfile.find({ familyId: family._id }).lean() });
});

router.post("/children", requireRole("parent"), async (req, res, next) => {
  try {
    const data = z.object({
      displayName: z.string().min(1).max(40),
      ageBand: z.enum(["8-12", "13-15", "16-17"]),
      dateOfBirth: z.string().optional(),
      username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9._-]+$/),
      pin: z.string().regex(/^\d{4,6}$/),
      avatar: z.string().optional()
    }).parse(req.body);
    const family = await Family.findOne({ parentId: req.user!.id });
    if (!family) throw new AppError(404, "Family not found");
    if (await User.findOne({ username: data.username.toLowerCase() })) throw new AppError(409, "Username is already in use");
    const user = await User.create({
      name: data.displayName, email: `${data.username.toLowerCase()}@child.pocketwise.local`,
      username: data.username.toLowerCase(), passwordHash: await bcrypt.hash(data.pin, 12),
      pinHash: await bcrypt.hash(data.pin, 12), role: "child", familyId: family._id
    });
    await ChildProfile.create({ userId: user._id, familyId: family._id, displayName: data.displayName, ageBand: data.ageBand, dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined, avatar: data.avatar || "sprout" });
    await Wallet.create({ familyId: family._id, childId: user._id });
    await LearningStreak.create({ childId: user._id });
    await InvestmentPortfolio.create({ familyId: family._id, childId: user._id, virtualCashBalance: 100000 });
    family.childIds.push(user._id);
    await family.save();
    res.status(201).json({ childId: user._id });
  } catch (error) { next(error); }
});

router.get("/children/:childId", requireRole("parent"), async (req, res) => {
  const family = await Family.findOne({ parentId: req.user!.id }).lean();
  if (!family || !family.childIds.some((id: any) => id.toString() === req.params.childId)) throw new AppError(403, "Child is outside this family");
  const profile = await ChildProfile.findOne({ userId: req.params.childId, familyId: family._id }).lean();
  if (!profile) throw new AppError(404, "Child profile not found");
  res.json({ profile });
});

export default router;
