const { mainPool: db } = require("../../db");

const rfqModel = {

  /* ================= RFQ HEADER ================= */

  createRFQ(data) {
    const sql = `
      INSERT INTO rfq
        (rfqCode, requestDate, requestBy, status, remarks)
      VALUES (?, ?, ?, ?, ?)
    `;
    return db.query(sql, [
      data.rfqCode,
      data.requestDate,
      data.requestBy,
      data.status,
      data.remarks,
    ]);
  },

  getLatestRFQCode() {
    return db.query(`
      SELECT rfqCode
      FROM rfq
      ORDER BY rfqCode DESC
      LIMIT 1
    `);
  },

  getRFQByCode(rfqCode) {
    return db.query(
      `SELECT * FROM rfq WHERE rfqCode = ?`,
      [rfqCode]
    );
  },

  updateRFQStatus(rfqCode, status) {
    return db.query(
      `UPDATE rfq SET status = ? WHERE rfqCode = ?`,
      [status, rfqCode]
    );
  },

  /* ================= RFQ DETAIL ================= */

  createRFQDetail(data) {
    const sql = `
      INSERT INTO rfq_detail
        (rfqDetailCode, rfqCode, itemCode, requestedQty, targetPrice, requiredDate)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    return db.query(sql, [
      data.rfqDetailCode,
      data.rfqCode,
      data.itemCode,
      data.requestedQty,
      data.targetPrice,
      data.requiredDate,
    ]);
  },

  getRFQDetails(rfqCode) {
    return db.query(
      `SELECT * FROM rfq_detail WHERE rfqCode = ?`,
      [rfqCode]
    );
  },

  /* ================= RFQ SUPPLIER (PER ITEM) ================= */

  createRFQSupplier(data) {
    const sql = `
      INSERT INTO rfq_supplier
        (rfqDetailCode, contactCode, status)
      VALUES (?, ?, ?)
    `;
    return db.query(sql, [
      data.rfqDetailCode,
      data.contactCode,
      data.status,
    ]);
  },

  getSuppliersByDetail(rfqDetailCode) {
    return db.query(
      `SELECT * FROM rfq_supplier WHERE rfqDetailCode = ?`,
      [rfqDetailCode]
    );
  },

};

module.exports = rfqModel;
