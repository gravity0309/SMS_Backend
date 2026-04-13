const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  course:  { type: mongoose.Schema.Types.ObjectId, ref: 'Course',  required: true },
  marks: {
    assignment: { type: Number, default: 0, min: 0, max: 100 },
    midterm:    { type: Number, default: 0, min: 0, max: 100 },
    final:      { type: Number, default: 0, min: 0, max: 100 },
  },
  totalMarks:   { type: Number },
  grade:        { type: String },
  gradePoints:  { type: Number },
  semester:     { type: String },
  remarks:      { type: String },
  gradedBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Auto-calculate grade before save
gradeSchema.pre('save', function (next) {
  const { assignment, midterm, final } = this.marks;
  const total = assignment * 0.2 + midterm * 0.3 + final * 0.5;
  this.totalMarks = Math.round(total);

  if      (total >= 90) { this.grade = 'A+'; this.gradePoints = 4.0; }
  else if (total >= 80) { this.grade = 'A';  this.gradePoints = 3.7; }
  else if (total >= 70) { this.grade = 'B';  this.gradePoints = 3.0; }
  else if (total >= 60) { this.grade = 'C';  this.gradePoints = 2.0; }
  else if (total >= 50) { this.grade = 'D';  this.gradePoints = 1.0; }
  else                  { this.grade = 'F';  this.gradePoints = 0.0; }

  next();
});

module.exports = mongoose.model('Grade', gradeSchema);
