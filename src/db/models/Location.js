import { DataTypes } from 'sequelize';
import { sequelize } from '../config.js';

export const LocationModel = sequelize.define('Location', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  url: { 
    type: DataTypes.STRING 
  }
}, {
  tableName: 'locations',
  timestamps: true
});