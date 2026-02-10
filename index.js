import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import cors from 'cors'; // 1. Importar cors
import { schema } from './src/graphql/schema.js';
import { sequelize } from './src/db/models/index.js'; // 2. Importar desde models/index para cargar relaciones

const app = express();
// 3. Definir un puerto por defecto si el .env falla
const PORT = process.env.APP_PORT || 4000; 

// --- MIDDLEWARES ---

// 4. Habilitar CORS para que React (puerto 5173/3000) pueda consultar el back
app.use(cors()); 

// Middleware para manejar JSON (necesario para las peticiones de Axios)
app.use(express.json());

// --- ROUTES ---

// 5. Usar app.use en lugar de app.all suele ser más compatible con CORS pre-flight
app.use('/graphql', createHandler({ schema }));

// --- SERVER BOOTSTRAP ---

async function bootstrap() {
  try {
    // 6. Usamos authenticate para verificar la conexión
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente.');

    // 7. Sincronización (Opcional si usas migraciones, pero útil para verificar modelos)
    // await sequelize.sync(); 

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}/graphql`);
    });
  } catch (error) {
    console.error('❌ No se pudo conectar a la base de datos:', error);
    process.exit(1);
  }
}

bootstrap();