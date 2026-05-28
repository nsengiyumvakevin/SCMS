const Supplier = require('../models/supplier');

// @desc    Get all suppliers
// @route   GET /api/supplier
exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get supplier by ID
// @route   GET /api/supplier/:id
exports.getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Create supplier
// @route   POST /api/supplier
exports.createSupplier = async (req, res) => {
  try {
    const { supplierCode, supplierName, telephone, address, email } = req.body;
    
    // Check for duplicate code
    const existing = await Supplier.findOne({ supplierCode });
    if (existing) {
      return res.status(400).json({ message: 'Supplier code already exists' });
    }

    const supplier = await Supplier.create({
      supplierCode, supplierName, telephone, address, email
    });
    res.status(201).json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Update supplier
// @route   PUT /api/supplier/:id
exports.updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Delete supplier
// @route   DELETE /api/supplier/:id
exports.deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: 'Supplier deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};