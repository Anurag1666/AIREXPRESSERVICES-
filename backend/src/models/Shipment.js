const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, lowercase: true, trim: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
);

const trackingHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["Pending", "Picked Up", "In Transit", "Out For Delivery", "Delivered"],
      required: true,
    },
    location: { type: String, default: "Delhi, India" },
    note: { type: String, default: "" },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: true }
);

const shipmentSchema = new mongoose.Schema(
  {
    shipmentId: { type: String, required: true, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sender: { type: addressSchema, required: true },
    receiver: { type: addressSchema, required: true },
    packageType: { type: String, enum: ["Document", "Parcel", "Fragile", "Heavy"], default: "Parcel" },
    deliverySpeed: { type: String, enum: ["Standard", "Express", "Priority"], default: "Standard" },
    weight: { type: Number, required: true, min: 0.1 },
    distance: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    paymentStatus: { type: String, enum: ["Pending", "Paid"], default: "Pending" },
    status: {
      type: String,
      enum: ["Pending", "Picked Up", "In Transit", "Out For Delivery", "Delivered"],
      default: "Pending",
      index: true,
    },
    currentLocation: { type: String, default: "Delhi, India" },
    estimatedDeliveryDate: { type: Date, required: true },
    trackingHistory: [trackingHistorySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shipment", shipmentSchema);
