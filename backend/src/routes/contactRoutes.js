const express = require("express");
const { body } = require("express-validator");
const { createMessage } = require("../controllers/contactController");
const validate = require("../middleware/validate");

const router = express.Router();

router.post("/", [body("name").notEmpty(), body("email").isEmail(), body("subject").notEmpty(), body("message").isLength({ min: 10 })], validate, createMessage);

module.exports = router;
