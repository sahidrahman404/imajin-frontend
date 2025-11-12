import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { ShoppingBag, Package, ShoppingCart, User } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-blue-600">Imajin Marketplace</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover amazing products at great prices. Your one-stop destination for all your shopping needs.
          </p>
          
          {isAuthenticated ? (
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                Welcome back, <span className="font-semibold">{user?.email?.split('@')[0]}</span>!
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate({ to: '/products' })}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate({ to: '/products' })}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Browse Products
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate({ to: '/register' })}
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                <User className="mr-2 h-5 w-5" />
                Create Account
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Package className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>Wide Selection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Browse through thousands of products across multiple categories to find exactly what you need.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <ShoppingCart className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>Easy Shopping</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Add items to your cart, manage quantities, and checkout with just a few clicks.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <User className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>Personalized Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Track your orders, view purchase history, and enjoy a tailored shopping experience.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <Button 
            size="lg" 
            onClick={() => navigate({ to: '/products' })}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Explore Products
          </Button>
        </div>
      </div>
    </div>
  )
}
