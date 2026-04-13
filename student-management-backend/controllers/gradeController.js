const Grade = require('../models/Grade');

exports.getGrades = async (req, res) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.course)  filter.course  = req.query.course;
    if (req.query.semester) filter.semester = req.query.semester;

    const grades = await Grade.find(filter)
      .populate('student', 'firstName lastName rollNumber')
      .populate('course',  'courseName courseCode')
      .populate('gradedBy', 'name');

    res.json({ success: true, count: grades.length, data: grades });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.addOrUpdateGrade = async (req, res) => {
  try {
    const { student, course, semester } = req.body;
    let grade = await Grade.findOne({ student, course, semester });

    if (grade) {
      Object.assign(grade, req.body, { gradedBy: req.user._id });
      await grade.save();
    } else {
      grade = await Grade.create({ ...req.body, gradedBy: req.user._id });
    }

    res.status(201).json({ success: true, data: grade });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteGrade = async (req, res) => {
  try {
    const grade = await Grade.findByIdAndDelete(req.params.id);
    if (!grade) return res.status(404).json({ success: false, message: 'Grade not found' });
    res.json({ success: true, message: 'Grade deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStudentGPA = async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.params.studentId });
    if (!grades.length) return res.json({ success: true, data: { gpa: 0, totalCourses: 0 } });

    const totalPoints = grades.reduce((sum, g) => sum + g.gradePoints, 0);
    const gpa = (totalPoints / grades.length).toFixed(2);
    res.json({ success: true, data: { gpa, totalCourses: grades.length } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
