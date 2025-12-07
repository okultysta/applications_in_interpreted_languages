
const {StatusCodes} =require('http-status-codes');
const ProductRepository = require('../repositories/ProductRepository');
const SeoDescriptionService = require('../services/SeoDescriptionService');
exports.getAllProducts = (req, res) => {
    ProductRepository.getAllProducts().then((allProducts) => {res.json(allProducts)});
}

exports.getProductById = (req, res) => {
    ProductRepository.getProductById(req.params.id)
    .then((product) => { res.json(product);});
}

exports.createNewProduct = (req, res) => {
    ProductRepository.createNewProduct(req.body.name, req.body.description, req.body.unitPrice,
        req.body.unitWeight, req.body.categoryId).then( (product) => {res.json(product);});
       
}

exports.updateProduct = (req, res) => {
    ProductRepository.getProductById(req.params.id).then(maybeProduct => {
        if(!maybeProduct) {
            return res.status(StatusCodes.NOT_FOUND).json({
                error: `Product with id ${req.params.id} not found`
            })
        }
         ProductRepository.updateProduct(req.params.id, req.body)
    .then(() => {return ProductRepository.getProductById(req.params.id);}).then((product) => {res.json(product);});
    });
    };

exports.getProductSeo = (req, res) => {
    ProductRepository.getProductById(req.params.id).then(product => {
        if(!product) {
             return res.status(StatusCodes.NOT_FOUND).json({
                error: `Product with id ${req.params.id} not found`
            })
        }
         SeoDescriptionService.getProductSeoDescription(product.toJSON()).then(description => {
            res.set('Content-Type', 'text/html');
            res.send(description);})
    })
   
}
    
   


