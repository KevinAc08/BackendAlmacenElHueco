# Plan — Spec 001: Roles y permisos

## Objetivo
Administrar roles y permisos para controlar el acceso a los procesos del aplicativo, con historial de cambios.

## Historias de usuario cubiertas
- HU-01 — Crear un rol (RF-ROL-01, RF-ROL-02)
- HU-02 — Editar un rol (RF-ROL-03, RF-ROL-04, RF-ROL-05)
- HU-03 — Listar roles (RF-ROL-06)
- HU-04 — Buscar un rol (RF-ROL-07)
- HU-05 — Ver el detalle de un rol (RF-ROL-08)
- HU-06 — Cambiar el estado de un rol (RF-ROL-09, RF-ROL-10)
- HU-07 — Eliminar un rol (RF-ROL-11)
- HU-08 — Asociar permisos a un rol (RF-ROL-12, RF-ROL-13)
- HU-09 — Listar los permisos de un rol (RF-ROL-14, RF-ROL-15)
- HU-10 — Buscar los permisos de un rol (RF-ROL-16)
- HU-11 — Remover un permiso de un rol (RF-ROL-17)

## Reglas de negocio (RN)
- RN-01: Un rol debe tener nombre único, descripción y al menos un permiso.
- RN-02: No se puede cambiar el nombre de un rol con usuarios asociados.
- RN-03: No se puede eliminar un rol con usuarios asociados.
- RN-04: Un rol debe mantener al menos un permiso asociado.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/roles | Crear rol |
| GET | /api/v1/roles | Listar roles paginados |
| GET | /api/v1/roles/buscar?q= | Buscar roles por nombre |
| GET | /api/v1/roles/:id | Detalle de rol |
| PUT | /api/v1/roles/:id | Editar rol |
| PATCH | /api/v1/roles/:id/estado | Cambiar estado (activo/inactivo) |
| DELETE | /api/v1/roles/:id | Eliminar rol (si no tiene usuarios) |
| POST | /api/v1/roles/:id/permisos | Asociar permiso a rol |
| GET | /api/v1/roles/:id/permisos | Listar permisos de un rol |
| DELETE | /api/v1/roles/:id/permisos/:idPermiso | Remover permiso de un rol |

## Trazabilidad
- Spec: specs/001-roles-permisos/spec.md
- Implementación: src/modules/roles/
- Pruebas: test/roles.test.js (por crear)
