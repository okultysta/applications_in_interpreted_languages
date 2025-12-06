const Product = require('../model/Product');

module.exports.getAllProducts = () => {
    return  Product.findAll();
}

module.exports.getProductById = (id) => {
    return Product.findOne({
        where: {
            productId: id
        }
    });
}

module.exports.createNewProduct = (name, description, unitPrice, unitWeight, categoryId) => {
    return Product.create({name: name, description: description, unitPrice: unitPrice, 
        unitWeight: unitWeight, categoryId:categoryId });
}


module.exports.updateProduct = (id, data) => {
    return Product.update(data, {
        where: {
            productId: id
        }
    });
}