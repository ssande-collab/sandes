export enum UserType {
  BASIC = 'Básico',
  PREMIUM = 'Premium'
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  type: UserType;
  reputation: number; // 0-5
  bio: string;
  verified: boolean;
  reviews: Review[];
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  image: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  sqMeters: number;
  hostId: string;
  hostName: string;
  hostAvatar: string;
  hostReputation: number;
  tags: string[];
}

export type ViewState = 'HOME' | 'PREMIUM' | 'PROFILE' | 'LOGIN' | 'LISTING_DETAIL';

export interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  likes: number;
  replies: number;
  isLegal: boolean;
}