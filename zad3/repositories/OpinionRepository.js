const Opinion = require('../model/Opinion');


module.exports.createNewOpinion = (orderId, opinionData) => {
    return Opinion.create({
        orderId: orderId,
        rating: opinionData.rating,
        description: opinionData.description
    });
}