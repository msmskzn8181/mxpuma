import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, ShoppingCart, Eye, User, MapPin, Gift, Package, CheckCircle2, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 22, minutes: 28, seconds: 11 });
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!product) {
    return <div>Producto no encontrado</div>;
  }

  const recentOrders = [
    { name: "Isa***ing", order: "202***298", quantity: 8, location: "Zacatecas, México", time: "41 Hace minuto" },
    { name: "Bar***ick", order: "202***797", quantity: 1, location: "Zacatecas, México", time: "41 Hace minuto" },
    { name: "Sel***ham", order: "202***551", quantity: 1, location: "Zacatecas, México", time: "41 Hace minuto" },
    { name: "Eth***aul", order: "202***649", quantity: 1, location: "Zacatecas, México", time: "41 Hace minuto" },
    { name: "Eno***cca", order: "202***998", quantity: 1, location: "Zacatecas, México", time: "41 Hace minuto" },
    { name: "Qui***ott", order: "202***851", quantity: 1, location: "Zacatecas, México", time: "41 Hace minuto" },
  ];

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Selecciona una talla",
        description: "Por favor selecciona una talla antes de añadir al carrito.",
        variant: "destructive",
      });
      return;
    }

    setIsAddingToCart(true);

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      discount: product.discount,
      image: product.image,
      size: selectedSize,
      quantity: quantity,
    });

    toast({
      title: "¡Producto añadido!",
      description: `${product.name} ha sido añadido a tu carrito.`,
    });

    setTimeout(() => setIsAddingToCart(false), 1000);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      toast({
        title: "Selecciona una talla",
        description: "Por favor selecciona una talla antes de comprar.",
        variant: "destructive",
      });
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      discount: product.discount,
      image: product.image,
      size: selectedSize,
      quantity: quantity,
    });

    // Here you would typically redirect to checkout
    toast({
      title: "Redirigiendo al checkout",
      description: "Serás redirigido al proceso de pago.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={() => {}} />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-card rounded-lg overflow-hidden">
              <img src={product.images?.[selectedImage] || product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square bg-card rounded-lg overflow-hidden border-2 ${
                    selectedImage === idx ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Timer */}
            <div className="bg-primary text-primary-foreground p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                <span className="font-medium">Date prisa! La oferta termina en</span>
              </div>
              <div className="flex gap-2">
                <div className="bg-primary-foreground text-primary px-3 py-1 rounded">
                  <div className="text-accent font-bold text-lg">{timeLeft.hours}</div>
                  <div className="text-xs">hrs</div>
                </div>
                <div className="bg-primary-foreground text-primary px-3 py-1 rounded">
                  <div className="text-accent font-bold text-lg">{timeLeft.minutes}</div>
                  <div className="text-xs">mins</div>
                </div>
                <div className="bg-primary-foreground text-primary px-3 py-1 rounded">
                  <div className="text-accent font-bold text-lg">{timeLeft.seconds}</div>
                  <div className="text-xs">secs</div>
                </div>
              </div>
            </div>

            <h1 className="text-3xl font-bold">{product.name}</h1>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-accent">MXN$ {product.price.toFixed(2)}</span>
              <span className="text-xl text-muted-foreground line-through">MXN$ {product.originalPrice.toFixed(2)}</span>
            </div>

            {/* Social Proof */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <span>34 personas están viendo esto ahora mismo</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>
                  F*****o en <MapPin className="inline h-3 w-3" />
                  Zacatecas, México compró esto (41 Hace minutos)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                <span>848 personas han comprado esto en 7 días</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span>sólo queda {product.stock} en stock</span>
              </div>
            </div>

            {/* Bulk Discount */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                <span>
                  Compre <span className="font-bold text-accent">MXN$ 799.00</span> y obtenga{" "}
                  <span className="font-bold text-accent">MXN$ 50.00</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                <span>
                  Compre <span className="font-bold text-accent">MXN$ 1099.00</span> y obtenga{" "}
                  <span className="font-bold text-accent">MXN$ 100.00</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                <span>
                  Compre <span className="font-bold text-accent">MXN$ 1599.00</span> y obtenga{" "}
                  <span className="font-bold text-accent">MXN$ 200.00</span>
                </span>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-medium mb-3">Talla</h3>
              <div className="grid grid-cols-8 gap-2">
                {product.sizes?.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSize(size)}
                    className="w-full"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-medium mb-3">Cantidad</h3>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-medium w-12 text-center">{quantity}</span>
                <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={isAddingToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {isAddingToCart ? 'Añadiendo...' : 'AÑADIR AL CARRITO'}
              </Button>
              <Button
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleBuyNow}
              >
                COMPRAR AHORA
              </Button>
            </div>

            {/* Recent Orders */}
            <div>
              <h3 className="font-medium mb-3">Pedidos recientes</h3>
              <p className="text-sm text-muted-foreground mb-3">2025-09-30 - 2025-10-29</p>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-3">Nombre</th>
                          <th className="text-left p-3">Pida</th>
                          <th className="text-left p-3">Cantidad</th>
                          <th className="text-left p-3">Fecha</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order, idx) => (
                          <tr key={idx} className="border-b">
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                {order.name}
                              </div>
                            </td>
                            <td className="p-3">{order.order}</td>
                            <td className="p-3">{order.quantity}</td>
                            <td className="p-3">{order.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trust Badges */}
            <div className="border-2 border-green-500 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="font-semibold">Tienda de confi</span>
              </div>
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="text-center">
                  <div className="font-bold">99%</div>
                  <div className="text-muted-foreground">Issue-Free</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">Seguridad</div>
                  <div className="text-muted-foreground">Verificación completa</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">$10K</div>
                  <div className="text-muted-foreground">Protección de identidad</div>
                </div>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-3">GUARANTEED SAFE CHECKOUT</h4>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/paypal.svg" alt="PayPal" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/visa.svg" alt="Visa" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/mastercard.svg" alt="Mastercard" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/amex.svg" alt="American Express" className="h-6" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/diners.svg" alt="Diners Club" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/jcb.svg" alt="JCB" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/discover.svg" alt="Discover" className="h-6" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <Shield className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white p-2 rounded flex items-center justify-center text-xs font-semibold">
                    100%
                    <br />
                    Satisfaction
                    <br />
                    Guarantee
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <Package className="h-6 w-6" />
                    <div className="text-xs ml-1">
                      FAST
                      <br />
                      SHIPPING
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/mcafee.svg" alt="McAfee" className="h-8" />
                  </div>
                  <div className="bg-white p-2 rounded flex items-center justify-center">
                    <img src="/norton.svg" alt="Norton" className="h-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
