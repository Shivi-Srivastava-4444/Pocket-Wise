import { Router } from "express";
import { authRequired } from "../middleware/auth";
import { Badge, UserBadge, LearningStreak } from "../models";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  const badges = await Badge.find().lean();
  const earned = await UserBadge.find({ childId: (req.user!.role === "child" ? req.user!.id : req.query.childId) } as any).lean();
  res.json({ badges, earned });
});
router.get("/badges", async (req, res) => res.json({ badges: await Badge.find().lean(), earned: await UserBadge.find({ childId: (req.user!.role === "child" ? req.user!.id : req.query.childId) } as any).lean() }));
router.get("/streak", async (req, res) => res.json({ streak: await LearningStreak.findOne({ childId: (req.user!.role === "child" ? req.user!.id : req.query.childId) } as any).lean() }));
export default router;
