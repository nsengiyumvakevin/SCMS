const mongoose = require("mongoose");

const ShipmentSchema = new mongoose.Schema({
  shipmentNumber: {
    type: Number,
    required: true,
    unique: true
  },
  shipmentDate: {
    type: Date,
    required: true
  },
  shipmentStatus: {
    type: String,
    required: true,
    enum: ['processing', 'shipped', 'in-transit', 'delivered']
  },
  destination: {
    type: String,
    required: true
  },
  supplierId: { // Optional: link to Supplier
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'
  }
}, { timestamps: true });

module.exports = mongoose.model("Shipment", ShipmentSchema);