const mongoose = require("mongoose");

const ContentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    body: {
      type: String,
      required: true
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED", "REJECTED"],
      default: "DRAFT"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Content", ContentSchema);
