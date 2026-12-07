import React from "react";
import { Box, Typography } from "@mui/material";
import themeColors from "../../theme/theme.js";

export default function AboutCard({ number, title, description }) {
  return (
    <Box
      sx={{
        p: { xs: 2.2, md: 2.6 },
        borderRadius: "14px",
        bgcolor: "#121212",
        border: "1px solid rgba(255, 255, 255, 0.07)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        transition: "border-color 0.25s ease, transform 0.25s ease",
        "&:hover": {
          borderColor: "rgba(232, 168, 140, 0.3)",
          transform: "translateY(-3px)",
        },
      }}
    >
      <Typography
        sx={{
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "#E8A88C",
          mb: 2,
          letterSpacing: "0.02em",
        }}
      >
        {number}
      </Typography>

      <Typography
        component="h3"
        sx={{
          fontSize: "1.1rem",
          fontWeight: 700,
          color: themeColors.text,
          mb: 0.7,
          lineHeight: 1.3,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          fontSize: "0.84rem",
          color: "#969696",
          lineHeight: 1.5,
        }}
      >
        {description}
      </Typography>
    </Box>
  );
}
