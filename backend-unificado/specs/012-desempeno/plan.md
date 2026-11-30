# Plan — Spec 012: Desempeño organizacional

## Objetivo
Reportes comparativos de ventas, productos destacados (pareto y rotación), ventas por categoría, compras, ganancias y existencias.

## Historias de usuario cubiertas
- HU-104 — Informe de ventas comparativo (RF-DES-01)
- HU-105 — Productos destacados (pareto y rotación) (RF-DES-02)
- HU-106 — Ventas por categoría (RF-DES-03)
- HU-107 — Compras y ganancias (RF-DES-04)

## Reglas de negocio (RN)
- RN-01: Los indicadores excluyen ventas anuladas y compras anuladas.
- RN-02: La rotación utiliza el promedio de existencias registrado en movimientos del periodo.
- RN-03: Los indicadores se restringen al rol Administrador.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/v1/indicadores/ventas-comparativo?periodos=&vendedor= | Ventas comparativo |
| GET | /api/v1/indicadores/pareto-productos?desde=&hasta=&vendedor=&formato= | Pareto productos |
| GET | /api/v1/indicadores/ventas-categoria?desde=&hasta= | Ventas por categoría |
| GET | /api/v1/indicadores/compras-ganancias?mes= | Compras y ganancias |

## Trazabilidad
- Spec: specs/012-desempeno/spec.md
- Implementación: src/modules/desempeno/
- Pruebas: test/desempeno.test.js (por crear)
