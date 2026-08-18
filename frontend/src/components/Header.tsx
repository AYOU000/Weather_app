import React from "react";
import { AppBar, Toolbar, Stack, Box, Typography, Button } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import CloudIcon from '@mui/icons-material/Cloud';

interface HeaderProps {
  triggerExport: (format: "csv" | "json") => void;
}

export default function Header({ triggerExport }: HeaderProps) {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#0f172a", borderBottom: "1px solid #1e293b" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <CloudIcon/>
          
          <Box>
            <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>Weather  app</Typography>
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
