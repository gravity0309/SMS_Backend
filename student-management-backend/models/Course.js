const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseCode:  { type: String, required: true, unique: true },
  courseName:  { type: String, required: true },
  description: { type: String },
  credits:     { type: Number, required: true },
  teacher:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  department:  { type: String },
  semester:    { type: String },
  maxStudents: { type: Number, default: 50 },
  schedule: {
    days:      [String],
    startTime: String,
    endTime:   String,
    room:      String,
  },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
