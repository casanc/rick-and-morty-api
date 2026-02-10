import { Sequelize } from 'sequelize';
import config from './properties.js';

// Usamos la configuración de 'development'
const dbConfig = config.development;

export const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    logging: false
  }
);