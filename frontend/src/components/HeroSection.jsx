import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Container, SvgIcon } from "@mui/material";
import AppleIcon from "@mui/icons-material/Apple";

// Simple step-by-step fade + slide-up wrapper
function StepAnim({ children, delay = 0 }) {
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

// Colorful Google Play triangle icon
function GooglePlayIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 512 512">
      <path
        fill="#4CAF50"
        d="M48 59.49v393a14.16 14.16 0 0 0 4.39 10.38L260.6 254.64 52.39 49.11A14.16 14.16 0 0 0 48 59.49z"
      />
      <path
        fill="#2196F3"
        d="M342.43 172.81L103.5 36.68C85.39 26.36 65.41 32.3 52.39 49.11l208.21 205.53z"
      />
      <path
        fill="#FFEB3B"
        d="M454.18 236.49l-111.75-63.68-81.83 81.83 81.83 81.83 111.75-63.68c16.5-9.41 16.5-26.89 0-36.3z"
      />
      <path
        fill="#F44336"
        d="M52.39 462.89c13.02 16.81 33 22.75 51.11 12.43l238.93-136.13-81.83-81.83z"
      />
    </SvgIcon>
  );
}

const storeBtnStyle = {
  background: "linear-gradient(180deg, #1f1f1f 0%, #0d0d0d 100%)",
  border: "1px solid rgba(255,255,255,0.14)",
  borderTop: "1px solid rgba(255,255,255,0.24)",
  borderRadius: "12px",
  color: "#ffffff",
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
};

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#050505",
        color: "#ffffff",
        pt: { xs: 7, md: 9.5 },
        pb: { xs: 9, md: 11 },
        textAlign: "center",
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.038) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.038) 1px, transparent 1px)
        `,
        backgroundSize: "64px 64px",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 42%, #050505 95%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Step 1: Tagline */}
        <StepAnim delay={100}>
          <Typography
            sx={{
              fontSize: { xs: "0.64rem", sm: "0.72rem" },
              letterSpacing: "0.24em",
              color: "rgba(255,255,255,0.52)",
              fontFamily: "monospace",
              mb: 2.5,
            }}
          >
            THE WORLD&apos;S FIRST SWIPE-TO-CONNECT PROFESSIONAL NETWORKING APP
          </Typography>
        </StepAnim>

        {/* Step 2: Main Headline */}
        <StepAnim delay={250}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: "2.25rem", sm: "3.3rem", md: "4.05rem" },
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              mb: 2.5,
            }}
          >
            <Box component="span" sx={{ fontWeight: 200 }}>
              Where Professionals
            </Box>
            <br />
            <Box component="span" sx={{ fontWeight: 700 }}>
              Meet Their{" "}
            </Box>
            <Box
              component="span"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(90deg, #ff9d76, #ffb494, #ffd2be)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Breakthrough
            </Box>
          </Typography>
        </StepAnim>

        {/* Step 3: Subtitle */}
        <StepAnim delay={400}>
          <Typography
            sx={{
              maxWidth: 740,
              color: "rgba(255,255,255,0.62)",
              fontSize: { xs: "0.88rem", sm: "0.98rem" },
              lineHeight: 1.6,
              mb: 4,
            }}
          >
            Opportunity — just a swipe away captures core essence to simplify
            the way professionals connect. Whether seeking collaborators,
            mentors, or investors, Zspawn streamlines meaningful connections
            into a single intuitive gesture.
          </Typography>
        </StepAnim>

        {/* Step 4: App Store & Google Play Buttons */}
        <StepAnim delay={550}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Button sx={storeBtnStyle}>
              <AppleIcon sx={{ fontSize: 28 }} />
              <Box sx={{ textAlign: "left", lineHeight: 1.1 }}>
                <Typography
                  sx={{
                    fontSize: "0.58rem",
                    opacity: 0.62,
                    letterSpacing: "0.08em",
                  }}
                >
                  DOWNLOAD ON THE
                </Typography>
                <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                  App Store
                </Typography>
              </Box>
            </Button>

            <Button sx={storeBtnStyle}>
              <GooglePlayIcon sx={{ fontSize: 24 }} />
              <Box sx={{ textAlign: "left", lineHeight: 1.1 }}>
                <Typography
                  sx={{
                    fontSize: "0.58rem",
                    opacity: 0.62,
                    letterSpacing: "0.08em",
                  }}
                >
                  GET IT ON
                </Typography>
                <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                  Google Play
                </Typography>
              </Box>
            </Button>
          </Box>
        </StepAnim>

        {/* Step 5: Divider + Get Started Now Button */}
        <StepAnim delay={700}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 380,
                my: 2.8,
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  height: "1px",
                  bgcolor: "rgba(255,255,255,0.12)",
                }}
              />
              <Typography
                sx={{
                  fontSize: "0.66rem",
                  letterSpacing: "0.2em",
                  color: "rgba(255,255,255,0.45)",
                  fontFamily: "monospace",
                  whiteSpace: "nowrap",
                }}
              >
                OR CONTINUE VIA WEB
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  height: "1px",
                  bgcolor: "rgba(255,255,255,0.12)",
                }}
              />
            </Box>

            <Button
              sx={{
                "@keyframes orbitBorder": {
                  "0%": {
                    transform: "rotate(0deg)",
                  },
                  "100%": {
                    transform: "rotate(360deg)",
                  },
                },
                position: "relative",
                overflow: "hidden",
                zIndex: 1,
                background: "linear-gradient(180deg, #1d1d1d 0%, #090909 100%)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: "14px",
                px: 4.5,
                py: 1.4,
                minWidth: 220,
                textTransform: "none",
                color: "#ffffff",
                fontSize: "0.98rem",
                fontWeight: 700,
                letterSpacing: "0.01em",
                boxShadow:
                  "0 10px 28px rgba(0,0,0,0.82), 0 0 24px rgba(255, 162, 112, 0.16)",
                transition: "transform 0.25s ease, box-shadow 0.3s ease",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  width: "300%",
                  height: "300%",
                  top: "-100%",
                  left: "-100%",
                  background:
                    "conic-gradient(from 135deg, transparent 0deg, transparent 220deg, rgba(255, 162, 112, 0.55) 265deg, rgba(255, 224, 204, 0.98) 305deg, rgba(255, 182, 138, 0.45) 335deg, transparent 360deg)",
                  opacity: 0.72,
                  animation: "orbitBorder 6.5s linear infinite",
                  transition: "opacity 0.3s ease",
                  pointerEvents: "none",
                  zIndex: -2,
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  inset: "1.5px",
                  borderRadius: "12.5px",
                  background:
                    "linear-gradient(180deg, #1d1d1d 0%, #090909 100%)",
                  transition: "background 0.3s ease",
                  pointerEvents: "none",
                  zIndex: -1,
                },
                "&:hover": {
                  transform: "translateY(-1px)",
                  boxShadow:
                    "0 14px 34px rgba(0,0,0,0.9), 0 0 32px rgba(255, 165, 115, 0.28)",
                  "&::before": {
                    opacity: 1,
                  },
                  "&::after": {
                    background:
                      "linear-gradient(180deg, #242424 0%, #0d0d0d 100%)",
                  },
                },
                "&:active": {
                  transform: "translateY(1px) scale(0.99)",
                },
              }}
            >
              Get Started Now
            </Button>
          </Box>
        </StepAnim>
      </Container>
    </Box>
  );
}
