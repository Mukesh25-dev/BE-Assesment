const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    organiserEmail: {
      type: String,
      required: true,
      lowercase: true
    },
    startTime: Date,
    endTime: Date,
    status: {
      type: String,
      default: "confirmed"
    },
    idempotencyKey: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

bookingSchema.index(
  { organiserEmail: 1, idempotencyKey: 1 },
  { unique: true }
);


module.exports = mongoose.model("Booking", bookingSchema);
