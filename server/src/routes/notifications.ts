import { Router } from "express";
import { authRequired } from "../middleware/auth";
import { Notification } from "../models";

const router = Router();
router.use(authRequired);
router.get("/", async (req, res) => res.json({ notifications: await Notification.find({ recipientId: req.user!.id }).sort({ createdAt: -1 }).lean() }));
router.post("/:id/read", async (req, res) => {
  const notification = await Notification.findOneAndUpdate({ _id: req.params.id, recipientId: req.user!.id }, { isRead: true }, { new: true });
  if (!notification) return res.status(404).json({ message: "Notification not found" });
  res.json({ notification });
});
export default router;
