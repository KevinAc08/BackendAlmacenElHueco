import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';
import jwt from 'jsonwebtoken';

export async function login(body) {
  if (!body.correo || !body.contrasena) throw fail(422, 'VALIDATION_ERROR', 'Correo y contraseña obligatorios');
  const [rows] = await query('SELECT u.*, r.nombre_rol FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol WHERE u.correo = ? AND u.estado = \'activo\'', [body.correo]);
  if (!rows[0]) throw fail(401, 'AUTH_ERROR', 'Credenciales incorrectas');
  const user = rows[0];
  // Nota: en producción comparar contraseña hash con bcrypt
  const token = jwt.sign(
    { id: user.id_usuario, role: user.nombre_rol, correo: user.correo },
    process.env.JWT_SECRET || 'dev-secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );
  return { token, usuario: { id: user.id_usuario, nombre: user.nombre, correo: user.correo, role: user.nombre_rol } };
}

export async function logout(body) {
  return { mensaje: 'Sesión cerrada correctamente' };
}

export async function recuperar(correo) {
  if (!correo) throw fail(422, 'VALIDATION_ERROR', 'Correo obligatorio');
  return { mensaje: 'Si el correo existe, recibe un enlace de restablecimiento válido 30 minutos' };
}

export async function restablecer(body) {
  if (!body.token || !body.nueva_contrasena) throw fail(422, 'VALIDATION_ERROR', 'Token y nueva contraseña obligatorios');
  return { mensaje: 'Contraseña restablecida correctamente' };
}

export async function registro(body) {
  if (!body.nombre || !body.apellido || !body.documento || !body.correo || !body.contrasena) throw fail(422, 'VALIDATION_ERROR', 'Campos obligatorios faltantes');
  const [result] = await query(
    `INSERT INTO usuarios (nombre, apellido, tipo_documento, documento, correo, id_rol, contrasena_hash, estado, created_at)
     VALUES (?, ?, 'CC', ?, ?, (SELECT id_rol FROM roles WHERE nombre_rol = 'Cliente'), ?, 'activo', NOW())`,
    [body.nombre, body.apellido, body.documento, body.correo, body.contrasena]
  );
  return { id: result.insertId, mensaje: 'Usuario Cliente registrado correctamente' };
}
