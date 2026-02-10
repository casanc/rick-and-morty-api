import { DataTypes } from 'sequelize';
import { sequelize } from '../config.js';

export const CharacterModel = sequelize.define('Character', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING },
  species: { type: DataTypes.STRING },
  type: { type: DataTypes.STRING },
  gender: { type: DataTypes.STRING },
  image: { type: DataTypes.STRING },
  url: { type: DataTypes.STRING },
  created: { type: DataTypes.DATE }
}, {
  tableName: 'characters'
});