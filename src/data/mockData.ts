import ImagePath from '../assets';
import { Event, Speaker, ScheduleItem, User } from '../types';

export const featuredSpeakers: Speaker[] = [
  {
    id: '1',
    name: 'Dr. Emily Rodriguez',
    title: 'Senior React Developer & Tech Lead',
    bio: 'Passionate React developer with 10+ years of experience building scalable web applications. Emily leads the frontend team at TechCorp and has spoken at ReactConf, JSWorld, and Women in Tech conferences. She specializes in performance optimization and accessibility.',
    image: ImagePath.jane,
    company: 'TechCorp Solutions',
    email: 'emily.rodriguez@techcorp.com',
    twitter: '@emilycodes',
    linkedin: 'emily-rodriguez-tech',
    website: 'https://emilydev.com',
    topics: ['React', 'TypeScript', 'Performance', 'Accessibility', 'Team Leadership'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    title: 'AI Research Lead & Principal Scientist',
    bio: 'Leading AI researcher with a Ph.D. in Computer Science from Stanford. Michael has published 50+ papers on machine learning and computer vision. He currently leads the AI research division at InnovateAI, focusing on ethical AI development and real-world applications.',
    image: ImagePath.john,
    company: 'InnovateAI Labs',
    email: 'michael.chen@innovateai.com',
    twitter: '@drchen_ai',
    linkedin: 'michael-chen-ai',
    website: 'https://michaelchen.ai',
    topics: ['Machine Learning', 'Computer Vision', 'Ethics in AI', 'Neural Networks', 'Research Leadership'],
  },
  {
    id: '3',
    name: 'Sarah Williams',
    title: 'Cloud Architect & DevOps Expert',
    bio: 'Senior Cloud Architect with expertise in AWS, Azure, and Google Cloud platforms. Sarah has designed and implemented cloud infrastructure for Fortune 500 companies, specializing in microservices architecture and container orchestration.',
    image: ImagePath.sarah,
    company: 'CloudFirst Systems',
    email: 'sarah.williams@cloudfirst.com',
    twitter: '@sarahcloudarch',
    linkedin: 'sarah-williams-cloud',
    website: 'https://sarahwilliams.tech',
    topics: ['AWS', 'Kubernetes', 'Microservices', 'DevOps', 'Cloud Security'],
  },
  {
    id: '4',
    name: 'Alex Kumar',
    title: 'Full-Stack Developer & Open Source Contributor',
    bio: 'Full-stack developer and open source enthusiast with 8 years of experience. Alex has contributed to major projects like React, Node.js, and various testing frameworks. Currently working on developer tools and productivity applications.',
    image: ImagePath.alex,
    company: 'DevTools Inc',
    email: 'alex.kumar@devtools.com',
    twitter: '@alexcodes',
    linkedin: 'alex-kumar-dev',
    website: 'https://alexkumar.dev',
    topics: ['Full-Stack Development', 'Open Source', 'Testing', 'Node.js', 'Developer Tools'],
  },
  {
    id: '5',
    name: 'Lisa Park',
    title: 'UX/UI Designer & Frontend Engineer',
    bio: 'Creative UX/UI designer with a background in psychology and 7 years of experience in user-centered design. Lisa bridges the gap between design and development, specializing in design systems and component libraries.',
    image: ImagePath.lisa,
    company: 'DesignCraft Studio',
    email: 'lisa.park@designcraft.com',
    twitter: '@lisapark_design',
    linkedin: 'lisa-park-ux',
    website: 'https://lisapark.design',
    topics: ['UX Design', 'Design Systems', 'User Research', 'Prototyping', 'Design Engineering'],
  },
  {
    id: '6',
    name: 'David Thompson',
    title: 'Security Engineer & Cybersecurity Expert',
    bio: 'Cybersecurity specialist with 12 years of experience in application security and penetration testing. David has helped secure systems for government agencies and major corporations, focusing on threat modeling and secure coding practices.',
    image: ImagePath.davi,
    company: 'SecureNet Corp',
    email: 'david.thompson@securenet.com',
    twitter: '@dthompson_sec',
    linkedin: 'david-thompson-security',
    website: 'https://davidsecurity.blog',
    topics: ['Cybersecurity', 'Penetration Testing', 'Threat Modeling', 'Secure Coding', 'Risk Assessment'],
  },
];

export const eventSchedules: Record<string, ScheduleItem[]> = {
  '1': [
    { id: '1', title: 'Welcome & Intro', time: '10:00 AM - 10:15 AM', speaker: 'Host Team', type: 'talk' },
    { id: '2', title: 'React Native Best Practices', time: '10:15 AM - 11:00 AM', speaker: 'Dr. Emily Rodriguez', type: 'talk', speakerId: '1' },
    { id: '3', title: 'Hands-on Workshop', time: '11:15 AM - 12:00 PM', speaker: 'Dr. Emily Rodriguez', type: 'workshop', speakerId: '1' },
  ],
  '2': [
    { id: '1', title: 'Keynote: AI in 2025', time: '2:00 PM - 2:30 PM', speaker: 'Dr. Michael Chen', type: 'talk', speakerId: '2' },
    { id: '2', title: 'Panel: AI & Ethics', time: '2:30 PM - 3:15 PM', speaker: 'Panelists', type: 'panel' },
    { id: '3', title: 'Machine Learning Demos', time: '3:30 PM - 5:00 PM', speaker: 'Dr. Michael Chen', type: 'workshop', speakerId: '2' },
  ],
  '3': [
    { id: '1', title: 'Opening: Cloud Trends', time: '9:00 AM - 9:30 AM', speaker: 'Sarah Williams', type: 'talk', speakerId: '3' },
    { id: '2', title: 'Scaling with Kubernetes', time: '9:45 AM - 11:00 AM', speaker: 'Sarah Williams', type: 'talk', speakerId: '3' },
    { id: '3', title: 'DevOps Automation', time: '11:15 AM - 12:30 PM', speaker: 'Sarah Williams', type: 'workshop', speakerId: '3' },
    { id: '4', title: 'Networking & Expo', time: '2:00 PM - 4:00 PM', speaker: 'Industry Experts', type: 'networking' },
  ],
  '4': [
    { id: '1', title: 'Registration & Coffee', time: '8:30 AM - 9:00 AM', speaker: 'Event Staff', type: 'break' },
    { id: '2', title: 'Full-Stack Development Trends', time: '9:00 AM - 10:00 AM', speaker: 'Alex Kumar', type: 'talk', speakerId: '4' },
    { id: '3', title: 'Building Design Systems', time: '10:15 AM - 11:30 AM', speaker: 'Lisa Park', type: 'workshop', speakerId: '5' },
    { id: '4', title: 'Lunch Break', time: '11:30 AM - 1:00 PM', speaker: 'All Attendees', type: 'break' },
    { id: '5', title: 'Security Best Practices', time: '1:00 PM - 2:00 PM', speaker: 'David Thompson', type: 'talk', speakerId: '6' },
    { id: '6', title: 'Interactive Q&A', time: '2:15 PM - 3:00 PM', speaker: 'All Speakers', type: 'panel' },
  ],
  '5': [
    { id: '1', title: 'Morning Networking', time: '9:30 AM - 10:00 AM', speaker: 'Attendees', type: 'networking' },
    { id: '2', title: 'UX Research Methods', time: '10:00 AM - 11:00 AM', speaker: 'Lisa Park', type: 'talk', speakerId: '5' },
    { id: '3', title: 'Coffee Break', time: '11:00 AM - 11:30 AM', speaker: 'All Attendees', type: 'break' },
    { id: '4', title: 'Hands-on Design Workshop', time: '11:30 AM - 1:00 PM', speaker: 'Lisa Park', type: 'workshop', speakerId: '5' },
  ],
  '6': [
    { id: '1', title: 'Welcome & Breakfast', time: '8:00 AM - 9:00 AM', speaker: 'Event Staff', type: 'break' },
    { id: '2', title: 'Cybersecurity Landscape', time: '9:00 AM - 10:00 AM', speaker: 'David Thompson', type: 'talk', speakerId: '6' },
    { id: '3', title: 'Threat Modeling Workshop', time: '10:15 AM - 12:00 PM', speaker: 'David Thompson', type: 'workshop', speakerId: '6' },
    { id: '4', title: 'Lunch & Networking', time: '12:00 PM - 1:30 PM', speaker: 'All Attendees', type: 'networking' },
  ],
};

export const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'React Native Workshop 2025',
    date: '2025-10-14',
    time: '10:00 AM - 12:00 PM',
    image: ImagePath.react,
    description: 'Learn React Native best practices from industry experts. This hands-on workshop covers advanced patterns, performance optimization, and real-world project architecture.',
    speakers: [featuredSpeakers[0]],
    location: {
      venue: 'TechHub Conference Center',
      address: '123 Innovation Drive',
      city: 'San Francisco, CA',
      coordinates: { lat: 37.7749, lng: -122.4194 },
    },
    category: 'Mobile Development',
    tags: ['React Native', 'Mobile', 'Workshop', 'Hands-on'],
    price: {
      amount: 299,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 50,
    registeredCount: 42,
    status: 'upcoming',
    organizer: 'TechCorp Solutions',
  },
  {
    id: '2',
    title: 'AI & Machine Learning Summit',
    date: '2025-12-20',
    time: '2:00 PM - 5:00 PM',
    image: ImagePath.ml,
    description: 'Explore the latest breakthroughs in AI and machine learning. Featuring keynote speakers from leading tech companies and hands-on demonstrations of cutting-edge ML applications.',
    speakers: [featuredSpeakers[1]],
    location: {
      venue: 'Silicon Valley Convention Center',
      address: '456 Tech Parkway',
      city: 'San Jose, CA',
      coordinates: { lat: 37.3382, lng: -121.8863 },
    },
    category: 'Artificial Intelligence',
    tags: ['AI', 'Machine Learning', 'Innovation', 'Keynote'],
    price: {
      amount: 199,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 300,
    registeredCount: 287,
    status: 'upcoming',
    organizer: 'InnovateAI Labs',
  },
  {
    id: '3',
    title: 'Cloud Computing Conference',
    date: '2025-12-25',
    time: '9:00 AM - 4:00 PM',
    image: ImagePath.cloud,
    description: 'Deep dive into modern cloud infrastructure and services. Learn about multi-cloud strategies, serverless architecture, and DevOps best practices from industry leaders.',
    speakers: [featuredSpeakers[2]],
    location: {
      venue: 'Downtown Convention Center',
      address: '789 Business Ave',
      city: 'Austin, TX',
      coordinates: { lat: 30.2672, lng: -97.7431 },
    },
    category: 'Cloud Computing',
    tags: ['Cloud', 'DevOps', 'Infrastructure', 'Multi-cloud'],
    price: {
      amount: 249,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 200,
    registeredCount: 156,
    status: 'upcoming',
    organizer: 'CloudFirst Systems',
  },
  {
    id: '4',
    title: 'Full-Stack Developer Conference',
    date: '2025-12-18',
    time: '9:00 AM - 6:00 PM',
    image: ImagePath.react,
    description: 'Comprehensive conference covering modern full-stack development practices, tools, and frameworks. Network with developers and learn from industry experts.',
    speakers: [featuredSpeakers[3]],
    location: {
      venue: 'Metro Tech Center',
      address: '321 Developer Blvd',
      city: 'Seattle, WA',
      coordinates: { lat: 47.6062, lng: -122.3321 },
    },
    category: 'Full-Stack Development',
    tags: ['Full-Stack', 'Web Development', 'JavaScript', 'Node.js'],
    price: {
      amount: 179,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 150,
    registeredCount: 134,
    status: 'upcoming',
    organizer: 'DevTools Inc',
  },
  {
    id: '5',
    title: 'UX/UI Design Masterclass',
    date: '2025-12-22',
    time: '10:00 AM - 3:00 PM',
    image: ImagePath.ml,
    description: 'Master the art of user experience and interface design. This intensive workshop covers user research, prototyping, design systems, and modern design tools.',
    speakers: [featuredSpeakers[4]],
    location: {
      venue: 'Design Studio Hub',
      address: '654 Creative Street',
      city: 'Portland, OR',
      coordinates: { lat: 45.5152, lng: -122.6784 },
    },
    category: 'Design',
    tags: ['UX', 'UI', 'Design Systems', 'Prototyping'],
    price: {
      amount: 225,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 40,
    registeredCount: 38,
    status: 'upcoming',
    organizer: 'DesignCraft Studio',
  },
  {
    id: '6',
    title: 'Cybersecurity & Application Security',
    date: '2025-12-28',
    time: '8:00 AM - 5:00 PM',
    image: ImagePath.cloud,
    description: 'Comprehensive training on application security, penetration testing, and cybersecurity best practices. Essential for developers and security professionals.',
    speakers: [featuredSpeakers[5]],
    location: {
      venue: 'Security Training Center',
      address: '987 Secure Plaza',
      city: 'Denver, CO',
      coordinates: { lat: 39.7392, lng: -104.9903 },
    },
    category: 'Security',
    tags: ['Cybersecurity', 'AppSec', 'Penetration Testing', 'Security'],
    price: {
      amount: 399,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 80,
    registeredCount: 67,
    status: 'upcoming',
    organizer: 'SecureNet Corp',
  },
];

export const pastEvents: Event[] = [
  {
    id: 'past-1',
    title: 'React Advanced Patterns Workshop',
    date: '2025-11-10',
    time: '9:00 AM - 4:00 PM',
    image: ImagePath.react,
    description: 'Advanced React patterns and performance optimization techniques for senior developers.',
    speakers: [featuredSpeakers[0]],
    location: {
      venue: 'Downtown Tech Center',
      address: '456 Innovation Blvd',
      city: 'San Francisco, CA',
    },
    category: 'Mobile Development',
    tags: ['React', 'Advanced', 'Performance', 'Patterns'],
    price: {
      amount: 279,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 45,
    registeredCount: 45,
    status: 'completed',
    organizer: 'TechCorp Solutions',
  },
  {
    id: 'past-2',
    title: 'Machine Learning Fundamentals Bootcamp',
    date: '2025-11-05',
    time: '10:00 AM - 5:00 PM',
    image: ImagePath.ml,
    description: 'Comprehensive introduction to machine learning concepts and practical applications.',
    speakers: [featuredSpeakers[1]],
    location: {
      venue: 'University Conference Hall',
      address: '123 University Ave',
      city: 'Stanford, CA',
    },
    category: 'Artificial Intelligence',
    tags: ['ML', 'Fundamentals', 'Bootcamp', 'Hands-on'],
    price: {
      amount: 149,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 200,
    registeredCount: 187,
    status: 'completed',
    organizer: 'InnovateAI Labs',
  },
  {
    id: 'past-3',
    title: 'AWS Architecture Best Practices',
    date: '2025-10-28',
    time: '9:00 AM - 3:00 PM',
    image: ImagePath.cloud,
    description: 'Learn AWS architecture patterns and best practices for scalable applications.',
    speakers: [featuredSpeakers[2]],
    location: {
      venue: 'AWS Training Center',
      address: '789 Cloud Street',
      city: 'Seattle, WA',
    },
    category: 'Cloud Computing',
    tags: ['AWS', 'Architecture', 'Scalability', 'Best Practices'],
    price: {
      amount: 199,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 100,
    registeredCount: 95,
    status: 'completed',
    organizer: 'CloudFirst Systems',
  },
  {
    id: 'past-4',
    title: 'Node.js Microservices Workshop',
    date: '2025-10-20',
    time: '1:00 PM - 6:00 PM',
    image: ImagePath.react,
    description: 'Building microservices with Node.js, Docker, and Kubernetes.',
    speakers: [featuredSpeakers[3]],
    location: {
      venue: 'DevOps Center',
      address: '321 Microservice Lane',
      city: 'Austin, TX',
    },
    category: 'Full-Stack Development',
    tags: ['Node.js', 'Microservices', 'Docker', 'Kubernetes'],
    price: {
      amount: 229,
      currency: 'USD',
      type: 'paid',
    },
    capacity: 60,
    registeredCount: 58,
    status: 'completed',
    organizer: 'DevTools Inc',
  },
];

export const allSpeakers: Speaker[] = [...featuredSpeakers];

// Utility functions for data manipulation and filtering
export const getEventById = (id: string): Event | undefined => {
  return [...upcomingEvents, ...pastEvents].find(event => event.id === id);
};

export const getSpeakerById = (id: string): Speaker | undefined => {
  return allSpeakers.find(speaker => speaker.id === id);
};

export const getEventsByCategory = (category: string): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event =>
    event.category.toLowerCase() === category.toLowerCase()
  );
};

export const getEventsByStatus = (status: Event['status']): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event => event.status === status);
};

export const getUpcomingEvents = (): Event[] => {
  const now = new Date();
  return upcomingEvents.filter(event => new Date(event.date) >= now);
};

export const getPastEvents = (): Event[] => {
  const now = new Date();
  return [...upcomingEvents, ...pastEvents].filter(event => new Date(event.date) < now);
};

export const getEventsByPriceRange = (min: number, max: number): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event =>
    event.price.amount >= min && event.price.amount <= max
  );
};

export const getFreeEvents = (): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event => event.price.type === 'free');
};

export const getPaidEvents = (): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event => event.price.type === 'paid');
};

export const getSpeakersByTopic = (topic: string): Speaker[] => {
  return allSpeakers.filter(speaker =>
    speaker.topics?.some(speakerTopic =>
      speakerTopic.toLowerCase().includes(topic.toLowerCase())
    )
  );
};

export const getEventsBySpeaker = (speakerId: string): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event =>
    event.speakers.some(speaker => speaker.id === speakerId)
  );
};

export const getScheduleByEventId = (eventId: string): ScheduleItem[] => {
  return eventSchedules[eventId] || [];
};

export const searchEvents = (query: string): Event[] => {
  const lowercaseQuery = query.toLowerCase();
  return [...upcomingEvents, ...pastEvents].filter(event =>
    event.title.toLowerCase().includes(lowercaseQuery) ||
    (event.description && event.description.toLowerCase().includes(lowercaseQuery)) ||
    event.category.toLowerCase().includes(lowercaseQuery) ||
    event.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    event.location.city.toLowerCase().includes(lowercaseQuery) ||
    event.speakers.some(speaker =>
      speaker.name.toLowerCase().includes(lowercaseQuery)
    )
  );
};

export const searchSpeakers = (query: string): Speaker[] => {
  const lowercaseQuery = query.toLowerCase();
  return allSpeakers.filter(speaker =>
    speaker.name.toLowerCase().includes(lowercaseQuery) ||
    speaker.title.toLowerCase().includes(lowercaseQuery) ||
    speaker.bio.toLowerCase().includes(lowercaseQuery) ||
    speaker.company?.toLowerCase().includes(lowercaseQuery) ||
    speaker.topics?.some(topic => topic.toLowerCase().includes(lowercaseQuery))
  );
};

export const getPopularEvents = (limit: number = 5): Event[] => {
  return [...upcomingEvents, ...pastEvents]
    .sort((a, b) => b.registeredCount - a.registeredCount)
    .slice(0, limit);
};

export const getEventsNearCapacity = (threshold: number = 0.8): Event[] => {
  return [...upcomingEvents, ...pastEvents].filter(event =>
    event.registeredCount / event.capacity >= threshold
  );
};

export const getEventCategories = (): string[] => {
  const categories = [...upcomingEvents, ...pastEvents].map(event => event.category);
  return Array.from(new Set(categories));
};

export const getAllEventTags = (): string[] => {
  const tags = [...upcomingEvents, ...pastEvents].flatMap(event => event.tags);
  return Array.from(new Set(tags));
};

export const currentUser: User = {
  id: '1',
  name: 'Alex Johnson',
  title: 'Senior Software Developer',
  image: ImagePath.sarah,
  events: [upcomingEvents[0], upcomingEvents[3]],
  email: 'alex.johnson@email.com',
  phone: '+1-555-0123',
  company: 'TechStart Inc.',
  bio: 'Passionate software developer with 8 years of experience in web and mobile development. Love exploring new technologies and contributing to open source projects.',
  interests: ['React', 'TypeScript', 'AI/ML', 'Cloud Computing', 'Open Source'],
  registrationDate: '2025-01-15',
  preferences: {
    notifications: true,
    emailUpdates: true,
    theme: 'auto',
  },
};
