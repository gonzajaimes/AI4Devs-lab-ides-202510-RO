# LTI - Sistema de Seguimiento de Talento (ATS)

Sistema completo de gestión de candidatos (Applicant Tracking System) desarrollado con React, Express, TypeScript, Prisma y PostgreSQL.

## 📋 Características

- ✅ Gestión completa de candidatos
- ✅ Formulario con validación de datos
- ✅ Subida de archivos CV (PDF/DOCX)
- ✅ Almacenamiento en base de datos PostgreSQL
- ✅ API RESTful con Express y TypeScript
- ✅ Manejo robusto de errores
- ✅ Interfaz responsive y moderna

## 🏗️ Estructura del Proyecto

```
├── backend/                 # Servidor Express + TypeScript
│   ├── src/
│   │   ├── index.ts        # Punto de entrada del servidor
│   │   ├── routes/         # Rutas de la API
│   │   │   └── candidates.routes.ts
│   │   ├── controllers/    # Controladores (vacío por ahora)
│   │   └── middleware/     # Middleware personalizado
│   │       └── errorHandler.ts
│   ├── prisma/
│   │   ├── schema.prisma   # Esquema de base de datos
│   │   └── migrations/     # Migraciones de BD
│   ├── uploads/            # Archivos CV subidos
│   └── .env                # Variables de entorno
│
├── frontend/               # Aplicación React + TypeScript
│   ├── src/
│   │   ├── App.tsx        # Componente principal con rutas
│   │   ├── pages/         # Páginas de la aplicación
│   │   │   ├── AddCandidate.tsx
│   │   │   └── AddCandidate.css
│   │   └── ...
│   └── public/
│
└── docker-compose.yml     # Configuración de Docker para PostgreSQL
```

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js (v14 o superior)
- Docker y Docker Compose
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd AI4Devs-lab-ides-202510-RO
```

### 2. Configurar la base de datos

Iniciar PostgreSQL con Docker:

```bash
docker-compose up -d
```

Esto iniciará una instancia de PostgreSQL en `localhost:5432` con las siguientes credenciales:
- **Usuario:** `LTIdbUser`
- **Contraseña:** `D1ymf8wyQEGthFR1E9xhCq`
- **Base de datos:** `LTIdb`

### 3. Configurar el Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variable de entorno (ya existe el archivo .env)
# Verificar que contenga:
# DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb"

# Aplicar migraciones a la base de datos
npx prisma migrate deploy

# Generar Prisma Client
npx prisma generate

# Iniciar servidor de desarrollo
npm run dev
```

El backend estará corriendo en **http://localhost:3010**

### 4. Configurar el Frontend

En una nueva terminal:

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

El frontend estará disponible en **http://localhost:3000**

## 📱 Uso de la Aplicación

### Dashboard Principal

1. Abre tu navegador en `http://localhost:3000`
2. Verás el dashboard del sistema ATS
3. Click en el botón **"Añadir Candidato"**

### Formulario de Candidatos

**Campos obligatorios:**
- Nombre
- Apellido
- Email (con validación de formato)

**Campos opcionales:**
- Teléfono
- Dirección
- Educación
- Experiencia
- Archivo CV (PDF o DOCX, máximo 5MB)

**Validaciones:**
- Email único (no se permiten duplicados)
- Formato de email válido
- Solo archivos PDF o DOCX para el CV
- Tamaño máximo de archivo: 5MB

### Flujo de Creación

1. Completa el formulario con los datos del candidato
2. (Opcional) Adjunta un archivo CV
3. Click en **"Crear Candidato"**
4. Si todo es correcto, verás un mensaje de éxito
5. El formulario se limpiará automáticamente
6. El candidato se guardará en la base de datos

### Manejo de Errores

La aplicación muestra mensajes claros para:
- ✅ Campos obligatorios faltantes
- ✅ Formato de email inválido
- ✅ Email duplicado
- ✅ Archivo muy grande
- ✅ Tipo de archivo no permitido
- ✅ Errores de conexión al servidor
- ✅ Errores internos del servidor

## 🔌 API Endpoints

### POST `/api/candidates`

Crea un nuevo candidato en el sistema.

**Content-Type:** `multipart/form-data`

**Body:**
```
firstName: string (required)
lastName: string (required)
email: string (required, unique)
phone: string (optional)
address: string (optional)
education: string (optional)
experience: string (optional)
cvFile: File (optional, PDF/DOCX, max 5MB)
```

**Respuesta exitosa (201):**
```json
{
  "status": "success",
  "message": "Candidato creado exitosamente",
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan.perez@example.com",
    "phone": "+34123456789",
    "address": "Calle Mayor 123",
    "education": "Ingeniería Informática",
    "experience": "5 años como desarrollador",
    "cvUrl": "/uploads/cv-1234567890-123456789.pdf",
    "createdAt": "2025-11-16T...",
    "updatedAt": "2025-11-16T..."
  }
}
```

**Respuesta de error (400):**
```json
{
  "status": "error",
  "message": "Los campos firstName, lastName y email son obligatorios"
}
```

## 🗄️ Modelo de Base de Datos

### Candidate

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int | ID autoincremental (PK) |
| firstName | String | Nombre del candidato |
| lastName | String | Apellido del candidato |
| email | String | Email (único) |
| phone | String? | Teléfono (opcional) |
| address | String? | Dirección (opcional) |
| education | String? | Educación (opcional) |
| experience | String? | Experiencia (opcional) |
| cvUrl | String? | Ruta del archivo CV |
| createdAt | DateTime | Fecha de creación |
| updatedAt | DateTime | Fecha de actualización |

## 🛠️ Comandos Útiles

### Backend

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar producción
npm start

# Generar Prisma Client
npx prisma generate

# Aplicar migraciones
npx prisma migrate deploy

# Ver estado de migraciones
npx prisma migrate status

# Crear nueva migración
npx prisma migrate dev --name <nombre>
```

### Frontend

```bash
# Desarrollo
npm start

# Build para producción
npm run build

# Tests
npm test
```

### Docker

```bash
# Iniciar PostgreSQL
docker-compose up -d

# Ver logs
docker-compose logs -f db

# Detener
docker-compose down

# Detener y eliminar volúmenes
docker-compose down -v
```

## 🧪 Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 🔧 Tecnologías Utilizadas

**Backend:**
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Multer (subida de archivos)
- CORS

**Frontend:**
- React 18
- TypeScript
- React Router DOM
- CSS3

**DevOps:**
- Docker & Docker Compose
- ts-node-dev (hot reload)

## 📝 Notas Importantes

1. **CORS:** El backend está configurado para aceptar peticiones desde `localhost:3000` y `localhost:3001`
2. **Archivos CV:** Se almacenan en `backend/uploads/` con nombres únicos
3. **Variables de entorno:** El archivo `.env` ya está configurado pero puedes personalizarlo
4. **Migraciones:** Ya están aplicadas, pero si modificas `schema.prisma` debes crear una nueva migración

## 🐛 Solución de Problemas

### Puerto 3010 en uso
```bash
lsof -ti:3010 | xargs kill -9
```

### Puerto 3000 en uso
```bash
lsof -ti:3000 | xargs kill -9
```

### Error de conexión a PostgreSQL
```bash
# Verificar que Docker esté corriendo
docker ps

# Reiniciar contenedor
docker-compose restart db
```

### Prisma Client desactualizado
```bash
cd backend
npx prisma generate
```

## 👥 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para más detalles.

## Explicación de Directorios y Archivos

- `backend/`: Contiene el código del lado del servidor escrito en Node.js.
  - `src/`: Contiene el código fuente para el backend.
    - `index.ts`: El punto de entrada para el servidor backend.
  - `prisma/`: Contiene el archivo de esquema de Prisma para ORM.
  - `tsconfig.json`: Archivo de configuración de TypeScript.
  - `.env`: Contiene las variables de entorno.
- `frontend/`: Contiene el código del lado del cliente escrito en React.
  - `src/`: Contiene el código fuente para el frontend.
  - `public/`: Contiene archivos estáticos como el archivo HTML e imágenes.
  - `build/`: Contiene la construcción lista para producción del frontend.
- `docker-compose.yml`: Contiene la configuración de Docker Compose para gestionar los servicios de tu aplicación.
- `README.md`: Este archivo contiene información sobre el proyecto e instrucciones sobre cómo ejecutarlo.

## Estructura del Proyecto

El proyecto está dividido en dos directorios principales: `frontend` y `backend`.

### Frontend

El frontend es una aplicación React y sus archivos principales están ubicados en el directorio `src`. El directorio `public` contiene activos estáticos y el directorio `build` contiene la construcción de producción de la aplicación.

### Backend

El backend es una aplicación Express escrita en TypeScript.
- El directorio `src` contiene el código fuente
- El directorio `prisma` contiene el esquema de Prisma.

## Primeros Pasos

Para comenzar con este proyecto, sigue estos pasos:

1. Clona el repositorio.
2. Instala las dependencias para el frontend y el backend:
```sh
cd frontend
npm install

cd ../backend
npm install
```
3. Construye el servidor backend:
```
cd backend
npm run build
````
4. Inicia el servidor backend:
```
cd backend
npm run dev 
```

5. En una nueva ventana de terminal, construye el servidor frontend:
```
cd frontend
npm run build
```
6. Inicia el servidor frontend:
```
cd frontend
npm start
```

El servidor backend estará corriendo en http://localhost:3010 y el frontend estará disponible en http://localhost:3000.

## Docker y PostgreSQL

Este proyecto usa Docker para ejecutar una base de datos PostgreSQL. Así es cómo ponerlo en marcha:

Instala Docker en tu máquina si aún no lo has hecho. Puedes descargarlo desde aquí.
Navega al directorio raíz del proyecto en tu terminal.
Ejecuta el siguiente comando para iniciar el contenedor Docker:
```
docker-compose up -d
```
Esto iniciará una base de datos PostgreSQL en un contenedor Docker. La bandera -d corre el contenedor en modo separado, lo que significa que se ejecuta en segundo plano.

Para acceder a la base de datos PostgreSQL, puedes usar cualquier cliente PostgreSQL con los siguientes detalles de conexión:
 - Host: localhost
 - Port: 5432
 - User: postgres
 - Password: password
 - Database: mydatabase

Por favor, reemplaza User, Password y Database con el usuario, la contraseña y el nombre de la base de datos reales especificados en tu archivo .env.

Para detener el contenedor Docker, ejecuta el siguiente comando:
```
docker-compose down
```
