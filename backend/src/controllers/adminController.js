const User = require("../models/User");
const Shipment = require("../models/Shipment");
const ContactMessage = require("../models/ContactMessage");

exports.analytics = async (req, res, next) => {
  try {
    const [users, shipments, delivered, revenue, statusBreakdown, monthly] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Shipment.countDocuments(),
      Shipment.countDocuments({ status: "Delivered" }),
      Shipment.aggregate([{ $group: { _id: null, total: { $sum: "$price" } } }]),
      Shipment.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Shipment.aggregate([
        { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, shipments: { $sum: 1 }, revenue: { $sum: "$price" } } },
        { $sort: { _id: 1 } },
        { $limit: 12 },
      ]),
    ]);

    res.json({
      totals: {
        users,
        shipments,
        delivered,
        inTransit: await Shipment.countDocuments({ status: "In Transit" }),
        revenue: revenue[0]?.total || 0,
      },
      statusBreakdown: statusBreakdown.map((item) => ({ status: item._id, count: item.count })),
      monthly: monthly.map((item) => ({ month: item._id, shipments: item.shipments, revenue: item.revenue })),
    });
  } catch (error) {
    next(error);
  }
};

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort("-createdAt");
    res.json({ users });
  } catch (error) {
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    next(error);
  }
};

exports.getShipments = async (req, res, next) => {
  try {
    const { status, q } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (q) filter.$or = [{ shipmentId: new RegExp(q, "i") }, { "receiver.name": new RegExp(q, "i") }, { "sender.name": new RegExp(q, "i") }];
    const shipments = await Shipment.find(filter).populate("user", "name email").sort("-createdAt");
    res.json({ shipments });
  } catch (error) {
    next(error);
  }
};

exports.updateShipment = async (req, res, next) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    res.json({ shipment });
  } catch (error) {
    next(error);
  }
};

exports.addTrackingUpdate = async (req, res, next) => {
  try {
    const { status, location, note } = req.body;
    const shipment = await Shipment.findById(req.params.id);
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });
    shipment.status = status;
    shipment.currentLocation = location;
    shipment.trackingHistory.push({ status, location, note });
    await shipment.save();
    res.json({ shipment });
  } catch (error) {
    next(error);
  }
};

exports.deleteShipment = async (req, res, next) => {
  try {
    await Shipment.findByIdAndDelete(req.params.id);
    res.json({ message: "Shipment deleted" });
  } catch (error) {
    next(error);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort("-createdAt");
    res.json({ messages });
  } catch (error) {
    next(error);
  }
};
