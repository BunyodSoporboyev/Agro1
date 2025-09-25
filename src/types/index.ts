export interface User {
  id: string;
  email: string;
  name: string;
  role: 'farmer' | 'admin';
  phone?: string;
  location?: string;
}

export interface CropData {
  id: string;
  cropName: string;
  variety: string;
  plantingDate: string;
  expectedHarvest: string;
  area: number;
  soilType: string;
  growthStage: string;
  healthStatus: 'excellent' | 'good' | 'average' | 'poor';
  notes?: string;
  farmerId: string;
}

export interface MarketOffer {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  cropType: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  currency: string;
  quality: string;
  harvestDate: string;
  location: string;
  description?: string;
  images?: string[];
  status: 'active' | 'sold' | 'expired';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  language: 'uz' | 'ru' | 'en';
}

export interface Payment {
  id: string;
  farmerId: string;
  amount: number;
  currency: string;
  purpose: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: 'click' | 'cash';
  createdAt: string;
}

export type Language = 'uz' | 'ru' | 'en';