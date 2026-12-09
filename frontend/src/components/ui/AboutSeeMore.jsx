import React, { useState } from "react";
import { Box, Button, Collapse, Typography } from "@mui/material";
import themeColors from "../../theme/theme.js";

export default function AboutSeeMore() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ textAlign: "center" }}>
      <Button
        variant="outlined"
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          textTransform: "none",
          borderRadius: "999px",
          px: 3.4,
          py: 1.05,
          fontSize: "0.9rem",
          fontWeight: 600,
          color: "#F3B89E",
          backgroundColor: "#141313",
          border: "1px solid rgba(255, 165, 128, 0.35)",
          boxShadow: "0 0 24px rgba(255, 157, 118, 0.14)",
          "&:hover": {
            color: themeColors.accentEnd,
            backgroundColor: "#1A1716",
            borderColor: "rgba(255, 165, 128, 0.6)",
          },
        }}
      >
        See More
      </Button>

      <Collapse in={open}>
        <Typography
          sx={{
            mt: 3,
            fontSize: "0.9rem",
            color: "#B0B0B0",
            lineHeight: 1.7,
          }}
        >
          Built for builders, operators, and ambitious professionals, Zspawn
          turns casual browsing into high-signal conversations that lead to real
          projects and partnerships.
        </Typography>
      </Collapse>
    </Box>
  );
}
