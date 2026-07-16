import { ImageSourcePropType } from 'react-native';

export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: ImageSourcePropType;
  company?: string;
  email?: string;
  twitter?: string;
  linkedin?: string;
  website?: string;
  topics?: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  image: ImageSourcePropType;
  description?: string;
  speakers: Speaker[];
  location: {
    venue: string;
    address: string;
    city: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  category: string;
  tags: string[];
  price: {
    amount: number;
    currency: string;
    type: 'free' | 'paid' | 'donation';
  };
  capacity: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  organizer?: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  speaker: string;
  speakerId?: string;
  description?: string;
  type: 'talk' | 'workshop' | 'panel' | 'break' | 'networking';
}

export interface User {
  id: string;
  name: string;
  title: string;
  image: ImageSourcePropType;
  events: Event[];
  email?: string;
  phone?: string;
  company?: string;
  bio?: string;
  interests?: string[];
  registrationDate: string;
  preferences: {
    notifications: boolean;
    emailUpdates: boolean;
    theme: 'light' | 'dark' | 'auto';
  };
}
