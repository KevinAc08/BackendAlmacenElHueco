CREATE DATABASE IF NOT EXISTS almacen_el_hueco CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE almacen_el_hueco;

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
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pedido_detalle (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT NOT NULL,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL,
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido)
) ENGINE=InnoDB;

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
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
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
  soporte VARCHAR(255) NULL,
  estado ENUM('pagado','pendiente','rechazado','anulado') NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
  FOREIGN KEY (id_credito) REFERENCES creditos(id_credito)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ventas (
  id_venta INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  id_cliente INT NOT NULL,
  id_pedido INT NULL,
  id_vendedor INT NOT NULL,
  metodo_pago ENUM('efectivo','transferencia','credito') NOT NULL,
  fecha DATETIME NOT NULL,
  subtotal DECIMAL(14,2) NOT NULL,
  iva DECIMAL(14,2) NOT NULL,
  total DECIMAL(14,2) NOT NULL,
  estado ENUM('en_proceso','confirmada','anulada') NOT NULL,
  motivo_anulacion VARCHAR(200) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;
