import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";

export default function StepAnim({ children, delay = 0 }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0px)" : "translateY(16px)",
        transition: "opacity 0.55s ease, transform 0.55s ease",
      }}
    >
      {children}
    </Box>
  );
}
