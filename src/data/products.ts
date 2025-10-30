import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  images?: string[];
  description?: string;
  sizes?: string[];
  stock?: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "TENIS PUMA SUEDE XL LTH.",
    price: 349.0,
    originalPrice: 1799.0,
    discount: 80,
    image: product1,
    images: [product1, product1, product1, product1],
    description: "Tenis clásicos PUMA Suede con diseño moderno y comodidad excepcional.",
    sizes: ["22", "22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5", "27", "27.5", "28", "28.5", "29", "29.5", "30", "30.5", "31", "31.5", "32"],
    stock: 16,
  },
  {
    id: "2",
    name: "Puma Caven 2.0",
    price: 349.8,
    originalPrice: 1899.0,
    discount: 81,
    image: product2,
    images: [product2, product2, product2],
    description: "Tenis urbanos con estilo deportivo y gran durabilidad.",
    sizes: ["22", "23", "24", "25", "26", "27", "28", "29", "30"],
    stock: 20,
  },
  {
    id: "3",
    name: "TENIS PUMA PALERMO LTH",
    price: 359.0,
    originalPrice: 1699.0,
    discount: 79,
    image: product3,
    images: [product3, product3],
    description: "Estilo retro con suela de goma para mayor tracción.",
    sizes: ["22", "23", "24", "25", "26", "27", "28"],
    stock: 12,
  },
  {
    id: "4",
    name: "Puma Carina Street",
    price: 369.8,
    originalPrice: 1599.0,
    discount: 77,
    image: product4,
    images: [product4, product4, product4],
    description: "Diseño femenino con plataforma para look urbano.",
    sizes: ["22", "23", "24", "25", "26", "27"],
    stock: 8,
  },
  {
    id: "5",
    name: "Chaqueta PUMA Essentials",
    price: 289.0,
    originalPrice: 1599.0,
    discount: 82,
    image: product1,
    images: [product1, product1],
    description: "Chaqueta deportiva con cierre completo y bolsillos laterales.",
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
  },
  {
    id: "6",
    name: "PUMA Smash 3.0 Buck",
    price: 309.0,
    originalPrice: 1890.0,
    discount: 84,
    image: product1,
    images: [product1, product1, product1, product1],
    description: "Tenis clásicos de ante con logo PUMA bordado.",
    sizes: ["22", "23", "24", "25", "26", "27", "28", "29"],
    stock: 16,
  },
  {
    id: "7",
    name: "TENIS PUMA SUEDE CLASSIC",
    price: 399.0,
    originalPrice: 1999.0,
    discount: 80,
    image: product2,
    images: [product2, product2],
    description: "Edición clásica del icónico PUMA Suede.",
    sizes: ["22", "23", "24", "25", "26", "27", "28"],
    stock: 10,
  },
  {
    id: "8",
    name: "Tenis PUMA Mayze Animal",
    price: 319.0,
    originalPrice: 1599.0,
    discount: 80,
    image: product4,
    images: [product4, product4, product4],
    description: "Diseño atrevido con estampado animal y plataforma.",
    sizes: ["22", "23", "24", "25", "26", "27"],
    stock: 7,
  },
];
