import express from "express";
import {
  createBookSet,
  getBookSets,
  updateBookSet,
  deleteBookSet
} from "../controllers/bookSet.controller.js";

const router = express.Router();

// Create
router.post("/book-set/create", createBookSet);

// Read (All)
router.get("/book-sets", getBookSets);

// Update
router.put("/book-set/:id", updateBookSet);

// Delete
router.delete("/book-set/:id", deleteBookSet);

export default router;
