import mongoose from "mongoose" ;

const courseSchema = new mongoose.Schema(
  {
    merchantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Merchant",
      required: true
    },

    courseTitle: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    instructorName: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    duration: {
      type: String,
      required: true
    },

    courseStatus: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },

    createdDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Course", courseSchema);