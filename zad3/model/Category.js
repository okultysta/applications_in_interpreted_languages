const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');

const Category = sequelize.define('Category',
    {
        categoryId : {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull:false,
            field: 'category_id'
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull:false
        }
    }, {
        tableName: 'categories',
        timestamps: false
}
);

module.exports = Category;