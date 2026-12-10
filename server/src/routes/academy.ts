import { Router } from "express";
import { z } from "zod";
import { authRequired } from "../middleware/auth";
import { Track, Course, Lesson, Activity, LessonProgress, Wallet, LedgerEntry, LearningStreak, Badge, UserBadge, Notification } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.get("/tracks", async (_req, res) => res.json({ tracks: await Track.find({ status: "published" }).sort({ order: 1 }).lean() }));
router.get("/courses", async (req, res) => {
  const courses = await Course.find((req.query.trackId ? { trackId: req.query.trackId } : {}) as any).sort({ order: 1 }).lean();
  const withLessons = await Promise.all(courses.map(async (course) => ({
    ...course,
    lessons: await Lesson.find({ courseId: course._id }).sort({ createdAt: 1 }).lean()
  })));
  res.json({ courses: withLessons });
});
router.get("/lessons/:id", async (req, res) => {
  const lesson = await Lesson.findById(req.params.id).lean();
  if (!lesson) throw new AppError(404, "Lesson not found");
  const activities = await Activity.find({ lessonId: lesson._id }).lean();
  res.json({ lesson, activities });
});

router.post("/lessons/:id/start", async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) throw new AppError(404, "Lesson not found");
  const progress = await LessonProgress.findOneAndUpdate(
    { childId: req.user!.id, lessonId: lesson._id, version: lesson.version },
    { $setOnInsert: { status: "started", currentStep: 0, completionPercentage: 0 } },
    { upsert: true, new: true }
  );
  res.json({ progress });
});

router.post("/activities/:id/submit", async (req, res, next) => {
  try {
    const answer = z.object({ answers: z.union([z.string(), z.number(), z.array(z.string())]) }).parse(req.body).answers;
    const activity = await Activity.findById(req.params.id);
    if (!activity) throw new AppError(404, "Activity not found");
    const correct = JSON.stringify(answer) === JSON.stringify(activity.correctAnswer);
    res.json({ correct, explanation: activity.explanation, points: correct ? activity.points : 0 });
  } catch (error) { next(error); }
});

router.post("/lessons/:id/complete", async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) throw new AppError(404, "Lesson not found");
  const existing = await LessonProgress.findOne({ childId: req.user!.id, lessonId: lesson._id, version: lesson.version });
  if (existing?.status === "completed") return res.json({ alreadyCompleted: true, rewardPoints: 0, progress: existing });
  const progress = await LessonProgress.findOneAndUpdate(
    { childId: req.user!.id, lessonId: lesson._id, version: lesson.version },
    { status: "completed", currentStep: 100, completionPercentage: 100, completedAt: new Date() },
    { upsert: true, new: true }
  );
  const wallet = await Wallet.findOne({ childId: req.user!.id, familyId: req.user!.familyId });
  if (!wallet) throw new AppError(404, "Wallet not found");
  wallet.availableBalance += lesson.rewardPoints;
  await wallet.save();
  await LedgerEntry.create({ familyId: req.user!.familyId, childId: req.user!.id, walletId: wallet._id, type: "lesson_reward", amount: lesson.rewardPoints, direction: "credit", description: `Completed ${lesson.title}`, referenceType: "Lesson", referenceId: lesson._id, idempotencyKey: `lesson:${lesson._id}:child:${req.user!.id}:v${lesson.version}` });
  const streak = await LearningStreak.findOne({ childId: req.user!.id });
  if (streak) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const last = streak.lastActivityDate ? new Date(streak.lastActivityDate) : null;
    if (last) last.setHours(0, 0, 0, 0);
    const diff = last ? Math.round((today.getTime() - last.getTime()) / 86400000) : 99;
    streak.currentStreak = diff === 1 ? streak.currentStreak + 1 : diff === 0 ? streak.currentStreak : 1;
    streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
    streak.lastActivityDate = today;
    await streak.save();
  }
  const completedBadge = await Badge.findOne({ category: "First Steps" });
  if (completedBadge && await UserBadge.findOne({ childId: req.user!.id, badgeId: completedBadge._id }) === null) {
    await UserBadge.create({ childId: req.user!.id, badgeId: completedBadge._id });
    await Notification.create({ recipientId: req.user!.id, familyId: req.user!.familyId, type: "badge", title: "Badge unlocked!", message: `You earned ${completedBadge.title}` });
  }
  res.json({ alreadyCompleted: false, rewardPoints: lesson.rewardPoints, progress });
});

router.get("/progress", async (req, res) => res.json({ progress: await LessonProgress.find({ childId: req.user!.id }).lean() }));
export default router;
