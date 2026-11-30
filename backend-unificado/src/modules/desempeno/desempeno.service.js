import { query } from '../../config/db.js';

export async function ventasComparativo(query) {
  const [rows] = await query(
    `SELECT DATE_FORMAT(fecha, '%Y-%m') AS periodo, SUM(total) AS total_ventas FROM ventas WHERE estado = 'confirmada' GROUP BY periodo ORDER BY periodo DESC`
  );
  return rows;
}

export async function paretoProductos(query) {
  const [rows] = await query(
    `SELECT p.nombre, SUM(vd.cantidad) AS unidades_vendidas, SUM(vd.subtotal) AS total_vendido
     FROM venta_detalle vd JOIN productos p ON vd.id_producto = p.id_producto
     JOIN ventas v ON vd.id_venta = v.id_venta
     WHERE v.estado = 'confirmada'
     GROUP BY p.id_producto
     ORDER BY total_vendido DESC LIMIT 10`
  );
  return rows;
}

export async function ventasCategoria(query) {
  const [rows] = await query(
    `SELECT c.nombre AS categoria, SUM(vd.subtotal) AS total_vendido
     FROM venta_detalle vd JOIN productos p ON vd.id_producto = p.id_producto
     JOIN ventas v ON vd.id_venta = v.id_venta
     JOIN categorias c ON p.id_categoria = c.id_categoria
     WHERE v.estado = 'confirmada'
     GROUP BY c.id_categoria
     ORDER BY total_vendido DESC`
  );
  return rows;
}

export async function comprasGanancias(query) {
  const [rows] = await query(
    `SELECT DATE_FORMAT(fecha_compra, '%Y-%m') AS periodo, SUM(total) AS total_compras FROM compras WHERE estado = 'registrada' GROUP BY periodo ORDER BY periodo DESC`
  );
  return rows;
}
