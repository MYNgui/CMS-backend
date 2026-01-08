const OrderModel = require("../../../models/orderModel");
const StockModel = require("../../../models/Inventory/stockModel");
const StatusModel = require('../../../models/Common/statusModel');
const ContactModel = require('../../../models/contactModel');
const InventoryModel = require('../../../models/Inventory/inventoryModel');
const { mainPool } = require("../../../../db");
const dayjs = require('dayjs');

const posController = {

  // =========================
  // POS CHECKOUT
  // =========================
  async checkout(req, res) {
    const conn = await mainPool.getConnection();

    try {
      let order = req.body;
      console.log(order);
      let datetimeNow = dayjs(Date.now()).format('YYYYMMDDHHmmss');

      order.orderType = 'SLS';
      order.orderCode = `SO-${datetimeNow}`;
      order.orderDate = datetimeNow;

      await conn.beginTransaction();

      // 1️⃣ Create Order
      await OrderModel.createOrder(order);

      // 2️⃣ Process each item
      for (let od_idx = 0; od_idx < order.orderDetails.length; od_idx++) {

        const order_detail = order.orderDetails[od_idx];

        order_detail.orderDetailCode =  `SLS-${datetimeNow}`;
        order_detail.orderCode = order.orderCode;
        order_detail.discount = 0;

        // 🔒 Lock stock row
        const [stocks] = await StockModel.getStockForUpdate(order_detail.itemCode);

        if (!stocks.length) {
          throw new Error(`Stock not found for item ${order_detail.itemCode}`);
        }

        if (stocks[0].quantity < order_detail.quantity) {
          throw new Error(`Insufficient stock for ${order_detail.itemCode}`);
        }

        const remainingQty =
          stocks[0].quantity - order_detail.quantity;

        // 3️⃣ Update stock
        await StockModel.decreaseStock(order_detail.itemCode, order_detail.quantity);

        order_detail.remainingStockQty = remainingQty;

        // 4️⃣ Create order detail
        await OrderModel.createOrderDetail(order_detail);

        await InventoryModel.syncInventory(order_detail.itemCode);
      }

      await conn.commit();
      res.json(order);

    } catch (err) {
      await conn.rollback();
      res.status(400).json({ error: err.message });
    } finally {
      conn.release();
    }
  },

  // =========================
  // SALES HISTORY
  // =========================
  async getSalesHistory(req, res) {
    try {
      const orderType = 'SLS';

      let [items] = await OrderModel.getAllOrders(orderType);

      const updatedItems = await Promise.all(
        items.map(async (item) => {

          let [orderDetails] =
            await OrderModel.getOrderDetails(item.orderCode);

          let [statusDetails] =
            await StatusModel.getStatusByCodeAndType(
              item.status,
              'sales_order'
            );

          return {
            ...item,
            orderDetails,
            statusDetails,
          };
        })
      );

      res.json(updatedItems);

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // =========================
  // POS Receipt  
  // =========================
  async getReceipt(req, res) {
    try {
      const { orderCode } = req.params;
      const [orders] = await OrderModel.getOrderByCode(orderCode);
      if (!orders.length) {
        return res.status(404).json({ message: "Receipt not found" });
      }

      const order = orders[0];

      const [orderDetails] =
        await OrderModel.getOrderDetails(orderCode);

      // WALK-IN customer
      const [customer] =
        await ContactModel.getContactByContactCode(order.contactCode || 'WALKIN');

      const receipt = {
        shop: {
          name: "POKO",
          address: "Testing, Lorong 123, 96000 Sibu",
          tel: "0112223333",
        },
        order: {
          orderCode: order.orderCode,
          date: order.createdAt,
          cashier: order.createdBy || 'SYSTEM',
          customer: customer?.displayName || 'Walk-in',
        },
        items: orderDetails.map(d => ({
          name: d.itemName,
          qty: d.quantity,
          price: Number(d.unitPrice),
          total: Number(d.total),
        })),
        totals: {
          subtotal: Number(order.totalAmount),
          paid: Number(order.totalAmount),   // extend later
          change: 0,
        },
        footer: "THANK YOU!",
      };

      res.json(receipt);

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};

module.exports = posController;
