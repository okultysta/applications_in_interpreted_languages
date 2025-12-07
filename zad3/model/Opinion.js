const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const Order = require('./Order');


const Opinion = sequelize.define('Opinion', {
    opinionId: {
         type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
        field: 'opinion_id'
    },
    orderId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'order_id'
        },
    rating: {
        type: DataTypes.INTEGER,
            allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    }

},
  {
        tableName: 'opinions',
        timestamps: false
}
);


Opinion.belongsTo(Order, {foreignKey: 'order_id'});

module.exports = Opinion;