export const HealthFacility = (function(){
  let facilities = [
    { id: "hf1", name: "Hospital São Lucas", type: "hospital", address: "Av. Central, 100 - Centro", latitude: -27.2177, longitude: -49.6451, phone: "(49) 9999-0000" },
    { id: "hf2", name: "Clínica Boa Saúde", type: "clinic", address: "Rua das Flores, 50 - Jardim", latitude: -27.2200, longitude: -49.6500, phone: "(49) 9888-1111" },
    { id: "hf3", name: "Posto de Saúde Vila Nova", type: "health_center", address: "Praça da Paz, s/n - Vila Nova", latitude: -27.2250, longitude: -49.6550, phone: "(49) 9777-2222" }
  ];

  return {
    list: async () => Promise.resolve(facilities.slice()),
    getById: async (id) => Promise.resolve(facilities.find(f=>f.id===id)),
  };
})();
