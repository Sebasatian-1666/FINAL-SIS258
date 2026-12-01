const {
    GraphQLObjectType, GraphQLString, GraphQLFloat, GraphQLInt, GraphQLBoolean,
    GraphQLSchema, GraphQLList, GraphQLNonNull
  } = require('graphql');
  const {Vehiculo} = require('./database');
  const {Despacho} = require('./laravel');
  const coche = new GraphQLObjectType({
    name: 'Vehiculo',
    fields: {
      tipo_coche: {type: GraphQLString},
      estado:{type: GraphQLBoolean},
      cupo_diario: {type: GraphQLFloat},
      litros_cargados: {type: GraphQLFloat},
      saldo_disponible: {type: GraphQLFloat},
      despachos: {type: GraphQLInt},
      placa: {type: GraphQLString}
    }
  });  
  const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
      Coches: {
        type: new GraphQLList(coche),
        args: { tipo_coche: {type: GraphQLString}, estado:{type: GraphQLBoolean}, cupo_diario: {type: GraphQLFloat}, litros_cargados: {type: GraphQLFloat}, saldo_disponible: {type: GraphQLFloat}, despachos: {type: GraphQLInt}, placa: {type: GraphQLString}},
        resolve(parent, args) {
          return Vehiculo.findAll();
        }
      },
      Coche: {
        type: coche,
        args: { placa: { type: new GraphQLNonNull(GraphQLString) } },
        async resolve(parent, args) {
          const c = await Vehiculo.findByPk(args.placa);
          if (!c) throw new Error("No existe el Vehiculo con esa placa");
          return c;
        }
      },
      }
  });
  const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: {
      CocheList: {
        type: coche,
        args: {
          estado: { type: new GraphQLNonNull(GraphQLBoolean) },
          saldo_disponible: {type: new GraphQLNonNull(GraphQLFloat)}, 
          placa: {type: new GraphQLNonNull(GraphQLString)}
        },
        async resolve(parent, args) {
          if(!args.estado){
            throw new error("ploaca bloqueada");
          }
          if(args.saldo_disponible !=0){
            const carga = await Despacho(args.placa);
          }
        }
      }
    }
  });
  module.exports = new GraphQLSchema({ query: RootQuery, mutation: Mutation });
  