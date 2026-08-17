import mongoose from "mongoose" ;

const studentSchema = new mongoose.Schema(
  {
    merchantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Merchant",
      required: true
    },

    studentName: {
      type: String,
      required: true
    },

    studentEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    password:{
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Student", studentSchema);