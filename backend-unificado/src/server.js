import 'dotenv/config';
import { createApp } from './app.js';
import { pool } from './config/db.js';

const port = Number(process.env.PORT || 3000);

async function start() {
  try {
    // Verificar conexión a MySQL
    await pool.query('SELECT 1');
    console.log('✅ Conexión a MySQL establecida');

    const app = createApp();
    app.listen(port, () => {
      console.log(`🚀 API Almacén El Hueco escuchando en puerto ${port}`);
      console.log(`📋 Entorno: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

start();
