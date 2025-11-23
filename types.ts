export interface Attraction {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: 'sightseeing' | 'food' | 'nature' | 'shopping';
  location: string;
  // New fields
  openingHours: string;
  suggestedDuration: string;
  access: string;
}

export interface FoodSpot {
  id: string;
  name: string; // Dish name
  description: string;
  imageUrl: string;
  recommendedRestaurants: {
    name: string;
    specialty: string;
    priceRange: string;
    hours: string;
    location: string;
  }[];
}

export interface TransportItem {
  id: string;
  title: string;
  description: string;
  icon: any; // Lucide icon
  details: {
    label: string;
    value: string;
  }[];
  tips?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  groundingMetadata?: GroundingMetadata;
}

export interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    }[];
  };
}

export interface ItineraryRequest {
  days: number;
  interests: string[];
  travelers: string;
}

export enum ViewState {
  HOME = 'HOME',
  ATTRACTIONS = 'ATTRACTIONS',
  FOOD = 'FOOD',
  TRANSPORT = 'TRANSPORT',
  ITINERARY = 'ITINERARY',
  CHAT = 'CHAT',
}