import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import bookSetRoutes from "./src/routes/bookSet.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// API Test Route
app.get("/", (req, res) => {
  res.send("API Running...");
});
// Book Set Routes
app.use("/api", bookSetRoutes);

// MongoDB Connect
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
