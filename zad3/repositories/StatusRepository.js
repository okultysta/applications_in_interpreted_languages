const OrderStatus = require('../model/OrderStatus');


module.exports.getAllStatuses = () => {
    return OrderStatus.findAll();
}