import { useState } from 'react'
import type { Product } from '@/lib/types'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { useAddToCart } from '@/hooks/useApi'
import { useAuth } from '@/contexts/AuthContext'
import { ShoppingCart, Plus, Minus } from 'lucide-react'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const { isAuthenticated } = useAuth()
  const addToCartMutation = useAddToCart()

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      return
    }

    try {
      await addToCartMutation.mutateAsync({
        productId: product.id,
        quantity,
      })
      toast.success(`Added ${quantity} ${product.name} to cart`)
      setQuantity(1)
    } catch (error: any) {
      toast.error(error.message || 'Failed to add to cart')
    }
  }

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1))
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold line-clamp-2">
            {product.name}
          </CardTitle>
          <Badge variant="secondary" className="ml-2 flex-shrink-0">
            {product.category.name}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {product.description}
        </p>
        <div className="text-2xl font-bold text-primary">
          ${product.price.toFixed(2)}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <div className="flex items-center justify-between w-full">
          <span className="text-sm font-medium">Quantity:</span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
              className="h-8 w-8"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 text-center h-8"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={incrementQuantity}
              className="h-8 w-8"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <Button
          onClick={handleAddToCart}
          disabled={!isAuthenticated || addToCartMutation.isPending}
          className="w-full"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
        </Button>
        {!isAuthenticated && (
          <p className="text-xs text-muted-foreground text-center">
            Please login to add items to cart
          </p>
        )}
      </CardFooter>
    </Card>
  )
}