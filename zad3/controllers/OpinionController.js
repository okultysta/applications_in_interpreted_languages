const OpinionRepository = require('../repositories/OpinionRepository');
const {StatusCodes} =require('http-status-codes');
const OrderRepository = require('../repositories/OrderRepository');

exports.createNewOpinion = (req, res) => {
    OrderRepository.getOrderById(req.params.id).then( order => {
        if(order.userId != req.user.id) {
           return res.status(StatusCodes.CONFLICT)
           .json({message: 'you are not the user who created the order'});
        }
          if(order.statusId != 3 && !order.statusId != 4 ) {
           return res.status(StatusCodes.CONFLICT)
           .json({message: 'Opinion can only be added to order with status COMPLETED or CANCELED'});
        }
        OpinionRepository.createNewOpinion(req.params.id, req.body).then( opinion => {
            res.status(StatusCodes.CREATED).json({message: 'opinion successfuly created', opinion})
        }).catch(err => res.status(StatusCodes.BAD_REQUEST).json({message: err.message}));
    })
}
