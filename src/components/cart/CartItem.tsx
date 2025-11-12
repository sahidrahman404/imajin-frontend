import { useState } from 'react';
import type { CartItem as CartItemType } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useUpdateCartItem, useRemoveFromCart } from '@/hooks/useApi';
import { Minus, Plus, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface CartItemProps {
  item: CartItemType;
  selected?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  showSelection?: boolean;
}

export function CartItem({ item, selected, onSelectionChange, showSelection }: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);
  const updateCartItemMutation = useUpdateCartItem();
  const removeFromCartMutation = useRemoveFromCart();

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return;

    try {
      setQuantity(newQuantity);
      await updateCartItemMutation.mutateAsync({
        productId: item.product.id,
        data: { quantity: newQuantity },
      });
      toast.success('Cart updated');
    } catch (error: any) {
      setQuantity(item.quantity);
      toast.error(error.message || 'Failed to update cart');
    }
  };

  const handleRemove = async () => {
    try {
      await removeFromCartMutation.mutateAsync(item.product.id);
      toast.success('Item removed from cart');
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove item');
    }
  };

  const incrementQuantity = () => {
    handleQuantityChange(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      handleQuantityChange(quantity - 1);
    }
  };

  const isLoading = updateCartItemMutation.isPending || removeFromCartMutation.isPending;

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {showSelection && (
            <input
              type="checkbox"
              checked={selected}
              onChange={(e) => onSelectionChange?.(e.target.checked)}
              className="w-4 h-4 text-primary"
            />
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold truncate pr-2">{item.product.name}</h3>
              <Badge variant="secondary" className="flex-shrink-0">
                ${item.product.price.toFixed(2)}
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {item.product.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1 || isLoading}
                  className="h-8 w-8"
                >
                  <Minus className="h-4 w-4" />
                </Button>

                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => {
                    const newQuantity = parseInt(e.target.value) || 1;
                    if (newQuantity !== quantity) {
                      handleQuantityChange(newQuantity);
                    }
                  }}
                  disabled={isLoading}
                  className="w-16 text-center h-8"
                />

                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  disabled={isLoading}
                  className="h-8 w-8"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="text-right">
                <div className="text-lg font-semibold">${item.subtotal.toFixed(2)}</div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemove}
                  disabled={isLoading}
                  className="text-destructive hover:text-destructive"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remove
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
