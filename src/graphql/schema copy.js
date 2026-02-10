import { GraphQLObjectType, GraphQLSchema, GraphQLList, GraphQLInt } from 'graphql';
import { CharacterType } from './types.js';
import { Character, Location } from '../db/models/index.js'; 

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    // 1. Campo para un solo personaje (el que ya tienes)
    character: {
      type: CharacterType,
      args: { id: { type: GraphQLInt } },
      async resolve(parent, args) {
        return await Character.findByPk(args.id, {
          include: [{ model: Location, as: 'origin' }]
        });
      }
    },

    // 2. NUEVO: Campo para traer TODOS los personajes (el que te falta)
    characters: {
      type: new GraphQLList(CharacterType), // Nota que usamos GraphQLList
      async resolve() {
        // Buscamos todos los personajes en la DB
        const results = await Character.findAll({
          include: [{ model: Location, as: 'origin' }]
        });
        return results;
      }
    }
  }
});

export const schema = new GraphQLSchema({ query: RootQuery });