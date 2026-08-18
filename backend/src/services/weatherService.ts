import axios from "axios";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  displayName: string;
  queryType: "city" | "zip" | "gps";
}

export async function geocodeLocation(query: string): Promise<GeocodeResult> {
  const cleanQuery = query.trim();

  if (cleanQuery.includes(",")) {
    const parts = cleanQuery.split(",").map((p) => p.trim());
    if (parts.length === 2) {
      const lat = parseFloat(parts[0]);
      const lon = parseFloat(parts[1]);
      if (!isNaN(lat) && !isNaN(lon)) {
        return {
          latitude: lat,
          longitude: lon,
          displayName: `Coordinates: (${lat.toFixed(2)}, ${lon.toFixed(2)})`,
          queryType: "gps",
        };
      }
    }
  }

  const isZip = /^\d{5,6}$/.test(cleanQuery);
  const queryType = isZip ? "zip" : "city";

  const res = await axios.get(GEOCODING_URL, {
    params: { name: cleanQuery, count: 1, language: "en", format: "json" },
  });

  const results = res.data?.results;
  if (!results || results.length === 0) {
    throw new Error(`Location '${query}' could not be resolved.`);
  }

  const first = results[0];
  return {
    latitude: first.latitude,
    longitude: first.longitude,
    displayName: `${first.name}${first.country ? `, ${first.country}` : ""}`,
    queryType,
  };
}

export async function fetchWeather(lat: number, lon: number, startDate?: string, endDate?: string) {
  const params: any = {
    latitude: lat,
    longitude: lon,
    current: ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "weather_code", "wind_speed_10m"],
    daily: ["weather_code", "temperature_2m_max", "temperature_2m_min", "precipitation_probability_max"],
    timezone: "auto",
  };

  if (startDate && endDate) {
    params.start_date = startDate;
    params.end_date = endDate;
  } else {
    params.forecast_days = 7;
  }

  const res = await axios.get(FORECAST_URL, { params });
  return res.data;
}

export async function fetchYouTubeMedia(locationName: string) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey || apiKey === "your_youtube_api_key_here") {
    return null;
  }

  try {
    const res = await axios.get(YOUTUBE_SEARCH_URL, {
      params: {
        part: "snippet",
        q: `${locationName} walking tour 4k`,
        type: "video",
        maxResults: 3,
        key: apiKey,
      },
    });
    return res.data;
  } catch (error) {
    return null;
  }
}

export async function fetchAggregatedData(query: string, startDate?: string, endDate?: string) {
  const geo = await geocodeLocation(query);

  const [weatherData, mediaData] = await Promise.all([
    fetchWeather(geo.latitude, geo.longitude, startDate, endDate),
    fetchYouTubeMedia(geo.displayName),
  ]);

  return {
    resolvedName: geo.displayName,
    queryType: geo.queryType,
    weather: weatherData,
    media: mediaData,
  };
}
