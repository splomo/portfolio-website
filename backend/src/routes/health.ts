import { Router } from "express";
import { getHealthSummary } from "../services/whoopService";

const router = Router();

// GET /api/health/summary
router.get("/summary", async (_req, res, next) => {
  try {
    const data = await getHealthSummary();
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

export default router;
