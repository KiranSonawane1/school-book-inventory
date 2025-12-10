import express from "express";
import {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard
} from "../controllers/board.controller.js";

const router = express.Router();

router.post("/boards", createBoard);
router.get("/boards", getBoards);
router.put("/boards/:id", updateBoard);
router.delete("/boards/:id", deleteBoard);

export default router;
