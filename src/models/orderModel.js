const { mainPool: db } = require("../../db");

const OrderModel = {
    createOrder(data) {
      const sql = `
        INSERT INTO orders (
        orderCode, orderType, contactCode, orderDate, deliveryDate, paymentTerms, shippingTerms, status, totalAmount,remarks
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
    
      const values = [
        data.orderCode, data.orderType, data.contactCode, data.orderDate, data.deliveryDate, data.paymentTerms, data.shippingTerms, data.status, data.totalAmount, data.remarks
      ];
    
      return db.query(sql, values);
    },

    createOrderDetail(data) {
      const sql = `
        INSERT INTO order_detail (
        orderDetailCode, orderCode, itemCode, itemName, remainingStockQty, quantity, unitPrice, discount, total
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
    
      const values = [
        data.orderDetailCode, data.orderCode, data.itemCode, data.itemName, data.remainingStockQty, data.quantity, data.unitPrice, data.discount, data.total
      ];
    
      return db.query(sql, values);
    },

    getLatestOrderId(orderType) {
      const sql = `SELECT orderCode FROM orders WHERE orderType = ? ORDER BY orderCode DESC LIMIT 1`;

      return db.query(sql, [orderType]);
    },
    
    getLatestOrderDetailId(orderType) {
      const sql = `SELECT orderDetailCode FROM order_detail WHERE orderDetailCode LIKE ? ORDER BY orderDetailCode DESC LIMIT 1`;
      
      return db.query(sql, [(orderType + '%')]);
    },

    getAllOrders(orderType) {
      const sql = `
        SELECT 
          a.*, 
          DATE(a.orderDate) AS orderDate,
          b.displayName
        FROM 
          orders a, contact b
        WHERE
          a.contactCode = b.contactCode 
        AND
          a.orderType = ?
      `;

      return db.query(sql, [orderType]);
    },

    getAllOrderDetails(orderCode) {
      const sql = `SELECT * FROM order_detail WHERE orderCode = ?`;

      return db.query(sql, [orderCode]);
    },

};

module.exports = OrderModel;
