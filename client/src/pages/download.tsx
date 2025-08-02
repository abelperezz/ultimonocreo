import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import GalaxyBackground from "@/components/galaxy-background";
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function DownloadPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen relative">
      <GalaxyBackground />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div 
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-white hover:text-neon-purple mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Button>

          <Card className="bg-space-purple-light border-cosmic-purple">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-3xl mb-2 flex items-center justify-center">
                <Download className="w-8 h-8 mr-3 text-neon-blue" />
                Descarga tus Automatizaciones
              </CardTitle>
              <p className="text-gray-300">
                Descarga directa de los archivos - sin necesidad de email
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Google Drive Section - Prominent */}
              <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border-2 border-green-500 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-green-400 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.5 4L10.5 11L6.5 18H17.5L21.5 11L17.5 4H6.5Z"/>
                  </svg>
                  <h3 className="text-2xl font-bold text-white">Google Drive</h3>
                </div>
                <p className="text-green-100 mb-4">
                  Acceso directo a todos los archivos - sin descargas, sin límites
                </p>
                <Button
                  onClick={() => window.open('https://drive.google.com/drive/u/2/folders/1tsEmKZoqUwDA6EAg7cqikJ_iW3yNRBJs', '_blank')}
                  className="w-full max-w-md bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 text-lg"
                >
                  🔗 Abrir carpeta de Google Drive
                </Button>
                <p className="text-sm text-green-200 mt-3">
                  ✅ Acceso inmediato | ✅ Siempre actualizado | ✅ Sin restricciones
                </p>
              </div>

              {/* Security Notice */}
              <div className="bg-yellow-600/20 border border-yellow-500 rounded-xl p-6 text-center">
                <h4 className="text-yellow-300 font-semibold mb-3">🔐 Acceso Solo por Google Drive</h4>
                <p className="text-yellow-100 text-sm">
                  Por razones de seguridad, todos los archivos están disponibles únicamente a través de Google Drive.
                  Utiliza el botón de arriba para acceder a tu contenido.
                </p>
              </div>

              <div className="bg-green-600/20 border border-green-500 rounded-xl p-6">
                <div className="flex items-center mb-3">
                  <CheckCircle className="w-6 h-6 text-green-400 mr-2" />
                  <h4 className="text-green-300 font-semibold">Sistema de Descarga Directo</h4>
                </div>
                <ul className="text-green-100 text-sm space-y-1">
                  <li>✅ Descarga inmediata desde el navegador</li>
                  <li>✅ Sin necesidad de email ni registro</li>
                  <li>✅ Archivos siempre disponibles</li>
                  <li>✅ Enlaces que funcionan al 100%</li>
                </ul>
              </div>

              <div className="bg-blue-600/20 border border-blue-500 rounded-xl p-6">
                <h4 className="text-blue-300 font-semibold mb-3">📋 Contenido incluido:</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-white font-medium mb-2">workflows.zip contiene:</h5>
                    <ul className="text-blue-100 space-y-1">
                      <li>• 2000+ workflows de n8n</li>
                      <li>• Automatizaciones de IA</li>
                      <li>• Scripts de ventas y CRM</li>
                      <li>• Workflows de marketing</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-2">resources.zip contiene:</h5>
                    <ul className="text-blue-100 space-y-1">
                      <li>• Documentación completa</li>
                      <li>• Guías de instalación</li>
                      <li>• Tutoriales paso a paso</li>
                      <li>• Ejemplos de uso</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-600/20 border border-yellow-500 rounded-xl p-4">
                <h4 className="text-yellow-300 font-semibold mb-2">🚀 Próximos pasos:</h4>
                <ol className="text-yellow-100 text-sm space-y-1">
                  <li>1. Haz click en los botones de descarga de arriba</li>
                  <li>2. Descomprime los archivos ZIP en tu computadora</li>
                  <li>3. Importa los workflows en n8n</li>
                  <li>4. Sigue la documentación incluida</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}