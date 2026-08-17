import mongoose from "mongoose" ;

const merchantSchema = new mongoose.Schema(
  {
    shopId: {
      type: String,
      required: true
    },

    shopName: {
      type: String,
      required: true
    },

    shopDomain: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

  },
  {
    timestamps: true
  }
);

export default  mongoose.model("Merchant", merchantSchema);