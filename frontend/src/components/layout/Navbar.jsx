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
const noWrap = { whiteSpace: "nowrap", flexShrink: 0, verticalAlign: "middle" };

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography
          component="a"
          href="#home"
          sx={{
            ...noWrap,
            fontWeight: 600,
            fontSize: "1.45rem",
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

        <Box sx={{ display: { xs: "none", md: "block" }, ...noWrap }}>
          {navItems.map((item) => (
            <Typography
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              sx={{
                ...noWrap,
                display: "inline-block",
                color: "rgba(255,255,255,0.68)",
                textDecoration: "none",
                fontSize: "0.875rem",
                lineHeight: 1.2,
                mr: { md: 3, lg: 4 },
                "&:hover": { color: "#ffffff" },
              }}
            >
              {item}
            </Typography>
          ))}

          <Button
            disableElevation
            sx={{
              ...noWrap,
              display: "inline-block",
              minWidth: "auto",
              bgcolor: "#ffffff",
              color: "#050505",
              fontWeight: 600,
              fontSize: "0.875rem",
              lineHeight: 1.2,
              textTransform: "none",
              borderRadius: "8px",
              px: 2.1,
              py: 0.85,
              "&:hover": { bgcolor: "#e8e8e8" },
            }}
          >
            Sign In
          </Button>
        </Box>

        <IconButton
          onClick={() => setOpen((p) => !p)}
          sx={{ display: { xs: "inline-flex", md: "none" }, color: "#ffffff" }}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Container>

      {open && (
        <Stack
          spacing={2}
          sx={{
            display: { xs: "flex", md: "none" },
            p: 3,
            bgcolor: "#050505",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {navItems.map((item) => (
            <Typography
              key={item}
              component="a"
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setOpen(false)}
              sx={{
                ...noWrap,
                color: "rgba(255,255,255,0.8)",
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              {item}
            </Typography>
          ))}
          <Button
            disableElevation
            sx={{
              ...noWrap,
              alignSelf: "flex-start",
              bgcolor: "#ffffff",
              color: "#050505",
              fontWeight: 600,
              fontSize: "0.875rem",
              lineHeight: 1.2,
              textTransform: "none",
              borderRadius: "8px",
              px: 2.1,
              py: 0.85,
            }}
          >
            Sign In
          </Button>
        </Stack>
      )}
    </Box>
  );
}
