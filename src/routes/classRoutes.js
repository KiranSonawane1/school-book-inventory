import express from "express";
import {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  deleteClass
} from "../controllers/classController.js";

const router = express.Router();

router.post("/class/create", createClass);
router.get("/class", getClasses);
router.get("/class/:id", getClassById);
router.put("/class/:id", updateClass);
router.delete("/class/:id", deleteClass);

export default router;
