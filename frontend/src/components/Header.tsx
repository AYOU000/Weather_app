import React from "react";
import { AppBar, Toolbar, Stack, Box, Typography, Button } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

interface HeaderProps {
  triggerExport: (format: "csv" | "json") => void;
}

export default function Header({ triggerExport }: HeaderProps) {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#0f172a", borderBottom: "1px solid #1e293b" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={{ bgcolor: "rgba(56, 189, 248, 0.1)", color: "#38bdf8", px: 1.5, py: 0.5, borderRadius: 2, fontWeight: "bold", border: "1px solid rgba(56, 189, 248, 0.2)" }}>
            PM
          </Box>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>Weather App</Typography>
            <Typography variant="caption" display="block" sx={{ color: 'gray' }}>
              Developed by: AYOUB BEN DAOUD
            </Typography>
            <Typography variant="caption" display="block" sx={{ color: 'gray', maxWidth: 600, whiteSpace: 'normal', mt: 0.5 }}>
              PM Accelerator: The Product Manager Accelerator is a premier program designed to help professionals transition into and excel in Product Management roles. Through expert-led training, hands-on projects, and career coaching, the program empowers individuals to master PM skills and land top-tier jobs in tech.
            </Typography>
          </Box>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />} onClick={() => triggerExport("csv")} sx={{ borderColor: "#334155", color: "#e2e8f0" }}>CSV</Button>
          <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />} onClick={() => triggerExport("json")} sx={{ borderColor: "#334155", color: "#e2e8f0" }}>JSON</Button>
        </Stack>
      </Toolbar>
    </AppBar>
    );
}