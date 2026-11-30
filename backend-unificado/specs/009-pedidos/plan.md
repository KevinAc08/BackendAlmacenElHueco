# Plan — Spec 009: Pedidos

## Objetivo
Gestionar pedidos de clientes con separación de productos por 24 horas, estados, productos, anulación, envío e informes.

## Historias de usuario cubiertas
- HU-67 — Registrar un pedido (RF-PED-01 a 03)
- HU-68 — Cliente crea pedido desde catálogo (RF-PED-04, RF-PED-05)
- HU-69 — Agregar productos a un pedido (RF-PED-06)
- HU-70 — Quitar producto de un pedido
- HU-71 — Llevar pedido por estados (RF-PED-07)
- HU-72 — Ver pedidos con estado (RF-PED-08)
- HU-73 — Buscar pedidos (RF-PED-09)
- HU-74 — Ver detalle completo de un pedido (RF-PED-10)
- HU-75 — Anular un pedido (RF-PED-11)
- HU-76 — Generar PDF de un pedido (RF-PED-12)
- HU-77 — Anulación automática a las 24h sin pago (RF-PED-13)
- HU-78 — Registrar envío de pedidos (RF-PED-14)
- HU-79 — Informe de pedidos por periodo y estado (RF-PED-15)

## Reglas de negocio (RN)
- RN-01: Pedido confirmado sin crédito debe pagarse en 24 horas; si no, se anula y devuelve stock.
- RN-02: Pedidos a crédito se cargan a la cartera del cliente (validar cupo disponible).
- RN-03: Al anular pedido, el stock separado vuelve a existencia disponible.
- RN-04: No se pueden modificar pedidos ya confirmados/entregados/enviados/anulados.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/pedidos | Crear pedido |
| POST | /api/v1/clientes/me/pedidos | Crear pedido (cliente autenticado) |
| POST | /api/v1/pedidos/:id/productos | Agregar producto al pedido |
| DELETE | /api/v1/pedidos/:id/productos/:idProducto | Quitar producto |
| PATCH | /api/v1/pedidos/:id/estado | Cambiar estado |
| GET | /api/v1/pedidos | Listar pedidos paginados |
| GET | /api/v1/clientes/me/pedidos | Mis pedidos |
| GET | /api/v1/pedidos/por-vencer | Pedidos por vencer |
| GET | /api/v1/pedidos/:id | Detalle de pedido |
| PATCH | /api/v1/pedidos/:id/anulacion | Anular pedido |
| GET | /api/v1/pedidos/:id/pdf | PDF de pedido |
| PATCH | /api/v1/pedidos/:id/envio | Registrar envío |
| GET | /api/v1/reportes/pedidos | Informe de pedidos |

## Trazabilidad
- Spec: specs/009-pedidos/spec.md
- Implementación: src/modules/pedidos/
- Depende de: 005-productos, 008-clientes
- Pruebas: test/pedidos.test.js (parcialmente creado)
