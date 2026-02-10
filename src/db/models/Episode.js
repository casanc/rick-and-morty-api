import { DataTypes } from 'sequelize';
import { sequelize } from '../config.js';

export const EpisodeModel = sequelize.define('Episode', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  name: { type: DataTypes.STRING },
  url: { type: DataTypes.STRING }
}, {
  tableName: 'episodes',
  timestamps: true
});