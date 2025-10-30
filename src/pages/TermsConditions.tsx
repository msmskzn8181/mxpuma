import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsConditions = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Términos y Condiciones</h1>
        
        <div className="prose max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Aceptación de los Términos</h2>
            <p>
              Al acceder y utilizar este sitio web, usted acepta estar sujeto a estos términos y condiciones de uso y a todas las leyes y regulaciones aplicables.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Uso del Sitio</h2>
            <p>
              Este sitio web es para su uso personal y no comercial. No puede modificar, copiar, distribuir, transmitir, mostrar, realizar, reproducir, publicar, licenciar o crear trabajos derivados del contenido de este sitio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Productos y Precios</h2>
            <p>
              Todos los productos están sujetos a disponibilidad. Los precios están en pesos mexicanos (MXN) e incluyen IVA. Nos reservamos el derecho de modificar precios sin previo aviso.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Pedidos y Pagos</h2>
            <p>
              Al realizar un pedido, usted garantiza que la información proporcionada es verdadera y precisa. Aceptamos diversas formas de pago incluidas tarjetas de crédito, débito y PayPal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Envíos</h2>
            <p>
              Realizamos envíos a todo México. Los tiempos de entrega varían según la ubicación. Envío gratis en compras superiores a $799 MXN.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Devoluciones y Cambios</h2>
            <p>
              Aceptamos devoluciones dentro de los 30 días posteriores a la compra. Los productos deben estar sin usar y en su empaque original.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Propiedad Intelectual</h2>
            <p>
              Todos los contenidos de este sitio, incluyendo textos, gráficos, logos e imágenes, son propiedad de PUMA y están protegidos por las leyes de derechos de autor.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsConditions;
