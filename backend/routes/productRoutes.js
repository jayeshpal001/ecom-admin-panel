const express = require('express');
const router = express.Router();
const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const { protect } = require('../middleware/authMiddleware');
const { validateProduct } = require('../middleware/validateProduct');

router.use(protect);

router.route('/')
    .post(validateProduct, createProduct)
    .get(getProducts);

router.route('/:id')
    .get(getProductById)
    .put(validateProduct, updateProduct)
    .delete(deleteProduct);

module.exports = router;