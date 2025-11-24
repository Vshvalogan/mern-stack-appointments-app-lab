// src/pages/AppointmentsList.jsx
import { useEffect, useState } from "react";
import { getAppointments, deleteAppointment } from "../services/api";
import { Link } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getAppointments();
      setAppointments(data);
    }

    fetchData();
  }, []); 

  async function handleDelete(id) {
    await deleteAppointment(id);

    const data = await getAppointments();
    setAppointments(data);
  }

  return (
    <div>
      <h1>All Appointments</h1>

      <Link to="/create">
        <button>Create New Appointment</button>
      </Link>

      {appointments.map((appt) => (
        <div key={appt._id}>
          <Link to={`/details/${appt._id}`}>
            <AppointmentCard appt={appt} />
          </Link>

          <Link to={`/edit/${appt._id}`}>
            <button>Edit</button>
          </Link>

          <button onClick={() => handleDelete(appt._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
