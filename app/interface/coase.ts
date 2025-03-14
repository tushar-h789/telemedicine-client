// types/coach.ts
export interface Coach {
    id: string;
    name: string;
    title: string;
    imageUrl: string;
    startingPrice: number;
    maxPrice: number;
    specialty: CoachSpecialty;
    availability?: 'Top Rated' | 'New' | 'Popular';
    location?: string;
    rating?: number;
    reviewCount?: number;
    gender?: 'Male' | 'Female';
  }
  
  export type CoachSpecialty = 
    | 'Life Coach' 
    | 'Financial Coach' 
    | 'Wellness Coach' 
    | 'Nutrition Coach';
  
  export interface CoachFilters {
    location?: string;
    priceRange?: [number, number];
    specialties?: CoachSpecialty[];
    gender?: ('Male' | 'Female')[];
    rating?: 'All' | 'Regular' | 'Top-rated';
    date?: Date;
  }

//   interface CoachFilters {
//     priceRange: [number, number];
//     location?: string;
//     serviceTypes: string[];
//     gender?: 'male' | 'female';
//     rating?: 'all' | 'regular' | 'top-rated';
//   }

import { StaticImageData } from 'next/image';

export interface CoachProps {
  id: string;
  name: string;
  title: string;
  imageUrl: StaticImageData;
  startingPrice: number;
  maxPrice: number;
  specialty:
    | "Life Coach"
    | "Financial Coach"
    | "Wellness Coach"
    | "Nutrition Coach";
  availability?: "Top Rated" | "New" | "Popular";
}
