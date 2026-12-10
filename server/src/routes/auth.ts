import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { User, Family, ChildProfile, Wallet, LearningStreak, InvestmentPortfolio } from "../models";
import { env } from "../config/env";
import { signAccess, signRefresh } from "../utils/tokens";
import { authRequired } from "../middleware/auth";
import { AppError } from "../middleware/error";

const router = Router();
const cookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: (env.nodeEnv === "production" ? "none" : "lax") as "none" | "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
});

router.post("/register", async (req, res, next) => {
  try {
    const schema = z.object({
      name: z.string().min(2).max(80),
      email: z.string().email(),
      password: z.string().min(8).max(128),
      children: z.array(z.object({
        displayName: z.string().min(1).max(40),
        dateOfBirth: z.string().optional(),
        ageBand: z.enum(["8-12", "13-15", "16-17"]),
        username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9._-]+$/),
        pin: z.string().regex(/^\d{4,6}$/),
        avatar: z.string().optional()
      })).max(6).optional()
    });
    const data = schema.parse(req.body);
    if (await User.findOne({ email: data.email.toLowerCase() })) throw new AppError(409, "Email is already registered");
    const parent = await User.create({ name: data.name, email: data.email.toLowerCase(), passwordHash: await bcrypt.hash(data.password, 12), role: "parent" });
    const family = await Family.create({ parentId: parent._id, childIds: [] });
    parent.familyId = family._id;
    await parent.save();
    for (const child of data.children || []) {
      if (await User.findOne({ username: child.username.toLowerCase() })) throw new AppError(409, `Child username ${child.username} is already in use`);
      const user = await User.create({
        name: child.displayName,
        email: `${child.username.toLowerCase()}@child.pocketwise.local`,
        username: child.username.toLowerCase(),
        passwordHash: await bcrypt.hash(child.pin, 12),
        pinHash: await bcrypt.hash(child.pin, 12),
        role: "child",
        familyId: family._id
      });
      await ChildProfile.create({ userId: user._id, familyId: family._id, displayName: child.displayName, ageBand: child.ageBand, dateOfBirth: child.dateOfBirth ? new Date(child.dateOfBirth) : undefined, avatar: child.avatar || "sprout" });
      await Wallet.create({ familyId: family._id, childId: user._id, availableBalance: 0, savedBalance: 0 });
      await LearningStreak.create({ childId: user._id });
      await InvestmentPortfolio.create({ familyId: family._id, childId: user._id, virtualCashBalance: 100000 });
      family.childIds.push(user._id);
    }
    await family.save();
    res.status(201).json({ message: "Family created", familyId: family._id });
  } catch (error) { next(error); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { identifier, password, pin, role } = z.object({
      identifier: z.string().min(1),
      password: z.string().optional(),
      pin: z.string().optional(),
      role: z.enum(["parent", "child"]).optional()
    }).parse(req.body);
    const normalized = identifier.toLowerCase();
    const user = role === "child"
      ? await User.findOne({ username: normalized, role: "child", status: "active" })
      : await User.findOne({ $or: [{ email: normalized }, { username: normalized }], role: "parent", status: "active" });
    if (!user) throw new AppError(401, "Invalid credentials");
    const secret = role === "child" ? pin : password;
    if (!secret) throw new AppError(401, "Credentials required");
    const valid = role === "child"
      ? await bcrypt.compare(secret, user.pinHash || user.passwordHash)
      : await bcrypt.compare(secret, user.passwordHash);
    if (!valid) throw new AppError(401, "Invalid credentials");
    const payload = { id: user._id.toString(), role: user.role, familyId: user.familyId?.toString() };
    res.cookie("accessToken", signAccess(payload), { ...cookieOptions(), maxAge: 15 * 60 * 1000 });
    res.cookie("refreshToken", signRefresh(payload), cookieOptions());
    res.json({ user: { id: user._id, name: user.name, role: user.role, familyId: user.familyId } });
  } catch (error) { next(error); }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) throw new AppError(401, "Refresh session required");
    const payload = jwt.verify(token, env.refreshSecret) as { id: string; role: "parent" | "child"; familyId?: string };
    res.cookie("accessToken", signAccess(payload), { ...cookieOptions(), maxAge: 15 * 60 * 1000 });
    res.json({ authenticated: true });
  } catch { next(new AppError(401, "Refresh session expired")); }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
});

router.get("/me", authRequired, async (req, res) => {
  const user = await User.findById(req.user!.id).select("-passwordHash -pinHash");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user });
});

export default router;
