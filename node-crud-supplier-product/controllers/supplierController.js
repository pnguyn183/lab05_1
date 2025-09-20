// controllers/supplierController.js
const Supplier = require('../models/Supplier');

// Get all suppliers
exports.getAllSuppliers = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render('suppliers/index', { suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Create new supplier
exports.createSupplier = async(req, res) => {
    try {
        const { name, address, phone } = req.body;
        const newSupplier = new Supplier({
            name,
            address,
            phone
        });

        await newSupplier.save();
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Get supplier by ID for editing
exports.getSupplierById = async(req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        res.render('suppliers/edit', { supplier });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Update supplier by ID
exports.updateSupplier = async(req, res) => {
    try {
        const { name, address, phone } = req.body;
        await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Delete supplier by ID
exports.deleteSupplier = async(req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};