const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const OrderStatus = require('./OrderStatus');
const User = require('./User');


const Order = sequelize.define('Order', {
    orderId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
        field: 'order_id'
    },
    statusId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'status_id'
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'user_id'
    },
    acceptanceDate: {
        type: DataTypes.DATE,
        field: 'acceptance_date'

    }
},
{
  tableName: 'orders',
  timestamps: false
}
);

Order.belongsTo(OrderStatus, {foreignKey: 'status_id'});
Order.belongsTo(User, {foreignKey:'user_id'});

module.exports = Order;