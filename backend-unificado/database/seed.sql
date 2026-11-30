-- Datos semilla para demostración — Almacén El Hueco
USE almacen_el_hueco;

-- Roles
INSERT IGNORE INTO roles (nombre_rol, descripcion, estado) VALUES
('Administrador', 'Acceso total al sistema', 'activo'),
('Vendedor', 'Atiende pedidos, ventas y abonos', 'activo'),
('Cliente', 'Consulta catálogo, pedidos y créditos', 'activo');

-- Permisos
INSERT IGNORE INTO permisos (nombre_permiso, descripcion, estado) VALUES
('usuarios_crear', 'Crear usuarios', 'activo'),
('usuarios_ver', 'Ver usuarios', 'activo'),
('pedidos_crear', 'Crear pedidos', 'activo'),
('pedidos_ver', 'Ver pedidos', 'activo'),
('ventas_crear', 'Crear ventas', 'activo'),
('ventas_ver', 'Ver ventas', 'activo'),
('creditos_ver', 'Ver créditos', 'activo'),
('abonos_crear', 'Crear abonos', 'activo'),
('geocodificacion_ver', 'Usar geocodificación', 'activo');

-- Asignar todos los permisos a Administrador
INSERT IGNORE INTO rol_permisos (id_rol, id_permiso)
SELECT 1, id_permiso FROM permisos;

-- Usuario administrador (contraseña en texto plano para demo; en producción usar bcrypt)
INSERT IGNORE INTO usuarios (nombre, apellido, tipo_documento, documento, correo, id_rol, contrasena_hash, estado)
VALUES ('Dueña', 'Almacén', 'CC', '1000000000', 'duena@elhueco.com', 1, 'admin123', 'activo');

-- Usuario vendedor
INSERT IGNORE INTO usuarios (nombre, apellido, tipo_documento, documento, correo, id_rol, contrasena_hash, estado)
VALUES ('Vendedor', 'Uno', 'CC', '1000000001', 'vendedor@elhueco.com', 2, 'vendedor123', 'activo');

-- Categorías
INSERT IGNORE INTO categorias (nombre, descripcion, estado) VALUES
('Dama', 'Ropa para mujer', 'activa'),
('Jeans', 'Pantalones mezclilla', 'activa'),
('Caballero', 'Ropa para hombre', 'activa'),
('Niños', 'Ropa para niños', 'activa');

-- Proveedores
INSERT IGNORE INTO proveedores (nit, razon_social, regimen, ciudad, correo, telefono, acepta_tratamiento_datos, estado)
VALUES
('900123456', 'Telas el Hueco S.A.S.', 'Común', 'Medellín', 'contacto@telerhueco.com', '3001112222', TRUE, 'activo'),
('900654321', 'Confecciones Andina', 'Común', 'Bogotá', 'ventas@confeccionesandina.com', '3013334444', TRUE, 'activo');

-- Clientes
INSERT IGNORE INTO clientes (tipo, nombre_contacto, documento, correo, telefono, ciudad, estado)
VALUES
('detal', 'Cliente Mostrador', '1000000002', 'cliente@detal.com', '3024445555', 'Medellín', 'activo'),
('mayorista', 'Mayorista Uno', '900999888', 'mayorista@uno.com', '3035556666', 'Medellín', 'activo');

-- Productos
INSERT IGNORE INTO productos (codigo, nombre, descripcion, id_categoria, talla, color, costo, precio_mayorista, precio_detal, existencia, stock_minimo, estado)
VALUES
('JSD-2045-30-AZ', 'Jean slim dama azul', 'Jean ajustado dama talla 30 azul', 2, '30', 'Azul', 40000, 48000, 50000, 12, 5, 'activo'),
('CAM-1001-M-BL', 'Camiseta básica blanca', 'Camiseta manga corta blanca', 1, 'M', 'Blanco', 15000, 18000, 20000, 25, 10, 'activo');

-- Crédito para mayorista
INSERT IGNORE INTO creditos (codigo, id_cliente, cupo, cupo_disponible, saldo, estado, fecha_otorgamiento, dia_pago)
VALUES ('CRE-000001', 2, 500000, 350000, 150000, 'habilitado', '2026-11-01', 30);

-- Pedido de ejemplo
INSERT IGNORE INTO pedidos (codigo, id_cliente, metodo_pago, fecha, subtotal, iva, total, saldo, estado, id_vendedor)
VALUES ('PED-000001', 2, 'credito', NOW(), 100000, 19000, 119000, 119000, 'pendiente', 2);
