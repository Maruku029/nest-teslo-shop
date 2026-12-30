const { Router } = require('express');
const { getProducts, getProductByTerm, createProduct, updateProduct, deleteProduct } =
require('../controllers/product.controller');
const router = Router();
router.get('/', getProducts);
router.get('/:term', getProductByTerm);
router.post('/', createProduct);
router.patch('/:id', updateProduct);
router.delete('/:id', deleteProduct);
module.exports = router;