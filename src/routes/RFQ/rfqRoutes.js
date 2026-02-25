const express = require("express");
const router = express.Router();
const rfqController = require("../../controllers/RFQ/rfqController");

router.post("/createRFQ", rfqController.createRFQ);
router.get("/getRFQ/:rfqCode", rfqController.getRFQByCode);

module.exports = router;
