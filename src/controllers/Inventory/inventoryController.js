const InventoryModel = require("../../models/Inventory/inventoryModel");

const inventoryController = {

  async getInventoryAdjustmentHistory(req, res) {
    try {
      const [inventory_adjustment_history] = await InventoryModel.getInventoryAdjustmentHistory(req.params.itemCode);
      res.json(inventory_adjustment_history);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async createInventoryAdjustment(req, res) {
    try {
      const data = req.body;
      const { inventoryAdjustmentDetails, ...inventoryAdjustmentData } = data;
      const inventoryAdjustmentDetailsData = inventoryAdjustmentDetails;

      console.log(inventoryAdjustmentData);
      console.log(inventoryAdjustmentDetailsData);

      let [getLatestAdjustmentCodeResult] = await InventoryModel.getLatestAdjustmentCode();

      let newAdjustmentCode;

      if(getLatestAdjustmentCodeResult === undefined) {
        newAdjustmentCode = "INV-ADJ-0000001";
      }
      else {
        let latestAdjustmentCode = getLatestAdjustmentCodeResult.adjustmentCode;
        let splitted = latestAdjustmentCode.split('-');
                
        newAdjustmentCode = 'INV-ADJ-' + String(parseInt(splitted[2]) + 1).padStart(7, '0');
      }

      inventoryAdjustmentData.adjustmentCode = newAdjustmentCode;
      
      inventoryAdjustmentDetailsData.forEach(detailData => {
        detailData.adjustmentCode = newAdjustmentCode;
      });

      const result = await InventoryModel.createInventoryAdjustment(inventoryAdjustmentData, inventoryAdjustmentDetailsData);

      if (result.success) {
        return res.json({ message: result.message });
      } else {
        return res.status(500).json({ error: result.message });
      }

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

};

module.exports = inventoryController;