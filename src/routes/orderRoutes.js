const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.post("/createPurchaseOrder", orderController.createPurchaseOrder);
router.post("/createSaleOrder", orderController.createSaleOrder);
router.get("/getAllOrders/:orderType", orderController.getAllOrders);
router.get("/getAllOrderDetails/:orderCode", orderController.getAllOrderDetails);

module.exports = router;
