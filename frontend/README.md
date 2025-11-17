# Frontend - LTI ATS

Aplicación frontend del Sistema de Seguimiento de Talento (ATS), desarrollada con React y TypeScript.

## 🎯 Características

- ✅ Dashboard principal del reclutador
- ✅ Formulario completo de candidatos con validación
- ✅ Subida de archivos CV (PDF/DOCX)
- ✅ Validación en tiempo real
- ✅ Manejo de estados (loading, success, error)
- ✅ Diseño responsive
- ✅ Navegación con React Router

## 📦 Instalación

```bash
npm install
```

## 🚀 Comandos Disponibles

### `npm start`

Inicia la aplicación en modo desarrollo.
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

La página se recargará automáticamente cuando hagas cambios.
También verás errores de lint en la consola.

### `npm run build`

Crea una versión optimizada para producción en la carpeta `build`.
El build está minificado y listo para deployment.

### `npm test`

Ejecuta los tests en modo interactivo.

## 🗂️ Estructura del Proyecto

```
src/
├── App.tsx              # Componente principal + Router
├── App.css             # Estilos del Dashboard
├── index.tsx           # Punto de entrada
├── pages/              # Páginas de la aplicación
│   ├── AddCandidate.tsx    # Formulario de candidatos
│   └── AddCandidate.css    # Estilos del formulario
└── ...
```

## 🎨 Componentes Principales

### Dashboard (App.tsx)

Página principal del sistema que muestra:
- Header con branding
- Botón principal "Añadir Candidato"
- Navegación a la página de formulario

**Ruta:** `/`

### AddCandidate

Formulario completo para añadir candidatos con:

**Campos obligatorios:**
- firstName (Nombre)
- lastName (Apellido)  
- email (Email con validación)

**Campos opcionales:**
- phone (Teléfono)
- address (Dirección)
- education (Educación - textarea)
- experience (Experiencia - textarea)
- cvFile (Archivo CV - PDF/DOCX)

**Validaciones:**
- Campos obligatorios
- Formato de email
- Tipo de archivo (solo PDF/DOCX)

**Estados:**
- Loading durante envío
- Success con mensaje verde
- Error con mensaje rojo
- Validación en tiempo real

**Ruta:** `/add-candidate`

## 🔌 Integración con Backend

La aplicación se conecta al backend en `http://localhost:3010`

### Endpoint utilizado

**POST** `/api/candidates`
- Content-Type: `multipart/form-data`
- Envía FormData con todos los campos del candidato
- Incluye archivo CV si fue seleccionado

### Manejo de Respuestas

**Éxito (201):**
```json
{
  "status": "success",
  "message": "Candidato creado exitosamente",
  "data": { ... }
}
```

**Error (400/500):**
```json
{
  "status": "error",
  "message": "Descripción del error"
}
```

## 🎨 Estilos

### Paleta de Colores

- **Primary:** `#007bff` (Azul)
- **Success:** `#d4edda` (Verde claro)
- **Error:** `#f8d7da` (Rojo claro)
- **Background:** `#f5f5f5` (Gris claro)

### Diseño Responsive

- **Desktop:** Grid de 2 columnas para campos
- **Tablet/Mobile:** Columna única, botones full-width
- **Breakpoint:** 768px

## 📱 Navegación

La aplicación usa React Router DOM v6:

```typescript
<Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/add-candidate" element={<AddCandidate />} />
</Routes>
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Con coverage
npm test -- --coverage
```

## 🔧 Configuración

### Variables de Entorno

No se requieren variables de entorno específicas. La URL del backend está hardcodeada en el código por simplicidad en desarrollo.

Para producción, considera crear un archivo `.env`:

```env
REACT_APP_API_URL=https://tu-backend.com
```

Y usar:
```typescript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';
```

## 📝 Notas de Desarrollo

### TypeScript

El proyecto usa TypeScript con configuración estricta. Todos los componentes están tipados.

**Interfaces principales:**

```typescript
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  experience: string;
  cvFile: File | null;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  cvFile?: string;
}
```

### Hooks Utilizados

- `useState` - Manejo de estado del formulario
- `FormEvent` - Tipado de eventos
- `ChangeEvent` - Tipado de cambios en inputs

### Validaciones

Validaciones implementadas en el frontend:

1. **Campos obligatorios:** firstName, lastName, email
2. **Email válido:** Regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
3. **Archivo válido:** Solo `.pdf`, `.doc`, `.docx`

## 🐛 Solución de Problemas

### Puerto 3000 ocupado

```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# O usar otro puerto
PORT=3001 npm start
```

### Error de CORS

El backend debe tener CORS configurado para `http://localhost:3000`

### Error de conexión al backend

Verificar que:
1. El backend esté corriendo en `localhost:3010`
2. PostgreSQL esté iniciado
3. No haya firewall bloqueando

## 📚 Recursos

- [Create React App Documentation](https://create-react-app.dev/)
- [React Documentation](https://reactjs.org/)
- [React Router Documentation](https://reactrouter.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🚢 Deployment

### Build para Producción

```bash
npm run build
```

Esto crea una carpeta `build/` con archivos estáticos optimizados.

### Opciones de Hosting

- **Vercel** (recomendado para React)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

### Configuración para Producción

Asegúrate de:
1. Actualizar la URL del backend en el código
2. Configurar variables de entorno
3. Habilitar HTTPS
4. Configurar CORS en el backend para el dominio de producción

## 👥 Contribuir

Ver el README principal del proyecto para instrucciones de contribución.

## 📄 Licencia

Este proyecto es parte del sistema LTI ATS. Ver LICENSE.md en la raíz del proyecto.
