const PaymentModel = require("../models/paymentModel");
const InvoiceModel = require("../models/invoiceModel");
const { generatePaymentCode } = require("../utils/codeGenerator");

const paymentController = {

  async createPayment(req, res) {
    try {
      const paymentData = {
        paymentCode: generatePaymentCode(),
        invoiceCode: req.body.invoiceCode,
        paymentAmount: req.body.paymentAmount,
        paymentMethod: req.body.paymentMethod,
        paymentStatus: req.body.paymentStatus || "SUCCESS",
        referenceNo: req.body.referenceNo,
        notes: req.body.notes
      };

      await PaymentModel.createPayment(paymentData);

      // 🔄 Auto update invoice status
      const invoice = await InvoiceModel.getInvoiceByCode(
        paymentData.invoiceCode
      );

      const totalPaid = await InvoiceModel.getTotalPaid(
        paymentData.invoiceCode
      );

      if (Number(totalPaid) >= Number(invoice.totalAmount)) {
        await InvoiceModel.updateInvoiceStatus(
          paymentData.invoiceCode,
          "PAID"
        );
      }

      res.status(201).json(paymentData);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = paymentController;
