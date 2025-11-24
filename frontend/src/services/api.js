// src/services/api.js

const BASE_URL = "http://localhost:3000/api/appointments";

export async function getAppointments() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function getAppointment(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
}

export async function createAppointment(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateAppointment(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteAppointment(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return res.json();
}
