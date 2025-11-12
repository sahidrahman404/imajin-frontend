import { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useCart, useCreateOrder, useCreatePartialOrder } from '@/hooks/useApi';
import { CartItem } from '@/components/cart/CartItem';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Loader2, ArrowLeft, CreditCard, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface CheckoutSearch {
  selectedItems?: string;
}

export const Route = createFileRoute('/checkout')({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch => {
    return {
      selectedItems: typeof search.selectedItems === 'string' ? search.selectedItems : undefined,
    };
  },
  component: CheckoutPage,
});

function CheckoutPage() {
  const { selectedItems } = Route.useSearch();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: cartData, isLoading, error } = useCart();
  const createOrderMutation = useCreateOrder();
  const createPartialOrderMutation = useCreatePartialOrder();
  const navigate = useNavigate();
  const [orderCreated, setOrderCreated] = useState(false);

  const cart = cartData?.success ? cartData.data.cart : null;
  const isPartialCheckout = !!selectedItems;
  const selectedItemIds = selectedItems ? selectedItems.split(',').map(Number) : [];

  const itemsToCheckout =
    cart?.items.filter((item) => !isPartialCheckout || selectedItemIds.includes(item.id)) || [];

  const checkoutTotal = itemsToCheckout.reduce((sum, item) => sum + item.subtotal, 0);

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
            <p className="text-muted-foreground mb-4">You need to be logged in to checkout.</p>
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
            <p className="text-muted-foreground">Loading checkout...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !cart || itemsToCheckout.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate({ to: '/cart' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cart
          </Button>
        </div>

        <Card>
          <CardContent className="p-8 text-center">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">No items to checkout</h2>
            <p className="text-muted-foreground mb-4">
              {error
                ? 'There was an error loading your cart.'
                : 'Your cart is empty or no items were selected.'}
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => navigate({ to: '/cart' })}>View Cart</Button>
              <Button variant="outline" onClick={() => navigate({ to: '/products' })}>
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (orderCreated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
            <h2 className="text-xl font-semibold mb-2">Order Placed Successfully!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            <div className="flex flex-col gap-2">
              <Button onClick={() => navigate({ to: '/orders' })}>View Orders</Button>
              <Button variant="outline" onClick={() => navigate({ to: '/products' })}>
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    try {
      if (isPartialCheckout) {
        await createPartialOrderMutation.mutateAsync({
          selectedItemIds: selectedItemIds,
        });
      } else {
        await createOrderMutation.mutateAsync();
      }

      toast.success('Order placed successfully!');
      setOrderCreated(true);
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    }
  };

  const isProcessing = createOrderMutation.isPending || createPartialOrderMutation.isPending;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate({ to: '/cart' })}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Checkout</h1>
            {isPartialCheckout && (
              <Badge variant="secondary">Partial Checkout ({itemsToCheckout.length} items)</Badge>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {itemsToCheckout.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Demo Mode:</strong> This is a dummy checkout process. No actual payment
                  will be processed.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {itemsToCheckout.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="truncate pr-2">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>${item.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${checkoutTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${checkoutTotal.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                size="lg"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Place Order
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
