// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppointmentsList from "./pages/AppointmentList";
import AppointmentCreate from "./pages/ApopointmentCreate";
import AppointmentEdit from "./pages/AppointmentEdit";
import AppointmentDetails from "./pages/AppointmentDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppointmentsList />} />
        <Route path="/create" element={<AppointmentCreate />} />
        <Route path="/edit/:id" element={<AppointmentEdit />} />
        <Route path="/details/:id" element={<AppointmentDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
