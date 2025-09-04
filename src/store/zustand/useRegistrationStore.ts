import { create } from 'zustand';

interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  notes?: string;
  eventId: string;
}

interface RegistrationState {
  registrations: Registration[];
  addRegistration: (reg: Registration) => void;
}

export const useRegistrationStore = create<RegistrationState>((set) => ({
  registrations: [],
  addRegistration: (reg) =>
    set((state) => ({
      registrations: [...state.registrations, reg],
    })),
}));
