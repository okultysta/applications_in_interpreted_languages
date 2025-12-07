const Product = require('../model/Product');
const sequelize = require('../data/db-config');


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

module.exports.initProducts = async (productList) => {
    const t  = await sequelize.transaction();

    try {
            for(let i = 0; i< productList.length; i++) {
                    await Product.create({
                        name: productList[i].name, 
                        description: productList[i].description,
                        unitPrice: productList[i].unitPrice, 
                        unitWeight: productList[i].unitWeight, 
                        categoryId: productList[i].categoryId
            })
        }
        await t.commit();
    } catch(error) {
        await t.rollback();
        throw error;
    }
}