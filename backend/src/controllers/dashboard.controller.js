const dashboardService = require('../services/dashboard.service');

const admin = async (req, res, next) => {
  try {
    res.json(await dashboardService.getAdminSummary());
  } catch (err) {
    next(err);
  }
};

const employee = async (req, res, next) => {
  try {
    res.json(await dashboardService.getEmployeeSummary(req.user));
  } catch (err) {
    next(err);
  }
};

module.exports = { admin, employee };
