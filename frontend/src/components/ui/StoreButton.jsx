import { Box, Button, Typography } from "@mui/material";
import { motion } from "motion/react";
import themeColors from "../../theme/theme.js";

export default function StoreButton({ icon, label, name, onClick }) {
  return (
    <Button
      component={motion.button}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      sx={{
        background: `linear-gradient(180deg, ${themeColors.surfaceTop} 0%, ${themeColors.surfaceBottom} 100%)`,
        border: "1px solid rgba(255,255,255,0.14)",
        borderTop: "1px solid rgba(255,255,255,0.24)",
        borderRadius: "12px",
        color: themeColors.text,
        textTransform: "none",
        px: 2.8,
        py: 1,
        minWidth: 186,
        gap: 1.4,
        boxShadow: "0 8px 20px rgba(0,0,0,0.65)",
        "&:hover": {
          background: "linear-gradient(180deg, #2a2a2a 0%, #141414 100%)",
          borderColor: "rgba(255,255,255,0.28)",
        },
      }}
    >
      {icon}
      <Box sx={{ textAlign: "left", lineHeight: 1.1 }}>
        <Typography
          sx={{ fontSize: "0.58rem", opacity: 0.62, letterSpacing: "0.08em" }}
        >
          {label}
        </Typography>
        <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>{name}</Typography>
      </Box>
    </Button>
  );
}
