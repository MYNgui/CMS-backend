const { mainPool: db } = require("../../../db");

const stockModel = {
  getStockByItemCode(itemCode) {
    return db.query(
      `SELECT * FROM stock WHERE itemCode = ? LIMIT 1`,
      [itemCode]
    );
  },

  createStock(data) {
    return db.query(
      `INSERT INTO stock 
        (stockCode, itemCode, quantity, status, assignDate, createdAt)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [
        data.stockCode,
        data.itemCode,
        data.quantity,
        data.status,
        data.assignDate,
      ]
    );
  },

  increaseStock(itemCode, qty) {
    return db.query(
      `UPDATE stock 
       SET quantity = quantity + ?, updatedAt = NOW()
       WHERE itemCode = ?`,
      [qty, itemCode]
    );
  },

  decreaseStock(itemCode, qty) {
    return db.query(
      `UPDATE stock 
       SET quantity = quantity - ?, updatedAt = NOW()
       WHERE itemCode = ?`,
      [qty, itemCode]
    );
  },
};

module.exports = stockModel;
