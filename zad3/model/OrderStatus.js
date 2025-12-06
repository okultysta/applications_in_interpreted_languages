const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');

const OrderStatus = sequelize.define('OrderStatus', {
    statusId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull:false,
        primaryKey: true,
        field: 'status_id'
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull:false
    }
},
{
  tableName: 'order_statuses',
  timestamps: false
});

module.exports = OrderStatus;