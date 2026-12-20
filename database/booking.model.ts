import { Schema, model, models, type Document, type Model, type Types } from "mongoose";
import Event from "./event.model";

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => EMAIL_REGEX.test(value),
        message: "Please provide a valid email address.",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Verify the referenced Event exists before saving a booking.
BookingSchema.pre("save", async function () {
  if (this.isNew || this.isModified("eventId")) {
    const eventExists = await Event.exists({ _id: this.eventId });
    if (!eventExists) {
      throw new Error(`Referenced Event with ID "${this.eventId.toString()}" does not exist.`);
    }
  }
});

const Booking: Model<IBooking> = models.Booking || model<IBooking>("Booking", BookingSchema);

export default Booking;
