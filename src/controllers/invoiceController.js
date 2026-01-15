const InvoiceModel = require("../models/invoiceModel");
const { generateInvoiceCode } = require("../utils/codeGenerator");

const invoiceController = {

  async createInvoiceFromOrder(req, res) {
    try {
      const order = req.body;

      const invoiceData = {
        invoiceCode: generateInvoiceCode(),
        orderCode: order.orderCode,
        subtotal: order.subtotal || order.totalAmount,
        taxAmount: order.taxAmount || 0,
        totalAmount: order.totalAmount,
        invoiceStatus: "ISSUED",
        customerSnapshot: {
          contactCode: order.contactCode,
          displayName: order.contactName || "Walk-in Customer"
        },
        createdBy: order.createdBy
      };

      await InvoiceModel.createInvoice(invoiceData);

      res.status(201).json(invoiceData);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getInvoiceByCode(req, res) {
    try {
      const invoice = await InvoiceModel.getInvoiceByCode(
        req.params.invoiceCode
      );
      res.json(invoice);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = invoiceController;
