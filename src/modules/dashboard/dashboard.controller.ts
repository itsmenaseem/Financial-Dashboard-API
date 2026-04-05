import { Request, Response } from "express";
import { getSummaryService, getCategoryService, getRecentService, getTrendService } from "./dashboard.service";

export async function getSummaryController(req: Request, res: Response) {
    const userId = req.user!.id;
    const data = await getSummaryService();
    return res.status(200).json(data);
}

export async function getCategoryController(req: Request, res: Response) {
    const userId = req.user!.id;
    const data = await getCategoryService();
    return res.status(200).json(data);
}

export async function getRecentController(req: Request, res: Response) {
    const userId = req.user!.id;
    const data = await getRecentService();
    return res.status(200).json(data);
}

export async function getTrendController(req: Request, res: Response) {
    const userId = req.user!.id;
    const data = await getTrendService();
    return res.status(200).json(data);
}