import { Request, Response, NextFunction } from 'express';

// Clase personalizada para errores de validación
export class ValidationError extends Error {
  statusCode: number;
  
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
    this.statusCode = 400;
  }
}

// Clase personalizada para errores de archivo
export class FileError extends Error {
  statusCode: number;
  
  constructor(message: string) {
    super(message);
    this.name = 'FileError';
    this.statusCode = 400;
  }
}

// Middleware centralizado de manejo de errores
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log del error en el servidor (sin exponer al cliente)
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Errores de validación (400)
  if (err instanceof ValidationError || err.name === 'ValidationError') {
    return res.status(400).json({
      status: 'error',
      message: err.message || 'Error de validación'
    });
  }

  // Errores de archivo (400)
  if (err instanceof FileError || err.name === 'FileError') {
    return res.status(400).json({
      status: 'error',
      message: err.message || 'Error al procesar el archivo'
    });
  }

  // Errores de Multer
  if (err.name === 'MulterError') {
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? 'El archivo es demasiado grande (máximo 5MB)'
      : `Error al subir archivo: ${err.message}`;
    
    return res.status(400).json({
      status: 'error',
      message
    });
  }

  // Errores de Prisma (base de datos)
  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      return res.status(400).json({
        status: 'error',
        message: 'Ya existe un registro con estos datos'
      });
    }
    
    return res.status(500).json({
      status: 'error',
      message: 'Error al procesar la solicitud en la base de datos'
    });
  }

  // Error genérico (500) - No exponer detalles internos
  return res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.statusCode ? err.message : 'Error interno del servidor'
  });
};

// Middleware para rutas no encontradas
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: `Ruta ${req.method} ${req.path} no encontrada`
  });
};
