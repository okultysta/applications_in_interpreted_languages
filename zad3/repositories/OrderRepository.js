const sequelize = require('../data/db-config');
const Order = require('../model/Order');
const OrderedProduct = require('../model/OrderedProduct');
const Product =require('../model/Product')
const jsonpatch = require('fast-json-patch');


module.exports.createNewOrder = async (body) => {
    const t  = await  sequelize.transaction();
    let createdOrder = null;
    try {
        

        createdOrder =  await Order.create({
            statusId: body.statusId,
            username: body.username,
            email: body.email,
            phoneNumber: body.phoneNumber,
            acceptanceDate: body.acceptanceDate || null
        }, {transaction: t});

        const orderedProducts = await Promise.all(
        body.products.map(async p => {
        const maybeProduct = await Product.findOne({ where: { productId: p.productId } });
        if (!maybeProduct) {
            throw new Error(`Product with id ${p.productId} does not exist!`);
        }
        const productPrice = maybeProduct.unitPrice;
        return {
            orderId: createdOrder.orderId,
            productId: p.productId,
            quantity: p.quantity,
            unitPrice: productPrice
        };
    })
    );


        
        await OrderedProduct.bulkCreate(orderedProducts, {transaction:t});
        await t.commit();
    } catch(err) {
        await t.rollback();
        throw err;
    }
    await getOrderProducts(createdOrder);
    return createdOrder;

}

module.exports.getAllOrders = async () => {
    let orders =  await Order.findAll();
    await getProductsForManyOrders(orders);
        return orders;
}

module.exports.getOrderById = async(id) => {
    let order = await Order.findOne({
        where : {
            statusId: id
        }
    });
    getOrderProducts(order);
    return order;
}

module.exports.getOrdersByStatusId = async (id) => {
    let orders =  await Order.findAll({
        where : {
            statusId: id
        }
    });
    await getProductsForManyOrders(orders);
        return orders;
}

module.exports.changeOrderStatus = async (id, patch ) => {
    let order = await Order.findOne({
        where : {
            statusId: id
        }
    });
    orderData = order.toJSON();
    jsonpatch.applyPatch(orderData, patch);
    await order.update(orderData);
    return order;
}

async function getOrderProducts(order) {
     order.setDataValue('products',await  OrderedProduct.findAll({
        where: {
            orderId: order.orderId
        }
        }));
}

async function getProductsForManyOrders(orders) {
    for(order of orders) {
         order.setDataValue('products',await  OrderedProduct.findAll({
        where: {
            orderId: order.orderId
        }
        }));
    }
}


