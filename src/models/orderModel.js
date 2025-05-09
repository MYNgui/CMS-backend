const { mainPool: db } = require("../../db");

const OrderModel = {
    createOrder(data) {
      const {
        orderCode, orderType, orderBy, orderDate, status
      } = data;
    
      const sql = `
        INSERT INTO CMS.order (
        orderCode, orderType, orderBy, orderDate, status
      ) VALUES (?, ?, ?, ?, ?)
      `;
    
      const values = [
        orderCode, orderType, orderBy, orderDate, status
      ];
    
      return db.query(sql, values);
    },

    createOrderDetail(data) {
      const {
        orderCode, orderDetailCode, contactCode, totalNetPrice, netPayment, status
      } = data;
    
      const sql = `
        INSERT INTO order_detail (
          orderCode, orderDetailCode, contactCode, totalNetPrice, netPayment, status
      ) VALUES (?, ?, ?, ?, ?, ?)
      `;
    
      const values = [
        orderCode, orderDetailCode, contactCode, totalNetPrice, netPayment, status
      ];
    
      return db.query(sql, values);
    },

    createOrderSubDetail(data) {
      const {
        orderCode, orderDetailCode, productCode, productName, remainingStockQty, price, quantity, discount, totalPrice
      } = data;
    
      const sql = `
        INSERT INTO order_sub_detail (
          orderCode, orderDetailCode, productCode, productName, remainingStockQty, price, quantity, discount, totalPrice
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
    
      const values = [
        orderCode, orderDetailCode, productCode, productName, remainingStockQty, price, quantity, discount, totalPrice
      ];
    
      return db.query(sql, values);
    },

    getLatestOrderId(orderType) {
      const sql = `SELECT orderCode FROM CMS.order WHERE orderType = ? ORDER BY orderCode DESC LIMIT 1`;

      return db.query(sql, [orderType]);
    },
    
    getLatestOrderDetailId(orderCode) {
      const sql = `SELECT orderDetailCode FROM order_detail WHERE orderCode = ? ORDER BY orderDetailCode DESC LIMIT 1`;
      
      return db.query(sql, [orderCode]);
    },

    getAllOrders(orderType) {
      const sql = `SELECT *, DATE(orderDate) AS orderDate FROM CMS.order WHERE orderType = ?`;

      return db.query(sql, [orderType]);
    },

    getAllOrderDetails(orderCode) {
      const sql = `SELECT * FROM CMS.order_detail WHERE orderCode = ?`;

      return db.query(sql, [orderCode]);
    },

    getAllOrderSubDetails(orderCode, orderDetailCode) {
      const sql = `SELECT * FROM CMS.order_sub_detail WHERE orderCode = ? AND orderDetailCode = ?`;

      return db.query(sql, [orderCode, orderDetailCode]);
    }

};

module.exports = OrderModel;
