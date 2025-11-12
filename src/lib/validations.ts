import { z } from 'zod/v3';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const registerSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const addToCartSchema = z.object({
  productId: z.number().positive('Product ID must be positive'),
  quantity: z.number().positive('Quantity must be positive').optional().default(1),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().positive('Quantity must be positive'),
});

export const createPartialOrderSchema = z.object({
  selectedItemIds: z
    .array(z.number().positive('Item ID must be positive'))
    .min(1, 'At least one item must be selected'),
});

export const productsQuerySchema = z.object({
  search: z.string().optional(),
  categoryId: z.number().positive().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  sortBy: z.enum(['newest', 'oldest', 'price_asc', 'price_desc', 'name']).optional(),
  page: z.string().optional(),
  pageSize: z.string().optional(),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type AddToCartForm = z.infer<typeof addToCartSchema>;
export type UpdateCartItemForm = z.infer<typeof updateCartItemSchema>;
export type CreatePartialOrderForm = z.infer<typeof createPartialOrderSchema>;
export type ProductsQueryForm = z.infer<typeof productsQuerySchema>;
