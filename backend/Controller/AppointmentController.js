// backend/controllers/appointmentController.js
import express from "express";
import Appointment from "../Model/Appointment";

const router = express.Router();

// GET /api/appointments  – all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ datetime: 1 });
    res.json(appointments);
  } catch (err) {
    console.error("GET all error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/appointments/:id – single appointment
router.get("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ error: "Not found" });
    res.json(appointment);
  } catch (err) {
    console.error("GET one error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/appointments – create appointment
router.post("/", async (req, res) => {
  try {
    const created = await Appointment.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    console.error("CREATE error:", err.message);
    res.status(400).json({ error: "Invalid data" });
  }
});

// PUT /api/appointments/:id – update appointment
router.put("/:id", async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    console.error("UPDATE error:", err.message);
    res.status(400).json({ error: "Invalid data" });
  }
});

// DELETE /api/appointments/:id – delete appointment
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("DELETE error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
