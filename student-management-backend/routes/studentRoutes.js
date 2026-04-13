const express = require('express');
const router  = express.Router();
const {
  getAllStudents, getStudentById, createStudent,
  updateStudent, deleteStudent, enrollCourse,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAllStudents)
  .post(authorize('admin', 'teacher'), createStudent);

router.route('/:id')
  .get(getStudentById)
  .put(authorize('admin', 'teacher'), updateStudent)
  .delete(authorize('admin'), deleteStudent);

router.put('/:id/enroll', authorize('admin', 'teacher'), enrollCourse);

module.exports = router;
