import { Router } from "express";
import { getSummaryController, getCategoryController, getRecentController, getTrendController } from "./dashboard.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

//  summary
router.get("/summary", getSummaryController);

//  summary category wise
router.get("/category", getCategoryController);

// recent activity
router.get("/recent", getRecentController);

// monthly trend
router.get("/trend", getTrendController);

export { router as DashboardRoutes };