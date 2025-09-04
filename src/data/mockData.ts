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

export const scheduleData: ScheduleItem[] = [
  {
    id: '1',
    title: 'Keynote: Future of Tech',
    time: '10:00 AM - 10:45 AM',
    speaker: 'Jane Smith',
  },
  {
    id: '2',
    title: 'React Native Best Practices',
    time: '11:00 AM - 11:45 AM',
    speaker: 'John Doe',
  },
  {
    id: '3',
    title: 'AI in Mobile Applications',
    time: '1:00 PM - 1:45 PM',
    speaker: 'Sarah Johnson',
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
