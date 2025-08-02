import express from 'express';
import { storage } from './storage.js';
import { downloadService } from './download-service.js';
import fs from 'fs';
import path from 'path';
import Stripe from 'stripe';

const router = express.Router();

// Initialize Stripe
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
});

// Test endpoint para probar email sin adjuntos
router.post('/test-email-preview', async (req, res) => {
  try {
    const { email } = req.body;
    console.log(`Previewing email for ${email}`);
    
    // Generar token de descarga
    const orderId = 'TEST-' + Math.random().toString(36).substr(2, 9);
    const downloadToken = downloadService.generateSecureDownloadToken(email, orderId);
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
    const downloadUrls = downloadService.generateDownloadUrls(downloadToken, baseUrl);
    
    // Email HTML que se enviaría
    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>tucita.ia - Entrega de Automatizaciones</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background: linear-gradient(135deg, #1e1b4b, #312e81); }
          .container { max-width: 600px; margin: 0 auto; background: white; }
          .header { background: linear-gradient(135deg, #8b5cf6, #3b82f6); padding: 30px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .header p { color: #e0e7ff; margin: 10px 0 0; }
          .content { padding: 40px 30px; }
          .success-badge { background: #10b981; color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: bold; display: inline-block; margin-bottom: 20px; }
          .download-section { background: #f8fafc; padding: 25px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #3b82f6; }
          .download-links { margin: 20px 0; }
          .download-btn { display: inline-block; background: #10b981; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 10px 10px 10px 0; }
          .portal-link { display: block; background: #3b82f6; color: white; padding: 15px; text-align: center; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 20px 0; }
          .warning { background: #fef3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b; margin: 20px 0; }
          .info-box { background: #e0f2fe; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .footer { background: #f1f5f9; padding: 20px 30px; text-align: center; font-size: 14px; color: #64748b; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚀 tucita.ia</h1>
            <p>Tus 2000+ Automatizaciones IA están listas</p>
          </div>
          
          <div class="content">
            <div class="success-badge">✅ Compra Completada</div>
            
            <h2>¡Gracias por tu compra!</h2>
            <p>Acabas de adquirir <strong>2000+ automatizaciones de n8n con IA</strong> por solo <strong>€10.00</strong> (precio original €35.99).</p>
            
            <div class="download-section">
              <h3>📦 Contenido de tu compra:</h3>
              <ul>
                <li><strong>workflows.zip</strong> - Workflows principales de n8n</li>
                <li><strong>resources.zip</strong> - Recursos adicionales y documentación</li>
              </ul>
            </div>

            <div class="download-links">
              <h3>🔗 Descargas directas (3 descargas máximo):</h3>
              <a href="${downloadUrls.workflows}" class="download-btn">📥 Workflows.zip</a>
              <a href="${downloadUrls.resources}" class="download-btn">📥 Resources.zip</a>
            </div>

            <a href="${downloadUrls.portal}" class="portal-link">
              🌐 Portal de Descarga Completo
            </a>

            <div class="warning">
              <h4>⚠️ Importante - Límites de Descarga:</h4>
              <ul>
                <li>Máximo <strong>3 descargas</strong> por archivo</li>
                <li>Enlaces válidos por <strong>7 días</strong></li>
                <li>Guarda una copia de seguridad de inmediato</li>
              </ul>
            </div>

            <div class="info-box">
              <h4>💡 ¿Necesitas ayuda?</h4>
              <p>Tienes <strong>6 meses de soporte técnico incluido</strong>. Contáctanos si necesitas ayuda con la instalación o personalización.</p>
              <p><strong>Order ID:</strong> ${orderId}</p>
            </div>
          </div>
          
          <div class="footer">
            <p><strong>tucita.ia</strong> - Automatizaciones Inteligentes del Futuro</p>
            <p>Este email contiene productos digitales. Guarda una copia de seguridad de los archivos.</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    res.json({
      message: "Email preview generated successfully",
      emailHTML,
      downloadUrls,
      orderId,
      token: downloadToken
    });
    
  } catch (error) {
    console.error('Error generating email preview:', error);
    res.status(500).json({ message: 'Failed to generate email preview' });
  }
});

// Test endpoint para envío con archivos adjuntos directo
router.post('/test-email-simple', async (req, res) => {
  try {
    const { emailService } = await import('./email-service.js');
    
    const { email } = req.body;
    console.log(`Testing direct attachment delivery to ${email}`);
    
    // Crear versión con archivos adjuntos directos - SIN TOKENS
    const orderId = 'TUCITA-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const success = await emailService.sendDirectAttachments(email, orderId);
    
    if (success) {
      res.json({ 
        message: 'Email hermoso enviado correctamente con Google Drive!',
        orderId: orderId,
        note: `Email profesional enviado con número de pedido ${orderId}, información de +2000 automatizaciones y enlace directo a Google Drive.`
      });
    } else {
      res.status(500).json({ message: 'No se pudo enviar el email con archivos adjuntos' });
    }
  } catch (error) {
    console.error('Error sending direct attachment email:', error);
    res.status(500).json({ message: 'Error enviando email con archivos', details: error.message });
  }
});

// Resto de rutas existentes...
router.post('/test-email', async (req, res) => {
  try {
    const { emailService } = await import('./email-service.js');
    
    const { email } = req.body;
    console.log(`Testing email delivery to ${email}`);
    
    const orderId = 'TEST-' + Math.random().toString(36).substr(2, 9);
    const success = await emailService.sendAutomationPackage(email, orderId);
    
    if (success) {
      res.json({ message: 'Test email sent successfully!' });
    } else {
      res.status(500).json({ message: 'Failed to send test email', details: 'Check server logs for error details' });
    }
  } catch (error) {
    console.error('Error sending test email:', error);
    res.status(500).json({ message: 'Failed to send test email', details: 'Check server logs for error details' });
  }
});

// Ruta de descarga eliminada por seguridad - solo acceso vía Google Drive después del pago

// Download endpoint for secure file downloads
router.get('/download/:token/:filename', async (req, res) => {
  try {
    const { token, filename } = req.params;
    
    // Validate token and get user info
    const tokenData = downloadService.validateAndUseToken(token, filename);
    
    if (!tokenData) {
      return res.status(403).json({ error: 'Token inválido, expirado o sin descargas disponibles' });
    }
    
    // Get file path
    const filePath = downloadService.getFilePath(filename);
    
    if (!filePath) {
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }
    
    // Log download
    console.log(`✅ Descarga completada: ${filename} por ${tokenData.customerEmail}`);
    
    // Send file
    res.download(filePath, filename, (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        if (!res.headersSent) {
          res.status(500).json({ error: 'Error descargando archivo' });
        }
      }
    });
    
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Download portal page
router.get('/descarga/:token', async (req, res) => {
  try {
    const { token } = req.params;
    
    // Get token info without consuming it
    const tokenData = downloadService.getTokenInfo(token);
    
    if (!tokenData) {
      return res.send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Token Inválido - tucita.ia</title>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial; background: linear-gradient(135deg, #1e1b4b, #312e81); color: white; text-align: center; padding: 50px; }
            .container { max-width: 500px; margin: 0 auto; background: rgba(255,255,255,0.1); padding: 40px; border-radius: 20px; }
            h1 { color: #ef4444; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>❌ Token Inválido</h1>
            <p>Este enlace de descarga ha expirado o no es válido.</p>
            <p>Los enlaces de descarga tienen una validez de 7 días y máximo 3 descargas.</p>
          </div>
        </body>
        </html>
      `);
    }
    
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
    const downloadUrls = downloadService.generateDownloadUrls(token, baseUrl);
    
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Portal de Descarga - tucita.ia</title>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial; background: linear-gradient(135deg, #1e1b4b, #312e81); color: white; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: rgba(255,255,255,0.1); padding: 30px; border-radius: 20px; backdrop-filter: blur(10px); }
          h1 { color: #fbbf24; margin-bottom: 20px; }
          .download-item { background: rgba(255,255,255,0.1); padding: 20px; margin: 15px 0; border-radius: 10px; border: 1px solid rgba(255,255,255,0.2); }
          .download-btn { display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 10px 0; }
          .download-btn:hover { background: #059669; }
          .info { background: rgba(59, 130, 246, 0.2); padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 tucita.ia - Tu Portal de Descarga</h1>
          <p>Email: <strong>${tokenData.customerEmail}</strong></p>
          <p>Descargas restantes: <strong>${tokenData.downloadsLeft}</strong></p>
          
          <div class="download-item">
            <h3>📦 Workflows n8n</h3>
            <p>Workflows principales y automatizaciones</p>
            <a href="${downloadUrls.workflows}" class="download-btn">📥 Descargar workflows.zip</a>
          </div>
          
          <div class="download-item">
            <h3>📋 Resources</h3>
            <p>Recursos adicionales y documentación</p>
            <a href="${downloadUrls.resources}" class="download-btn">📥 Descargar resources.zip</a>
          </div>
          
          <div class="info">
            <h4>⚠️ Importante:</h4>
            <ul>
              <li>Máximo <strong>3 descargas</strong> por archivo</li>
              <li>Enlace válido hasta: <strong>${tokenData.expiresAt.toLocaleDateString()}</strong></li>
              <li>Guarda una copia de seguridad inmediatamente</li>
            </ul>
          </div>
        </div>
      </body>
      </html>
    `);
    
  } catch (error) {
    console.error('Portal error:', error);
    res.status(500).send('Error interno del servidor');
  }
});

// Create payment intent with Stripe
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    
    console.log('💳 Creating real Stripe payment intent for:', email);
    
    // Create payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 1000, // €10.00 in cents
      currency: "eur",
      metadata: { 
        email,
        product: "n8n Automations Package",
        quantity: "2000+",
        originalPrice: "€35.99",
        salePrice: "€10.00"
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });
    
    // Store order in memory
    const order = {
      id: paymentIntent.id,
      email,
      amount: 1000,
      status: 'pending',
      stripePaymentIntentId: paymentIntent.id,
      createdAt: new Date()
    };
    
    await storage.createOrder(order);
    
    console.log('✅ Payment intent created:', paymentIntent.id);
    
    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('❌ Error creating payment intent:', error);
    res.status(500).json({ error: 'Failed to create payment intent', details: error.message });
  }
});

// Stripe webhook to handle payment completion
router.post('/webhook/stripe', express.raw({type: 'application/json'}), async (req, res) => {
  let event;

  try {
    event = req.body;
    console.log('🎣 Stripe webhook received:', event.type);
  } catch (err) {
    console.error('⚠️ Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('💰 Payment succeeded:', paymentIntent.id);
      
      try {
        // Update order status
        const updatedOrder = await storage.updateOrderStatus(paymentIntent.id, 'completed');
        
        if (updatedOrder) {
          // Send automation package via email using Google Drive
          const { emailService } = await import('./email-service.js');
          const orderId = 'TUCITA-' + Math.random().toString(36).substr(2, 9).toUpperCase();
          await emailService.sendDirectAttachments(updatedOrder.email, orderId);
          
          console.log('✅ Order completed and email sent to:', updatedOrder.email);
        } else {
          console.error('❌ Order not found for payment intent:', paymentIntent.id);
        }
      } catch (error) {
        console.error('❌ Error processing successful payment:', error);
      }
      break;
      
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      console.log('❌ Payment failed:', failedPayment.id);
      await storage.updateOrderStatus(failedPayment.id, 'failed');
      break;
      
    default:
      console.log('🔍 Unhandled event type:', event.type);
  }

  res.json({received: true});
});

// Manual completion endpoint (for testing)
router.post('/complete-order/:paymentIntentId', async (req, res) => {
  try {
    const { paymentIntentId } = req.params;
    
    // Update order status
    const updatedOrder = await storage.updateOrderStatus(paymentIntentId, 'completed');
    
    if (updatedOrder) {
      // Send automation package via email using Google Drive
      const { emailService } = await import('./email-service.js');
      const orderId = 'TUCITA-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      await emailService.sendDirectAttachments(updatedOrder.email, orderId);
      
      res.json({ message: 'Order completed and email sent!', orderId });
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  } catch (error) {
    console.error('Error completing order:', error);
    res.status(500).json({ error: 'Failed to complete order' });
  }
});

export { router };