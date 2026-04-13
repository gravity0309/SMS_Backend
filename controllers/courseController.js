const Course  = require('../models/Course');
const Student = require('../models/Student');

exports.getAllCourses = async (req, res) => {
  try {
    const { search, department } = req.query;
    const query = { isActive: true };
    if (department) query.department = department;
    if (search) query.$or = [
      { courseName: new RegExp(search, 'i') },
      { courseCode: new RegExp(search, 'i') },
    ];
    const courses = await Course.find(query).populate('teacher', 'name email');
    res.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('teacher', 'name email');
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    const enrolledCount = await Student.countDocuments({ enrolledCourses: course._id });
    res.json({ success: true, data: { ...course.toObject(), enrolledCount } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ success: true, data: course });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, data: course });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, message: 'Course deactivated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCourseStudents = async (req, res) => {
  try {
    const students = await Student.find({ enrolledCourses: req.params.id }).select('-enrolledCourses');
    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
