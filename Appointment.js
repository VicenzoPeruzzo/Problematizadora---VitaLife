import { v4 as uuidv4 } from "uuid";
export const Appointment = (function(){
  let appointments = [
    { id: "app1", doctor_id: "doc1", doctor_name: "Dr. João Silva", doctor_specialty: "Cardiologia", appointment_date: "2025-10-10", appointment_time: "09:30", status: "scheduled", patient_email: "aluno@universidade.edu" },
    { id: "app2", doctor_id: "doc2", doctor_name: "Dra. Maria Oliveira", doctor_specialty: "Pediatria", appointment_date: "2025-10-15", appointment_time: "10:30", status: "scheduled", patient_email: "aluno@universidade.edu" }
  ];

  return {
    filter: async (query = {}, sort = null) => {
      const keys = Object.keys(query || {});
      let results = appointments.filter(a => {
        return keys.every(k => String(a[k]) === String(query[k]));
      });
      return Promise.resolve(results);
    },
    create: async (obj) => {
      const id = uuidv4();
      const newObj = { id, ...obj };
      appointments.push(newObj);
      return Promise.resolve(newObj);
    },
    update: async (id, changes) => {
      const idx = appointments.findIndex(a => a.id === id);
      if (idx === -1) return Promise.reject(new Error("Appointment not found"));
      appointments[idx] = { ...appointments[idx], ...changes };
      return Promise.resolve(appointments[idx]);
    },
    list: async () => Promise.resolve(appointments.slice())
  };
})();
