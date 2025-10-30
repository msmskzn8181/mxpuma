import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Ayuda */}
          <div>
            <h3 className="font-bold mb-4">AYUDA</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contacto" className="hover:text-muted-foreground transition-colors">
                  Contáctanos
                </Link>
              </li>
              <li>
                <Link to="/metodos-pago" className="hover:text-muted-foreground transition-colors">
                  Métodos de pago
                </Link>
              </li>
              <li>
                <Link to="/envios" className="hover:text-muted-foreground transition-colors">
                  Métodos de pago
                </Link>
              </li>
              <li>
                <Link to="/promociones" className="hover:text-muted-foreground transition-colors">
                  Promociones
                </Link>
              </li>
              <li>
                <Link to="/preguntas-frecuentes" className="hover:text-muted-foreground transition-colors">
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-bold mb-4">SERVICIOS</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/tiendas" className="hover:text-muted-foreground transition-colors">
                  Tiendas
                </Link>
              </li>
              <li>
              <Link to="/politica-privacidad" className="hover:text-muted-foreground transition-colors">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link to="/terminos-condiciones" className="hover:text-muted-foreground transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link to="/cuidado-productos" className="hover:text-muted-foreground transition-colors">
                  Cuidado de los productos
                </Link>
              </li>
              <li>
                <Link to="/guia-tallas" className="hover:text-muted-foreground transition-colors">
                  Guía de tallas
                </Link>
              </li>
              <li>
                <Link to="/programa-afiliados" className="hover:text-muted-foreground transition-colors">
                  Programa de afiliados
                </Link>
              </li>
              <li>
                <Link to="/recomienda-amigo" className="hover:text-muted-foreground transition-colors">
                  Recomienda a un amigo
                </Link>
              </li>
              <li>
                <Link to="/descuento-estudiantes" className="hover:text-muted-foreground transition-colors">
                  Descuento para estudiantes
                </Link>
              </li>
            </ul>
          </div>

          {/* Acerca de PUMA */}
          <div>
            <h3 className="font-bold mb-4">ACERCA DE PUMA</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/go-wild" className="hover:text-muted-foreground transition-colors">
                  GO WILD
                </Link>
              </li>
              <li>
                <Link to="/compania" className="hover:text-muted-foreground transition-colors">
                  Compañía
                </Link>
              </li>
              <li>
                <Link to="/noticias" className="hover:text-muted-foreground transition-colors">
                  Noticias Corporativas
                </Link>
              </li>
              <li>
                <Link to="/empleos" className="hover:text-muted-foreground transition-colors">
                  Empleos
                </Link>
              </li>
              <li>
                <Link to="/hot-sale" className="hover:text-muted-foreground transition-colors">
                  Hot Sale
                </Link>
              </li>
              <li>
                <Link to="/buen-fin" className="hover:text-muted-foreground transition-colors">
                  Buen Fin
                </Link>
              </li>
              <li>
                <Link to="/black-friday" className="hover:text-muted-foreground transition-colors">
                  Black Friday
                </Link>
              </li>
              <li>
                <Link to="/cyber-days" className="hover:text-muted-foreground transition-colors">
                  Cyber Days
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold mb-4">MANTENTE AL DÍA</h3>
            <p className="text-sm mb-4">Inscríbete y obtén 15% de descuento en tu primera compra</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Envíe un correo electrón"
                className="bg-primary-foreground text-primary border-primary-foreground"
              />
              <Button variant="outline" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Unirse
              </Button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center space-x-6 mb-6">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-muted-foreground transition-colors">
            <Facebook className="h-5 w-5" />
            <span className="sr-only">Facebook</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-muted-foreground transition-colors">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-muted-foreground transition-colors">
            <Instagram className="h-5 w-5" />
            <span className="sr-only">Instagram</span>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-muted-foreground transition-colors">
            <Youtube className="h-5 w-5" />
            <span className="sr-only">YouTube</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm border-t border-primary-foreground/20 pt-6">
          <p>©PUMA, 2025. Todos los derechos reservados</p>
          <div className="flex justify-center items-center gap-4 mt-4">
            <img src="/visa.svg" alt="Visa" className="h-6" />
            <img src="/mastercard.svg" alt="Mastercard" className="h-6" />
            <img src="/amex.svg" alt="American Express" className="h-6" />
            <img src="/paypal.svg" alt="PayPal" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
