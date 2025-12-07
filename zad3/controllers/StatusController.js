const statusRepository = require('../repositories/StatusRepository');


exports.getAllStatuses = (req, res) => {
    statusRepository.getAllStatuses().then((statuses) => {res.json(statuses);});
}