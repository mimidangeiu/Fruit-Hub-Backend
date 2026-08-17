const Product = require('../models/product');

const product_load = (req, res) => {
    Product.find().sort({createAt: -1})
            .then((result)=>{
                res.json({products: result});
            })
            .catch((err)=>{
                console.log(err);
            })
}

module.exports = {
    product_load,
}