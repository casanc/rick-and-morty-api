import { sequelize } from '../config.js';
import { CharacterModel } from './Character.js';
import { LocationModel } from './Location.js';
import { EpisodeModel } from './Episode.js';

// AQUÍ es donde se definen las relaciones
CharacterModel.belongsTo(LocationModel, { as: 'origin', foreignKey: 'originId' });
CharacterModel.belongsTo(LocationModel, { as: 'location', foreignKey: 'locationId' });

CharacterModel.belongsToMany(EpisodeModel, { through: 'CharacterEpisodes' });
EpisodeModel.belongsToMany(CharacterModel, { through: 'CharacterEpisodes' });

export { 
  sequelize, 
  CharacterModel as Character, 
  LocationModel as Location, 
  EpisodeModel as Episode 
};