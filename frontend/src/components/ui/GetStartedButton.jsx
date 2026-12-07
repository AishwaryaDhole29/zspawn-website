import { Box, Button } from "@mui/material";
import { motion } from "motion/react";
import themeColors from "../../theme/theme.js";

const restShadow =
  "0 12px 32px rgba(0, 0, 0, 0.85), 0 4px 28px rgba(255, 157, 118, 0.22)";
const hoverShadow =
  "0 16px 36px rgba(0, 0, 0, 0.9), 0 4px 36px rgba(255, 157, 118, 0.34)";

export default function GetStartedButton({
  children = "Get Started Now",
  onClick,
}) {
  return (
    // The outer box lifts on hover and presses down on click.
    <Box
      component={motion.div}
      whileHover={{ y: -1, boxShadow: hoverShadow }}
      whileTap={{ y: 1, scale: 0.99 }}
      transition={{ duration: 0.25 }}
      sx={{
        position: "relative",
        display: "inline-flex",
        borderRadius: "14px",
        boxShadow: restShadow,
      }}
    >
      <Button
        onClick={onClick}
        sx={{
          position: "relative",
          overflow: "hidden",
          zIndex: 1,
          background: "linear-gradient(180deg, #1c1c1c 0%, #090909 100%)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "14px",
          px: 3.5,
          py: 1.15,
          minWidth: 186,
          textTransform: "none",
          color: themeColors.text,
          fontSize: "0.98rem",
          fontWeight: 700,
          letterSpacing: "0.01em",
          // Inner dark layer that leaves only a thin glowing edge visible.
          "&::after": {
            content: '""',
            position: "absolute",
            inset: "1.5px",
            borderRadius: "12.5px",
            background: "linear-gradient(180deg, #1c1c1c 0%, #090909 100%)",
            transition: "background 0.3s ease",
            pointerEvents: "none",
            zIndex: -1,
          },
          "&:hover::after": {
            background: "linear-gradient(180deg, #242424 0%, #0d0d0d 100%)",
          },
        }}
      >
        {/* Spinning gradient behind the button. Motion rotates it forever. */}
        <Box
          component={motion.span}
          animate={{ rotate: 360 }}
          transition={{ duration: 6.5, ease: "linear", repeat: Infinity }}
          sx={{
            position: "absolute",
            width: "300%",
            height: "300%",
            top: "-100%",
            left: "-100%",
            background:
              "conic-gradient(from 180deg, transparent 0deg, transparent 250deg, rgba(255, 157, 118, 0.45) 280deg, #ffffff 305deg, rgba(255, 180, 148, 0.5) 325deg, transparent 350deg, transparent 360deg)",
            pointerEvents: "none",
            zIndex: -2,
          }}
        />
        {children}
      </Button>
    </Box>
  );
}