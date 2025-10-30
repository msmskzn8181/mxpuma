import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";
import React, { useState } from "react";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={handleSearch} />

      <main className="flex-1">
        {/* Hero Banner */}
        <section 
          className="relative bg-cover bg-center text-white"
          style={{ backgroundImage: `url(${heroBanner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-gray-700/70"></div>
          <div className="container relative mx-auto px-4 py-16 md:py-24">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-8 md:mb-0">
                <div className="flex items-center gap-4 mb-6">
                
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-4">
                  HOT<br />
                  FASHION
                </h1>
              </div>
              <div className="text-center md:text-right">
                <div className="inline-block bg-accent px-8 py-4 rounded-lg transform -rotate-3 mb-4">
                  <span className="text-sm font-semibold">¡ÚLTIMO DÍA!</span>
                </div>
                <div className="text-6xl md:text-8xl font-bold">
                  80<span className="text-4xl align-top">%</span>
                </div>
                <div className="text-2xl md:text-3xl font-semibold mt-2">
                  HASTA<br />
                  DE DESCUENTO
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">PUMA</h2>
            <Link to="/colecciones/puma">
              <Button variant="link" className="text-primary">
                Ver todos →
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Pagination */}
        <section className="container mx-auto px-4 pb-12">
          <div className="flex justify-center items-center gap-2">
            <Button variant="outline" size="icon" disabled>
              ←
            </Button>
            <Button variant="default" size="sm">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              4
            </Button>
            <span className="mx-2">...</span>
            <Button variant="outline" size="sm">
              18
            </Button>
            <Button variant="outline" size="icon">
              →
            </Button>
          </div>
          <div className="text-center mt-8">
            <Link to="/">
              <Button variant="link">← VOLVER</Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
