import React, { useState, useEffect } from "react";
import axios from "axios";
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Stack } from "@mui/material";
import { WeatherRecord } from "./types";
import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import WeatherDisplay from "./components/WeatherDisplay";
import MediaDisplay from "./components/MediaDisplay";
import HistoryTable from "./components/HistoryTable";

const API_BASE = "http://localhost:8000/api/v1";

const darkTheme = createTheme({
  palette: { mode: "dark", background: { default: "#0b0f19", paper: "#111827" } },
  typography: { fontFamily: "'Roboto', sans-serif" },
});

export default function App() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentWeather, setCurrentWeather] = useState<WeatherRecord | null>(null);
  const [history, setHistory] = useState<WeatherRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/weather-requests`);
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const payload = { location, startDate: startDate || null, endDate: endDate || null };
      let res;
      if (editingId) {
        res = await axios.put(`${API_BASE}/weather-requests/${editingId}`, payload);
        setEditingId(null);
      } else {
        res = await axios.post(`${API_BASE}/weather-requests`, payload);
      }
      setCurrentWeather(res.data);
      setLocation("");
      setStartDate("");
      setEndDate("");
      fetchHistory();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to retrieve weather data.");
    } finally {
      setLoading(false);
    }
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`;
        try {
          const res = await axios.post(`${API_BASE}/weather-requests`, { location: coords });
          setCurrentWeather(res.data);
          fetchHistory();
        } catch (err: any) {
          setError(err.response?.data?.error || "Failed to fetch geolocation weather.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Unable to retrieve your location.");
        setLoading(false);
      }
    );
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_BASE}/weather-requests/${id}`);
      if (currentWeather?._id === id) setCurrentWeather(null);
      fetchHistory();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleEdit = (record: WeatherRecord) => {
    setEditingId(record._id);
    setLocation(record.queryRaw);
    setStartDate(record.startDate || "");
    setEndDate(record.endDate || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const triggerExport = (format: "csv" | "json") => {
    window.open(`${API_BASE}/export?format=${format}`, "_blank");
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 8 }}>
        <Header triggerExport={triggerExport} />

        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Stack spacing={4}>
            
            <SearchForm 
              location={location} setLocation={setLocation}
              startDate={startDate} setStartDate={setStartDate}
              endDate={endDate} setEndDate={setEndDate}
              loading={loading} error={error}
              editingId={editingId} setEditingId={setEditingId}
              handleSearch={handleSearch} handleGeolocation={handleGeolocation}
            />

            {currentWeather && <WeatherDisplay currentWeather={currentWeather} />}

            {currentWeather && <MediaDisplay mediaItems={currentWeather.mediaPayload?.items} />}

            <HistoryTable history={history} handleEdit={handleEdit} handleDelete={handleDelete} />

          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
