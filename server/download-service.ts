import crypto from 'crypto';
import path from 'path';
import fs from 'fs';

interface DownloadToken {
  id: string;
  customerEmail: string;
  orderId: string;
  createdAt: Date;
  expiresAt: Date;
  downloadsLeft: number;
  files: string[];
}

class DownloadService {
  private tokens = new Map<string, DownloadToken>();

  // Generar token único para descarga segura
  generateSecureDownloadToken(customerEmail: string, orderId: string): string {
    const tokenId = crypto.randomBytes(32).toString('hex');
    
    const token: DownloadToken = {
      id: tokenId,
      customerEmail,
      orderId,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
      downloadsLeft: 3, // Máximo 3 descargas
      files: [
        'workflows.zip',
        'resources.zip'
      ]
    };

    this.tokens.set(tokenId, token);
    
    console.log(`🔗 Token de descarga creado para: ${customerEmail} - ${tokenId}`);
    return tokenId;
  }

  // Validar y usar token de descarga
  validateAndUseToken(tokenId: string, requestedFile?: string): DownloadToken | null {
    const token = this.tokens.get(tokenId);
    
    if (!token) {
      console.warn(`❌ Token no encontrado: ${tokenId}`);
      return null;
    }

    if (new Date() > token.expiresAt) {
      console.warn(`⏰ Token expirado: ${tokenId}`);
      this.tokens.delete(tokenId);
      return null;
    }

    if (token.downloadsLeft <= 0) {
      console.warn(`📥 Sin descargas restantes: ${tokenId}`);
      return null;
    }

    // Reducir contador de descargas disponibles
    token.downloadsLeft--;
    
    console.log(`✅ Descarga autorizada: ${token.customerEmail} - Descargas restantes: ${token.downloadsLeft}`);
    
    if (token.downloadsLeft <= 0) {
      // Eliminar token después de usar todas las descargas
      this.tokens.delete(tokenId);
      console.log(`🗑️ Token eliminado tras uso completo: ${tokenId}`);
    }

    return token;
  }

  // Obtener archivo para descarga
  getFilePath(filename: string): string | null {
    const allowedFiles = [
      'workflows.zip',
      'resources.zip'
    ];

    if (!allowedFiles.includes(filename)) {
      return null;
    }

    const filePath = path.join(process.cwd(), 'server', 'resources', filename);
    
    if (fs.existsSync(filePath)) {
      return filePath;
    }

    return null;
  }

  // Generar URLs de descarga para email
  generateDownloadUrls(tokenId: string, baseUrl: string): { [key: string]: string } {
    return {
      workflows: `${baseUrl}/api/download/${tokenId}/workflows.zip`,
      resources: `${baseUrl}/api/download/${tokenId}/resources.zip`,
      portal: `${baseUrl}/descarga/${tokenId}` // Página de descarga amigable
    };
  }

  // Obtener información del token sin consumirlo
  getTokenInfo(tokenId: string): DownloadToken | null {
    const token = this.tokens.get(tokenId);
    
    if (!token) return null;
    if (new Date() > token.expiresAt) {
      this.tokens.delete(tokenId);
      return null;
    }

    return token;
  }
}

export const downloadService = new DownloadService();