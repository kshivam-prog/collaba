
import { User, MarketplaceItem, SkillListing, CollabPost } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'arivera@stanford.edu',
  university: 'Stanford University',
  branch: 'Computer Science',
  year: 3,
  isVerified: true,
  avatar: '',
  trustScore: 4.8,
  points: 450,
  role: 'student',
  soldItemIds: ['m1'],
  purchasedItemIds: []
};

export const MOCK_MARKET_ITEMS: MarketplaceItem[] = [
  {
    id: 'm1',
    sellerId: 'u1',
    sellerName: 'Alex Rivera',
    title: 'Introduction to Algorithms (CLRS)',
    description: 'Lightly used, no highlights. Perfect for CS101. Giving it away to help a junior!',
    pointsValue: 50,
    category: 'Textbooks',
    imageUrl: 'https://picsum.photos/seed/book1/400/300',
    createdAt: '2023-10-25',
    comments: []
  },
  {
    id: 'm2',
    sellerId: 'u2',
    sellerName: 'Emily Chen',
    title: 'Scientific Calculator',
    description: 'Casio fx-991EX. Works perfectly. No longer need it after graduation.',
    pointsValue: 30,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/calc/400/300',
    createdAt: '2023-10-24',
    comments: []
  }
];

export const MOCK_SKILLS: SkillListing[] = [
  {
    id: 's1',
    userId: 'u1',
    skill: 'React & TypeScript',
    type: 'teaching',
    description: 'Can help you build your first web app.',
    tags: ['Coding', 'Web Dev']
  }
];

export const MOCK_COLLABS: CollabPost[] = [
  {
    id: 'c1',
    authorId: 'u2',
    authorName: 'Jordan Smith',
    authorAvatar: 'https://picsum.photos/seed/jordan/100',
    title: 'Campus Sustainability App',
    description: 'Looking for a UI/UX designer and a backend dev to build a waste tracking app for our university.',
    neededSkills: ['Figma', 'Node.js', 'Python'],
    teamSize: 4,
    currentTeamSize: 1,
    createdAt: '2023-10-25',
    memberIds: ['u2']
  }
];
