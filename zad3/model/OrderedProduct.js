const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const Order = require('./Order');
const Product = require('./Product');


const OrderedProduct =  sequelize.define('OrderedProduct', {
    orderId : {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'order_id',
        primaryKey: true
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'product_id',
        primaryKey: true
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    unitPrice: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'unit_price'
    }
},
{
  tableName: 'ordered_products',
  timestamps: false
});

OrderedProduct.belongsTo(Order, {foreignKey: 'orderId'});
OrderedProduct.belongsTo(Product, {foreignKey: 'productId'});

module.exports = OrderedProduct;




