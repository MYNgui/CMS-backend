const express = require("express");
const router = express.Router();
const companyController = require("../controllers/companyController");

router.post("/createCompany", companyController.createCompany);
router.get("/getCompany", companyController.getCompany);
router.put("/updateCompany/:id", companyController.updateCompany);

module.exports = router;
