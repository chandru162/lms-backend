import mongoose from "mongoose" ;

const enrollmentSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    enrollmentDate: {
      type: Date,
      default: Date.now
    },

    enrollmentStatus: {
      type: String,
      enum: ["Completed", "In Progress"],
      default: "In Progress"
    }
  },
  {
    timestamps: true
  }
);

enrollmentSchema.index(
  {
    studentId: 1,
    courseId: 1
  },
  {
    unique: true
  }
);

export default mongoose.model(
  "Enrollment",
  enrollmentSchema
);