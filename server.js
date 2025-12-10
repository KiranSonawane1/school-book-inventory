import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import bookSetRoutes from "./src/routes/bookSet.routes.js";
import boardRoutes from "./src/routes/board.routes.js";
import mediumRoutes from "./src/routes/medium.routes.js";
import classRoutes from "./src/routes/classRoutes.js";
import academicYearRoutes from "./src/routes/academicYearRoutes.js";
import bookRoutes from "./src/routes/book.routes.js";


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("API Running...");
});

app.use("/api", bookSetRoutes);
app.use("/api", boardRoutes);
app.use("/api", mediumRoutes);
app.use("/api", classRoutes);
app.use("/api", academicYearRoutes);
app.use("/api", bookRoutes);


connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
