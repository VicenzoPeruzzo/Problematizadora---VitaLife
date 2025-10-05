export const User = (function(){
  const storageKey = "vitalife_user_sample";
  const sample = { name: "Aluno Teste", email: "aluno@universidade.edu", subscription_type: "none" };

  const getStored = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch(e) { return null; }
  };
  const setStored = (u) => localStorage.setItem(storageKey, JSON.stringify(u));

  return {
    me: async () => {
      const u = getStored();
      if (u) return Promise.resolve(u);
      // for convenience, auto-login the sample user so pages can render
      setStored(sample);
      return Promise.resolve(sample);
    },
    login: async () => {
      setStored(sample);
      window.location.reload();
      return Promise.resolve(sample);
    },
    logout: async () => {
      localStorage.removeItem(storageKey);
      return Promise.resolve();
    },
    updateMyUserData: async (changes) => {
      const u = getStored() || sample;
      const updated = { ...u, ...changes };
      setStored(updated);
      return Promise.resolve(updated);
    }
  };
})();
