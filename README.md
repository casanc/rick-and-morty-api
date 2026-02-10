# Rick and Morty API - Backend (Node.js + GraphQL)

Servidor GraphQL construido con Express y Sequelize para gestionar la base de datos de la Ciudadela.

## 🚀 Requisitos Previos

- Node.js (v18 o superior)
- MySQL Server

## Base de datos

```Mermaid
    erDiagram
        CHARACTER ||--o| LOCATION : "origin"
        CHARACTER }|--|{ EPISODE : "character_episodes"
        
        CHARACTER {
            int id PK
            string name
            string status
            string species
            string gender
            string image
            int originId FK
        }

        LOCATION {
            int id PK
            string name
            string type
            string dimension
        }

        EPISODE {
            int id PK
            string name
            string air_date
            string episode_code
        }

        CHARACTER_EPISODES {
            int characterId FK
            int episodeId FK
        }
```

## 🛠️ Instalación y Configuración

1. **Instalar dependencias:**

```bash
    npm install
```

2. **Configurar variables de entorno:** Crea un archivo .env en la raíz con lo siguiente:

```env
    APP_PORT=4000

    DB_NAME=rick_morty_db
    DB_USER=tu_usuario
    DB_PASSWORD=tu_password
    DB_HOST=127.0.0.1
```

3. **Crear la DB:** Asegúrate de que la base de datos definida en .env existe en tu MySQL.

4. **Ejecutar Migraciones:** Crea las tablas de Personajes, Locaciones y Episodios.

```bash
    npx sequelize-cli db:migrate
```

5. **Ejecutar Seeders:** Carga la información inicial de la serie.

```bash
    npx sequelize-cli db:seed:all
```

6. **Iniciar el servidor:**

```bash
    npm run start
```

**Mensaje de salida exitosa**

```bash
    ✅ Conexión a MySQL establecida correctamente.
    🚀 Servidor corriendo en: http://localhost:4000/graphql
```
