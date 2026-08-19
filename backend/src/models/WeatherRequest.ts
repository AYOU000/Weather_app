import mongoose, { Schema, Document } from "mongoose";

export interface IWeatherRequest extends Document {
  queryRaw: string;
  queryType: "city" | "zip" | "gps";
  startDate?: string | null;
  endDate?: string | null;
  weatherPayload: any;
  mediaPayload: any;
  createdAt: Date;
  updatedAt: Date;
}

const WeatherRequestSchema = new Schema(
  {
    queryRaw: { type: String, required: true },
    queryType: { type: String, enum: ["city", "zip", "gps"], required: true },
    // ?? THE FIX: Tell the database to stop erasing the dates!
    startDate: { type: String, required: false, default: null },
    endDate: { type: String, required: false, default: null },
    weatherPayload: { type: Schema.Types.Mixed, required: true },
    mediaPayload: { type: Schema.Types.Mixed, required: false },
  },
  { timestamps: true }
);

export const WeatherRequest = mongoose.model<IWeatherRequest>("WeatherRequest", WeatherRequestSchema);
