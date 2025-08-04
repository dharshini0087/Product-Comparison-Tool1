const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  features: { type: [String], required: true },
  qualityScore: { type: Number, required: true },
  security: {
    encryption: { type: String },
    privacySettings: { type: String },
    locks: { type: String }
  },
  performance: {
    speed: { type: String },
    operatingTime: { type: String }
  },
  durability: {
    lifespan: { type: String },
    warranty: { type: String }
  }
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
