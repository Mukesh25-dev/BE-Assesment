const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    floor: {
      type: Number,
      required: true
    },
    amenities: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
