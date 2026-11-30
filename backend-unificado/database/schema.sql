-- Esquema unificado MySQL 8 — Almacén El Hueco
-- Incluye todas las specs 001 a 012 + 013 (geocodificación)

CREATE DATABASE IF NOT EXISTS almacen_el_hueco CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE almacen_el_hueco;

-- ==================== 001 ROLES Y PERMISOS ====================
CREATE TABLE IF NOT EXISTS roles (
  id_rol INT AUTO_INCREMENT PRIMARY KEY,
  nombre_rol VARCHAR(40) NOT NULL UNIQUE,
  descripcion VARCHAR(150),
  estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS permisos (
  id_permiso INT AUTO_INCREMENT PRIMARY KEY,
  nombre_permiso VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(150),
  estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS rol_permisos (
  id_rol INT NOT NULL,
  id_permiso INT NOT NULL,
  PRIMARY KEY (id_rol, id_permiso),
  FOREIGN KEY (id_rol) REFERENCES roles(id_rol) ON DELETE CASCADE,
  FOREIGN KEY (id_permiso) REFERENCES permisos(id_permiso) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==================== 002 GESTIÓN DE USUARIOS ====================
CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  apellido VARCHAR(50) NOT NULL,
  tipo_documento ENUM('CC','CE','NIT','TI','Pasaporte') NOT NULL,
  documento VARCHAR(15) NOT NULL UNIQUE,
  correo VARCHAR(100) NOT NULL UNIQUE,
  celular VARCHAR(20),
  direccion VARCHAR(200),
  ciudad VARCHAR(50),
  id_rol INT NOT NULL,
  contrasena_hash VARCHAR(255) NOT NULL,
  estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_rol) REFERENCES roles(id_rol)
) ENGINE=InnoDB;

-- ==================== 004 CATEGORÍAS ====================
CREATE TABLE IF NOT EXISTS categorias (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE,
  descripcion VARCHAR(200),
  id_categoria_padre INT NULL,
  estado ENUM('activa','inactiva') NOT NULL DEFAULT 'activa',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_categoria_padre) REFERENCES categorias(id_categoria)
) ENGINE=InnoDB;

-- ==================== 005 PRODUCTOS ====================
CREATE TABLE IF NOT EXISTS productos (
  id_producto INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(300),
  id_categoria INT NOT NULL,
  talla VARCHAR(10),
  color VARCHAR(30),
  costo DECIMAL(12,2) NOT NULL DEFAULT 0,
  precio_mayorista DECIMAL(12,2) NOT NULL DEFAULT 0,
  precio_detal DECIMAL(12,2) NOT NULL DEFAULT 0,
  existencia INT NOT NULL DEFAULT 0,
  stock_minimo INT NOT NULL DEFAULT 0,
  unidades_separadas INT NOT NULL DEFAULT 0,
  estado ENUM('activo','inactivo','descontinuado') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS producto_imagenes (
  id_imagen INT AUTO_INCREMENT PRIMARY KEY,
  id_producto INT NOT NULL,
  url VARCHAR(500) NOT NULL,
  nombre_archivo VARCHAR(255),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS movimientos_inventario (
  id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
  id_producto INT NOT NULL,
  tipo ENUM('entrada','salida','ajuste','anulacion') NOT NULL,
  cantidad INT NOT NULL,
  motivo VARCHAR(200),
  documento_referencia VARCHAR(50),
  id_usuario INT,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto),
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
) ENGINE=InnoDB;

-- ==================== 006 PROVEEDORES ====================
CREATE TABLE IF NOT EXISTS proveedores (
  id_proveedor INT AUTO_INCREMENT PRIMARY KEY,
  nit VARCHAR(20) NOT NULL UNIQUE,
  razon_social VARCHAR(150) NOT NULL UNIQUE,
  regimen VARCHAR(50),
  ciudad VARCHAR(50),
  ubicacion VARCHAR(200),
  direccion VARCHAR(200),
  contacto_nombre VARCHAR(100),
  contacto_documento VARCHAR(15) UNIQUE,
  correo VARCHAR(100),
  telefono VARCHAR(30),
  acepta_tratamiento_datos BOOLEAN NOT NULL DEFAULT FALSE,
  estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==================== 007 COMPRAS ====================
CREATE TABLE IF NOT EXISTS compras (
  id_compra INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_proveedor INT NOT NULL,
  metodo_pago ENUM('efectivo','transferencia') NOT NULL,
  fecha_compra DATETIME NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL DEFAULT 0,
  iva DECIMAL(14,2) NOT NULL DEFAULT 0,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  estado ENUM('registrada','anulada') NOT NULL DEFAULT 'registrada',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_proveedor) REFERENCES proveedores(id_proveedor)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS compra_detalle (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_compra INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  costo_unitario DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL,
  FOREIGN KEY (id_compra) REFERENCES compras(id_compra) ON DELETE CASCADE,
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
) ENGINE=InnoDB;

-- ==================== 008 CLIENTES ====================
CREATE TABLE IF NOT EXISTS clientes (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  tipo ENUM('mayorista','detal') NOT NULL DEFAULT 'detal',
  nit VARCHAR(20),
  razon_social VARCHAR(150),
  nombre_contacto VARCHAR(100),
  documento VARCHAR(15),
  correo VARCHAR(100),
  telefono VARCHAR(30),
  direccion VARCHAR(200),
  ciudad VARCHAR(50),
  id_vendedor INT,
  acepta_tratamiento_datos BOOLEAN NOT NULL DEFAULT FALSE,
  estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_vendedor) REFERENCES usuarios(id_usuario)
) ENGINE=InnoDB;

-- ==================== 009 PEDIDOS ====================
CREATE TABLE IF NOT EXISTS pedidos (
  id_pedido INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_cliente INT NOT NULL,
  metodo_pago ENUM('efectivo','transferencia','credito') NOT NULL,
  fecha DATETIME NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL DEFAULT 0,
  iva DECIMAL(14,2) NOT NULL DEFAULT 0,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  saldo DECIMAL(14,2) NOT NULL DEFAULT 0,
  estado ENUM('pendiente','confirmado','preparacion','entregado','enviado','anulado') NOT NULL DEFAULT 'pendiente',
  vencimiento DATETIME NULL,
  motivo_anulacion VARCHAR(200),
  id_vendedor INT,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
  FOREIGN KEY (id_vendedor) REFERENCES usuarios(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pedido_detalle (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL,
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
) ENGINE=InnoDB;

-- ==================== 010 CRÉDITOS Y ABONOS ====================
CREATE TABLE IF NOT EXISTS creditos (
  id_credito INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_cliente INT NOT NULL,
  cupo DECIMAL(14,2) NOT NULL,
  cupo_disponible DECIMAL(14,2) NOT NULL,
  saldo DECIMAL(14,2) NOT NULL DEFAULT 0,
  estado ENUM('habilitado','vencido','finalizado','anulado') NOT NULL DEFAULT 'habilitado',
  fecha_otorgamiento DATETIME NOT NULL,
  dia_pago TINYINT NOT NULL,
  motivo_anulacion VARCHAR(200),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS abonos (
  id_abono INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_pedido INT NOT NULL,
  id_credito INT NULL,
  id_cliente INT NOT NULL,
  valor DECIMAL(14,2) NOT NULL,
  metodo_pago VARCHAR(30) NOT NULL,
  fecha DATETIME NOT NULL,
  soporte VARCHAR(255),
  estado ENUM('pagado','pendiente','rechazado','anulado') NOT NULL,
  saldo_restante DECIMAL(14,2),
  motivo_rechazo VARCHAR(200),
  motivo_anulacion VARCHAR(200),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
  FOREIGN KEY (id_credito) REFERENCES creditos(id_credito),
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
) ENGINE=InnoDB;

-- ==================== 011 VENTAS ====================
CREATE TABLE IF NOT EXISTS ventas (
  id_venta INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_cliente INT NOT NULL,
  id_pedido INT NULL,
  id_vendedor INT NOT NULL,
  metodo_pago ENUM('efectivo','transferencia','credito') NOT NULL,
  fecha DATETIME NOT NULL,
  fecha_confirmacion DATETIME NULL,
  subtotal DECIMAL(14,2) NOT NULL,
  iva DECIMAL(14,2) NOT NULL,
  total DECIMAL(14,2) NOT NULL,
  estado ENUM('en_proceso','confirmada','anulada') NOT NULL DEFAULT 'en_proceso',
  motivo_anulacion VARCHAR(200),
  fecha_anulacion DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
  FOREIGN KEY (id_vendedor) REFERENCES usuarios(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS venta_detalle (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_venta INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(12,2) NOT NULL,
  costo_unitario DECIMAL(12,2) NOT NULL DEFAULT 0,
  subtotal DECIMAL(14,2) NOT NULL,
  FOREIGN KEY (id_venta) REFERENCES ventas(id_venta) ON DELETE CASCADE,
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
) ENGINE=InnoDB;

-- ==================== 012 DESEMPEÑO ====================
CREATE TABLE IF NOT EXISTS indicadores_cache (
  id_indicador INT AUTO_INCREMENT PRIMARY KEY,
  tipo VARCHAR(50) NOT NULL,
  periodo VARCHAR(20) NOT NULL,
  valor JSON NOT NULL,
  calculado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==================== 013 GEOCODIFICACIÓN Y DISTANCIA ====================
CREATE TABLE IF NOT EXISTS geocodificacion_cache (
  id_cache INT AUTO_INCREMENT PRIMARY KEY,
  consulta VARCHAR(255) NOT NULL UNIQUE,
  tipo ENUM('busqueda','inversa','distancia','ruta') NOT NULL,
  resultado JSON NOT NULL,
  fuente ENUM('nominatim','openrouteservice') NOT NULL,
  expira_en DATETIME NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS zonas_entrega (
  id_zona INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  ciudad VARCHAR(50) NOT NULL,
  direccion_referencia VARCHAR(200),
  latitud DECIMAL(10,7),
  longitud DECIMAL(10,7),
  costo_base DECIMAL(12,2) NOT NULL DEFAULT 0,
  costo_por_km DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado ENUM('activa','inactiva') NOT NULL DEFAULT 'activa',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS envios (
  id_envio INT AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT NOT NULL,
  id_zona INT NULL,
  direccion_entrega VARCHAR(200) NOT NULL,
  latitud DECIMAL(10,7),
  longitud DECIMAL(10,7),
  distancia_km DECIMAL(10,3),
  tiempo_estimado_min INT,
  costo_envio DECIMAL(12,2),
  transportadora VARCHAR(100),
  guia VARCHAR(50),
  estado ENUM('pendiente','en_ruta','entregado','incidencia') NOT NULL DEFAULT 'pendiente',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
  FOREIGN KEY (id_zona) REFERENCES zonas_entrega(id_zona)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recordatorios (
  id_recordatorio INT AUTO_INCREMENT PRIMARY KEY,
  id_credito INT NULL,
  id_cliente INT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  medio ENUM('correo','whatsapp','llamada') NOT NULL,
  estado ENUM('pendiente','enviado','leido') NOT NULL DEFAULT 'pendiente'
) ENGINE=InnoDB;
