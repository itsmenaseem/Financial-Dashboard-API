
import { Router } from "express";

const router = Router();

// create record
router.post("/")

// update record
router.patch("/:recordId")

// delete record
router.delete("/:recordId")

// filter records
router.get("/search")

// view records
router.get("/",)

// view record
router.get("/:recordId",)

export {router as RecordRoutes};