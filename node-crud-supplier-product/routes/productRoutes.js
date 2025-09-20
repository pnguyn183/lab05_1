// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Get all products
router.get('/', productController.getAllProducts);

// Show form to create new product
router.get('/new', async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('products/new', { suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create new product
router.post('/', productController.createProduct);

// Show form to edit product
router.get('/edit/:id', productController.getProductById);

// Update product
router.post('/edit/:id', productController.updateProduct);

// Delete product
router.get('/delete/:id', productController.deleteProduct);

module.exports = router;