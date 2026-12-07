import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import themeColors from "../../theme/theme.js";
import AboutCard from "../ui/AboutCard";

const cards = [
  {
    number: "01",
    title: "Intentional Matching",
    description:
      "Swipe right on profiles that resonate with your vision. No spam, only signal.",
  },
  {
    number: "02",
    title: "Breakthrough Velocity",
    description:
      "From discovery to chat in seconds. Built for founders who move fast.",
  },
  {
    number: "03",
    title: "Professional Context",
    description:
      "Goals, skills, and needs up front. Know why you’re connecting.",
  },
];

const btnSx = {
  textTransform: "none",
  borderRadius: "999px",
  px: 3.4,
  py: 1,
  fontSize: "0.9rem",
  fontWeight: 600,
  color: "#F3B89E",
  bgcolor: "#141313",
  border: "1px solid rgba(255, 165, 128, 0.35)",
  boxShadow: "0 0 24px rgba(255, 157, 118, 0.14)",
  transition: "0.25s ease",
  "&:hover": {
    color: themeColors.accentEnd,
    bgcolor: "#1B1715",
    borderColor: "rgba(255, 165, 128, 0.65)",
    boxShadow: "0 0 32px rgba(255, 157, 118, 0.28)",
    transform: "translateY(-2px)",
  },
};

const strongSx = { fontWeight: 700, color: themeColors.text };

export default function AboutSection({ onSeeMore }) {
  return (
    <Box
      id="about"
      sx={{
        position: "relative",
        py: { xs: 10, md: 13 },
        bgcolor: themeColors.bg,
        overflow: "hidden",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: "34%", md: "36%" },
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: { xs: "5rem", sm: "9.5rem", md: "14rem" },
          fontWeight: 900,
          color: "rgba(255, 255, 255, 0.032)",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        ZSPAWN
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ textAlign: "center", maxWidth: 740, mx: "auto", mb: 7 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "2.2rem", md: "3.1rem" },
              fontWeight: 700,
              color: themeColors.text,
              mb: 3,
            }}
          >
            About Us
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "0.94rem", md: "1.02rem" },
              color: "#A8A8A8",
              lineHeight: 1.65,
              mb: 2.8,
            }}
          >
            <Box component="span" sx={strongSx}>
              Zspawn reimagines professional networking
            </Box>{" "}
            with a{" "}
            <Box component="span" sx={strongSx}>
              swipe-first experience
            </Box>{" "}
            built for how people actually connect today. No endless scrolling,
            no awkward cold emails.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "0.9rem", md: "0.96rem" },
              color: "#8E8E8E",
              lineHeight: 1.65,
              mb: 4,
            }}
          >
            <Box component="span" sx={strongSx}>
              Zspawn makes it easy — just swipe to discover
            </Box>{" "}
            people aligned with your{" "}
            <Box component="span" sx={strongSx}>
              goals, passion, and next big idea.
            </Box>{" "}
            Whether you are seeking a co-founder, mentor, investor, or
            collaborator, every match is intentional. Because your network
            should grow as fast as you do.
          </Typography>

          <Button variant="outlined" onClick={onSeeMore} sx={btnSx}>
            See More
          </Button>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2.5,
          }}
        >
          {cards.map((card, i) => (
            <AboutCard key={card.number} {...card} index={i} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
