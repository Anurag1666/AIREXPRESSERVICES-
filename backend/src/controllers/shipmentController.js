const Shipment = require("../models/Shipment");
const generateShipmentId = require("../utils/generateShipmentId");
const { calculatePrice } = require("../utils/pricing");
const sendEmail = require("../utils/sendEmail");

const daysForSpeed = { Standard: 5, Express: 3, Priority: 1 };

exports.createShipment = async (req, res, next) => {
  try {
    const { sender, receiver, packageType, deliverySpeed, weight, distance } = req.body;
    const price = calculatePrice({ weight, distance, deliverySpeed, packageType });
    const estimatedDeliveryDate = new Date(Date.now() + (daysForSpeed[deliverySpeed] || 5) * 86400000);
    const shipment = await Shipment.create({
      shipmentId: generateShipmentId(),
      user: req.user._id,
      sender,
      receiver,
      packageType,
      deliverySpeed,
      weight,
      distance,
      price,
      estimatedDeliveryDate,
      trackingHistory: [{ status: "Pending", location: sender.city || "Delhi, India", note: "Shipment order created" }],
    });

    await sendEmail({
      to: receiver.email || req.user.email,
      subject: `AIREXPRESSERVICES shipment ${shipment.shipmentId}`,
      text: `Your shipment has been created. Track it with ${shipment.shipmentId}.`,
    });

    res.status(201).json({ shipment });
  } catch (error) {
    next(error);
  }
};

exports.getMyShipments = async (req, res, next) => {
  try {
    const shipments = await Shipment.find({ user: req.user._id }).sort("-createdAt");
    res.json({ shipments });
  } catch (error) {
    next(error);
  }
};

exports.getShipmentById = async (req, res, next) => {
  try {
    const query = req.user.role === "admin" ? { _id: req.params.id } : { _id: req.params.id, user: req.user._id };
    const shipment = await Shipment.findOne(query).populate("user", "name email phone");
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    res.json({ shipment });
  } catch (error) {
    next(error);
  }
};

exports.trackShipment = async (req, res, next) => {
  try {
    const shipment = await Shipment.findOne({ shipmentId: req.params.trackingNumber }).select("-user");
    if (!shipment) return res.status(404).json({ message: "No shipment found for this tracking number" });
    res.json({ shipment });
  } catch (error) {
    next(error);
  }
};

exports.calculate = (req, res) => {
  const price = calculatePrice(req.body);
  res.json({ price, currency: "INR" });
};
