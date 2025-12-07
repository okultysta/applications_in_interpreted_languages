const OrderRepository = require('../repositories/OrderRepository');
const {StatusCodes} =require('http-status-codes');

exports.getAllOrders = (req, res) => {
    OrderRepository.getAllOrders().then( (orders) => {res.json(orders);});
}

exports.getOrdersByStatusId = (req, res) => {
    OrderRepository.getOrdersByStatusId(req.params.id).then((orders) => {res.json(orders);});
}

exports.createNewOrder = (req, res) => {
    OrderRepository.createNewOrder(req.user.id, req.body).then((order) => {res.json(order);})
    .catch(err => res.status(StatusCodes.NOT_FOUND).json({
            error: err.message
        }));;
}

exports.changeOrderStatus = (req, res) => {
    OrderRepository.getOrderById(req.params.id).then(maybeOrder => {
        if(!maybeOrder) {
            return res.status(StatusCodes.NOT_FOUND).json({
                error: `order with id ${req.params.id} not found`
            });
        }
       const newStatusValue = req.body.patch[0]?.value;
        if (newStatusValue === undefined) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                error: 'Patch value is missing'
            });
        }

        if(maybeOrder.statusId >= newStatusValue){
            return res.status(StatusCodes.CONFLICT).json({
                error: 'cannot change order state to current or past!'
            })
        }
        OrderRepository.changeOrderStatus(req.params.id, req.body.patch).then((order) => {res.json(order);});
    })
    
}