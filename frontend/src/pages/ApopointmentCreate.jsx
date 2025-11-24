// src/pages/AppointmentCreate.jsx
import { useState } from "react";
import { createAppointment } from "../services/api";
import AppointmentForm from "../components/AppointmentForm";
import { useNavigate } from "react-router-dom";

export default function AppointmentCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    purpose: "",
    company: "",
    person: "",
    address: "",
    datetime: "",
    comments: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    await createAppointment(formData);
    navigate("/");
  }

  return (
    <div>
      <h1>Create Appointment</h1>
      <AppointmentForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
