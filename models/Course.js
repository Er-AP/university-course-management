const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: [true, 'Course Name is required'],
      trim: true,
    },
    courseCode: {
      type: String,
      required: [true, 'Course Code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['CSE', 'IT', 'ECE', 'Mechanical', 'Civil', 'EEE'],
    },
    instructorName: {
      type: String,
      required: [true, 'Instructor Name is required'],
      trim: true,
    },
    credits: {
      type: Number,
      required: true,
      min: [1, 'Credits must be a positive number'],
    },
    maximumStudents: {
      type: Number,
      required: true,
      min: [1, 'Maximum Students must be greater than 0'],
    },
    courseFee: {
      type: Number,
      required: true,
      min: [0, 'Course Fee must be a positive value'],
    },
    startDate: {
      type: Date,
      required: true,
    },
    courseType: {
      type: String,
      enum: ['Core', 'Elective'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Course', courseSchema);