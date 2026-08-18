import React from "react";
import { Card, CardContent, Grid, TextField, Stack, Tooltip, IconButton, Button, CircularProgress, Box, Typography, Alert } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";

interface SearchFormProps {
  location: string;
  setLocation: (val: string) => void;
  startDate: string;
  setStartDate: (val: string) => void;
  endDate: string;
  setEndDate: (val: string) => void;
  loading: boolean;
  error: string | null;
  editingId: string | null;
  setEditingId: (val: string | null) => void;
  handleSearch: (e: React.FormEvent) => void;
  handleGeolocation: () => void;
}

export default function SearchForm({
  location, setLocation, startDate, setStartDate, endDate, setEndDate,
  loading, error, editingId, setEditingId, handleSearch, handleGeolocation
}: SearchFormProps) {
  return (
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
        {editingId && (
          <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="caption" color="warning.main">Editing Record: {editingId}</Typography>
            <Button size="small" color="inherit" onClick={() => { setEditingId(null); setLocation(""); }}>Cancel</Button>
          </Box>
        )}
        {error && <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>{error}</Alert>}
      </CardContent>
    </Card>
  );
}
