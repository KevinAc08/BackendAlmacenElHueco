# Plan — Spec 010: Créditos y abonos

## Objetivo
Gestionar créditos (cartera) de mayoristas, estados y anulación; abonos a pedidos y créditos con comprobantes.

## Historias de usuario cubiertas
- HU-80 — Crear un crédito (RF-CRE-01)
- HU-81 — Listar créditos (RF-CRE-02)
- HU-82 — Ver detalle de un crédito (RF-CRE-03)
- HU-83 — Cambiar estado de un crédito (RF-CRE-04)
- HU-84 — Anular un crédito (RF-CRE-05)
- HU-85 — Crear un abono (RF-CRE-06)
- HU-86 — Verificar un abono (RF-CRE-07)
- HU-87 — Listar abonos (RF-CRE-08)
- HU-88 — Ver detalle de un abono (RF-CRE-09)
- HU-89 — Anular un abono (RF-CRE-10)
- HU-90 — Generar PDF de un abono (RF-CRE-11)
- HU-91 — Créditos por vencer (RF-CRE-12)
- HU-92 — Enviar recordatorio de pago (RF-CRE-13)
- HU-93 — Mis créditos (cliente) (RF-CRE-14)
- HU-94 — Mis abonos (cliente) (RF-CRE-15)

## Reglas de negocio (RN)
- RN-01: Un cliente solo puede tener un crédito habilitado a la vez.
- RN-02: No se puede finalizar un crédito con saldo pendiente.
- RN-03: El abono no puede exceder el saldo del pedido.
- RN-04: Al pagar un abono vinculado a crédito, se reduce saldo y se libera cupo.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/creditos | Crear crédito |
| GET | /api/v1/creditos | Listar créditos paginados |
| GET | /api/v1/creditos/por-vencer | Créditos por vencer |
| POST | /api/v1/creditos/:id/recordatorio | Enviar recordatorio |
| GET | /api/v1/creditos/:id | Detalle de crédito |
| PATCH | /api/v1/creditos/:id/estado | Cambiar estado |
| PATCH | /api/v1/creditos/:id/anulacion | Anular crédito |
| GET | /api/v1/clientes/me/creditos | Mis créditos |
| POST | /api/v1/pedidos/:id/abonos | Crear abono (administrador) |
| POST | /api/v1/clientes/me/pedidos/:id/abonos | Crear abono (cliente) |
| PATCH | /api/v1/abonos/:id/verificacion | Verificar abono |
| GET | /api/v1/abonos | Listar abonos paginados |
| GET | /api/v1/clientes/me/abonos | Mis abonos |
| GET | /api/v1/abonos/:id | Detalle de abono |
| PATCH | /api/v1/abonos/:id/anulacion | Anular abono |
| GET | /api/v1/abonos/:id/pdf | PDF de abono |

## Trazabilidad
- Spec: specs/010-creditos-abonos/spec.md
- Implementación: src/modules/creditos/
- Depende de: 009-pedidos
- Pruebas: test/creditos-abonos.test.js (por crear)
