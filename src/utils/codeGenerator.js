const dayjs = require("dayjs");

exports.generateInvoiceCode = () => {
  return `INV-${dayjs().format("YYYYMMDD-HHmmss")}`;
};

exports.generatePaymentCode = () => {
  return `PAY-${dayjs().format("YYYYMMDD-HHmmss")}`;
};
