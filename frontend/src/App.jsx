import { Box } from "@mui/material";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import AvailabilitySection from "./components/sections/AvailabilitySection";
import FeaturesSection from "./components/sections/FeaturesSection";
import AboutSection from "./components/sections/AboutSection";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#050505" }}>
      <Navbar />
      <HeroSection />
      <AvailabilitySection />
      <FeaturesSection />
      <AboutSection />
    </Box>
  );
}
