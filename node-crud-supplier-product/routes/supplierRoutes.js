// routes/supplierRoutes.js
const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Get all suppliers
router.get('/', supplierController.getAllSuppliers);

// Show form to create new supplier
router.get('/new', (req, res) => {
    res.render('suppliers/new');
});

// Create new supplier
router.post('/', supplierController.createSupplier);

// Show form to edit supplier
router.get('/edit/:id', supplierController.getSupplierById);

// Update supplier
router.post('/edit/:id', supplierController.updateSupplier);

// Delete supplier
router.get('/delete/:id', supplierController.deleteSupplier);

module.exports = router;