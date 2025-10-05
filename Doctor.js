export const Doctor = (function(){
  let doctors = [
    { id: "doc1", name: "Dr. João Silva", specialty: "Cardiologia", crm: "SC-12345", photo_url: "" },
    { id: "doc2", name: "Dra. Maria Oliveira", specialty: "Pediatria", crm: "SC-67890", photo_url: "" },
    { id: "doc3", name: "Dr. Carlos Pereira", specialty: "Ortopedia", crm: "SC-54321", photo_url: "" },
    { id: "doc4", name: "Dra. Ana Paula", specialty: "Clínica Geral", crm: "SC-98765", photo_url: "" }
  ];

  return {
    list: async () => Promise.resolve(doctors.slice()),
    getById: async (id) => Promise.resolve(doctors.find(d=>d.id===id)),
  };
})();
