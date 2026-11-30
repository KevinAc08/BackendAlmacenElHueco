# Plan — Spec 005: Productos y existencias

## Objetivo
Gestionar productos con características, precios y existencias; controlar stock mínimo y publicar catálogo para clientes.

## Historias de usuario cubiertas
- HU-34 — Crear un producto (RF-PRD-01 a 04)
- HU-35 — Editar un producto (RF-PRD-05 a 07)
- HU-36 — Cambiar estado de un producto (RF-PRD-08 a 10)
- HU-37 — Listar productos (RF-PRD-11, RF-PRD-12)
- HU-38 — Buscar productos (RF-PRD-13)
- HU-39 — Ver detalle de un producto (RF-PRD-14)
- HU-40 — Analizar comportamiento de un producto (RF-PRD-15)
- HU-41 — Eliminar un producto (RF-PRD-16, RF-PRD-17)
- HU-42 — Alertas de existencias bajas (RF-PRD-18, RF-PRD-19)
- HU-43 — Ajustar existencias por inventario físico (RF-PRD-20 a 22)
- HU-44 — Consultar catálogo (RF-PRD-23, RF-PRD-24)

## Reglas de negocio (RN)
- RN-01: Código único (referencia + talla + color). Existencia nunca negativa.
- RN-02: Precio de venta = costo promedio × (1 + margen). Mayorista 20%, detal 25%.
- RN-03: Las compras suman existencias; ventas y pedidos las restan; anulaciones las devuelven (en transacción).
- RN-04: No se puede modificar existencia por edición (solo compras, ventas, pedidos, ajustes).
- RN-05: No se puede eliminar producto con transacciones asociadas.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/productos | Crear producto |
| POST | /api/v1/productos/:id/imagenes | Subir imágenes |
| PUT | /api/v1/productos/:id | Editar producto |
| PATCH | /api/v1/productos/:id/estado | Cambiar estado |
| GET | /api/v1/productos/sin-ventas?meses= | Productos sin ventas |
| GET | /api/v1/productos | Listar productos paginados |
| GET | /api/v1/productos/buscar?q= | Buscar productos |
| GET | /api/v1/productos/:id | Detalle de producto |
| GET | /api/v1/productos/:id/comportamiento?desde=&hasta= | Comportamiento |
| DELETE | /api/v1/productos/:id | Eliminar producto (sin transacciones) |
| GET | /api/v1/productos/existencias-bajas | Alertas de stock mínimo |
| POST | /api/v1/productos/:id/ajustes | Ajustar existencia |
| GET | /api/v1/productos/:id/movimientos | Kardex |
| GET | /api/v1/catalogo?categoria=&talla=&color=&q= | Catálogo público |

## Trazabilidad
- Spec: specs/005-productos/spec.md
- Implementación: src/modules/productos/
- Depende de: 004-categorias
- Pruebas: test/productos.test.js (por crear)
