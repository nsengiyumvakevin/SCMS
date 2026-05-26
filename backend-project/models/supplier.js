const mongoose = require("mongoose");

const SupplierSchema = new mongoose.Schema({
  supplierCode: {
    type: Number,
    required: true,
    unique: true
  },
  supplierName: {
    type: String,
    required: true,
    trim: true
  },
  telephone: {
    type: String, // Changed to String to support formats like "+1-234-567-8900"
    required: true
  },
  address: { // Fixed typo: adress → address
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  }
}, { timestamps: true });

module.exports = mongoose.model("Supplier", SupplierSchema);