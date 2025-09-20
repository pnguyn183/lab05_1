// controllers/productController.js
const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// Get all products
exports.getAllProducts = async(req, res) => {
    try {
        const products = await Product.find().populate('supplierId', 'name');
        res.render('products/index', { products });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Create new product
exports.createProduct = async(req, res) => {
    try {
        const { name, price, quantity, supplierId } = req.body;
        const newProduct = new Product({
            name,
            price,
            quantity,
            supplierId
        });

        await newProduct.save();
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Get product by ID for editing
exports.getProductById = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('supplierId', 'name');
        const suppliers = await Supplier.find(); // Get all suppliers for the dropdown
        res.render('products/edit', { product, suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Update product by ID
exports.updateProduct = async(req, res) => {
    try {
        const { name, price, quantity, supplierId } = req.body;
        await Product.findByIdAndUpdate(req.params.id, { name, price, quantity, supplierId });
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Delete product by ID
exports.deleteProduct = async(req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};