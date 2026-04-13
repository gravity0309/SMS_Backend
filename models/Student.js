const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user:         { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rollNumber:   { type: String, required: true, unique: true },
  firstName:    { type: String, required: true, trim: true },
  lastName:     { type: String, required: true, trim: true },
  email:        { type: String, required: true, unique: true },
  phone:        { type: String },
  dateOfBirth:  { type: Date },
  gender:       { type: String, enum: ['Male', 'Female', 'Other'] },
  address: {
    street: String,
    city:   String,
    state:  String,
    zip:    String,
  },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  admissionDate:   { type: Date, default: Date.now },
  status:          { type: String, enum: ['Active', 'Inactive', 'Graduated', 'Suspended'], default: 'Active' },
}, { timestamps: true });

studentSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

module.exports = mongoose.model('Student', studentSchema);
