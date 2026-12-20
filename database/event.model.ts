import { Schema, model, models, type Document, type Model } from "mongoose";

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const nonEmptyString = {
  validator: (value: string) => value.trim().length > 0,
  message: "Field cannot be empty.",
};

const nonEmptyStringArray = {
  validator: (value: string[]) =>
    Array.isArray(value) && value.length > 0 && value.every((item) => item.trim().length > 0),
  message: "Array must contain at least one non-empty string.",
};

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true, maxlength: 100, validate: nonEmptyString },
    slug: { type: String, unique: true, lowercase: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 1000, validate: nonEmptyString },
    overview: { type: String, required: true, trim: true, maxlength: 500, validate: nonEmptyString },
    image: { type: String, required: true, trim: true, maxlength: 500, validate: nonEmptyString },
    venue: { type: String, required: true, trim: true, maxlength: 150, validate: nonEmptyString },
    location: { type: String, required: true, trim: true, maxlength: 150, validate: nonEmptyString },
    date: { type: String, required: true, trim: true, maxlength: 50, validate: nonEmptyString },
    time: { type: String, required: true, trim: true, maxlength: 20, validate: nonEmptyString },
    mode: { type: String, required: true, trim: true, maxlength: 50, validate: nonEmptyString },
    audience: { type: String, required: true, trim: true, maxlength: 150, validate: nonEmptyString },
    agenda: { type: [String], required: true, validate: nonEmptyStringArray },
    organizer: { type: String, required: true, trim: true, maxlength: 150, validate: nonEmptyString },
    tags: { type: [String], required: true, validate: nonEmptyStringArray },
  },
  {
    timestamps: true,
  }
);

EventSchema.index({ slug: 1 }, { unique: true });

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid event date: "${dateStr}".`);
  }
  return parsed.toISOString().split("T")[0];
}

function normalizeTime(timeStr: string): string {
  const trimmed = timeStr.trim();
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (!match) {
    throw new Error(`Invalid event time: "${timeStr}". Expected HH:mm or HH:mm AM/PM.`);
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toUpperCase();

  if (period === "PM" && hours < 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error(`Out-of-range event time: "${timeStr}".`);
  }

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
}

EventSchema.pre("save", function () {
  // Only regenerate slug when title is new or modified to preserve existing URLs.
  if (this.isModified("title") || !this.slug) {
    this.slug = generateSlug(this.title);
  }

  if (this.isModified("date")) {
    this.date = normalizeDate(this.date);
  }

  if (this.isModified("time")) {
    this.time = normalizeTime(this.time);
  }
});

const Event: Model<IEvent> = models.Event || model<IEvent>("Event", EventSchema);

export default Event;
