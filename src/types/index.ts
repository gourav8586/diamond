export interface Product {
  id: string;
  name: string;
  description: string;
  carat: number;
  cut: string;
  color: string;
  clarity: string;
  price: number;
  image_url: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
