export interface Sneaker {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes: number[];
  colors: string[];
  description: string;
  features: string[];
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  sneaker: Sneaker;
  size: number;
  color: string;
  quantity: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  date: string;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
}

export type Language = 'en' | 'ru' | 'uz' | 'tr';

export interface Translations {
  [key: string]: {
    en: string;
    ru: string;
    uz: string;
    tr: string;
  };
}