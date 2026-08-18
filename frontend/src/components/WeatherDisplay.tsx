import React from "react";
import { Box, Typography, Divider, Stack } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import { WeatherRecord } from "../types";

const getWeatherDesc = (code: number) => {
  const mapping: Record<number, string> = {
    0: "Clear Sky", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
    45: "Fog", 48: "Rime Fog", 51: "Light Drizzle", 61: "Light Rain",
    71: "Slight Snow Fall", 95: "Thunderstorm"
  };
  return mapping[code] || "Mostly Cloudy";
};

interface WeatherDisplayProps {
  currentWeather: WeatherRecord;
}

export default function WeatherDisplay({ currentWeather }: WeatherDisplayProps) {
  if (!currentWeather.weatherPayload?.current) return null;

  return (
    <Box sx={{ maxWidth: { xs: "100%", lg: "1120px" }, margin: { lg: "0 auto" }, fontSize: { lg: "1.1em" }, background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)", borderRadius: 4, overflow: "hidden", boxShadow: 6, p: { xs: 3, md: 5 }, color: "#fff" }}>
      {/* 1. Location and Date */}
      <Box sx={{ width: "100%", mb: { xs: 3, md: 5 }, textAlign: "center" }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, m: 0 }}>{currentWeather.queryRaw}</Typography>
        <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.8)", mt: 1, fontWeight: 300 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
        </Typography>
      </Box>

      {/* 2. Current Temp and Stats Split */}
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, mb: { xs: 4, md: 6 } }}>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", alignItems: "center", justifyContent: { xs: "center", md: "flex-start" }, mb: { xs: 4, md: 0 } }}>
          <CloudIcon sx={{ fontSize: { xs: 80, md: 100 }, mr: 3, color: "#fff" }} />
          <Box>
            <Typography variant="h1" sx={{ fontWeight: 800, lineHeight: 1 }}>{Math.round(currentWeather.weatherPayload.current.temperature_2m)}&deg;</Typography>
            <Typography variant="h5" sx={{ color: "rgba(255,255,255,0.9)", mt: 1 }}>{getWeatherDesc(currentWeather.weatherPayload.current.weather_code)}</Typography>
          </Box>
        </Box>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", flexDirection: "column", justifyContent: "center", bgcolor: "rgba(0, 0, 0, 0.2)", borderRadius: 3, p: 3 }}>
          <Stack spacing={2}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}><Typography variant="body1">Apparent Temp</Typography><Typography variant="body1" fontWeight="bold">{Math.round(currentWeather.weatherPayload.current.apparent_temperature)}&deg;C</Typography></Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}><Typography variant="body1">Wind Speed</Typography><Typography variant="body1" fontWeight="bold">{currentWeather.weatherPayload.current.wind_speed_10m} km/h</Typography></Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}><Typography variant="body1">Humidity</Typography><Typography variant="body1" fontWeight="bold">{currentWeather.weatherPayload.current.relative_humidity_2m}%</Typography></Box>
          </Stack>
        </Box>
      </Box>

      {/* 3. 5-Day Forecast Grid */}
      <Box>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>Next 5 Days</Typography>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2 }}>
          {(currentWeather.weatherPayload?.daily?.time || []).slice(0, 5).map((date, idx) => (
            <Box key={date} sx={{ flex: 1, display: "flex", flexDirection: { xs: "row", md: "column" }, alignItems: "center", justifyContent: "space-between", bgcolor: "rgba(0, 0, 0, 0.15)", p: { xs: 2, md: 3 }, borderRadius: 2, textAlign: "center" }}>
              <Typography variant="body1" sx={{ fontWeight: 500, minWidth: { xs: "80px", md: "auto" }, textAlign: "left" }}>
                {new Date(date).toLocaleDateString("en-US", { weekday: "short", day: "numeric" })}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, my: { xs: 0, md: 2 } }}>{Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_max[idx])}&deg;</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: "flex-end", md: "center" } }}>
                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>Low: {Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_min[idx])}&deg;</Typography>
                <Typography variant="body2" sx={{ color: "#74ebd5", fontWeight: 500 }}>Rain: {currentWeather.weatherPayload!.daily!.precipitation_probability_max[idx]}%</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
