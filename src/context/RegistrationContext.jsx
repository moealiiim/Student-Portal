import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const RegistrationContext = createContext();

export function RegistrationProvider({ children }) {
  const [registrations, setRegistrations] = useState(() => {
    try {
      const saved = localStorage.getItem("registrations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("registrations", JSON.stringify(registrations));
  }, [registrations]);

  const addRegistration = (reg) => {
    // undvik dublett (samma e-post + kurs)
    const exists = registrations.some(
      (r) => r.email.toLowerCase() === reg.email.toLowerCase() && r.courseId === reg.courseId
    );
    if (!exists) {
      setRegistrations((prev) => [{ ...reg, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...prev]);
    }
  };

  const value = useMemo(
    () => ({ registrations, addRegistration, count: registrations.length }),
    [registrations]
  );

  return <RegistrationContext.Provider value={value}>{children}</RegistrationContext.Provider>;
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("useRegistration must be used within RegistrationProvider");
  return ctx;
}