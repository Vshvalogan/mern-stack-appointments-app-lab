// src/pages/AppointmentEdit.jsx
import { useEffect, useState } from "react";
import { getAppointment, updateAppointment } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import AppointmentForm from "../components/AppointmentForm";

export default function AppointmentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getAppointment(id);
      setFormData({
        title: data.title,
        type: data.type,
        purpose: data.purpose,
        company: data.company,
        person: data.person,
        address: data.address,
        datetime: data.datetime?.slice(0, 16),
        comments: data.comments,
      });
    }

    fetchData();
  }, [id]); 

  async function handleSubmit(e) {
    e.preventDefault();
    await updateAppointment(id, formData);
    navigate("/");
  }

  if (!formData) return <p>Loading...</p>;

  return (
    <div>
      <h1>Edit Appointment</h1>
      <AppointmentForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
