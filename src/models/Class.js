import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // 1 to 12
}, { timestamps: true });

const ClassModel = mongoose.model("Class", classSchema);
export default ClassModel;
