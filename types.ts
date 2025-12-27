export enum ViewState {
  HOME = 'HOME',
  VIP = 'VIP',
  CUSTOM = 'CUSTOM',
  SHOP = 'SHOP',
  PROFILE = 'PROFILE',
  LOGIN = 'LOGIN'
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  bananaBalance: number;
  unlockedContentIds: string[]; // IDs of content the user has purchased
  isVip: boolean;
}

export interface ContentItem {
  id: string;
  type: 'image' | 'video';
  thumbnailUrl: string;
  title: string;
  description: string;
  isLocked: boolean;
  price: number; // Cost in Banana Coins
  likes: number;
}

export interface ProductItem {
  id: string;
  name: string;
  priceCNY: number;
  priceBanana: number;
  imageUrl: string;
  category: string;
}

export interface RechargeOption {
  id: string;
  amount: number; // Banana Coins
  priceCNY: number;
  bonus?: number;
}