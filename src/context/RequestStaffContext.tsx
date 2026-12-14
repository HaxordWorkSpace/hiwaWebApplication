import { createContext, useContext, useState, ReactNode } from "react";

interface RequestStaffContextValue {
  openModal: (defaultService?: string) => void;
  closeModal: () => void;
  isOpen: boolean;
  selectedService: string;
}

const RequestStaffContext = createContext<RequestStaffContextValue | undefined>(undefined);

export const RequestStaffProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (defaultService = "") => {
    setSelectedService(defaultService);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <RequestStaffContext.Provider value={{ openModal, closeModal, isOpen, selectedService }}>
      {children}
    </RequestStaffContext.Provider>
  );
};

export const useRequestStaff = () => {
  const ctx = useContext(RequestStaffContext);
  if (!ctx) {
    throw new Error("useRequestStaff must be used inside RequestStaffProvider");
  }
  return ctx;
};
