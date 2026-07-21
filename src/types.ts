/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PrayerTime {
  imsak: string;
  subuh: string;
  syuruk: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

export interface CityLocation {
  id: string;
  name: string;
  province: string;
}

export interface Surah {
  number: number;
  name: string;
  translation: string;
  totalVerses: number;
  type: "Makkiyah" | "Madaniyah";
  audioUrl: string;
  verses: {
    number: number;
    text: string;
    translation: string;
    transliteration: string;
  }[];
}

export interface DailyTracker {
  date: string; // YYYY-MM-DD
  puasa: boolean;
  sholatWajib: {
    subuh: boolean;
    dzuhur: boolean;
    ashar: boolean;
    maghrib: boolean;
    isya: boolean;
  };
  tarawih: boolean;
  sedekah: boolean;
  tadarrus: number; // verses read
}

export interface KhatamTarget {
  targetDays: number;
  versesPerDay: number;
  currentVerse: number;
  startDate: string;
}

export interface ZakatFitrahResult {
  pricePerKg: number;
  amountRice: number; // standard 2.5 kg or 3.5 liters
  familyCount: number;
  totalCash: number;
}

export interface ZakatMaalResult {
  goldPrice: number;
  totalWealth: number;
  nisabValue: number;
  isEligible: boolean;
  totalZakat: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number; // e.g. 15 for 15%
  rating: number;
  reviewCount: number;
  category: "Perlengkapan Ibadah" | "Makanan & Takjil" | "Buku & Media" | "Hampers Lebaran" | "Infaq & Qurban";
  image: string;
  description: string;
  isPromo: boolean;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  shippingMethod: string;
}

export interface DoaItem {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  category: "Harian" | "Ramadhan" | "Sholat" | "Dzikir";
}

export interface KultumItem {
  day: number;
  title: string;
  content: string;
  summary: string;
  author: string;
}
