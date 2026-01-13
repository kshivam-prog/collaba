
export enum AppView {
  LOGIN = 'LOGIN',
  FEED = 'FEED',
  MARKETPLACE = 'MARKETPLACE',
  SKILLS = 'SKILLS',
  COLLAB = 'COLLAB',
  PROFILE = 'PROFILE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  university: string;
  isVerified: boolean;
  avatar: string;
  trustScore: number;
  points: number; // Campus Contribution Points
  role: 'student';
  
  // Student Specific Fields
  enrollment?: string;
  batch?: string;
  program?: string;
  branch?: string;
  year?: number;
  semester?: number;
  isHosteler?: boolean;
  hostelName?: string;
  livingLocation?: string;

  // Track activity
  soldItemIds: string[];
  purchasedItemIds: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'alert';
  read: boolean;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface MarketplaceItem {
  id: string;
  sellerId: string;
  sellerName: string;
  title: string;
  description: string;
  pointsValue: number;
  category: 'Textbooks' | 'Electronics' | 'Furniture' | 'Clothing' | 'Essentials' | 'Other';
  imageUrl: string;
  createdAt: string;
  isClaimed?: boolean;
  comments: Comment[];
}

export interface SkillListing {
  id: string;
  userId: string;
  skill: string;
  type: 'teaching' | 'learning';
  description: string;
  tags: string[];
}

export interface CollabPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  description: string;
  neededSkills: string[];
  teamSize: number;
  currentTeamSize: number;
  createdAt: string;
  memberIds: string[];
}
