# Plan — Spec 003: Gestión de acceso

## Objetivo
Controlar el ingreso al sistema, el registro de clientes y la recuperación de contraseña.

## Historias de usuario cubiertas
- HU-22 — Iniciar sesión (RF-ACC-01, RF-ACC-02)
- HU-23 — Cerrar sesión (RF-ACC-03)
- HU-24 — Recuperar contraseña (RF-ACC-04)
- HU-25 — Restablecer contraseña (RF-ACC-05)
- HU-26 — Registrarse como cliente (RF-ACC-06, RF-ACC-07)

## Reglas de negocio (RN)
- RN-01: Credenciales obligatorias (correo y contraseña), cuenta debe estar activa.
- RN-02: Bloqueo temporal tras 5 intentos fallidos de inicio de sesión.
- RN-03: El token JWT se invalida al cerrar sesión.
- RN-04: Enlace de restablecimiento de un solo uso, vigencia 30 minutos.
- RN-05: Registro crea usuario Cliente y ficha de cliente al detal.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/auth/login | Iniciar sesión (JWT) |
| POST | /api/v1/auth/logout | Cerrar sesión |
| POST | /api/v1/auth/recuperar | Solicitar restablecimiento |
| POST | /api/v1/auth/restablecer | Definir nueva contraseña |
| POST | /api/v1/auth/registro | Registrarse como cliente |

## Trazabilidad
- Spec: specs/003-gestion-acceso/spec.md
- Implementación: src/modules/acceso/
- Depende de: 002-gestion-usuarios
- Pruebas: test/acceso.test.js (por crear)
