// Generated types from OpenAPI spec

export interface User {
  id: number;
  email: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: number;
    description: string;
  };
  subtotal: number;
}

export interface Cart {
  id: number;
  createdAt: string;
  updatedAt: string;
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  product: {
    id: number;
    name: string;
    description: string;
  };
  subtotal: number;
}

export interface Order {
  id: number;
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: number | string;
  updatedAt: number | string;
  items: OrderItem[];
}

// API Request/Response types
export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AddToCartRequest {
  productId: number;
  quantity?: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export interface CreatePartialOrderRequest {
  selectedItemIds: number[];
}

export interface ProductsQuery {
  search?: string;
  categoryId?: number;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: 'newest' | 'oldest' | 'price_asc' | 'price_desc' | 'name';
  page?: string;
  pageSize?: string;
}

export interface OrdersQuery {
  page?: string;
  pageSize?: string;
}

// API Response types
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error?: Array<{
    path: string[];
    message: string;
  }>;
  message?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CategoriesResponse {
  categories: Category[];
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
  page: number;
  totalPages: number;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
