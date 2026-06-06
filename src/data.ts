/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FragranceProduct, Testimonial } from "./types";

export const SIGNATURE_FRAGRANCE: FragranceProduct = {
  id: "oud-imperial",
  name: "Oud Imperial",
  tagline: "Elegance Captured in a Bottle",
  description: "A deeply seductive, majestic composition wrapping resinous royal agarwood in shimmering waves of saffron, fresh Italian bergamot, and precious ambers.",
  story: "Born from the legacy of royal perfumery, Oud Imperial is a sensory bridge between East and West. Every drop is curated with carefully distilled rare Indian agarwood, absolute Damask rose from the valleys of Taif, and warm organic ambergris. It is designed for those who appreciate mystery, power, and timeless pedigree.",
  category: "Royalty Oud / Oriental Woods",
  rating: 4.9,
  tags: ["Oud", "Intense", "Warm Spicy", "Sufistic Luxe"],
  image: "/src/assets/images/shah_habib_hero_1780753837557.png", // Hero generated asset
  topNotes: [
    {
      name: "Saffron",
      description: "Harvested by hand, adding a rich, warm, slightly leathered spice profile.",
      icon: "Sparkles"
    },
    {
      name: "Bergamot",
      description: "Sun-soaked Italian bergamot provides a radiant, citrusy brilliance to the initial opening.",
      icon: "Sun"
    }
  ],
  heartNotes: [
    {
      name: "Damask Rose",
      description: "Petals distilled at dawn, yielding a deep, romantic, honeyed floral heart.",
      icon: "Flower"
    },
    {
      name: "Warm Amber",
      description: "A golden resiny embrace that binds the florals with luxurious texture.",
      icon: "Flame"
    }
  ],
  baseNotes: [
    {
      name: "Agarwood (Oud)",
      description: "The crown jewel of perfumery—precious, complex, deeply woody, and dark.",
      icon: "Trees"
    },
    {
      name: "Sandalwood",
      description: "Creamy, smooth, and grounding Mysore sandalwood that lingers for decades.",
      icon: "Heart"
    },
    {
      name: "White Musk",
      description: "A soft, velvet, high-tenacity skin-like anchor that holds the entire symphony.",
      icon: "Sparkles"
    }
  ],
  sizes: [
    { size: "50 ml", price: 120, availability: "In Stock" },
    { size: "100 ml", price: 190, availability: "Low Stock" }
  ]
};

export const LUXURY_COLLECTION: FragranceProduct[] = [
  SIGNATURE_FRAGRANCE,
  {
    id: "saffron-gold",
    name: "Saffron Gold",
    tagline: "The Shimmer of Solar Saffron",
    description: "A radiant and metallic composition featuring luxurious saffron, golden jasmine, and fresh ginger on a base of cashmere woods.",
    story: "Created to evoke the breathtaking beauty of desert sunrises, Saffron Gold balances spices with crystalline modern musk.",
    category: "Warm Spice / Solar Floral",
    rating: 4.8,
    tags: ["Solar", "Spicy Sweet", "Sophisticated"],
    image: "/src/assets/images/shah_habib_collection_1780753868217.png", // Collection asset
    topNotes: [
      { name: "Saffron", description: "Vibrant leather-tinged gold spice.", icon: "Sparkles" },
      { name: "Ginger", description: "Sharp, energizing, and zesty.", icon: "Sun" }
    ],
    heartNotes: [
      { name: "Golden Jasmine", description: "A starry, petal-soft sensuality.", icon: "Flower" },
      { name: "Patchouli", description: "Earthy depth with a sweet, minty herbaceous undertone.", icon: "Trees" }
    ],
    baseNotes: [
      { name: "Cashmere Woods", description: "Velvety, smooth, and hugging.", icon: "Flame" },
      { name: "Vanilla absolute", description: "Sweet, balsamic, rich warmth.", icon: "Heart" }
    ],
    sizes: [
      { size: "50 ml", price: 110, availability: "In Stock" },
      { size: "100 ml", price: 175, availability: "In Stock" }
    ]
  },
  {
    id: "musk-gazelle",
    name: "Musk Gazelle",
    tagline: "The Sovereign Air of Velvet Musk",
    description: "An elegant, powdery pure white musk that acts as an olfactory shield, layered over soft florals and cedarwood forests.",
    story: "Designed for effortless daytime luxury, Musk Gazelle is a clean, crisp, skin-scent that evolves uniquely on every pulse point.",
    category: "Fresh powdery / Clean Woody",
    rating: 4.9,
    tags: ["Powdery", "Fresh Luxe", "Sillage King"],
    image: "/src/assets/images/shah_habib_ingredients_1780753853551.png", // Ingredients asset
    topNotes: [
      { name: "White Lily", description: "A powdery, dewy floral signature.", icon: "Flower" },
      { name: "Bergamot", description: "Crisp and tingling Mediterranean morning breeze.", icon: "Sun" }
    ],
    heartNotes: [
      { name: "Orris Root", description: "Exotic butteriness, earthy violet nuances.", icon: "Flame" },
      { name: "Bulgarian Rose", description: "Intense clean rose petal petals.", icon: "Sparkles" }
    ],
    baseNotes: [
      { name: "Sovereign Musk", description: "An expansive, majestic and soft cloud.", icon: "Heart" },
      { name: "Cedarwood", description: "Dry, clean pencil-shaving woodiness.", icon: "Trees" }
    ],
    sizes: [
      { size: "50 ml", price: 115, availability: "In Stock" },
      { size: "100 ml", price: 180, availability: "Pre-Order" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Siddiq Al-Kamil",
    location: "Dubai, UAE — Aviation Executive",
    quote: "Oud Imperial is an absolute masterpiece. The opening saffron is mesmerizing, but the dry-down to that complex, aged agarwood is what sets it apart. I receive compliments in every boardroom.",
    rating: 5,
    avatarLetter: "S",
    verified: true
  },
  {
    id: "review-2",
    name: "Victoria Vane",
    location: "London, UK — Scent Journalist",
    quote: "Shah Habib has succeeded in capturing the true romance of oriental perfumery without the usual heaviness. It's clean, rich, incredibly long-lasting, and projects with profound elegance.",
    rating: 5,
    avatarLetter: "V",
    verified: true
  },
  {
    id: "review-3",
    name: "Habib Al-Farsi",
    location: "Tehran, Iran — Perfume Historian",
    quote: "As someone who collects vintage attars and rare distillations, I am blown away by the quality of Agarwood used in their base notes. This is high haute-parfumerie at its finest.",
    rating: 5,
    avatarLetter: "H",
    verified: true
  },
  {
    id: "review-4",
    name: "Serena Thorne",
    location: "Paris, France — Luxury Event Director",
    quote: "Purchased the 100ml bottle and the presentation itself is breathtaking. The heavy glass bottle is a sculpture, and the scent itself is the scent of luxury. It lingers on linen for days.",
    rating: 5,
    avatarLetter: "T",
    verified: true
  },
  {
    id: "review-5",
    name: "Aisha Al-Ghais",
    location: "Riyadh, Saudi Arabia — Interior Designer",
    quote: "Saffron Gold is my signature scent. It feels warm like sand in the late afternoon, with a radiant sunshine aura. The service from Shah Habib was also impeccably quick.",
    rating: 5,
    avatarLetter: "A",
    verified: true
  }
];
