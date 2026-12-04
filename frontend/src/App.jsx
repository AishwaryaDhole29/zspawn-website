import React from "react";
import { Box } from "@mui/material";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AvailabilitySection from './components/AvailabilitySection'


export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#050505" }}>
      <Navbar />
      <HeroSection />
      <AvailabilitySection />
    </Box>
  );
}
