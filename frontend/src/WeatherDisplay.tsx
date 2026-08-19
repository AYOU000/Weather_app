import React from "react";
import { Box, Typography, Divider, Stack, Grid, Card, CardContent } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { WeatherRecord } from "./types";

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
      
      {/* 1. Location and Date with Icon */}
      <Box sx={{ width: "100%", mb: { xs: 3, md: 5 }, textAlign: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
          <LocationOnIcon sx={{ fontSize: { xs: 36, md: 48 }, color: "#38bdf8" }} />
          <Typography variant="h3" component="h1" sx={{ fontWeight: 700, m: 0 }}>
            {currentWeather.queryRaw}
          </Typography>
        </Box>
        <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.8)", mt: 1, fontWeight: 300 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
        </Typography>
      </Box>

      {/* 2. Current Temp and Stats Split */}
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, mb: { xs: 4, md: 6 } }}>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", alignItems: "center", justifyContent: { xs: "center", md: "flex-start" }, mb: { xs: 4, md: 0 } }}>
          <CloudIcon sx={{ fontSize: { xs: 80, md: 100 }, mr: 3, color: "#fff" }} />
          <Box>
            <Typography variant="h1" sx={{ fontWeight: 800, lineHeight: 1 }}>
              {Math.round(currentWeather.weatherPayload.current.temperature_2m)}&deg;
            </Typography>
            <Typography variant="h5" sx={{ color: "rgba(255,255,255,0.9)", mt: 1 }}>
              {getWeatherDesc(currentWeather.weatherPayload.current.weather_code)}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: { xs: "100%", md: "50%" }, display: "flex", flexDirection: "column", justifyContent: "center", bgcolor: "rgba(0, 0, 0, 0.2)", borderRadius: 3, p: 3 }}>
          <Stack spacing={2}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body1">Apparent Temp</Typography>
              <Typography variant="body1" fontWeight="bold">{Math.round(currentWeather.weatherPayload.current.apparent_temperature)}&deg;C</Typography>
            </Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body1">Wind Speed</Typography>
              <Typography variant="body1" fontWeight="bold">{currentWeather.weatherPayload.current.wind_speed_10m} km/h</Typography>
            </Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body1">Humidity</Typography>
              <Typography variant="body1" fontWeight="bold">{currentWeather.weatherPayload.current.relative_humidity_2m}%</Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      {currentWeather.weatherPayload?.daily && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            {currentWeather.startDate && currentWeather.endDate 
              ? `Forecast: ${currentWeather.startDate} to ${currentWeather.endDate}` 
              : "Next 5 Days"}
          </Typography>
          <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, flexWrap: "wrap", gap: 2 }}>
            {(currentWeather.startDate && currentWeather.endDate 
                ? currentWeather.weatherPayload.daily.time 
                : currentWeather.weatherPayload.daily.time.slice(0, 5)
              ).map((date: string, idx: number) => (
              <Box
                key={date}
                sx={{
                  flex: "1 1 140px",
                  display: "flex",
                  flexDirection: { xs: "row", md: "column" },
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: "rgba(0, 0, 0, 0.15)",
                  p: { xs: 2, md: 3 },
                  borderRadius: 2,
                  textAlign: "center"
                }}
              >
                <Typography variant="body1" sx={{ fontWeight: 500, minWidth: { xs: "80px", md: "auto" }, textAlign: "left" }}>
                  {new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, my: { xs: 0, md: 2 }, color: "#38bdf8" }}>
                  {Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_max[idx])}&deg;
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: "flex-end", md: "center" } }}>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
                    Low: {Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_min[idx])}&deg;
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#74ebd5", fontWeight: 500 }}>
                    Rain: {currentWeather.weatherPayload!.daily!.precipitation_probability_max[idx]}%
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}
      {currentWeather.mediaPayload?.items && currentWeather.mediaPayload.items.length > 0 && (
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <OndemandVideoIcon sx={{ color: "#f43f5e" }} />
            <Typography variant="h6" fontWeight={700}>Destination Walking Tours</Typography>
          </Stack>
          <Grid container spacing={2}>
            {currentWeather.mediaPayload.items.map((video: any) => (
              <Grid item xs={12} md={4} key={video.id.videoId}>
                <Card sx={{ bgcolor: "#111827", border: "1px solid #1e293b" }}>
                  <Box sx={{ position: "relative", pt: "56.25%" }}>
                    <iframe 
                      src={`https://www.youtube.com/embed/${video.id.videoId}`} 
                      title={video.snippet.title} 
                      allowFullScreen 
                      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }} 
                    />
                  </Box>
                  <CardContent>
                    <Typography variant="body2" fontWeight={500} noWrap>{video.snippet.title}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}
