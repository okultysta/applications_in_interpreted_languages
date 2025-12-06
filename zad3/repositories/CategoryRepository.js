const Category = require('../model/Category');

module.exports.getAllCategories = () => {
    return Category.findAll();
}