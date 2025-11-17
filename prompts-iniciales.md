# prompts-iniciales.md
# Prompts utilizados para desarrollar los tickets del proyecto LTI  
# (Pensados para GitHub Copilot / Cursor)

Este documento contiene los prompts utilizados para generar el código del proyecto mediante asistentes de código IA.

---

# PROMPT 1 — Base de Datos (Prisma + PostgreSQL)

Actúa como un Senior Backend Developer experto en Prisma con PostgreSQL.

Necesito que crees un modelo llamado `Candidate` para el sistema ATS.

Requerimientos del modelo:
- id: Int, autoincrement, primary key
- firstName: String (required)
- lastName: String (required)
- email: String (required, unique)
- phone: String?
- address: String?
- education: String?
- experience: String?
- cvUrl: String? (para almacenar la URL o path del archivo PDF/DOCX)
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

Además:
- Crear la migración correspondiente.
- Mostrar los comandos para:
  - Generar migración
  - Aplicar migración
  - Regenerar Prisma Client

El código debe estar completo, organizado y sin errores de sintaxis.

---
# PROMPT 1.1.   Genera rutas y controladores
Crea las carpetas backend/src/routes y backend/src/controllers 
y dentro crea archivos vacíos: 
- candidates.routes.ts
- candidates.controller.ts

No escribas código todavía, solo crea los archivos.


# PROMPT 2 — Backend: Endpoint para Crear Candidato (Express + TypeScript)

Actúa como un Senior Backend Developer experto en Express, TypeScript y Prisma.

Necesito implementar un endpoint para crear candidatos en el sistema ATS.

Requerimientos:
1. Ruta: POST /api/candidates
2. Debe recibir multipart/form-data con:
   - firstName
   - lastName
   - email
   - phone
   - address
   - education
   - experience
   - cvFile (PDF o DOCX)

3. Validaciones:
   - firstName, lastName y email obligatorios
   - email con formato válido
   - si cvFile existe, validar extensión PDF/DOCX

4. Archivo:
   - Usar multer para manejar la subida del archivo
   - Guardar archivo en /uploads con nombre único

5. Base de datos:
   - Insertar registro mediante Prisma
   - Guardar cvUrl con path del archivo

6. Respuesta:
   - JSON con:
     - status: success/error
     - message
     - datos del candidato creado (en éxito)
   - Errores claros y manejados correctamente

Crear:
- Middleware de upload
- Ruta Express
- Controlador con toda la lógica
- Tipado completo en TypeScript

Código limpio, modular y fácil de mantener.

---

# PROMPT 3 — Frontend: Formulario para Añadir Candidato (React)

Actúa como un Senior Frontend Developer experto en React.

Necesito crear un formulario completo llamado `AddCandidate`.

Requerimientos:
- Campos:
  - firstName (required)
  - lastName (required)
  - email (required + validar formato)
  - phone
  - address
  - education (textarea)
  - experience (textarea)
  - cvFile (PDF o DOCX)

- Validaciones frontend:
  - Campos obligatorios
  - Email válido
  - pdf/docx para cvFile

- Envío:
  - POST a http://localhost:3010/api/candidates
  - Usar FormData con multipart/form-data
  - Manejar loading, éxito y error

- Comportamiento:
  - Mostrar mensaje de éxito si se crea el candidato
  - Mostrar errores del backend
  - Limpiar formulario al finalizar

Estructura:
- Crear página AddCandidate.jsx
- Controlar inputs con useState
- Manejar envío con async/await

Código claro y mantenible.

---

# PROMPT 4 — Integración en Dashboard

Necesito agregar un botón visible en el dashboard del reclutador con el texto:

"Añadir candidato"

El botón debe:
- Tener diseño simple y claro
- Ser visible en desktop y móvil
- Navegar a /add-candidate usando React Router

Además:
- Agregar la ruta correspondiente en App.js
- Asegurar que el componente AddCandidate cargue sin errores

---

# PROMPT 5 — Manejo de Errores (Frontend + Backend)

Quiero mejorar la UX agregando manejo claro de errores.

Frontend:
- Mostrar errores en rojo
- Mostrar mensaje si el servidor no responde
- Mostrar errores de validación
- Mostrar errores que vengan del backend (JSON.message)

Backend:
- Para validaciones incorrectas: status 400
- Para errores de archivo: status 400
- Para errores internos: status 500 con mensaje claro
- Nunca exponer stack trace

Generar código de manejo centralizado de errores tanto para el controlador como para el frontend.
