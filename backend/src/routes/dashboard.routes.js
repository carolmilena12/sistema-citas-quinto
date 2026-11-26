const router = require('express').Router();
const dashboardController = require('../controllers/dashboard.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.use(authenticate);

router.get('/admin', authorize('admin'), dashboardController.admin);
router.get('/empleado', authorize('empleado', 'admin'), dashboardController.employee);

module.exports = router;
