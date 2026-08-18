import React from "react";
import { Card, CardContent, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper, Chip, IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { WeatherRecord } from "../types";

interface HistoryTableProps {
  history: WeatherRecord[];
  handleEdit: (record: WeatherRecord) => void;
  handleDelete: (id: string) => void;
}

export default function HistoryTable({ history, handleEdit, handleDelete }: HistoryTableProps) {
  return (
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
                    <TableCell><Chip label={record.queryType} size="small" variant="outlined" /></TableCell>
                    <TableCell sx={{ color: "text.secondary" }}>{record.startDate || record.endDate ? `${record.startDate || "N/A"} ? ${record.endDate || "N/A"}` : "Current"}</TableCell>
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
  );
}
