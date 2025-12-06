const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const Category = require('./Category');

//toDo: ogarnac moduły w node.js
const Product = sequelize.define(
    'Product',  {
        productId: {
            type: DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            field: 'product_id'
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull:false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        unitPrice: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'unit_price'
        },
        unitWeight: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull:false,
            field: 'unit_weight'
        },
        categoryId: {
            type: DataTypes.INTEGER,
            allowNull:false,
            field: 'category_id'
        }
    },
    {
        tableName: 'products',
        timestamps: false
    }
);

Product.belongsTo(Category, {foreignKey: 'categoryId'})

module.exports = Product;