const ProductModel = require('../models/product.model');
const getProducts = (req, res) => {
    const { limit, offset, gender } = req.query;
    res.json(ProductModel.findAll({ limit, offset, gender }));
};
const getProductByTerm = (req, res) => {
    const product = ProductModel.findByTerm(req.params.term);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
};
const createProduct = (req, res) => res.status(201).json(ProductModel.create(req.body));
const updateProduct = (req, res) => {
    const updated = ProductModel.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(updated);
};
const deleteProduct = (req, res) => {
    const deleted = ProductModel.delete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado correctamente' });
};
module.exports = { getProducts, getProductByTerm, createProduct, updateProduct,
deleteProduct };