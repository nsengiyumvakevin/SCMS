const mongoose = require("mongoose");

const DeliverySchema = new mongoose.Schema({
  deliveryCode: {
    type: Number,
    required: true,
    unique: true
  },
  deliveryDate: {
    type: Date,
    required: true
  },
  quantityDelivered: {
    type: String, // Consider changing to Number if it's numeric
    required: true
  },
  deliveryStatus: {
    type: String,
    required: true,
    enum: ['pending', 'in-transit', 'delivered', 'cancelled'] // Optional validation
  },
  shipmentId: { // Optional: link to Shipment
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shipment'
  }
}, { timestamps: true });

module.exports = mongoose.model("Delivery", DeliverySchema);