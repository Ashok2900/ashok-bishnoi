import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import PushNotification from 'react-native-push-notification';

export interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  notes: string;
  eventId: string;
  eventName: string;
  speakers: { name: string; title: string }[];
  eventDate?: string;
}

interface RegistrationState {
  registrations: Registration[];
  addRegistration: (reg: Registration) => void;
  clearRegistrations: () => void;
}

const storage = new MMKV();

const mmkvStorage = {
  setItem: (name: string, value: string) => storage.set(name, value),
  getItem: (name: string) => storage.getString(name) ?? null,
  removeItem: (name: string) => storage.delete(name),
};

export const useRegistrationStore = create<RegistrationState>()(
  persist(
    (set) => ({
      registrations: [],
      addRegistration: (reg) => {
        set((state) => ({
          registrations: [...state.registrations, reg],
        }));

        if (reg.eventDate) {
          const eventTime = new Date(reg.eventDate).getTime();
          const reminderTime = new Date(eventTime - 30 * 60 * 1000);

          if (reminderTime.getTime() > Date.now()) {
            PushNotification.localNotificationSchedule({
              channelId: "event-reminders",
              title: "Upcoming Event Reminder",
              message: `Your event "${reg.eventName}" starts at ${new Date(eventTime).toLocaleTimeString()}`,
              date: reminderTime,
              allowWhileIdle: true,
            });
            console.log("Reminder scheduled:", reminderTime);
          }
        }
      },
      clearRegistrations: () => set({ registrations: [] }),
    }),
    {
      name: 'registration-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
