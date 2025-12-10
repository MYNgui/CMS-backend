const stockModel = require("../../models/Inventory/stockModel");
const orderModel = require("../../models/orderModel");
const { mainPool: db } = require("../../../db");

const posController = {

  async checkout(req, res) {
    const connection = await db.getConnection();

    try {
      const { orderCode, items, payment, createdBy } = req.body;

      await connection.beginTransaction();

      // Step 1 — Save order header
      await orderModel.createOrder({
        orderCode,
        orderType: "SLS",
        createdBy,
        contactCode: "",
        orderDate: new Date(),
        paymentTerms: "",
        shippingTerms: "",
        status: "PAID",
        totalAmount: payment.grandTotal,
        remarks: payment.note || ""
      });

      // Step 2 — Insert order details & deduct stock
      for (const it of items) {

        const [stockRows] = await stockModel.getStockByItemCode(it.itemCode);
        const stock = stockRows[0];

        if (!stock) {
          throw new Error(`Stock not found for ${it.itemName}`);
        }

        if (stock.quantity < it.qty) {
          throw new Error(`${it.itemName} — insufficient stock`);
        }

        // Insert order detail
        // await orderDetailModel.createOrderDetail({
        //   orderDetailCode: `${orderCode}-${it.itemId}`,
        //   orderCode,
        //   itemCode: it.itemCode,
        //   itemName: it.itemName,
        //   description: it.description ?? "",
        //   remainingStockQty: stock.quantity - it.qty,
        //   quantity: it.qty,
        //   unitPrice: it.price,
        //   discount: 0,
        //   total: it.qty * it.price
        // });

        // Deduct stock
        await stockModel.decreaseStock(it.itemCode, it.qty);
      }

      await connection.commit();

      res.json({ success: true, message: "Checkout completed." });

    } catch (err) {
      await connection.rollback();
      res.status(400).json({ success: false, error: err.message });
    } finally {
      connection.release();
    }
  },

};

module.exports = posController;
