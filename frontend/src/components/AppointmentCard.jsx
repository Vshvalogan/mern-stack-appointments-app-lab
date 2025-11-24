// src/components/AppointmentCard.jsx

export default function AppointmentCard({ appt }) {
  return (
    <div className="border p-3 rounded mb-3">
      <h3>{appt.title}</h3>
      <p><strong>Type:</strong> {appt.type}</p>
      <p><strong>Date:</strong> {appt.datetime?.slice(0, 16)}</p>
    </div>
  );
}
