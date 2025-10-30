import { Menu, Search, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Input } from "./ui/input";
import React, { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export function Header({ onSearch }: { onSearch: (query: string) => void }) {
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setShowSearchInput(false);
      setSearchQuery("");
    }
  };
  const { state } = useCart();
  const { user, logout } = useAuth();

  return (
    <>
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm">
        GO WILD | ENVÍOS GRATIS a partir de $799 MXN
      </div>
      <header className="bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src="/puma123.png" alt="PUMA" className="h-[8rem] w-auto" />
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6 text-sm">
              <Link to="/nuevos" className="hover:text-muted-foreground transition-colors">
                Nuevos
              </Link>
              <Link to="/mujeres" className="hover:text-muted-foreground transition-colors">
                Mujeres
              </Link>
              <Link to="/hombres" className="hover:text-muted-foreground transition-colors">
                Hombres
              </Link>
              <Link to="/ninos" className="hover:text-muted-foreground transition-colors">
                Niños |
              </Link>
              <Link to="/deportes" className="hover:text-muted-foreground transition-colors">
                Deportes
              </Link>
              <Link to="/colecciones" className="hover:text-muted-foreground transition-colors">
                Colecciones
              </Link>
              <Link to="/rebajas" className="text-accent hover:text-accent/80 transition-colors font-semibold">
                Rebajas
              </Link>
              <Link to="/descuento" className="text-accent hover:text-accent/80 transition-colors font-semibold">
                80% Descuento
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              {showSearchInput && (
                <Input
                  type="text"
                  placeholder="Buscar tenis..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  className="w-48 text-black"
                />
              )}
              <Search className="cursor-pointer" onClick={() => setShowSearchInput(!showSearchInput)} />
              <Link to="/carrito">
                <ShoppingCart />
              </Link>
              {user ? (
                <Button variant="ghost" onClick={logout}>
                  Cerrar Sesión
                </Button>
              ) : (
                <Link to="/auth">
                  <Button variant="ghost">Iniciar Sesión</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
