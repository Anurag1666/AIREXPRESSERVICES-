const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const admin = require("../controllers/adminController");

const router = express.Router();

router.use(protect, authorize("admin"));
router.get("/analytics", admin.analytics);
router.get("/users", admin.getUsers);
router.patch("/users/:id", admin.updateUser);
router.delete("/users/:id", admin.deleteUser);
router.get("/shipments", admin.getShipments);
router.patch("/shipments/:id", admin.updateShipment);
router.post("/shipments/:id/tracking", admin.addTrackingUpdate);
router.delete("/shipments/:id", admin.deleteShipment);
router.get("/messages", admin.getMessages);

module.exports = router;
