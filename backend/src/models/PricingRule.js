const mongoose = require("mongoose");

const pricingRuleSchema = new mongoose.Schema(
  {
    packageType: { type: String, enum: ["Document", "Parcel", "Fragile", "Heavy"], required: true },
    deliverySpeed: { type: String, enum: ["Standard", "Express", "Priority"], required: true },
    basePrice: { type: Number, default: 80 },
    perKg: { type: Number, default: 35 },
    perKm: { type: Number, default: 4.5 },
    multiplier: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

pricingRuleSchema.index({ packageType: 1, deliverySpeed: 1 }, { unique: true });

module.exports = mongoose.model("PricingRule", pricingRuleSchema);
