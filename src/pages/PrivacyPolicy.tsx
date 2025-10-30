import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Política de Privacidad</h1>
        
        <div className="prose max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Información que Recopilamos</h2>
            <p>
              En PUMA México, recopilamos información personal que usted nos proporciona directamente, como nombre, dirección de correo electrónico, dirección de envío, número de teléfono y información de pago cuando realiza una compra o se registra en nuestro sitio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Uso de la Información</h2>
            <p>
              Utilizamos su información personal para procesar pedidos, mejorar nuestros servicios, personalizar su experiencia de compra y enviarle comunicaciones de marketing (con su consentimiento).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Protección de Datos</h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger su información personal contra el acceso no autorizado, la alteración, divulgación o destrucción.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Cookies</h2>
            <p>
              Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio, analizar el tráfico y personalizar el contenido.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Sus Derechos</h2>
            <p>
              Usted tiene derecho a acceder, rectificar, eliminar o limitar el uso de sus datos personales. Para ejercer estos derechos, contáctenos a través de nuestro formulario de contacto.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contacto</h2>
            <p>
              Si tiene preguntas sobre nuestra política de privacidad, contáctenos en privacidad@puma.com.mx
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
