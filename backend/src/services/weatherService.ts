import axios from "axios";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

export async function geocodeLocation(query: string) {
  const cleanQuery = query.trim();
  const isZip = /^\d{5,6}$/.test(cleanQuery);
  const queryType: "city" | "zip" | "gps" = isZip ? "zip" : "city";

  if (cleanQuery.includes(",")) {
    const parts = cleanQuery.split(",").map(p => p.trim());
    if (parts.length === 2 && !isNaN(parseFloat(parts[0])) && !isNaN(parseFloat(parts[1]))) {
      return { latitude: parseFloat(parts[0]), longitude: parseFloat(parts[1]), displayName: `Coordinates: (${parts[0]}, ${parts[1]})`, queryType: "gps" as const };
    }
  }

  const res = await axios.get(GEOCODING_URL, { params: { name: cleanQuery, count: 1, language: "en", format: "json" } });
  if (!res.data?.results || res.data.results.length === 0) throw new Error(`Location '${query}' not found.`);
  const first = res.data.results[0];
  return { latitude: first.latitude, longitude: first.longitude, displayName: `${first.name}${first.country ? `, ${first.country}` : ""}`, queryType };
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
  try {
    const res = await axios.get(YOUTUBE_SEARCH_URL, {
      params: { part: "snippet", q: `${locationName} walking tour 4k`, type: "video", maxResults: 3, key: process.env.YOUTUBE_API_KEY },
    });
    return res.data;
  } catch { return null; }
}

export async function fetchAggregatedData(query: string, startDate?: string, endDate?: string) {
  const geo = await geocodeLocation(query);
  const [weatherData, mediaData] = await Promise.all([
    fetchWeather(geo.latitude, geo.longitude, startDate, endDate),
    fetchYouTubeMedia(geo.displayName),
  ]);
  return { resolvedName: geo.displayName, queryType: geo.queryType as "city" | "zip" | "gps", weather: weatherData, media: mediaData };
}
