import express from "express";
import {
  createAcademicYear,
  getAcademicYears,
  getAcademicYearById,
  updateAcademicYear,
  deleteAcademicYear
} from "../controllers/academicYearController.js";

const router = express.Router();

router.post("/create", createAcademicYear);
router.get("/", getAcademicYears);
// router.get("/:id", getAcademicYearById);
router.put("/:id", updateAcademicYear);
router.delete("/:id", deleteAcademicYear);

export default router;
