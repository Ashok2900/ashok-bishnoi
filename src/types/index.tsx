import { ImageSourcePropType } from 'react-native';

export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: ImageSourcePropType;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  image: ImageSourcePropType;
  description?: string;
  speakers: Speaker[];
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  speaker: string;
}

export interface User {
  id: string;
  name: string;
  title: string;
  image: ImageSourcePropType;
  events: Event[];
}
