import mongoose from "mongoose";

const mediumSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
}, { timestamps: true });

const Medium = mongoose.model("Medium", mediumSchema);
export default Medium;
