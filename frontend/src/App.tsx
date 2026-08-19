import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Typography, TextField, Button, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Stack, Grid, CircularProgress } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const API_BASE = "http://localhost:8000/api/v1";

export default function App() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentWeather, setCurrentWeather] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => { fetchHistory(); }, []);
  const fetchHistory = async () => { try { const res = await axios.get(`${API_BASE}/weather-requests`); setHistory(res.data); } catch (err) { } };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    setLoading(true); setError(null);
    try {
      let res;
      if (editingId) {
        res = await axios.put(`${API_BASE}/weather-requests/${editingId}`, { location, startDate: startDate || undefined, endDate: endDate || undefined });
        setEditingId(null);
      } else {
        res = await axios.post(`${API_BASE}/weather-requests`, { location, startDate: startDate || undefined, endDate: endDate || undefined });
      }
      setCurrentWeather(res.data);
      setLocation(""); setStartDate(""); setEndDate(""); fetchHistory();
    } catch (err: any) { setError(err.response?.data?.error || "Failed to retrieve weather data."); } 
    finally { setLoading(false); }
  };

  const handleDelete = async (id: string) => { try { await axios.delete(`${API_BASE}/weather-requests/${id}`); if (currentWeather?._id === id) setCurrentWeather(null); fetchHistory(); } catch (err) { } };

  const handleEdit = (record: any) => {
    setEditingId(record._id); setLocation(record.queryRaw);
    setStartDate(record.startDate || ""); setEndDate(record.endDate || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#121212", color: "#ffffff", pb: 10 }}>
      <Box sx={{ borderBottom: "1px solid #333", bgcolor: "#1e1e1e", px: 4, py: 2 }}>
        <Container maxWidth="lg">
          <Typography variant="h6" fontWeight={700}>Weather App - Full Stack Assessment</Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Paper sx={{ p: 4, bgcolor: "#1e1e1e", color: "#fff", mb: 4, borderRadius: 2 }}>
          <form onSubmit={handleSearch}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField fullWidth label="City, ZIP, or GPS" variant="outlined" value={location} onChange={(e) => setLocation(e.target.value)} InputLabelProps={{ style: { color: "#aaa" } }} sx={{ input: { color: "#fff" }, fieldset: { borderColor: "#555" } }} />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField fullWidth type="date" label="Start Date" InputLabelProps={{ shrink: true, style: { color: "#aaa" } }} value={startDate} onChange={(e) => setStartDate(e.target.value)} sx={{ input: { color: "#fff" }, fieldset: { borderColor: "#555" } }} />
              </Grid>
              <Grid item xs={6} md={2}>
                <TextField fullWidth type="date" label="End Date" InputLabelProps={{ shrink: true, style: { color: "#aaa" } }} value={endDate} onChange={(e) => setEndDate(e.target.value)} sx={{ input: { color: "#fff" }, fieldset: { borderColor: "#555" } }} />
              </Grid>
              <Grid item xs={12} md={4}>
                <Button variant="contained" color="primary" type="submit" fullWidth disabled={loading} sx={{ height: "56px" }}>
                  {loading ? <CircularProgress size={24} color="inherit"/> : editingId ? "Update" : "Search"}
                </Button>
              </Grid>
            </Grid>
          </form>
          {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
        </Paper>

        {currentWeather && currentWeather.weatherPayload?.current && (
          <Box sx={{ mb: 6 }}>
            <Paper sx={{ p: 4, bgcolor: "#1a237e", color: "#fff", mb: 4, borderRadius: 3 }}>
              <Typography variant="h3" fontWeight={700}>{currentWeather.queryRaw}</Typography>
              <Typography variant="h1" fontWeight={800} sx={{ mt: 2, color: "#4fc3f7" }}>
                {Math.round(currentWeather.weatherPayload.current.temperature_2m)}&deg;C
              </Typography>
            </Paper>

            {currentWeather.weatherPayload?.daily && (
              <Box>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  {currentWeather.startDate && currentWeather.endDate ? `Forecast: ${currentWeather.startDate} to ${currentWeather.endDate}` : "Next 5 Days"}
                </Typography>
                
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  {/* ?? CRITICAL FIX: Maps 5 days if blank, Maps ALL days if date range used */}
                  {(currentWeather.startDate && currentWeather.endDate 
                      ? currentWeather.weatherPayload.daily.time 
                      : currentWeather.weatherPayload.daily.time.slice(0, 5)
                    ).map((date: string, idx: number) => (
                    <Box key={date} sx={{ flex: "1 1 140px", bgcolor: "#1e1e1e", p: 3, borderRadius: 2, textAlign: "center", border: "1px solid #333" }}>
                      <Typography variant="body1" fontWeight={600}>
                        {new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                      </Typography>
                      <Typography variant="h4" fontWeight={700} sx={{ my: 2, color: "#4fc3f7" }}>
                        {Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_max[idx])}&deg;
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#aaa" }}>Low: {Math.round(currentWeather.weatherPayload!.daily!.temperature_2m_min[idx])}&deg;</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        )}

        <Paper sx={{ bgcolor: "#1e1e1e", color: "#fff", borderRadius: 2, overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#333" }}>
                <TableRow>
                  <TableCell sx={{ color: "#fff" }}>Location</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Dates</TableCell>
                  <TableCell sx={{ color: "#fff", align: "right" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {history.map((rec) => (
                  <TableRow key={rec._id}>
                    <TableCell sx={{ color: "#fff" }}>{rec.queryRaw}</TableCell>
                    <TableCell sx={{ color: "#aaa" }}>{rec.startDate && rec.endDate ? `${rec.startDate} to ${rec.endDate}` : "Current"}</TableCell>
                    <TableCell align="right">
                      <IconButton color="info" onClick={() => handleEdit(rec)}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => handleDelete(rec._id)}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </Box>
  );
}
