// backend/models/Appointment.js
import { Schema, model } from "mongoose";

const AppointmentSchema = new Schema({
  title: { type: String, required: true },
  type: { type: String },        
  purpose: { type: String },
  company: { type: String },
  person: { type: String },      
  address: { type: String },
  datetime: { type: Date },      
  comments: { type: String }
}, { timestamps: true });

const Appointment = model("Appointment", AppointmentSchema);

export default Appointment;
