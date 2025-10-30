import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Cart = () => {
  const { state, updateQuantity, removeItem, clearCart } = useCart();
  const { toast } = useToast();

  const handleUpdateQuantity = (id: string, size: string | undefined, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id, size);
      toast({
        title: "Producto eliminado",
        description: "El producto fue eliminado del carrito.",
      });
    } else {
      updateQuantity(id, size, newQuantity);
    }
  };

  const handleRemoveItem = (id: string, size: string | undefined) => {
    removeItem(id, size);
    toast({
      title: "Producto eliminado",
      description: "El producto fue eliminado del carrito.",
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "Carrito vaciado",
      description: "Todos los productos fueron eliminados del carrito.",
    });
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
            <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío</h1>
            <p className="text-muted-foreground mb-8">
              Agrega algunos productos a tu carrito para seguir comprando.
            </p>
            <Link to="/">
              <Button size="lg" className="w-full">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Continuar Comprando
              </Button>
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Tu Carrito</h1>
          <Button
            variant="outline"
            onClick={handleClearCart}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Vaciar Carrito
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <Card key={`${item.id}-${item.size}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.size && `Talla: ${item.size}`}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-accent font-bold">
                          MXN$ {item.price.toFixed(2)}
                        </span>
                        <span className="text-muted-foreground text-sm line-through">
                          MXN$ {item.originalPrice.toFixed(2)}
                        </span>
                        <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                          {item.discount}% OFF
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          handleUpdateQuantity(item.id, item.size, item.quantity - 1)
                        }
                      >
                        <Minus className="h-4 w-4" />
                      </Button>

                      <span className="text-xl font-medium w-8 text-center">
                        {item.quantity}
                      </span>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          handleUpdateQuantity(item.id, item.size, item.quantity + 1)
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveItem(item.id, item.size)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-end mt-4 pt-4 border-t">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Subtotal ({item.quantity} {item.quantity === 1 ? 'artículo' : 'artículos'}):
                      </p>
                      <p className="text-xl font-bold">
                        MXN$ {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Resumen del Pedido</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({state.totalItems} {state.totalItems === 1 ? 'artículo' : 'artículos'})</span>
                    <span>MXN$ {state.totalPrice.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Envío</span>
                    <span className="text-green-600 font-medium">
                      {state.totalPrice >= 799 ? 'Gratis' : 'MXN$ 99.00'}
                    </span>
                  </div>

                  {state.totalPrice < 799 && (
                    <div className="text-sm text-muted-foreground">
                      Agrega MXN$ {(799 - state.totalPrice).toFixed(2)} más para envío gratis
                    </div>
                  )}

                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-accent">
                        MXN$ {(state.totalPrice + (state.totalPrice >= 799 ? 0 : 99)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

          <Link to="/checkout" className="w-full">
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-md text-lg transition duration-300">
              Finalizar Compra
            </Button>
          </Link>

                <Link to="/">
                  <Button variant="outline" className="w-full">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continuar Comprando
                  </Button>
                </Link>

                {/* Shipping Benefits */}
                <div className="mt-6 pt-6 border-t space-y-3">
                  <div className="text-sm">
                    <h4 className="font-semibold mb-2">Beneficios del Envío Gratis:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Entrega en 2-3 días hábiles</li>
                      <li>• Seguimiento en tiempo real</li>
                      <li>• Sin costo adicional</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;