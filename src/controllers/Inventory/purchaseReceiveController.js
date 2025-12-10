const stockModel = require("../../models/Inventory/stockModel");
const orderModel = require("../../models/orderModel");
const { mainPool: db } = require("../../../db");

const purchaseReceiveController = {

  async receive(req, res) {
    const connection = await db.getConnection();

    try {
      const { orderCode, items, assignDate } = req.body;

      await connection.beginTransaction();

      // Step 1 — Update order to RECEIVED
      await orderModel.updateOrderStatus(orderCode, "RECEIVED");

      // Step 2 — Update stock for each item
      for (const it of items) {
        const [existing] = await stockModel.getStockByItemCode(it.itemCode);

        if (existing.length === 0) {
          // Insert new stock
          await stockModel.createStock({
            stockCode: `STK-${Date.now()}`,
            itemCode: it.itemCode,
            quantity: it.quantity,
            status: "ACTIVE",
            assignDate: assignDate
          });
        } else {
          // Update stock
          await stockModel.increaseStock(it.itemCode, it.quantity);
        }
      }

      await connection.commit();

      res.json({
        success: true,
        message: "Purchase Order received, stock updated."
      });

    } catch (err) {
      await connection.rollback();
      res.status(400).json({ error: err.message });
    } finally {
      connection.release();
    }
  },

};

module.exports = purchaseReceiveController;
