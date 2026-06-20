"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AddLeadContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const AddLeadContext = createContext<AddLeadContextValue | null>(null);

export function AddLeadProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <AddLeadContext.Provider
      value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}
    >
      {children}
    </AddLeadContext.Provider>
  );
}

export function useAddLead() {
  const ctx = useContext(AddLeadContext);
  if (!ctx) throw new Error("useAddLead must be used within AddLeadProvider");
  return ctx;
}
