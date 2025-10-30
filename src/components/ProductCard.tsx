import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
}

const ProductCard = ({ id, name, price, originalPrice, discount, image }: ProductCardProps) => {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsAdding(true);

    addItem({
      id,
      name,
      price,
      originalPrice,
      discount,
      image,
      quantity: 1,
    });

    // Reset button state after animation
    setTimeout(() => setIsAdding(false), 600);
  };

  return (
    <div className="relative">
      <Link to={`/producto/${id}`}>
        <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-shadow">
          <div className="relative aspect-square bg-card">
            <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground hover:bg-primary">
              {discount}% OFF
            </Badge>
          </div>
          <CardContent className="p-4">
            <h3 className="font-medium text-sm mb-2 line-clamp-2">{name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">MXN$ {price.toFixed(2)}</span>
              <span className="text-muted-foreground text-sm line-through">MXN$ {originalPrice.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        disabled={isAdding}
        className={`absolute bottom-4 left-4 right-4 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 ${isAdding ? 'scale-95 opacity-90' : 'hover:scale-105'}`}
        size="sm"
      >
        <ShoppingCart className="h-4 w-4 mr-2" />
        {isAdding ? 'Añadido!' : 'Añadir al carrito'}
      </Button>
    </div>
  );
};

export default ProductCard;
