// src/pages/AppointmentDetails.jsx
import { useEffect, useState } from "react";
import { getAppointment } from "../services/api";
import { useParams, Link } from "react-router-dom";

export default function AppointmentDetails() {
  const { id } = useParams();
  const [appt, setAppt] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getAppointment(id);
      setAppt(data);
    }

    fetchData();
  }, [id]); 



  return (
    <div>
      <h1>{appt.title}</h1>
      <p><strong>Type:</strong> {appt.type}</p>
      <p><strong>Purpose:</strong> {appt.purpose}</p>
      <p><strong>Company:</strong> {appt.company}</p>
      <p><strong>Person:</strong> {appt.person}</p>
      <p><strong>Address:</strong> {appt.address}</p>
      <p><strong>Date:</strong> {appt.datetime?.slice(0, 16)}</p>
      <p><strong>Comments:</strong> {appt.comments}</p>

      <Link to={`/edit/${appt._id}`}>
        <button>Edit</button>
      </Link>
      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}
