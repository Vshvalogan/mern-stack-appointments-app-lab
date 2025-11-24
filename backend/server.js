// backend/server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import appointmentRouter from "./Controller/AppointmentController";

const app = express();

app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb://127.0.0.1:27017/appointments")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));


app.get("/", (req, res) => {
  res.send("Backend running ");
});


app.use("/api/appointments", appointmentRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
