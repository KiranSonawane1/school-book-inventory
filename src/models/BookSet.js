import mongoose from "mongoose";

const bookSetSchema = new mongoose.Schema({
  board_id: { type: mongoose.Schema.Types.ObjectId, ref: "Board", required: true },
  medium_id: { type: mongoose.Schema.Types.ObjectId, ref: "Medium", required: true },
  class_id: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  year_id: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicYear", required: true },
  set_name: { type: String, required: true }
}, { timestamps: true });

const BookSet = mongoose.model("BookSet", bookSetSchema);
export default BookSet;
