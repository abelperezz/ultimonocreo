import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import GalaxyBackground from "@/components/galaxy-background";
import { CheckCircle, Download, Mail, Home } from 'lucide-react';

export default function Success() {
  const [, navigate] = useLocation();
  const [orderId, setOrderId] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderIdParam = params.get('orderId');
    if (orderIdParam) {
      setOrderId(orderIdParam);
    }
  }, []);

  // Temporary demo data for design testing
  const order = orderId ? {
    email: "demo@tucita.ia",
    amount: 1999,
    status: "completed"
  } : null;
  const isLoading = false;

  return (
    <div className="min-h-screen relative">
      <GalaxyBackground />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div 
          className="max-w-md mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-space-purple-light border-green-500">
            <CardHeader className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              </motion.div>
              <CardTitle className="text-white text-2xl mb-2">¡Compra Exitosa!</CardTitle>
              <p className="text-gray-300">
                Tu pedido ha sido procesado correctamente
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {isLoading ? (
                <div className="text-center">
                  <div className="animate-spin w-8 h-8 border-4 border-cosmic-purple border-t-transparent rounded-full mx-auto" />
                  <p className="text-gray-300 mt-2">Verificando tu pedido...</p>
                </div>
              ) : order ? (
                <div className="bg-space-dark rounded-xl p-4 border border-cosmic-purple">
                  <h4 className="text-white font-semibold mb-2">Detalles del Pedido:</h4>
                  <div className="text-gray-300 space-y-1">
                    <p><strong>Email:</strong> {order.email}</p>
                    <p><strong>Producto:</strong> 2000+ Automatizaciones IA</p>
                    <p><strong>Total:</strong> €{(order.amount / 100).toFixed(2)}</p>
                    <p><strong>Estado:</strong> 
                      <span className="text-green-400 ml-1 font-semibold">
                        {order.status === 'completed' ? 'Completado' : 'Procesando'}
                      </span>
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="bg-green-600/20 border border-green-500 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-green-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Próximos Pasos:</h4>
                    <p className="text-gray-300 text-sm">
                      Recibirás un email con las instrucciones de descarga y acceso a las +2000 automatizaciones en los próximos minutos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-cosmic-purple/20 border border-cosmic-purple rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <Download className="w-5 h-5 text-cosmic-purple mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Acceso Inmediato:</h4>
                    <p className="text-gray-300 text-sm">
                      Las automatizaciones están listas para usar en n8n. Incluye documentación completa y soporte técnico.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => navigate("/")}
                className="w-full bg-gradient-to-r from-cosmic-purple to-neon-blue hover:from-neon-purple hover:to-cosmic-blue text-white font-bold py-3"
              >
                <Home className="w-5 h-5 mr-2" />
                Volver al Inicio
              </Button>

              <p className="text-center text-sm text-gray-400">
                ¿Problemas con tu pedido? Contacta nuestro soporte.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
