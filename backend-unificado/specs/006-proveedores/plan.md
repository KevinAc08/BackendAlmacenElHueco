# Plan — Spec 006: Proveedores

## Objetivo
Organizar la información de los proveedores de ropa para gestionar las compras.

## Historias de usuario cubiertas
- HU-45 — Crear un proveedor (RF-PRO-01)
- HU-46 — Listar proveedores (RF-PRO-02)
- HU-47 — Buscar proveedores (RF-PRO-03)
- HU-48 — Ver detalle de un proveedor (RF-PRO-04)
- HU-49 — Modificar un proveedor (RF-PRO-05)
- HU-50 — Cambiar estado de un proveedor (RF-PRO-06)
- HU-51 — Eliminar un proveedor (RF-PRO-07)

## Reglas de negocio (RN)
- RN-01: NIT y razón social únicos.
- RN-02: No se puede cambiar NIT o razón social si tiene compras asociadas.
- RN-03: No se puede eliminar proveedor con compras asociadas.
- RN-04: El proveedor debe aceptar tratamiento de datos (Ley 1581 de 2012).

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/proveedores | Crear proveedor |
| GET | /api/v1/proveedores | Listar proveedores paginados |
| GET | /api/v1/proveedores/buscar?q= | Buscar proveedores |
| GET | /api/v1/proveedores/:id | Detalle de proveedor |
| PUT | /api/v1/proveedores/:id | Modificar proveedor |
| PATCH | /api/v1/proveedores/:id/estado | Cambiar estado |
| DELETE | /api/v1/proveedores/:id | Eliminar proveedor (sin compras) |

## Trazabilidad
- Spec: specs/006-proveedores/spec.md
- Implementación: src/modules/proveedores/
- Depende de: 001-roles-permisos
- Pruebas: test/proveedores.test.js (por crear)
