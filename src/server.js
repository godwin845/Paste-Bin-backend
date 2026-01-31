import express from "express";
import cors from "cors";
import pasteRoutes from "./routes/paste.routes.js";
import sequelize from "./config/db.js";
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pastes", pasteRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
  console.log("✅ Database connected");
  app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
});
