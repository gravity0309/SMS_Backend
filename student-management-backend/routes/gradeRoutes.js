const express = require('express');
const router  = express.Router();
const {
  getGrades, addOrUpdateGrade, deleteGrade, getStudentGPA,
} = require('../controllers/gradeController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getGrades)
  .post(authorize('admin', 'teacher'), addOrUpdateGrade);

router.delete('/:id', authorize('admin', 'teacher'), deleteGrade);
router.get('/gpa/:studentId', getStudentGPA);

module.exports = router;
