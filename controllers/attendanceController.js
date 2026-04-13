const Attendance = require('../models/Attendance');

exports.markAttendance = async (req, res) => {
  try {
    const { student, course, date, status } = req.body;
    let record = await Attendance.findOne({ student, course, date: new Date(date) });

    if (record) {
      record.status   = status;
      record.markedBy = req.user._id;
      record.remarks  = req.body.remarks;
      await record.save();
    } else {
      record = await Attendance.create({ student, course, date, status, markedBy: req.user._id, remarks: req.body.remarks });
    }

    res.status(201).json({ success: true, data: record });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.course)  filter.course  = req.query.course;
    if (req.query.date)    filter.date    = new Date(req.query.date);

    const records = await Attendance.find(filter)
      .populate('student', 'firstName lastName rollNumber')
      .populate('course',  'courseName courseCode')
      .sort({ date: -1 });

    res.json({ success: true, count: records.length, data: records });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAttendanceSummary = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;
    const records = await Attendance.find({ student: studentId, course: courseId });

    const total   = records.length;
    const present = records.filter(r => r.status === 'Present').length;
    const absent  = records.filter(r => r.status === 'Absent').length;
    const late    = records.filter(r => r.status === 'Late').length;
    const percentage = total ? ((present + late) / total * 100).toFixed(1) : 0;

    res.json({ success: true, data: { total, present, absent, late, percentage } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.bulkMarkAttendance = async (req, res) => {
  try {
    const { course, date, records } = req.body; // records: [{student, status}]
    const ops = records.map(r => ({
      updateOne: {
        filter: { student: r.student, course, date: new Date(date) },
        update: { $set: { status: r.status, markedBy: req.user._id } },
        upsert: true,
      },
    }));
    await Attendance.bulkWrite(ops);
    res.json({ success: true, message: `Attendance marked for ${records.length} students` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
