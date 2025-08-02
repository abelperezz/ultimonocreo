import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import { google } from 'googleapis';
import { downloadService } from './download-service.js';

interface EmailAttachment {
  filename: string;
  path: string;
}

interface EmailData {
  to: string;
  subject: string;
  html: string;
  attachments?: EmailAttachment[];
}

interface GoogleDriveFolder {
  name: string;
  shareLink: string;
  folderId: string;
}

class EmailService {
  private transporter: nodemailer.Transporter | null = null;
  private driveService: any = null;

  constructor() {
    // Inicializar Google Drive API si tienes las credenciales
    this.initGoogleDrive();
  }

  private getTransporter(): nodemailer.Transporter | null {
    if (!this.transporter) {
      console.log('Checking Gmail credentials...');
      console.log('GMAIL_USER:', process.env.GMAIL_USER ? 'Set' : 'Not set');
      console.log('GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? 'Set' : 'Not set');
      
      if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
        console.error('Gmail credentials not found. Email service disabled.');
        return null;
      }

      console.log('Creating Gmail transporter...');
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });
      console.log('Gmail transporter created successfully');
    }
    return this.transporter;
  }

  async sendAutomationPackage(customerEmail: string, orderId: string): Promise<boolean> {
    const transporter = this.getTransporter();
    if (!transporter) {
      console.error('Email service not initialized - missing Gmail credentials');
      return false;
    }

    try {
      // Generar token de descarga seguro
      const downloadToken = downloadService.generateSecureDownloadToken(customerEmail, orderId);
      const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
      const downloadUrls = downloadService.generateDownloadUrls(downloadToken, baseUrl);

      // Intentar crear carpeta de Google Drive si está disponible
      let googleDriveFolder: GoogleDriveFolder | null = null;
      if (this.driveService) {
        googleDriveFolder = await this.createAndShareGoogleDriveFolder(
          customerEmail,
          `tucita.ia-automatizaciones-${orderId}`
        );
      }

      const emailHTML = this.generateDeliveryEmail(orderId, googleDriveFolder, downloadUrls);
      
      // Para pruebas, creamos archivos de ejemplo
      // En producción, aquí irían las rutas reales a tus carpetas de automatizaciones
      const attachments = this.getAutomationFiles();

      const mailOptions: EmailData = {
        to: customerEmail,
        subject: '🚀 tucita.ia - Tus 2000+ Automatizaciones IA están listas',
        html: emailHTML,
        attachments: attachments
      };

      const result = await transporter.sendMail({
        from: `"tucita.ia" <${process.env.GMAIL_USER}>`,
        ...mailOptions
      });

      console.log('Email sent successfully:', result.messageId);
      console.log(`🔗 Download portal: ${downloadUrls.portal}`);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      return false;
    }
  }

  private generateDeliveryEmail(orderId: string, googleDriveFolder?: GoogleDriveFolder | null, downloadUrls?: any): string {
    return `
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
          .logo { color: white; font-size: 32px; font-weight: bold; margin-bottom: 10px; }
          .content { padding: 30px; }
          .highlight { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .button { display: inline-block; background: linear-gradient(135deg, #8b5cf6, #3b82f6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; }
          .footer { background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px; }
          .files-list { background: #ecfdf5; border: 1px solid #10b981; border-radius: 8px; padding: 15px; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">tucita.ia</div>
            <p style="color: #e0e7ff; margin: 0;">Automatizaciones Inteligentes del Futuro</p>
          </div>
          
          <div class="content">
            <h2 style="color: #8b5cf6;">¡Compra completada con éxito! 🎉</h2>
            
            <p>¡Gracias por tu compra! Tus <strong>2000+ automatizaciones de IA para n8n</strong> están adjuntas en este email.</p>
            
            <div class="highlight">
              <h3 style="margin-top: 0; color: #1f2937;">📦 Contenido de tu paquete:</h3>
              <ul>
                <li><strong>Carpeta 1:</strong> Automatizaciones de Ventas y CRM</li>
                <li><strong>Carpeta 2:</strong> Automatizaciones de Contenido y Scraping</li>
                <li>Documentación completa de instalación</li>
                <li>Guías paso a paso para cada automatización</li>
                <li>Soporte técnico por 6 meses</li>
              </ul>
            </div>

            <div class="files-list">
              <h4 style="color: #059669; margin-top: 0;">📁 Archivos adjuntos en este email:</h4>
              <p style="margin: 0;"><strong>• automatizaciones_ventas_crm.zip</strong> - Todas las automatizaciones de ventas y CRM (500+ workflows)</p>
              <p style="margin: 5px 0 0 0;"><strong>• automatizaciones_contenido_scraping.zip</strong> - Automatizaciones de contenido y scraping (1500+ workflows)</p>
              <p style="margin: 5px 0 0 0; color: #059669; font-size: 12px;">📦 Total: 2000+ automatizaciones para n8n listas para usar</p>
            </div>

            ${downloadUrls ? `
            <div style="background: #dcfce7; border: 2px solid #16a34a; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <h4 style="color: #15803d; margin-top: 0; display: flex; align-items: center;">
                🔗 Portal de Descarga Exclusivo
              </h4>
              <p style="color: #166534; margin: 10px 0;">
                Además de los archivos adjuntos, tienes un portal de descarga personal con links únicos y seguros. Solo funciona para ti.
              </p>
              <div style="text-align: center; margin: 15px 0;">
                <a href="${downloadUrls.portal}" 
                   style="display: inline-block; background: #16a34a; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
                   🚀 Acceder a Portal de Descarga
                </a>
              </div>
              <p style="color: #166534; font-size: 12px; margin: 5px 0 0 0;">
                ✅ Links únicos • ⏰ Válido por 7 días • 🔒 Solo para ti
              </p>
            </div>` : ''}

            ${googleDriveFolder ? `
            <div style="background: #fef3c7; border: 2px solid #f59e0b; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <h4 style="color: #92400e; margin-top: 0; display: flex; align-items: center;">
                📂 ¡Bonus! Acceso a Carpeta Google Drive
              </h4>
              <p style="color: #78350f; margin: 10px 0;">
                Además de los archivos adjuntos, te hemos dado acceso a una carpeta exclusiva en Google Drive con contenido adicional y actualizaciones futuras.
              </p>
              <div style="text-align: center; margin: 15px 0;">
                <a href="${googleDriveFolder.shareLink}" 
                   style="display: inline-block; background: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;">
                  🔗 Acceder a Google Drive
                </a>
              </div>
              <p style="color: #78350f; font-size: 12px; margin: 5px 0 0 0;">
                📧 Se te ha enviado una invitación de Google Drive a tu email
              </p>
            </div>` : ''}

            <h3 style="color: #1f2937;">🚀 Próximos pasos:</h3>
            <ol>
              <li>Descarga los archivos adjuntos</li>
              <li>Descomprime las carpetas en tu computadora</li>
              <li>Importa las automatizaciones en n8n</li>
              <li>Sigue la documentación incluida</li>
            </ol>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://docs.n8n.io/workflows/workflows/" class="button">📖 Ver Documentación n8n</a>
            </div>

            <div class="highlight">
              <h4 style="margin-top: 0;">💡 ¿Necesitas ayuda?</h4>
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
  }

  private getAutomationFiles(): EmailAttachment[] {
    const packagePath = path.join(process.cwd(), 'server', 'resources');
    
    // Archivos reales que se enviarán con la compra
    const attachments: EmailAttachment[] = [
      {
        filename: 'workflows.zip',
        path: path.join(packagePath, 'workflows.zip')
      },
      {
        filename: 'resources.zip',
        path: path.join(packagePath, 'resources.zip')
      }
    ];

    // Verificar que los archivos existen antes de enviarlos
    const validAttachments = attachments.filter(attachment => {
      if (fs.existsSync(attachment.path)) {
        return true;
      } else {
        console.warn(`⚠️  Archivo no encontrado: ${attachment.filename}`);
        console.warn(`   Ruta esperada: ${attachment.path}`);
        return false;
      }
    });

    if (validAttachments.length === 0) {
      console.warn('⚠️  No se encontraron archivos de automatizaciones. Enviando archivo de instrucciones.');
      return [
        {
          filename: 'instrucciones_preparacion.txt',
          path: path.join(packagePath, 'readme.txt')
        }
      ];
    }

    return validAttachments;
  }

  private async initGoogleDrive() {
    try {
      // Para usar Google Drive, necesitarás un archivo de credenciales JSON de service account
      // O configurar OAuth2. Por ahora implementamos la base para que el usuario configure después
      if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY) {
        const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
        const auth = new google.auth.GoogleAuth({
          credentials,
          scopes: ['https://www.googleapis.com/auth/drive']
        });
        this.driveService = google.drive({ version: 'v3', auth });
        console.log('Google Drive service initialized');
      }
    } catch (error) {
      console.warn('Google Drive not initialized:', error.message);
    }
  }

  async createAndShareGoogleDriveFolder(customerEmail: string, folderName: string): Promise<GoogleDriveFolder | null> {
    if (!this.driveService) {
      console.warn('Google Drive service not available');
      return null;
    }

    try {
      // Crear carpeta privada para este cliente específico
      const folderMetadata = {
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder',
        parents: [process.env.GOOGLE_MASTER_FOLDER_ID || 'root'] // Carpeta padre privada
      };

      const folder = await this.driveService.files.create({
        resource: folderMetadata,
        fields: 'id'
      });

      const folderId = folder.data.id;

      // SEGURIDAD: Solo dar permiiso específico al email del comprador
      // Sin compartir públicamente ni permitir re-compartir
      await this.driveService.permissions.create({
        fileId: folderId,
        resource: {
          role: 'reader', // Solo lectura, no puede modificar
          type: 'user',
          emailAddress: customerEmail,
          allowFileDiscovery: false // No aparece en búsquedas
        },
        sendNotificationEmail: true, // Notifica al comprador
        emailMessage: `¡Hola! Has recibido acceso exclusivo a tu carpeta de automatizaciones tucita.ia. Este contenido es solo para ti como comprador autorizado.`
      });

      // Log para auditoria de seguridad
      console.log(`✅ Carpeta creada para cliente autorizado: ${customerEmail} - Folder ID: ${folderId}`);

      // Link directo a la carpeta (solo funciona para el email autorizado)
      const shareLink = `https://drive.google.com/drive/folders/${folderId}`;

      return {
        name: folderName,
        shareLink,
        folderId
      };
    } catch (error) {
      console.error('Error creating secure Google Drive folder:', error);
      return null;
    }
  }

  async testConnection(): Promise<boolean> {
    const transporter = this.getTransporter();
    if (!transporter) {
      return false;
    }
    
    try {
      await transporter.verify();
      console.log('Gmail connection verified successfully');
      return true;
    } catch (error) {
      console.error('Gmail connection failed:', error);
      return false;
    }
  }

  // Email hermoso y profesional con Google Drive
  async sendDirectAttachments(customerEmail: string, orderId: string): Promise<boolean> {
    const transporter = this.getTransporter();
    if (!transporter) {
      console.error('Email service not initialized - missing Gmail credentials');
      return false;
    }

    try {
      const googleDriveLink = 'https://drive.google.com/drive/u/2/folders/1tsEmKZoqUwDA6EAg7cqikJ_iW3yNRBJs';
      
      const emailHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>tucita.ia - Tu pedido está listo</title>
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
              padding: 20px; 
              margin: 0; 
            }
            .container { 
              max-width: 650px; 
              margin: 0 auto; 
              background: white; 
              border-radius: 20px; 
              overflow: hidden; 
              box-shadow: 0 20px 40px rgba(0,0,0,0.15); 
            }
            .header { 
              background: linear-gradient(135deg, #1e1b4b, #312e81, #4c1d95); 
              color: white; 
              padding: 40px 30px; 
              text-align: center; 
              position: relative;
            }
            .header::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100"><polygon fill="%23ffffff10" points="0,0 1000,0 1000,100 0,80"/></svg>') bottom;
              background-size: cover;
            }
            .header h1 { 
              margin: 0; 
              font-size: 36px; 
              font-weight: 700;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
              position: relative;
              z-index: 1;
            }
            .header p { 
              margin: 10px 0 0; 
              font-size: 18px;
              opacity: 0.9; 
              position: relative;
              z-index: 1;
            }
            .content { 
              padding: 40px 30px; 
              background: #fafafa;
            }
            .order-info { 
              background: linear-gradient(135deg, #10b981, #059669); 
              color: white; 
              padding: 25px; 
              border-radius: 15px; 
              margin: 25px 0; 
              text-align: center;
              box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
            }
            .order-info h2 {
              margin: 0 0 15px 0;
              font-size: 24px;
              font-weight: 700;
            }
            .order-number {
              background: rgba(255,255,255,0.2);
              padding: 12px 20px;
              border-radius: 10px;
              font-size: 18px;
              font-weight: bold;
              letter-spacing: 1px;
              margin: 10px 0;
            }
            .product-info {
              background: linear-gradient(135deg, #3b82f6, #1d4ed8);
              color: white;
              padding: 25px;
              border-radius: 15px;
              margin: 25px 0;
              box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
            }
            .product-info h3 {
              margin: 0 0 15px 0;
              font-size: 22px;
              font-weight: 700;
            }
            .product-count {
              font-size: 32px;
              font-weight: 900;
              color: #fbbf24;
              text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
              margin: 10px 0;
            }
            .drive-section { 
              background: linear-gradient(135deg, #10b981, #047857); 
              color: white; 
              padding: 30px; 
              border-radius: 20px; 
              margin: 30px 0; 
              text-align: center;
              box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
            }
            .drive-section h3 {
              margin: 0 0 20px 0;
              font-size: 24px;
              font-weight: 700;
            }
            .drive-btn { 
              display: inline-block; 
              background: linear-gradient(135deg, #ffffff, #f3f4f6); 
              color: #059669; 
              padding: 18px 35px; 
              text-decoration: none; 
              border-radius: 12px; 
              font-weight: 700; 
              font-size: 18px;
              margin: 15px 0; 
              box-shadow: 0 8px 20px rgba(0,0,0,0.15);
              transition: all 0.3s ease;
              border: 3px solid rgba(255,255,255,0.3);
            }
            .drive-btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 30px rgba(0,0,0,0.2);
            }
            .features-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
              margin: 30px 0;
            }
            .feature-card {
              background: white;
              padding: 20px;
              border-radius: 12px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              border-left: 4px solid #3b82f6;
            }
            .feature-card h4 {
              margin: 0 0 10px 0;
              color: #1f2937;
              font-size: 16px;
              font-weight: 600;
            }
            .feature-card p {
              margin: 0;
              color: #6b7280;
              font-size: 14px;
              line-height: 1.5;
            }
            .steps {
              background: white;
              padding: 25px;
              border-radius: 15px;
              margin: 25px 0;
              box-shadow: 0 5px 20px rgba(0,0,0,0.08);
            }
            .steps h3 {
              margin: 0 0 20px 0;
              color: #1f2937;
              font-size: 20px;
              font-weight: 700;
            }
            .steps ol {
              margin: 0;
              padding-left: 20px;
            }
            .steps li {
              margin: 10px 0;
              color: #374151;
              font-size: 16px;
              line-height: 1.6;
            }
            .footer { 
              background: linear-gradient(135deg, #1f2937, #111827); 
              color: #9ca3af; 
              padding: 30px; 
              text-align: center; 
            }
            .footer h4 {
              color: white;
              margin: 0 0 10px 0;
              font-size: 18px;
              font-weight: 700;
            }
            .footer p {
              margin: 5px 0;
              font-size: 14px;
            }
            .footer a {
              color: #10b981;
              text-decoration: none;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 tucita.ia</h1>
              <p>Automatizaciones IA para el futuro</p>
            </div>
            
            <div class="content">
              <div class="order-info">
                <h2>✅ ¡Pedido Completado con Éxito!</h2>
                <div class="order-number">Número de Pedido: ${orderId}</div>
                <p style="margin: 15px 0 0 0; font-size: 16px;">
                  Fecha: ${new Date().toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>

              <div class="product-info">
                <h3>📦 Tu Compra</h3>
                <div class="product-count">+2000 Automatizaciones</div>
                <p style="margin: 0; font-size: 16px; opacity: 0.9;">
                  Paquete completo de workflows de n8n listos para usar
                </p>
              </div>

              <div class="drive-section">
                <h3>📁 Acceso Inmediato a Google Drive</h3>
                <p style="margin: 0 0 20px 0; font-size: 16px; opacity: 0.95;">
                  Todos tus archivos están disponibles ahora mismo en nuestra carpeta exclusiva
                </p>
                <a href="${googleDriveLink}" class="drive-btn">
                  🔗 ABRIR GOOGLE DRIVE
                </a>
                <p style="font-size: 13px; margin: 20px 0 0 0; opacity: 0.8;">
                  ✨ Acceso directo • Sin descargas • Siempre actualizado
                </p>
              </div>

              <div class="features-grid">
                <div class="feature-card">
                  <h4>🤖 Automatizaciones IA</h4>
                  <p>Workflows inteligentes para ChatGPT, Claude, y otros modelos de IA</p>
                </div>
                <div class="feature-card">
                  <h4>💼 CRM y Ventas</h4>
                  <p>Automatiza tu proceso de ventas y gestión de clientes</p>
                </div>
                <div class="feature-card">
                  <h4>📊 Marketing Digital</h4>
                  <p>Campañas automatizadas y análisis de rendimiento</p>
                </div>
                <div class="feature-card">
                  <h4>🔍 Web Scraping</h4>
                  <p>Extrae datos de sitios web de forma automatizada</p>
                </div>
              </div>

              <div class="steps">
                <h3>🚀 Próximos Pasos</h3>
                <ol>
                  <li>Haz click en el botón "ABRIR GOOGLE DRIVE" de arriba</li>
                  <li>Explora las carpetas y descarga los workflows que necesites</li>
                  <li>Importa los archivos .json en tu instancia de n8n</li>
                  <li>Personaliza las automatizaciones según tus necesidades</li>
                  <li>¡Disfruta del poder de la automatización!</li>
                </ol>
              </div>
            </div>
            
            <div class="footer">
              <h4>tucita.ia</h4>
              <p>Automatizaciones Inteligentes para el Futuro</p>
              <p>¿Necesitas ayuda? Responde a este email o visita nuestro soporte</p>
              <p style="margin-top: 15px; font-size: 12px; opacity: 0.7;">
                Este email confirma tu compra. Guarda este mensaje para futuras referencias.
              </p>
            </div>
          </div>
        </body>
        </html>
      `;

      const mailOptions = {
        from: `"tucita.ia - Automatizaciones IA" <${process.env.GMAIL_USER}>`,
        to: customerEmail,
        subject: `🚀 tucita.ia - Tu pedido ${orderId} está listo | +2000 Automatizaciones`,
        html: emailHTML
      };

      const result = await transporter.sendMail(mailOptions);
      console.log('✅ Beautiful email sent successfully:', result.messageId);
      console.log(`📧 Sent to: ${customerEmail}`);
      console.log(`📦 Order: ${orderId}`);
      console.log(`🔗 Google Drive: ${googleDriveLink}`);
      return true;
    } catch (error) {
      console.error('Error sending beautiful email:', error);
      return false;
    }
  }

  // Método legacy con tokens (mantener para compatibilidad)
  async sendSimpleNotification(customerEmail: string, orderId: string): Promise<boolean> {
    // Redirigir al nuevo método sin tokens
    return this.sendDirectAttachments(customerEmail, orderId);
  }
}

// Exportar clase e instancia única
const emailService = new EmailService();
export { EmailService, emailService };