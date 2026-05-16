export type Category = 'All' | 'Facial' | 'Massage' | 'Nails' | 'Hair';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: Category;
  image: string;
}

export interface CartItem extends Service {
  quantity: number;
}

export interface BookingDetails {
  items: CartItem[];
  date: string;
  time: string;
  total: number;
}
