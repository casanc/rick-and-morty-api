import { GraphQLObjectType, GraphQLSchema, GraphQLList, GraphQLString } from 'graphql';
import { CharacterType } from './types.js';
import { Character, Location } from '../db/models/index.js';
import { Op } from 'sequelize';

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    characters: {
      type: new GraphQLList(CharacterType),
      args: { 
        name: { type: GraphQLString } 
      },
      async resolve(parent, args) {
        const whereClause = {};
        
        if (args.name) {
          whereClause.name = { [Op.like]: `%${args.name}%` };
        }

        return await Character.findAll({
          where: whereClause,
          include: [{ model: Location, as: 'origin' }]
        });
      }
    }
  }
});

export const schema = new GraphQLSchema({ query: RootQuery });