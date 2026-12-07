import React from "react";
import { Box, Typography, Container } from "@mui/material";
import AppleIcon from "@mui/icons-material/Apple";
import themeColors from "../theme/theme.js";
import StepAnim from "./StepAnim";
import GooglePlayIcon from "./GooglePlayIcon";
import StoreButton from "./StoreButton";
import GetStartedButton from "./GetStartedButton";

const glowingDots = [
  { top: "16%", left: "19%", delay: "0s" },
  { top: "24%", left: "68%", delay: "1.1s" },
  { top: "32%", left: "50%", delay: "2.2s" },
  { top: "63%", left: "66%", delay: "0.7s" },
  { top: "77%", left: "37%", delay: "1.7s" },
];

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        "@keyframes dotBlink": {
          "0%, 100%": {
            opacity: 0.25,
            transform: "scale(0.85)",
          },
          "50%": {
            opacity: 0.95,
            transform: "scale(1.18)",
          },
        },
        position: "relative",
        overflow: "hidden",
        bgcolor: themeColors.bg,
        color: themeColors.text,
        pt: { xs: 8.5, md: 11 },
        pb: { xs: 9, md: 11 },
        textAlign: "center",
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "52px 52px",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at center, transparent 38%, ${themeColors.bg} 92%)`,
          pointerEvents: "none",
          zIndex: 1,
        },
      }}
    >
      {glowingDots.map((dot, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            top: dot.top,
            left: dot.left,
            width: 5,
            height: 5,
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.82)",
            boxShadow: "0 0 10px 3px rgba(255, 255, 255, 0.36)",
            animation: `dotBlink 3.2s ease-in-out ${dot.delay} infinite`,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      ))}

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <StepAnim delay={100}>
          <Typography
            sx={{
              fontSize: { xs: "0.64rem", sm: "0.74rem" },
              letterSpacing: "0.24em",
              color: themeColors.subtleText,
              fontFamily: "monospace",
              mt: { xs: 1.5, md: 2 },
              mb: 2.5,
            }}
          >
            THE WORLD&apos;S FIRST SWIPE-TO-CONNECT PROFESSIONAL NETWORKING APP
          </Typography>
        </StepAnim>

        <StepAnim delay={250}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: "2.35rem", sm: "3.4rem", md: "4.15rem" },
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              mb: 2.5,
            }}
          >
            <Box component="span" sx={{ fontWeight: 100, opacity: 0.92 }}>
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
                display: "inline-block",
                backgroundImage: `linear-gradient(90deg, ${themeColors.accentStart}, ${themeColors.accentMid}, ${themeColors.accentEnd})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Breakthrough
            </Box>
          </Typography>
        </StepAnim>

        <StepAnim delay={400}>
          <Typography
            sx={{
              maxWidth: 740,
              color: themeColors.mutedText,
              fontSize: { xs: "0.88rem", sm: "1rem" },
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
            <StoreButton
              icon={<AppleIcon sx={{ fontSize: 28 }} />}
              label="DOWNLOAD ON THE"
              name="App Store"
            />
            <StoreButton
              icon={<GooglePlayIcon sx={{ fontSize: 24 }} />}
              label="GET IT ON"
              name="Google Play"
            />
          </Box>
        </StepAnim>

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

            <GetStartedButton />
          </Box>
        </StepAnim>
      </Container>
    </Box>
  );
}
