const express = require("express");
const router = express.Router();
const posController = require("../../controllers/POS/posController");

router.post("/checkout", posController.checkout);

module.exports = router;
