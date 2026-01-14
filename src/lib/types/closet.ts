// Tipos do sistema de closet virtual

export interface ClothingItem {
  id: string;
  userId: string;
  name: string;
  category: ClothingCategory;
  imageUrl: string;
  imageUrlNoBg?: string; // URL da imagem com fundo removido
  color: string;
  fabric?: string;
  season: Season[];
  formality: Formality;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  timesWorn: number;
  lastWornAt?: Date;
}

export enum ClothingCategory {
  TOP = "top", // Camisas, blusas, camisetas
  BOTTOM = "bottom", // Calças, saias, shorts
  DRESS = "dress", // Vestidos, macacões
  OUTERWEAR = "outerwear", // Casacos, jaquetas, blazers
  SHOES = "shoes", // Sapatos, tênis, sandálias
  ACCESSORY = "accessory", // Bolsas, cintos, joias
  UNDERWEAR = "underwear", // Roupas íntimas
}

export enum Season {
  SPRING = "spring",
  SUMMER = "summer",
  FALL = "fall",
  WINTER = "winter",
  ALL_SEASONS = "all_seasons",
}

export enum Formality {
  CASUAL = "casual",
  SMART_CASUAL = "smart_casual",
  BUSINESS = "business",
  FORMAL = "formal",
  SPORT = "sport",
}

export enum Occasion {
  WORK = "work",
  CASUAL = "casual",
  PARTY = "party",
  SPORT = "sport",
  FORMAL = "formal",
  DATE = "date",
  TRAVEL = "travel",
}

export enum Style {
  CASUAL = "casual",
  ELEGANT = "elegant",
  STREET = "street",
  MINIMALIST = "minimalist",
  BOHO = "boho",
  CLASSIC = "classic",
  TRENDY = "trendy",
}

export enum Weather {
  HOT = "hot", // > 25°C
  WARM = "warm", // 20-25°C
  MILD = "mild", // 15-20°C
  COOL = "cool", // 10-15°C
  COLD = "cold", // < 10°C
  RAINY = "rainy",
  SNOWY = "snowy",
}

export interface Look {
  id: string;
  userId: string;
  name?: string;
  items: string[]; // IDs dos ClothingItems
  occasion: Occasion;
  style: Style;
  weather?: Weather;
  rating?: number; // 1-5 estrelas
  liked?: boolean;
  createdAt: Date;
  wornAt?: Date;
  scheduledFor?: Date;
  aiGenerated: boolean;
  aiConfidence?: number; // 0-1
  aiReasoning?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  gender?: "male" | "female" | "non_binary" | "prefer_not_to_say";
  preferredStyles: Style[];
  commonOccasions: Occasion[];
  city?: string;
  country?: string;
  timezone?: string;
  isPremium: boolean;
  createdAt: Date;
}

export interface LookRecommendation {
  look: Look;
  score: number; // 0-100
  reasoning: string;
  weatherMatch: boolean;
  occasionMatch: boolean;
  styleMatch: boolean;
  novelty: number; // 0-1 (quão nova é a combinação)
}

export interface ClosetStats {
  totalItems: number;
  itemsByCategory: Record<ClothingCategory, number>;
  itemsByColor: Record<string, number>;
  mostWornItems: ClothingItem[];
  leastWornItems: ClothingItem[];
  totalLooks: number;
  favoriteStyles: Style[];
  averageOutfitRating: number;
  wardrobeUtilization: number; // 0-100%
}

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weather: Weather;
}
