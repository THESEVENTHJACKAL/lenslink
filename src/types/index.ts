export type UserRole = "customer" | "photographer" | "admin";

export type BookingStatus =
  | "draft"
  | "request_sent"
  | "awaiting_photographer_response"
  | "more_info_requested"
  | "accepted_awaiting_payment"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "declined"
  | "cancelled"
  | "disputed"
  | "refunded";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  priceAmount: number;
  currency: string;
  pricingType: "fixed" | "from" | "quote_only";
  durationMinutes?: number;
  description: string;
  inclusions: string[];
  deliveryTime?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  eventType: string;
}

export interface PortfolioImage {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface PhotographerProfile {
  id: string;
  slug: string;
  displayName: string;
  location: string;
  serviceArea: string;
  specialties: string[];
  bio: string;
  approach: string;
  experienceYears: number;
  startingPriceAmount?: number;
  currency: string;
  ratingAverage?: number;
  reviewCount: number;
  verified: boolean;
  responseTime: string;
  coverImageUrl: string;
  avatarImageUrl: string;
  portfolio: PortfolioImage[];
  packages: ServicePackage[];
  reviews: Review[];
  faqs: { question: string; answer: string }[];
  availabilityNote: string;
}
