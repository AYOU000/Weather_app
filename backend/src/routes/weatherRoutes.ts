import { Router, Request, Response } from "express";
import { WeatherRequest } from "../models/WeatherRequest";
import { fetchAggregatedData } from "../services/weatherService";

const router = Router();

router.post("/weather-requests", async (req: Request, res: Response) => {
  try {
    const { location, startDate, endDate } = req.body;

    if (!location) {
      return res.status(400).json({ error: "Location is required." });
    }

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ error: "startDate cannot be later than endDate." });
    }

    const aggregated = await fetchAggregatedData(location);

    const record = new WeatherRequest({
      queryRaw: aggregated.resolvedName,
      queryType: aggregated.queryType,
      startDate: startDate || null,
      endDate: endDate || null,
      weatherPayload: aggregated.weather,
      mediaPayload: aggregated.media,
    });

    await record.save();
    return res.status(201).json(record);
  } catch (err: any) {
    return res.status(err.response?.status || 400).json({ error: err.message });
  }
});

router.get("/weather-requests", async (req: Request, res: Response) => {
  try {
    const skip = parseInt(req.query.skip as string) || 0;
    const limit = parseInt(req.query.limit as string) || 20;

    const records = await WeatherRequest.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.json(records);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/weather-requests/:id", async (req: Request, res: Response) => {
  try {
    const record = await WeatherRequest.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: "Weather request not found." });
    }
    return res.json(record);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.put("/weather-requests/:id", async (req: Request, res: Response) => {
  try {
    const { location, startDate, endDate } = req.body;
    const record = await WeatherRequest.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ error: "Weather request not found." });
    }

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ error: "startDate cannot be later than endDate." });
    }

    if (location) {
      const aggregated = await fetchAggregatedData(location);
      record.queryRaw = aggregated.resolvedName;
      record.queryType = aggregated.queryType;
      record.weatherPayload = aggregated.weather;
      record.mediaPayload = aggregated.media;
    }

    if (startDate !== undefined) record.startDate = startDate;
    if (endDate !== undefined) record.endDate = endDate;

    await record.save();
    return res.json(record);
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

router.delete("/weather-requests/:id", async (req: Request, res: Response) => {
  try {
    const deleted = await WeatherRequest.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Weather request not found." });
    }
    return res.json({ status: "success", message: `Record ${req.params.id} deleted successfully.` });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/export", async (req: Request, res: Response) => {
  try {
    const format = (req.query.format as string) || "csv";
    const records = await WeatherRequest.find().lean();

    if (format === "json") {
      res.setHeader("Content-Disposition", "attachment; filename=weather_export.json");
      res.setHeader("Content-Type", "application/json");
      return res.send(JSON.stringify(records, null, 2));
    }

    const headers = ["ID", "Location", "Query Type", "Start Date", "End Date", "Created At"];
    const rows = records.map((r: any) => [
      `"${r._id}"`,
      `"${(r.queryRaw || "").replace(/"/g, '""')}"`,
      `"${r.queryType || "city"}"`,
      `"${r.startDate || ""}"`,
      `"${r.endDate || ""}"`,
      `"${r.createdAt ? new Date(r.createdAt).toISOString() : ""}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");

    res.setHeader("Content-Disposition", "attachment; filename=weather_export.csv");
    res.setHeader("Content-Type", "text/csv");
    return res.send(csvContent);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
