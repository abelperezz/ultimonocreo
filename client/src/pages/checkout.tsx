import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GalaxyBackground from "@/components/galaxy-background";
import { ArrowLeft, Lock, CreditCard } from 'lucide-react';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/success`,
        },
      });

      if (error) {
        toast({
          title: "Error en el pago",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Pago exitoso",
          description: "¡Recibirás tu email con las automatizaciones muy pronto!",
        });
      }
    } catch (error) {
      toast({
        title: "Error en el pago",
        description: "Hubo un problema procesando tu pago. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-space-purple-light rounded-xl p-4 border border-cosmic-purple">
        <PaymentElement />
      </div>
      
      {/* Trust Badges */}
      <div className="bg-white/10 rounded-xl p-4 border border-gray-300/30 backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-3 text-sm text-gray-200">
          <div className="flex items-center space-x-2">
            <span>🔐</span>
            <span>Pago seguro Stripe</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>✅</span>
            <span>Entrega inmediata</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>🔄</span>
            <span>Actualizaciones incluidas</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>🧠</span>
            <span>Contenido probado IA</span>
          </div>
        </div>
      </div>
      
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full bg-gradient-to-r from-cosmic-purple to-neon-blue hover:from-neon-purple hover:to-cosmic-blue text-white font-bold py-4 text-lg"
      >
        {isProcessing ? (
          <>
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
            Procesando pago...
          </>
        ) : (
          <>
            <Lock className="w-5 h-5 mr-2" />
            Pagar €10.00
          </>
        )}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const createPaymentIntent = async () => {
    if (!email || !email.includes('@')) {
      toast({
        title: "Email requerido",
        description: "Por favor ingresa un email válido.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiRequest("POST", "/api/create-payment-intent", { email });
      const data = await response.json();
      
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
        setOrderId(data.paymentIntentId);
        toast({
          title: "Orden creada",
          description: "Procede con el pago para recibir tus automatizaciones.",
        });
      } else {
        throw new Error("No se pudo crear la orden");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo crear la orden. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!clientSecret) {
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
                <CardTitle className="text-white text-2xl mb-2">Finalizar Compra</CardTitle>
                <p className="text-gray-300">+2000 Automatizaciones IA</p>
                <p className="text-3xl font-bold text-neon-purple mt-4">€10.00</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-white font-semibold">
                    Email para la entrega
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 bg-space-dark border-cosmic-purple text-white focus:border-neon-blue"
                    required
                  />
                </div>
                
                <Button 
                  onClick={createPaymentIntent}
                  disabled={isLoading || !email}
                  className="w-full bg-gradient-to-r from-cosmic-purple to-neon-blue hover:from-neon-purple hover:to-cosmic-blue text-white font-bold py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                      Creando orden...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-2" />
                      Continuar al Pago
                    </>
                  )}
                </Button>

                <p className="text-center text-gray-400 text-sm mt-4">
                  <Lock className="w-4 h-4 inline mr-1" />
                  Pago seguro procesado por Stripe
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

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
              <CardTitle className="text-white text-2xl mb-2">Pago Seguro</CardTitle>
              <p className="text-gray-300">+2000 Automatizaciones IA</p>
              <p className="text-3xl font-bold text-neon-purple mt-4">€10.00</p>
            </CardHeader>
            <CardContent>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm />
              </Elements>
              
              <div className="flex justify-center items-center space-x-4 text-gray-400 mt-6 text-sm">
                <span>Visa</span>
                <span>Mastercard</span>
                <span>•</span>
                <span>Stripe</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
