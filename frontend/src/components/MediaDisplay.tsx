import React from "react";
import { Box, Typography, Stack, Grid, Card, CardContent } from "@mui/material";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";

interface MediaDisplayProps {
  mediaItems?: Array<{ id: { videoId: string }, snippet: { title: string } }>;
}

export default function MediaDisplay({ mediaItems }: MediaDisplayProps) {
  if (!mediaItems || mediaItems.length === 0) return null;

  return (
    <Box>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
        <OndemandVideoIcon sx={{ color: "#f43f5e" }} />
        <Typography variant="h6" fontWeight={700}>Destination Walking Tours</Typography>
      </Stack>
      <Grid container spacing={2}>
        {mediaItems.map((video) => (
          <Grid item xs={12} md={4} key={video.id.videoId}>
            <Card sx={{ bgcolor: "#111827", border: "1px solid #1e293b" }}>
              <Box sx={{ position: "relative", pt: "56.25%" }}>
                <iframe src={`https://www.youtube.com/embed/${video.id.videoId}`} title={video.snippet.title} allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }} />
              </Box>
              <CardContent>
                <Typography variant="body2" fontWeight={500} noWrap>{video.snippet.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
