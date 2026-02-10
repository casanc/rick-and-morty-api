import { 
  GraphQLObjectType, 
  GraphQLString, 
  GraphQLInt, 
  GraphQLList 
} from 'graphql';

// Tipo para el origen
export const LocationType = new GraphQLObjectType({
  name: 'Location',
  fields: () => ({
    name: { type: GraphQLString },
    url: { type: GraphQLString }
  })
});

// Tipo principal del Personaje
export const CharacterType = new GraphQLObjectType({
  name: 'Character',
  fields: () => ({
    id: { type: GraphQLInt },
    name: { type: GraphQLString },
    status: { type: GraphQLString },
    species: { type: GraphQLString },
    origin: { type: LocationType },
    image: { type: GraphQLString },
    episode: { type: new GraphQLList(GraphQLString) },
    created: { type: GraphQLString }
  })
});