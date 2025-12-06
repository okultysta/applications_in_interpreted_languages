const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const Product = require('../model/Product');

module.exports.getAllProducts = () => {
    return  Product.findAll();
}

module.exports.getProductById = (id) => {
    return Product.findAll({
        where: {
            productId: id
        }
    });
}

module.exports.createNewProduct = (name, description, unitPrice, unitWeight, categoryId) => {
    return Product.create({name: name, description: description, unitPrice: unitPrice, 
        unitWeight: unitWeight, categoryId:categoryId });
}

//toDo
//module.exports.updateProduct = ()