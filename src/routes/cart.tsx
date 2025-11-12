import { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useCart, useClearCart } from '@/hooks/useApi';
import { CartItem } from '@/components/cart/CartItem';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, Loader2, ArrowLeft, CreditCard } from 'lucide-react';

export const Route = createFileRoute('/cart')({
  beforeLoad: () => {},
  component: CartPage,
});

function CartPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: cartData, isLoading, error } = useCart();
  const clearCartMutation = useClearCart();
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  const cart = cartData?.success ? cartData.data.cart : null;

  if (authLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Please log in</h2>
            <p className="text-muted-foreground mb-4">
              You need to be logged in to view your cart.
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => navigate({ to: '/login' })}>Log In</Button>
              <Button variant="outline" onClick={() => navigate({ to: '/register' })}>
                Register
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Error loading cart</h2>
            <p className="text-muted-foreground mb-4">
              There was an error loading your cart. Please try again.
            </p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate({ to: '/products' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Button>
        </div>

        <Card>
          <CardContent className="p-8 text-center">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-4">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Button onClick={() => navigate({ to: '/products' })}>Start Shopping</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(new Set(cart.items.map((item) => item.id)));
    } else {
      setSelectedItems(new Set());
    }
  };

  const handleItemSelection = (itemId: number, selected: boolean) => {
    const newSelected = new Set(selectedItems);
    if (selected) {
      newSelected.add(itemId);
    } else {
      newSelected.delete(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleClearCart = async () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCartMutation.mutateAsync();
      } catch (error: any) {}
    }
  };

  const selectedItemsCount = selectedItems.size;
  const hasSelectedItems = selectedItemsCount > 0;
  const allSelected = selectedItemsCount === cart.items.length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate({ to: '/products' })}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Continue Shopping
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Shopping Cart</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-4 h-4 text-primary"
                />
                <span className="text-sm">Select All</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearCart}
                disabled={clearCartMutation.isPending}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Clear Cart
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {cart.items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                selected={selectedItems.has(item.id)}
                onSelectionChange={(selected) => handleItemSelection(item.id, selected)}
                showSelection
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Items ({cart.itemCount})</span>
                <span>${cart.total.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${cart.total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button className="w-full" onClick={() => navigate({ to: '/checkout' })}>
                <CreditCard className="mr-2 h-4 w-4" />
                Checkout All Items
              </Button>

              {hasSelectedItems && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    navigate({
                      to: '/checkout',
                      search: {
                        selectedItems: Array.from(selectedItems).join(','),
                      },
                    })
                  }
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Checkout Selected ({selectedItemsCount})
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
