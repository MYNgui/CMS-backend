const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.post("/createPurchaseOrder", orderController.createPurchaseOrder);
router.post("/createSaleOrder", orderController.createSaleOrder);
router.get("/getAllOrders/:orderType", orderController.getAllOrders);

module.exports = router;
