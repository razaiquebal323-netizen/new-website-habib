/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FragranceNote {
  name: string;
  description: string;
  icon: string; // Dynamic icon reference or note type
}

export interface PerfumeBottleSize {
  size: string; // e.g., "50 ml", "100 ml"
  price: number; // e.g., 120, 190
  availability: "In Stock" | "Low Stock" | "Pre-Order";
}

export interface FragranceProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  category: string;
  rating: number;
  tags: string[];
  image: string;
  topNotes: FragranceNote[];
  heartNotes: FragranceNote[];
  baseNotes: FragranceNote[];
  sizes: PerfumeBottleSize[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  avatarLetter: string;
  verified: boolean;
}

export interface OrderInput {
  fullName: string;
  email: string;
  address: string;
  selectedSize: string;
  quantity: number;
  notes?: string;
  giftWrapping: boolean;
}
