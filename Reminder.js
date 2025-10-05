import { v4 as uuidv4 } from "uuid";
export const Reminder = (function(){
  let reminders = [
    { id: "rem1", title: "Lembrete: Consulta", message: "Consulta com Dr. João em 10/10/2025", type: "appointment", date: new Date().toISOString(), is_read: false, user_email: "aluno@universidade.edu" }
  ];

  return {
    filter: async (query = {}, sort = null) => {
      const keys = Object.keys(query || {});
      let results = reminders.filter(r => {
        return keys.every(k => String(r[k]) === String(query[k]));
      });
      return Promise.resolve(results);
    },
    update: async (id, changes) => {
      const idx = reminders.findIndex(r => r.id === id);
      if (idx === -1) return Promise.reject(new Error("Reminder not found"));
      reminders[idx] = { ...reminders[idx], ...changes };
      return Promise.resolve(reminders[idx]);
    },
    create: async (obj) => {
      const id = uuidv4();
      const newObj = { id, ...obj };
      reminders.push(newObj);
      return Promise.resolve(newObj);
    },
    list: async () => Promise.resolve(reminders.slice())
  };
})();
