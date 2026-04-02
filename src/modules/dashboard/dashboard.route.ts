import { Router } from "express";

const router = Router();


//  summary about income , expenses and net balance
router.get("/summary")

//  catagory wise total balance
router.get("/category")

// recent activity
router.get("/recent")

// expense and income trend by months 

router.get("/trend")

export {router as DashboardRoutes}