import express from "express";
import {
  createMedium,
  getMediums,
  updateMedium,
  deleteMedium
} from "../controllers/medium.controller.js";

const router = express.Router();

router.post("/mediums", createMedium);
router.get("/mediums", getMediums);
router.put("/mediums/:id", updateMedium);
router.delete("/mediums/:id", deleteMedium);

export default router;
