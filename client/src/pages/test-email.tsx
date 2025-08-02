import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import GalaxyBackground from "@/components/galaxy-background";
import { ArrowLeft, Mail, Send } from 'lucide-react';

export default function TestEmail() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleTestEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Email inválido",
        description: "Por favor ingresa un email válido para la prueba.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const res = await apiRequest("POST", "/api/test-email-simple", { email });
      const data = await res.json();
      
      toast({
        title: "Email enviado con archivos adjuntos",
        description: "Revisa tu bandeja de entrada. Los archivos ZIP están adjuntos directamente.",
      });
      console.log('Email sent:', data);
    } catch (error: any) {
      toast({
        title: "Error al enviar",
        description: "No se pudo enviar el email. Verifica tu dirección de email.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <GalaxyBackground />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div 
          className="max-w-md mx-auto"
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
            Volver
          </Button>

          <Card className="bg-space-purple-light border-cosmic-purple">
            <CardHeader className="text-center">
              <CardTitle className="text-white text-2xl mb-2 flex items-center justify-center">
                <Mail className="w-6 h-6 mr-2 text-neon-blue" />
                Probar Entrega por Email
              </CardTitle>
              <p className="text-gray-300">
                Recibe los archivos ZIP directamente adjuntos al email - sin redirecciones
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleTestEmail} className="space-y-4">
                <div>
                  <Label htmlFor="test-email" className="text-white font-semibold">
                    Email de prueba
                  </Label>
                  <Input
                    id="test-email"
                    type="email"
                    placeholder="prueba@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 bg-space-dark border-cosmic-purple text-white focus:border-neon-blue"
                    required
                  />
                  <p className="text-sm text-gray-400 mt-1">
                    Recibirás un email con los archivos ZIP adjuntos directamente - sin enlaces ni redirecciones
                  </p>
                </div>
                
                <Button 
                  type="submit"
                  disabled={isLoading || !email}
                  className="w-full bg-gradient-to-r from-cosmic-purple to-neon-blue hover:from-neon-purple hover:to-cosmic-blue text-white font-bold py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                      Enviando email...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Email de Prueba
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 p-4 bg-blue-600/20 border border-blue-500 rounded-xl">
                <h4 className="text-blue-300 font-semibold mb-2">📎 Entrega Directa por Email:</h4>
                <p className="text-blue-100 text-sm mb-2">
                  ✅ Archivos ZIP adjuntos directamente al email<br/>
                  ✅ Sin enlaces - sin redirecciones<br/>
                  ✅ Descarga inmediata desde tu cliente de email<br/>
                  ✅ Sistema simple y confiable
                </p>
                <p className="text-blue-200 text-xs">
                  Los archivos llegan directamente a tu bandeja de entrada como archivos adjuntos normales.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}