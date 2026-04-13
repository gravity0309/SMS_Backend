const express = require('express');
const router  = express.Router();
const {
  markAttendance, getAttendance, getAttendanceSummary, bulkMarkAttendance,
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAttendance)
  .post(authorize('admin', 'teacher'), markAttendance);

router.post('/bulk', authorize('admin', 'teacher'), bulkMarkAttendance);
router.get('/summary/:studentId/:courseId', getAttendanceSummary);

module.exports = router;
