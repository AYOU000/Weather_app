import { Router, Request, Response } from "express";
import { WeatherRequest } from "../models/WeatherRequest";
import { fetchAggregatedData } from "../services/weatherService";

const router = Router();

router.post("/weather-requests", async (req: Request, res: Response) => {
  try {
    const { location, startDate, endDate } = req.body;
    if (!location) return res.status(400).json({ error: "Location is required." });
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) return res.status(400).json({ error: "startDate cannot be later than endDate." });

    const aggregated = await fetchAggregatedData(location, startDate, endDate);

    const record = new WeatherRequest({
      queryRaw: aggregated.resolvedName,
      queryType: aggregated.queryType as "city" | "zip" | "gps",
      startDate: startDate || null,
      endDate: endDate || null,
      weatherPayload: aggregated.weather,
      mediaPayload: aggregated.media,
    });
    
    await record.save();
    return res.status(201).json(record);
  } catch (err: any) { return res.status(400).json({ error: err.message }); }
});

router.get("/weather-requests", async (req: Request, res: Response) => {
  try {
    const records = await WeatherRequest.find().sort({ createdAt: -1 }).limit(20);
    return res.json(records);
  } catch (err: any) { return res.status(500).json({ error: err.message }); }
});

router.put("/weather-requests/:id", async (req: Request, res: Response) => {
  try {
    const { location, startDate, endDate } = req.body;
    const record = await WeatherRequest.findById(req.params.id);
    if (!record) return res.status(404).json({ error: "Not found." });

    if (location || startDate !== undefined || endDate !== undefined) {
      const locToFetch = location || record.queryRaw;
      const startToFetch = startDate !== undefined ? startDate : record.startDate;
      const endToFetch = endDate !== undefined ? endDate : record.endDate;
      
      const aggregated = await fetchAggregatedData(locToFetch, startToFetch, endToFetch);
      record.queryRaw = aggregated.resolvedName;
      record.queryType = aggregated.queryType as "city" | "zip" | "gps";
      record.weatherPayload = aggregated.weather;
      record.mediaPayload = aggregated.media;
    }

    if (startDate !== undefined) record.startDate = startDate;
    if (endDate !== undefined) record.endDate = endDate;
    await record.save();
    return res.json(record);
  } catch (err: any) { return res.status(400).json({ error: err.message }); }
});

router.delete("/weather-requests/:id", async (req: Request, res: Response) => {
  try {
    await WeatherRequest.findByIdAndDelete(req.params.id);
    return res.json({ status: "success" });
  } catch (err: any) { return res.status(500).json({ error: err.message }); }
});

export default router;
