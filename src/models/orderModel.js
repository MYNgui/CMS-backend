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
          DATE_FORMAT(a.orderDate, '%Y-%m-%d') AS orderDate,
          DATE_FORMAT(a.deliveryDate, '%Y-%m-%d') AS deliveryDate
        FROM 
          orders a, contact b
        WHERE
          a.contactCode = b.contactCode 
        AND
          a.orderType = ?
      `;

      return db.query(sql, [orderType]);
    },

    getOrderDetails(orderCode) {
      const sql = `
        SELECT
          od.*,
          CASE
            WHEN od.itemCode != 'TEMP' THEN i.itemImage
            ELSE NULL
          END AS itemImage,
          CASE
            WHEN od.itemCode != 'TEMP' THEN i.unit
            ELSE NULL
          END AS unit
        FROM 
          order_detail od
        LEFT JOIN item i 
          ON od.itemCode = i.itemCode 
          AND 
          od.itemCode != 'TEMP'
        WHERE
          od.orderCode = ?
      `;

      return db.query(sql, [orderCode]);
    },
};

module.exports = OrderModel;
