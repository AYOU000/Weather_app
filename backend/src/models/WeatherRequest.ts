import mongoose, { Schema, Document } from "mongoose";

export interface IWeatherRequest extends Document {
  queryRaw: string;
  queryType: "city" | "zip" | "gps";
  startDate?: string;
  endDate?: string;
  weatherPayload?: Record<string, any>;
  mediaPayload?: Record<string, any>;
  createdAt: Date;
}

const WeatherRequestSchema: Schema = new Schema(
  {
    queryRaw: { type: String, required: true, index: true },
    queryType: { type: String, enum: ["city", "zip", "gps"], default: "city" },
    startDate: { type: String, default: null },
    endDate: { type: String, default: null },
    weatherPayload: { type: Schema.Types.Mixed, default: {} },
    mediaPayload: { type: Schema.Types.Mixed, default: {} },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export const WeatherRequest = mongoose.model<IWeatherRequest>(
  "WeatherRequest",
  WeatherRequestSchema
);
