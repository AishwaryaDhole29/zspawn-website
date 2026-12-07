import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Stack,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navItems = ["Home", "About Us", "Features", "Testimonials", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1100,
        bgcolor: "#050505",
        color: "#ffffff",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Typography
          component="a"
          href="#home"
          sx={{
            fontWeight: 600,
            fontSize: "1.5rem",
            letterSpacing: "-0.02em",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          <Box
            component="span"
            sx={{
              background: "linear-gradient(90deg, #ff9d76, #ffb899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            zs
          </Box>

          <Box component="span" sx={{ color: "#ffffff" }}>
            pawn
          </Box>
        </Typography>

        {/* Desktop Menu */}
        <Stack
          direction="row"
          spacing={3.5}
          alignItems="center"
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          {navItems.map((item) => (
            <Typography
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              sx={{
                color: "rgba(255,255,255,0.72)",
                textDecoration: "none",
                fontSize: "0.9rem",
                "&:hover": { color: "#ffffff" },
              }}
            >
              {item}
            </Typography>
          ))}

          <Button
            sx={{
              bgcolor: "#ffffff",
              color: "#050505",
              fontWeight: 600,
              fontSize: "0.85rem",
              textTransform: "none",
              borderRadius: "8px",
              px: 2.2,
              py: 0.7,
              "&:hover": { bgcolor: "#e5e5e5" },
            }}
          >
            Sign In
          </Button>
        </Stack>

        {/* Mobile Menu Button */}
        <IconButton
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          sx={{
            display: { xs: "inline-flex", md: "none" },
            color: "#ffffff",
          }}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <Stack
          spacing={2}
          sx={{
            display: { xs: "flex", md: "none" },
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            p: 3,
            bgcolor: "#050505",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {navItems.map((item) => (
            <Typography
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMenuOpen(false)}
              sx={{
                color: "rgba(255,255,255,0.8)",
                textDecoration: "none",
              }}
            >
              {item}
            </Typography>
          ))}

          <Button
            sx={{
              alignSelf: "flex-start",
              bgcolor: "#ffffff",
              color: "#050505",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": { bgcolor: "#e5e5e5" },
            }}
          >
            Sign In
          </Button>
        </Stack>
      )}
    </Box>
  );
}
