import React from "react";
import { Box, Typography, Button, Container, Stack } from "@mui/material";

const navItems = ["Home", "About Us", "Features", "Testimonials", "Contact"];

export default function Navbar() {
  return (
    <Box
      component="header"
      sx={{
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

        <Stack direction="row" spacing={3.5} alignItems="center">
          {navItems.map((item) => (
            <Typography
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              sx={{
                color: "rgba(255,255,255,0.72)",
                textDecoration: "none",
                fontSize: "0.9rem",
                display: { xs: "none", md: "block" },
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
      </Container>
    </Box>
  );
}
