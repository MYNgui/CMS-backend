const rfqModel = require("../../models/rfqModel");
const { mainPool } = require("../../db");
const dayjs = require("dayjs");

const rfqController = {

  /* ================= CREATE RFQ ================= */

  async createRFQ(req, res) {
    const conn = await mainPool.getConnection();
    try {
      await conn.beginTransaction();

      const data = req.body;

      /* ===== Generate RFQ Code ===== */
      const [[latest]] = await rfqModel.getLatestRFQCode();

      let rfqCode;
      if (!latest) {
        rfqCode = "RFQ-00001";
      } else {
        const num = parseInt(latest.rfqCode.split("-")[1]) + 1;
        rfqCode = "RFQ-" + String(num).padStart(5, "0");
      }

      /* ===== Create RFQ Header ===== */
      await rfqModel.createRFQ({
        rfqCode,
        requestDate: data.requestDate,
        requestBy: data.requestBy,
        status: "DRAFT",
        remarks: data.remarks,
      });

      /* ===== Create RFQ Items ===== */
      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];

        const rfqDetailCode =
          `${rfqCode}-D${String(i + 1).padStart(3, "0")}`;

        await rfqModel.createRFQDetail({
          rfqDetailCode,
          rfqCode,
          itemCode: item.itemCode,
          requestedQty: item.requestedQty,
          targetPrice: item.targetPrice || 0,
          requiredDate: item.requiredDate || null,
        });

        /* ===== Invite Suppliers PER ITEM ===== */
        for (const supplier of item.suppliersInvited) {
          await rfqModel.createRFQSupplier({
            rfqDetailCode,
            contactCode: supplier,
            status: "INVITED",
          });
        }
      }

      await conn.commit();

      res.status(201).json({
        message: "RFQ created successfully",
        rfqCode,
      });

    } catch (err) {
      await conn.rollback();
      res.status(400).json({ error: err.message });
    } finally {
      conn.release();
    }
  },

  /* ================= GET RFQ ================= */

  async getRFQByCode(req, res) {
    try {
      const rfqCode = req.params.rfqCode;

      const [[rfq]] = await rfqModel.getRFQByCode(rfqCode);
      const [details] = await rfqModel.getRFQDetails(rfqCode);

      for (const d of details) {
        const [suppliers] =
          await rfqModel.getSuppliersByDetail(d.rfqDetailCode);
        d.suppliers = suppliers;
      }

      res.json({
        rfq,
        items: details,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

};

module.exports = rfqController;
