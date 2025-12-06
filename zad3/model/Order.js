const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const OrderStatus = require('./OrderStatus');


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
    username: {
        type: DataTypes.STRING(255),
        allowNull:false
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull:false
    },
    phoneNumber: {
        type: DataTypes.STRING(9),
        allowNull:false,
        field: 'phone_number'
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

module.exports = Order;