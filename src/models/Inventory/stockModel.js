const { mainPool: db } = require("../../../db");

const stockModel = {
  async getStockByItemCode(itemCode) {
    return db.query(
      `SELECT * FROM stock WHERE itemCode = ? LIMIT 1`,
      [itemCode]
    );
  },

  async getStockForUpdate(itemCode) {
    return db.query(
      `
        SELECT id, quantity
        FROM stock
        WHERE itemCode = ?
        AND status = 'ACTIVE'
        AND quantity > 0
        FOR UPDATE
      `,
      [itemCode]
    );
  },

  async createStock(data) {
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

  async increaseStock(itemCode, quantity) {
    return db.query(
      `UPDATE stock 
       SET quantity = quantity + ?, updatedAt = NOW()
       WHERE itemCode = ?`,
      [quantity, itemCode]
    );
  },

  async decreaseStock(itemCode, quantity) {
    return db.query(
      `UPDATE stock 
       SET quantity = quantity - ?, updatedAt = NOW()
       WHERE itemCode = ?`,
      [quantity, itemCode]
    );
  },
};

module.exports = stockModel;
