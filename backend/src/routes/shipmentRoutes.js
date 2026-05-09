const express = require("express");
const { body } = require("express-validator");
const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { createShipment, getMyShipments, getShipmentById, trackShipment, calculate } = require("../controllers/shipmentController");

const router = express.Router();

router.get("/track/:trackingNumber", trackShipment);
router.post("/calculate", [body("weight").isNumeric(), body("distance").isNumeric()], validate, calculate);
router.use(protect);
router.post("/", [body("sender.name").notEmpty(), body("receiver.name").notEmpty(), body("weight").isNumeric(), body("distance").isNumeric()], validate, createShipment);
router.get("/my", getMyShipments);
router.get("/:id", getShipmentById);

module.exports = router;
