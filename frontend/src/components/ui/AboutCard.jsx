import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";
import themeColors from "../../theme/theme.js";

const cardSx = {
  p: { xs: 2.2, md: 2.6 },
  borderRadius: "14px",
  bgcolor: "#121212",
  border: "1px solid rgba(255, 255, 255, 0.07)",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  transition: "border-color 0.25s ease",
  "&:hover": { borderColor: "rgba(232, 168, 140, 0.3)" },
};

export default function AboutCard({ number, title, description, index = 0 }) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: index * 0.12 },
      }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      viewport={{ once: true, amount: "some" }}
      sx={cardSx}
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
        sx={{ fontSize: "0.84rem", color: "#969696", lineHeight: 1.5 }}
      >
        {description}
      </Typography>
    </Box>
  );
}
