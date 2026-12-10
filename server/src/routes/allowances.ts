import { Router } from "express";
import { z } from "zod";
import { authRequired, requireRole } from "../middleware/auth";
import { Allowance, Family } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  res.json({ allowances: await Allowance.find({ familyId: req.user!.familyId }).sort({ nextDueDate: 1 }).lean() });
});

router.post("/", requireRole("parent"), async (req, res, next) => {
  try {
    const data = z.object({
      childId: z.string(),
      amount: z.number().int().min(1),
      frequency: z.enum(["once", "weekly", "monthly"]),
      startDate: z.string()
    }).parse(req.body);
    const family = await Family.findOne({ parentId: req.user!.id });
    if (!family || !family.childIds.some((id) => id.toString() === data.childId)) throw new AppError(403, "Child is outside this family");
    const allowance = await Allowance.create({ ...data, startDate: new Date(data.startDate), nextDueDate: new Date(data.startDate), familyId: family._id });
    res.status(201).json({ allowance });
  } catch (error) { next(error); }
});

router.get("/history", async (req, res) => res.json({ history: await Allowance.find({ familyId: req.user!.familyId }).sort({ updatedAt: -1 }).lean() }));
export default router;
