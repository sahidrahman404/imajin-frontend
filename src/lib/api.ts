import type {
  User,
  Cart,
  Order,
  RegisterRequest,
  LoginRequest,
  AddToCartRequest,
  UpdateCartItemRequest,
  CreatePartialOrderRequest,
  ProductsQuery,
  OrdersQuery,
  ApiResponse,
  ProductsResponse,
  CategoriesResponse,
  OrdersResponse,
} from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include',
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  async register(data: RegisterRequest): Promise<ApiResponse<{ user: User }>> {
    return this.request<ApiResponse<{ user: User }>>('/api/v1/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: LoginRequest): Promise<ApiResponse<{ user: User }>> {
    return this.request<ApiResponse<{ user: User }>>('/api/v1/auth/users/session', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<{ message: string }> {
    return this.request<{ message: string }>('/api/v1/auth/users/session', {
      method: 'DELETE',
    });
  }

  async getProducts(query: ProductsQuery = {}): Promise<ApiResponse<ProductsResponse>> {
    const searchParams = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value));
      }
    });

    const queryString = searchParams.toString();
    const endpoint = `/api/v1/products${queryString ? `?${queryString}` : ''}`;

    return this.request<ApiResponse<ProductsResponse>>(endpoint);
  }

  async getCategories(): Promise<ApiResponse<CategoriesResponse>> {
    return this.request<ApiResponse<CategoriesResponse>>('/api/v1/categories');
  }

  async getCart(): Promise<ApiResponse<{ cart: Cart }>> {
    return this.request<ApiResponse<{ cart: Cart }>>('/api/v1/carts');
  }

  async addToCart(data: AddToCartRequest): Promise<ApiResponse<{ cart: Cart }>> {
    return this.request<ApiResponse<{ cart: Cart }>>('/api/v1/carts/items', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateCartItem(
    productId: number,
    data: UpdateCartItemRequest
  ): Promise<ApiResponse<{ cart: Cart }>> {
    return this.request<ApiResponse<{ cart: Cart }>>(`/api/v1/carts/items/${productId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async removeFromCart(productId: number): Promise<ApiResponse<{ cart: Cart }>> {
    return this.request<ApiResponse<{ cart: Cart }>>(`/api/v1/carts/items/${productId}`, {
      method: 'DELETE',
    });
  }

  async clearCart(): Promise<{ message: string }> {
    return this.request<{ message: string }>('/api/v1/carts', {
      method: 'DELETE',
    });
  }

  async createOrder(): Promise<ApiResponse<{ order: Order }>> {
    return this.request<ApiResponse<{ order: Order }>>('/api/v1/orders', {
      method: 'POST',
    });
  }

  async createPartialOrder(
    data: CreatePartialOrderRequest
  ): Promise<ApiResponse<{ order: Order }>> {
    return this.request<ApiResponse<{ order: Order }>>('/api/v1/orders/partial', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getOrders(query: OrdersQuery = {}): Promise<ApiResponse<OrdersResponse>> {
    const searchParams = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value));
      }
    });

    const queryString = searchParams.toString();
    const endpoint = `/api/v1/orders${queryString ? `?${queryString}` : ''}`;

    return this.request<ApiResponse<OrdersResponse>>(endpoint);
  }

  async getOrder(id: number): Promise<ApiResponse<{ order: Order }>> {
    return this.request<ApiResponse<{ order: Order }>>(`/api/v1/orders/${id}`);
  }
}

export const apiClient = new ApiClient();
export default apiClient;
