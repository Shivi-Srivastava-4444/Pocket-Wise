import { Router } from "express";
import { z } from "zod";
import { authRequired } from "../middleware/auth";
import { InvestmentAsset, InvestmentPortfolio, SimulatedOrder } from "../models";
import { AppError } from "../middleware/error";

const router = Router();
router.use(authRequired);

router.get("/portfolio", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  if (!childId) throw new AppError(400, "childId is required");
  const portfolio = await InvestmentPortfolio.findOne({ childId, familyId: req.user!.familyId }).lean();
  if (!portfolio) throw new AppError(404, "Portfolio not found");
  res.json({ portfolio });
});

router.get("/assets", async (_req, res) => res.json({ assets: await InvestmentAsset.find().sort({ symbol: 1 }).lean() }));
router.get("/performance", async (req, res) => {
  const childId = req.user!.role === "child" ? req.user!.id : z.string().optional().parse(req.query.childId);
  const portfolio = await InvestmentPortfolio.findOne({ childId, familyId: req.user!.familyId }).lean();
  res.json({ performance: portfolio?.simulatedValue ? [{ name: "Simulation", value: portfolio.simulatedValue }] : [] });
});

router.post("/orders", async (req, res, next) => {
  try {
    if (req.user!.role !== "child") throw new AppError(403, "Only children can place simulated orders");
    const data = z.object({ assetId: z.string(), orderType: z.enum(["buy", "sell"]), quantity: z.number().int().min(1), idempotencyKey: z.string().optional() }).parse(req.body);
    const asset = await InvestmentAsset.findById(data.assetId);
    if (!asset) throw new AppError(404, "Asset not found");
    const portfolio = await InvestmentPortfolio.findOne({ childId: req.user!.id, familyId: req.user!.familyId });
    if (!portfolio) throw new AppError(404, "Portfolio not found");
    const price = asset.educationalPriceData.at(-1) || 100;
    const totalAmount = price * data.quantity;
    if (data.orderType === "buy" && portfolio.virtualCashBalance < totalAmount) throw new AppError(400, "Insufficient virtual cash");
    if (data.orderType === "sell") {
      const holding: any = (portfolio.holdings as any[]).find((h: any) => h.assetId.toString() === data.assetId);
      if (!holding || Number(holding.quantity || 0) < data.quantity) throw new AppError(400, "Insufficient simulated holdings");
      holding.quantity = Number(holding.quantity) - data.quantity;
      portfolio.virtualCashBalance += totalAmount;
      if (holding.quantity === 0) (portfolio as any).holdings = (portfolio.holdings as any[]).filter((h: any) => h.assetId.toString() !== data.assetId);
    } else {
      const holding: any = (portfolio.holdings as any[]).find((h: any) => h.assetId.toString() === data.assetId);
      if (holding) {
        const previousCost = Number(holding.averagePrice || 0) * Number(holding.quantity || 0);
        holding.quantity = Number(holding.quantity || 0) + data.quantity;
        holding.averagePrice = (previousCost + totalAmount) / holding.quantity;
      } else {
        (portfolio.holdings as any).push({ assetId: asset._id, quantity: data.quantity, averagePrice: price });
      }
      portfolio.virtualCashBalance -= totalAmount;
      portfolio.totalInvested += totalAmount;
    }
    if (data.idempotencyKey && await SimulatedOrder.findOne({ idempotencyKey: data.idempotencyKey })) throw new AppError(409, "Order already submitted");
    await portfolio.save();
    const order = await SimulatedOrder.create({ childId: req.user!.id, portfolioId: portfolio._id, assetId: asset._id, orderType: data.orderType, quantity: data.quantity, executionPrice: price, totalAmount, status: "filled", idempotencyKey: data.idempotencyKey });
    res.status(201).json({ order, portfolio });
  } catch (error) { next(error); }
});

export default router;
