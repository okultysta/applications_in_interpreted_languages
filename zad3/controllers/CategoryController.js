const CategoryRepository = require('../repositories/CategoryRepository');

exports.getAllCategories = (req, res) => {
    CategoryRepository.getAllCategories().then((categories) => {res.json(categories);});
}