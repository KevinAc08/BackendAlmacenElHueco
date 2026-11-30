# Plan — Spec 004: Categorías de productos

## Objetivo
Organizar el catálogo en categorías jerárquicas (p. ej. Dama › Jeans) para facilitar la búsqueda y el control de existencias.

## Historias de usuario cubiertas
- HU-27 — Agregar una categoría (RF-CAT-01, RF-CAT-02)
- HU-28 — Listar categorías (RF-CAT-03)
- HU-29 — Buscar categorías (RF-CAT-04)
- HU-30 — Ver detalle de una categoría (RF-CAT-05)
- HU-31 — Editar una categoría (RF-CAT-06, RF-CAT-07)
- HU-32 — Eliminar una categoría (RF-CAT-08)
- HU-33 — Cambiar estado de una categoría (RF-CAT-09)

## Reglas de negocio (RN)
- RN-01: Nombre de categoría único, descripción opcional, categoría padre opcional sin ciclos.
- RN-02: No se puede eliminar categoría con productos o subcategorías asociadas.
- RN-03: Las categorías inactivas no se ofrecen al crear productos.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/categorias | Crear categoría |
| GET | /api/v1/categorias | Listar categorías paginadas |
| GET | /api/v1/categorias/buscar?q= | Buscar categorías |
| GET | /api/v1/categorias/:id | Detalle de categoría |
| PATCH | /api/v1/categorias/:id | Editar categoría |
| PUT | /api/v1/categorias/:id | Editar categoría (alternativo) |
| GET | /api/v1/categorias/:id/historial | Historial de cambios |
| POST | /api/v1/categorias/:id/historial/:historyId/restauracion | Restaurar versión |
| DELETE | /api/v1/categorias/:id | Eliminar categoría (si no tiene uso) |
| PATCH | /api/v1/categorias/:id/estado | Cambiar estado (activa/inactiva) |

## Trazabilidad
- Spec: specs/004-categorias/spec.md
- Implementación: src/modules/categorias/
- Depende de: 001-roles-permisos
- Pruebas: test/categorias.test.js (por crear)
