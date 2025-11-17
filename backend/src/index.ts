import { Request, Response, NextFunction } from 'express';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import candidatesRoutes from './routes/candidates.routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

dotenv.config();
const prisma = new PrismaClient();

export const app = express();
export default prisma;

const port = 3010;

// Middlewares
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (uploads)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Rutas
app.get('/', (req, res) => {
  res.send('Hola LTI!');
});

app.use('/api/candidates', candidatesRoutes);

// Manejo de rutas no encontradas
app.use(notFoundHandler);

// Middleware centralizado de manejo de errores
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
