import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import type {
  ProductsQuery,
  OrdersQuery,
  AddToCartRequest,
  UpdateCartItemRequest,
  CreatePartialOrderRequest,
} from '@/lib/types';

export const useProducts = (query: ProductsQuery = {}) => {
  return useQuery({
    queryKey: ['products', query],
    queryFn: () => apiClient.getProducts(query),
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await apiClient.getCategories();
      if (response.success) {
        return response.data;
      }
      throw new Error('Failed to fetch categories');
    },
  });
};

export const useCart = () => {
  return useQuery({
    queryKey: ['cart'],
    queryFn: () => apiClient.getCart(),
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddToCartRequest) => apiClient.addToCart(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: number; data: UpdateCartItemRequest }) =>
      apiClient.updateCartItem(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useRemoveFromCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: number) => apiClient.removeFromCart(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useClearCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => apiClient.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useOrders = (query: OrdersQuery = {}) => {
  return useQuery({
    queryKey: ['orders', query],
    queryFn: () => apiClient.getOrders(query),
  });
};

export const useOrder = (id: number) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const response = await apiClient.getOrder(id);
      if (response.success) {
        return response.data;
      }
      throw new Error('Failed to fetch order');
    },
    enabled: !!id,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await apiClient.createOrder();
      if (response.success) {
        return response.data.order;
      }
      throw new Error('Failed to create order');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

export const useCreatePartialOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreatePartialOrderRequest) => {
      const response = await apiClient.createPartialOrder(data);
      if (response.success) {
        return response.data.order;
      }
      throw new Error('Failed to create partial order');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};
