const Delivery = require('../models/delivery');

// @desc    Get all deliveries
// @route   GET /api/deliveries
exports.getAllDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find().populate('shipmentId');
    res.json(deliveries);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get delivery by ID
// @route   GET /api/deliveries/:id
exports.getDeliveryById = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id).populate('shipmentId');
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Create delivery
// @route   POST /api/deliveries
exports.createDelivery = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentId } = req.body;
    
    const existing = await Delivery.findOne({ deliveryCode });
    if (existing) {
      return res.status(400).json({ message: 'Delivery code already exists' });
    }

    const delivery = await Delivery.create({
      deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentId
    });
    res.status(201).json(delivery);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Update delivery
// @route   PUT /api/deliveries/:id
exports.updateDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('shipmentId');
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Update delivery status
// @route   PATCH /api/deliveries/:id/status
exports.updateDeliveryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const delivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      { deliveryStatus: status },
      { new: true, runValidators: true }
    );
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Delete delivery
// @route   DELETE /api/deliveries/:id
exports.deleteDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndDelete(req.params.id);
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json({ message: 'Delivery deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};