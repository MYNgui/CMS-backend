const { mainPool: db } = require("../../db");

const CompanyModel = {
  async createCompany(data) {
    const sql = `
      INSERT INTO company (
        legalName, displayName, registrationType, registrationNo,
        oldRegistrationNo, tinCode, msicCode, country, currency,
        contactNo, email, createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;
    const values = [
      data.legalName,
      data.displayName,
      data.registrationType,
      data.registrationNo,
      data.oldRegistrationNo,
      data.tinCode,
      data.msicCode,
      data.country || "Malaysia",
      data.currency || "MYR",
      data.contactNo,
      data.email,
    ];

    const [result] = await db.query(sql, values);
    return { id: result.insertId, ...data };
  },

  async getCompany() {
    const [rows] = await db.query("SELECT * FROM company");
    return rows;
  },

  async updateCompany(id, data) {
    const sql = `
      UPDATE company SET 
        legalName = ?, displayName = ?, registrationType = ?, registrationNo = ?,
        oldRegistrationNo = ?, tinCode = ?, msicCode = ?, country = ?, currency = ?,
        contactNo = ?, email = ?, updatedAt = NOW()
      WHERE id = ?
    `;
    const values = [
      data.legalName,
      data.displayName,
      data.registrationType,
      data.registrationNo,
      data.oldRegistrationNo,
      data.tinCode,
      data.msicCode,
      data.country,
      data.currency,
      data.contactNo,
      data.email,
      id
    ];

    const [result] = await db.query(sql, values);
    return result;
  },
};

module.exports = CompanyModel;
