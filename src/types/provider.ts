export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface Location {
  city: string;
  postcode: string;
}

export interface Provider {
  id: string;
  name: string;
  profilePhoto: string;
  jobTypes: string[];
  shortDescription: string;
  longDescription: string;
  hourlyRate?: number;
  priceRange?: string;
  location: Location;
  tags: string[];
  rating: number;
  reviews: Review[];
  yearsExperience: number;
  verified: boolean;
  availableNow: boolean;
  gallery: string[];
  contactEmail: string;
  phone?: string;
}

export interface SearchFilters {
  jobType: string;
  location: string;
  minRating: number;
  availableNow: boolean;
  sortBy: 'relevance' | 'rating' | 'price';
}
