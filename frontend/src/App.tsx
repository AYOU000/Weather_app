import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Alert,
  CircularProgress,
  Box,
  Stack,
  Tooltip
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

import { WeatherRecord } from "./types";
import WeatherDisplay from "./WeatherDisplay";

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
      if (editingId) {
        const res = await axios.put(`${API_BASE}/weather-requests/${editingId}`, {
          location,
          startDate: startDate || null,
          endDate: endDate || null,
        });
        setCurrentWeather(res.data);
        setEditingId(null);
      } else {
        const res = await axios.post(`${API_BASE}/weather-requests`, {
          location,
          startDate: startDate || null,
          endDate: endDate || null,
        });
        setCurrentWeather(res.data);
      }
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
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#0f172a", borderBottom: "1px solid #1e293b", py: 1 }}>
          <Toolbar sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box sx={{ bgcolor: "rgba(56, 189, 248, 0.1)", color: "#38bdf8", px: 1.5, py: 0.5, borderRadius: 2, fontWeight: "bold", border: "1px solid rgba(56, 189, 248, 0.2)", mt: 0.5 }}>
                PM
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>Weather App - Full Stack Assessment</Typography>
                
                <Typography variant="caption" display="block" sx={{ color: '#94a3b8', mt: 0.5, fontWeight: 600 }}>
                  Developed by: AYOUB BEN DAOUD
                </Typography>
                <Typography variant="caption" display="block" sx={{ color: '#64748b', maxWidth: 700, whiteSpace: 'normal', mt: 0.5, lineHeight: 1.4 }}>
                  PM Accelerator: The Product Manager Accelerator is a premier program designed to help professionals transition into and excel in Product Management roles. Through expert-led training, hands-on projects, and career coaching, the program empowers individuals to master PM skills and land top-tier jobs in tech.
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />} onClick={() => triggerExport("csv")} sx={{ borderColor: "#334155", color: "#e2e8f0" }}>CSV</Button>
              <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />} onClick={() => triggerExport("json")} sx={{ borderColor: "#334155", color: "#e2e8f0" }}>JSON</Button>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Stack spacing={4}>
            
            <Card elevation={3} sx={{ bgcolor: "background.paper", border: "1px solid #1e293b", p: 1 }}>
              <CardContent>
                <form onSubmit={handleSearch}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={5}>
                      <TextField fullWidth size="small" placeholder="Search City, ZIP code, or GPS..." value={location} onChange={(e) => setLocation(e.target.value)} InputProps={{ startAdornment: <SearchIcon sx={{ color: "text.secondary", mr: 1 }} /> }} />
                    </Grid>
                    <Grid item xs={6} md={2}>
                      <TextField fullWidth size="small" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    </Grid>
                    <Grid item xs={6} md={2}>
                      <TextField fullWidth size="small" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <Stack direction="row" spacing={1}>
                        <Tooltip title="Current Geolocation">
                          <IconButton onClick={handleGeolocation} sx={{ border: "1px solid #334155", bgcolor: "#1e293b" }}>
                            <MyLocationIcon color="primary" />
                          </IconButton>
                        </Tooltip>
                        <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ bgcolor: "#38bdf8", color: "#0f172a", fontWeight: 700, "&:hover": { bgcolor: "#0284c7", color: "#fff" } }}>
                          {loading ? <CircularProgress size={24} /> : editingId ? "Update" : "Search"}
                        </Button>
                      </Stack>
                    </Grid>
                  </Grid>
                </form>
                {error && <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>{error}</Alert>}
              </CardContent>
            </Card>

            {currentWeather && <WeatherDisplay currentWeather={currentWeather} />}

            <Card elevation={2} sx={{ bgcolor: "background.paper", border: "1px solid #1e293b" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Search History & Database Records</Typography>
                <TableContainer component={Paper} sx={{ bgcolor: "transparent", boxShadow: "none" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ borderBottom: "2px solid #334155" }}>
                        <TableCell sx={{ color: "text.secondary", fontWeight: 700 }}>Location</TableCell>
                        <TableCell sx={{ color: "text.secondary", fontWeight: 700 }}>Type</TableCell>
                        <TableCell sx={{ color: "text.secondary", fontWeight: 700 }}>Date Range</TableCell>
                        <TableCell sx={{ color: "text.secondary", fontWeight: 700 }}>Logged At</TableCell>
                        <TableCell align="right" sx={{ color: "text.secondary", fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {history.length === 0 ? (
                        <TableRow><TableCell colSpan={5} align="center" sx={{ py: 3, color: "text.secondary" }}>No weather records stored in database yet.</TableCell></TableRow>
                      ) : (
                        history.map((record) => (
                          <TableRow key={record._id} sx={{ "&:hover": { bgcolor: "#1e293b" } }}>
                            <TableCell sx={{ fontWeight: 600 }}>{record.queryRaw}</TableCell>
                            <TableCell><Chip label={record.queryType} size="small" variant="outlined" sx={{ color: "#38bdf8", borderColor: "#38bdf8" }} /></TableCell>
                            <TableCell sx={{ color: "text.secondary" }}>{record.startDate || record.endDate ? `${record.startDate || "N/A"} to ${record.endDate || "N/A"}` : "Current"}</TableCell>
                            <TableCell sx={{ color: "text.secondary" }}>{new Date(record.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell align="right">
                              <IconButton size="small" onClick={() => handleEdit(record)} color="primary"><EditOutlinedIcon fontSize="small" /></IconButton>
                              <IconButton size="small" onClick={() => handleDelete(record._id)} color="error"><DeleteOutlineIcon fontSize="small" /></IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
