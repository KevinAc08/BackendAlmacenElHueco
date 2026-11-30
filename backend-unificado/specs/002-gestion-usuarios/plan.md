# Plan — Spec 002: Gestión de usuarios

## Objetivo
Administrar cuentas de usuarios (dueña, vendedores, clientes) y permitir a cada usuario mantener sus datos personales.

## Historias de usuario cubiertas
- HU-12 — Crear usuarios (RF-USR-01, RF-USR-02)
- HU-13 — Listar usuarios (RF-USR-03)
- HU-14 — Buscar usuarios (RF-USR-04)
- HU-15 — Ver detalle de un usuario (RF-USR-05)
- HU-16 — Editar un usuario (RF-USR-06)
- HU-17 — Cambiar estado de un usuario (RF-USR-07)
- HU-18 — Eliminar un usuario (RF-USR-08, RF-USR-09)
- HU-19 — Ver mi información (RF-USR-10)
- HU-20 — Editar mi información (RF-USR-11)
- HU-21 — Generar reporte de usuarios (RF-USR-12)

## Reglas de negocio (RN)
- RN-01: Un usuario debe tener nombre, apellido, documento, correo único, rol y contraseña.
- RN-02: Solo el Administrador puede crear, editar, cambiar estado y eliminar usuarios.
- RN-03: No se puede eliminar al único Administrador ni usuarios con dependencias (pedidos, ventas).
- RN-04: El Vendedor solo puede editar sus propios datos personales (no documento, ubicación ni rol).

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/usuarios | Crear usuario |
| GET | /api/v1/usuarios | Listar usuarios paginados |
| GET | /api/v1/usuarios/buscar?q= | Buscar usuarios |
| GET | /api/v1/usuarios/:id | Detalle de usuario |
| PUT | /api/v1/usuarios/:id | Editar usuario |
| PATCH | /api/v1/usuarios/:id/estado | Cambiar estado |
| DELETE | /api/v1/usuarios/:id | Eliminar usuario |
| GET | /api/v1/usuarios/me | Ver mi perfil |
| PUT | /api/v1/usuarios/me | Editar mi perfil |
| GET | /api/v1/reportes/usuarios | Reporte por rol y estado |

## Trazabilidad
- Spec: specs/002-gestion-usuarios/spec.md
- Implementación: src/modules/usuarios/
- Depende de: 001-roles-permisos
- Pruebas: test/usuarios.test.js (por crear)
