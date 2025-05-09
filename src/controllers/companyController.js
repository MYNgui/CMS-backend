const CompanyModel = require("../models/companyModel");

const companyController = {
  async createCompany(req, res) {
    try {
      const newCompany = await CompanyModel.createCompany(req.body);
      res.status(201).json(newCompany);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getCompany(req, res) {
    try {
      const companies = await CompanyModel.getCompany();
      res.json(companies);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updateCompany(req, res) {
    try {
      await CompanyModel.updateCompany(req.params.id, req.body);
      res.json({ message: "Company updated successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = companyController;
