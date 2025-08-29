const BASE_URL = "http://localhost:5000";

export const getAppointments = async () => {
  const res = await fetch(`${BASE_URL}/appointments`);
  return res.json();
};

export const addAppointment = async (appointment) => {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointment),
  });
  return res.json();
};

export const deleteAppointment = async (id) => {
  return fetch(`${BASE_URL}/appointments/${id}`, {
    method: "DELETE",
  });
};
