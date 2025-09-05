import ImagePath from '../assets';
import { Event, Speaker, ScheduleItem, User } from '../types';

export const featuredSpeakers: Speaker[] = [
  {
    id: '1',
    name: 'Jane Smith',
    title: 'Senior React Developer',
    bio: 'Experienced React developer with over 10 years in the industry.',
    image: ImagePath.jane,
  },
  {
    id: '2',
    name: 'John Doe',
    title: 'AI Research Lead',
    bio: 'Leading AI research at Tech Innovations Inc.',
    image: ImagePath.john,
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    title: 'Cloud Architect',
    bio: 'Specialized in cloud infrastructure and DevOps.',
    image: ImagePath.sarah,
  },
];

// 👇 Each event has its own schedule
export const eventSchedules: Record<string, ScheduleItem[]> = {
  '1': [
    { id: '1', title: 'Welcome & Intro', time: '10:00 AM - 10:15 AM', speaker: 'Host Team' },
    { id: '2', title: 'React Native Best Practices', time: '10:15 AM - 11:00 AM', speaker: 'Jane Smith' },
    { id: '3', title: 'Hands-on Workshop', time: '11:15 AM - 12:00 PM', speaker: 'Jane Smith' },
  ],
  '2': [
    { id: '1', title: 'Keynote: AI in 2025', time: '2:00 PM - 2:30 PM', speaker: 'John Doe' },
    { id: '2', title: 'Panel: AI & Ethics', time: '2:30 PM - 3:15 PM', speaker: 'Panelists' },
    { id: '3', title: 'Machine Learning Demos', time: '3:30 PM - 5:00 PM', speaker: 'John Doe' },
  ],
  '3': [
    { id: '1', title: 'Opening: Cloud Trends', time: '9:00 AM - 9:30 AM', speaker: 'Sarah Johnson' },
    { id: '2', title: 'Scaling with Kubernetes', time: '9:45 AM - 11:00 AM', speaker: 'Sarah Johnson' },
    { id: '3', title: 'DevOps Automation', time: '11:15 AM - 12:30 PM', speaker: 'Sarah Johnson' },
    { id: '4', title: 'Networking & Expo', time: '2:00 PM - 4:00 PM', speaker: 'Industry Experts' },
  ],
};

export const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'React Native Workshop',
    date: 'Oct 15, 2025',
    time: '10:00 AM - 12:00 PM',
    image: ImagePath.react,
    description: 'Learn React Native best practices from industry experts.',
    speakers: [featuredSpeakers[0]],
  },
  {
    id: '2',
    title: 'AI & Machine Learning Summit',
    date: 'Oct 20, 2025',
    time: '2:00 PM - 5:00 PM',
    image: ImagePath.ml,
    description: 'Explore the latest in AI and machine learning technologies.',
    speakers: [featuredSpeakers[1]],
  },
  {
    id: '3',
    title: 'Cloud Computing Conference',
    date: 'Oct 25, 2025',
    time: '9:00 AM - 4:00 PM',
    image: ImagePath.cloud,
    description: 'Deep dive into cloud infrastructure and services.',
    speakers: [featuredSpeakers[2]],
  },
];

export const allSpeakers: Speaker[] = [...featuredSpeakers];

export const currentUser: User = {
  id: '1',
  name: 'Your Name',
  title: 'Software Developer',
  image: ImagePath.sarah,
  events: [upcomingEvents[0]],
};
