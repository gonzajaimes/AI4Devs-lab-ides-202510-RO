import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Crear directorio uploads si no existe
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configuración de multer para almacenar archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `cv-${uniqueSuffix}${ext}`);
  }
});

// Validación de tipo de archivo
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedExtensions = ['.pdf', '.docx', '.doc'];
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten archivos PDF o DOCX'));
  }
};

// Middleware de multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

// Validación de email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Interface para el body del request
interface CreateCandidateBody {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: string;
  experience?: string;
}

// POST /api/candidates - Crear nuevo candidato
router.post('/', upload.single('cvFile'), async (req: Request, res: Response) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      education,
      experience
    } = req.body as CreateCandidateBody;

    // Validaciones de campos obligatorios
    if (!firstName || !lastName || !email) {
      // Eliminar archivo si se subió
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        status: 'error',
        message: 'Los campos firstName, lastName y email son obligatorios'
      });
    }

    // Validar formato de email
    if (!isValidEmail(email)) {
      // Eliminar archivo si se subió
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        status: 'error',
        message: 'El formato del email no es válido'
      });
    }

    // Verificar si el email ya existe
    const existingCandidate = await prisma.candidate.findUnique({
      where: { email }
    });

    if (existingCandidate) {
      // Eliminar archivo si se subió
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        status: 'error',
        message: 'Ya existe un candidato con este email'
      });
    }

    // Preparar datos para crear el candidato
    const candidateData: any = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || null,
      address: address?.trim() || null,
      education: education?.trim() || null,
      experience: experience?.trim() || null,
      cvUrl: req.file ? `/uploads/${req.file.filename}` : null
    };

    // Crear candidato en la base de datos
    const newCandidate = await prisma.candidate.create({
      data: candidateData
    });

    return res.status(201).json({
      status: 'success',
      message: 'Candidato creado exitosamente',
      data: {
        id: newCandidate.id,
        firstName: newCandidate.firstName,
        lastName: newCandidate.lastName,
        email: newCandidate.email,
        phone: newCandidate.phone,
        address: newCandidate.address,
        education: newCandidate.education,
        experience: newCandidate.experience,
        cvUrl: newCandidate.cvUrl,
        createdAt: newCandidate.createdAt,
        updatedAt: newCandidate.updatedAt
      }
    });

  } catch (error: any) {
    // Eliminar archivo si se subió y hubo error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Error al eliminar archivo:', unlinkError);
      }
    }

    console.error('Error al crear candidato:', error);

    // Manejar error de multer (archivo)
    if (error instanceof multer.MulterError) {
      return res.status(400).json({
        status: 'error',
        message: error.code === 'LIMIT_FILE_SIZE' 
          ? 'El archivo es demasiado grande (máximo 5MB)' 
          : `Error al subir archivo: ${error.message}`
      });
    }

    // Error de validación de tipo de archivo
    if (error.message === 'Solo se permiten archivos PDF o DOCX') {
      return res.status(400).json({
        status: 'error',
        message: error.message
      });
    }

    return res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor al crear el candidato'
    });
  }
});

export default router;
