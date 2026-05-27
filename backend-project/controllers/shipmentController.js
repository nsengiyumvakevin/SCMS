const Shipment = require('../models/Shipment');

// @desc    Get all shipments
// @route   GET /api/shipment
exports.getAllShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find().populate('supplierId');
    res.json(shipments);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Create shipment
// @route   POST /api/shipments
exports.createShipment = async (req, res) => {
  try {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierId } = req.body;
    
    const existing = await Shipment.findOne({ shipmentNumber });
    if (existing) {
      return res.status(400).json({ message: 'Shipment number already exists' });
    }

    const shipment = await Shipment.create({
      shipmentNumber, shipmentDate, shipmentStatus, destination, supplierId
    });
    res.status(201).json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get shipment by ID
// @route   GET /api/shipments/:id
exports.getShipmentById = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id).populate('supplierId');
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Update shipment
// @route   PUT /api/shipments/:id
exports.updateShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

//@desc   Delete shipment 
//@route  DELETE /api/shipments/:id
exports.deleteShipment = async (req, res) => {
  try{
   const shipment = await Shipment.findByIdAndDelete(req.params.id);
   if(!shipment) return res.status(404).json({ message: 'Shipment not found' });
   res.json({ message: 'Shipment deleted successfully' });
  }catch(error){
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}