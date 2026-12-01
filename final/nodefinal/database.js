const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('registro_vehiculos', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});
const vehiculo = sequelize.define('vehiculo', {
    tipo_coche: { type: Sequelize.STRING(200), allowNull: false },
    estado: { type: Sequelize.BOOLEAN, allowNull: false },
    cupo_diario: { type: Sequelize.FLOAT, allowNull: false },
    litros_cargados: { type: Sequelize.FLOAT, allowNull: false },
    saldo_disponible: { type: Sequelize.FLOAT, allowNull: false },
    despachos: { type: Sequelize.INT, allowNull: false, defaultValue: 0 },
    placa: { type: Sequelize.STRING(20), allowNull: false }
},{
    tableName: 'Coches',
});
module.exports = { sequelize, vehiculo };
