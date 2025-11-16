# tickets-definidos.md
# Definición de Tickets – Proyecto LTI (Talent Tracking System)

## Contexto del Proyecto

Este proyecto corresponde al sistema LTI – Talent Tracking System, un ATS básico que permite registrar y gestionar candidatos.

La tecnología utilizada incluye:

- Backend: Express + TypeScript
- ORM: Prisma
- Base de datos: PostgreSQL
- Frontend: React (Create React App)

La historia de usuario a implementar es:

"Como reclutador, quiero añadir candidatos al sistema ATS para gestionar su información y procesos de selección."

Para desarrollar esta funcionalidad con calidad y apoyándonos en IA (GitHub Copilot, Cursor), se dividen las tareas en tres tickets técnicos independientes: Base de datos, Backend y Frontend.

---

# TICKET 1 — Modelo de Base de Datos (Prisma + PostgreSQL)

## Objetivo
Definir y crear el modelo Candidate en Prisma y ejecutar la migración correspondiente en PostgreSQL.

## Alcance

El modelo debe incluir los siguientes campos:

| Campo      | Tipo      | Requerido | Descripción                        |
|------------|-----------|-----------|------------------------------------|
| id         | Int       | Sí        | Autoincrement PK                   |
| firstName  | String    | Sí        | Nombre del candidato               |
| lastName   | String    | Sí        | Apellido del candidato             |
| email      | String    | Sí (unique) | Correo electrónico válido       |
| phone      | String?   | No        | Teléfono                           |
| address    | String?   | No        | Dirección                          |
| education  | String?   | No        | Nivel educativo                    |
| experience | String?   | No        | Experiencia laboral                |
| cvUrl      | String?   | No        | Ruta o URL del archivo CV          |
| createdAt  | DateTime  | Sí        | Fecha de creación                  |
| updatedAt  | DateTime  | Sí        | Fecha de actualización             |

## Criterios de Aceptación

- El modelo Candidate está definido en prisma/schema.prisma.
- El campo email tiene restricción unique.
- Prisma genera el cliente sin errores.
- La migración corre correctamente en PostgreSQL.
- La tabla permite inserciones válidas.

## Dependencias
Este ticket habilita los endpoints del backend del Ticket 2.

---

# TICKET 2 — Backend: Endpoint para Crear Candidato (Express + TypeScript)

## Objetivo
Implementar el endpoint REST para registrar nuevos candidatos en el sistema.

## Alcance

### Ruta
POST /api/candidates

### Datos esperados (multipart/form-data)
- firstName  
- lastName  
- email  
- phone  
- address  
- education  
- experience  
- cvFile (PDF o DOCX)

### Validaciones requeridas
- firstName, lastName y email son obligatorios.
- email debe tener formato válido.
- Si se sube archivo, debe ser PDF o DOCX.

### Lógica del endpoint
- Procesar multipart/form-data mediante multer.
- Guardar archivo en /uploads.
- Insertar registro en PostgreSQL vía Prisma.
- Responder en JSON:
  - status
  - message
  - candidate creado
- Manejar errores controlados.

### Estructura sugerida
- routes/candidates.routes.ts  
- controllers/candidates.controller.ts  
- middlewares/upload.ts  

## Criterios de Aceptación
- El endpoint crea candidatos correctamente.
- Los archivos se almacenan en /uploads.
- Manejo adecuado de validaciones y errores.
- Código en TypeScript con tipado correcto.

## Dependencias
Depende del Ticket 1.  
Habilita el formulario del Ticket 3.

---

# TICKET 3 — Frontend: Formulario para Añadir Candidato (React)

## Objetivo
Construir una interfaz funcional que permita al reclutador añadir un nuevo candidato.

## Alcance

### 1. Botón en el dashboard
Texto: "Añadir candidato"  
Comportamiento: Navega a /add-candidate

### 2. Página AddCandidate con formulario

Campos:
- firstName (requerido)
- lastName (requerido)
- email (requerido + validación de formato)
- phone
- address
- education (textarea)
- experience (textarea)
- cvFile (PDF o DOCX)

### 3. Validaciones Frontend
- Campos obligatorios.
- Email válido.
- Archivo PDF o DOCX si se selecciona.

### 4. Envío al Backend
- POST a http://localhost:3010/api/candidates
- FormData multipart/form-data
- Manejo de estados: loading, éxito, error

### 5. Comportamiento UI
- Mostrar mensaje de éxito.
- Limpiar formulario tras enviar.
- Mostrar errores del backend.

### Estructura sugerida
- src/pages/AddCandidate.jsx
- Modificación de App.js para la nueva ruta
- Modificación del dashboard para el botón

## Criterios de Aceptación
- Formulario funcional y validado.
- Comunicación correcta con backend.
- UX clara con mensajes de éxito y error.

## Dependencias
Depende del Ticket 2.

---

# Relación entre los Tickets
TICKET 1 (DB)  
↓  
TICKET 2 (Backend)  
↓  
TICKET 3 (Frontend)

---

# Checklist General

- [ ] Modelo Candidate creado en Prisma  
- [ ] Migración ejecutada  
- [ ] Endpoint POST funcionando  
- [ ] Subida de archivo operativa  
- [ ] Validaciones backend correctas  
- [ ] Formulario React creado  
- [ ] Validaciones frontend correctas  
- [ ] Conexión frontend-backend funcion
