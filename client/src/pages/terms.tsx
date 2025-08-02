import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, Shield, FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Terms() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              onClick={() => navigate("/")}
              variant="ghost"
              className="mb-6 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al inicio
            </Button>
            
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Términos y Condiciones
              </h1>
              <p className="text-xl text-gray-600">
                tucita.ia - Automatizaciones IA
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Última actualización: Enero 2025
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >

            {/* Acceptance Section */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">1. Aceptación de Términos</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Al acceder y utilizar los servicios de tucita.ia, usted acepta estar sujeto a estos Términos y Condiciones. 
                Si no está de acuerdo con alguna parte de estos términos, no podrá acceder al servicio.
              </p>
            </section>

            {/* Service Description */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">2. Descripción del Servicio</h2>
              <p className="text-gray-700 leading-relaxed">
                tucita.ia ofrece un paquete completo de más de 2000 automatizaciones de IA listas para usar con n8n. 
                Nuestro servicio incluye workflows pre-configurados para ventas, CRM, scraping, contenido y más categorías.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Entrega inmediata de automatizaciones vía email</li>
                <li>Documentación completa incluida</li>
                <li>Soporte técnico por 6 meses</li>
                <li>Actualizaciones gratuitas durante el período de soporte</li>
              </ul>
            </section>

            {/* Payment and Refunds */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">3. Pagos y Política de Reembolsos</h2>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <p className="text-red-800 font-semibold mb-2">IMPORTANTE - NO HAY REEMBOLSOS</p>
                <p className="text-red-700 leading-relaxed">
                  Debido a la naturaleza digital de nuestro producto y la entrega inmediata de las automatizaciones, 
                  <strong> NO ofrecemos reembolsos bajo ninguna circunstancia</strong>. Todas las ventas son finales.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Los pagos se procesan de forma segura a través de Stripe. Al completar su compra, usted reconoce 
                que ha leído y acepta esta política de no reembolso.
              </p>
            </section>

            {/* Usage Rights */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">4. Derechos de Uso</h2>
              <p className="text-gray-700 leading-relaxed">
                Al adquirir nuestro paquete de automatizaciones, usted obtiene:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Licencia personal para usar las automatizaciones en sus proyectos</li>
                <li>Derecho a modificar y personalizar los workflows según sus necesidades</li>
                <li>Uso comercial permitido para sus propios negocios</li>
                <li>Prohibida la reventa o redistribución de las automatizaciones</li>
              </ul>
            </section>

            {/* Support */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">5. Soporte Técnico</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Ofrecemos soporte técnico completo durante 6 meses a partir de la fecha de compra, que incluye:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Ayuda con la instalación y configuración</li>
                <li>Resolución de problemas técnicos</li>
                <li>Guía para personalización básica</li>
                <li>Actualizaciones y mejoras gratuitas</li>
              </ul>
            </section>

            {/* Disclaimer */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">6. Limitación de Responsabilidad</h2>
              <p className="text-gray-700 leading-relaxed">
                Las automatizaciones se proporcionan "tal como están". No garantizamos que sean completamente 
                libres de errores o que funcionen sin interrupciones. Nuestra responsabilidad se limita al 
                precio pagado por el producto.
              </p>
            </section>

            {/* Changes to Terms */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">7. Modificaciones</h2>
              <p className="text-gray-700 leading-relaxed">
                Nos reservamos el derecho de modificar estos términos en cualquier momento. 
                Los cambios entrarán en vigor inmediatamente después de su publicación en nuestro sitio web.
              </p>
            </section>

            {/* Contact */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">8. Contacto</h2>
              <p className="text-gray-700 leading-relaxed">
                Para cualquier consulta sobre estos términos y condiciones, puede contactarnos en:
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 font-semibold">
                  📧 tucita.ya.contacto@gmail.com
                </p>
              </div>
            </section>

          </motion.div>

          {/* Footer */}
          <motion.div 
            className="text-center mt-8 text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p>© 2024 tucita.ia - Todos los derechos reservados</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}