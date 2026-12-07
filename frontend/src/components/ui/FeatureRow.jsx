import { Box, Container, Typography } from "@mui/material";
import { motion } from "motion/react";
import themeColors from "../../theme/theme.js";

export default function FeatureRow({
    badge,
    title,
    description,
    image,
    imageAlt,
    reverse = false,
}) {
    // Text slides in from its own side, and the phone from the opposite side.
    const textX = reverse ? 40 : -40;

    return (
        <Container
            maxWidth="lg"
            sx={{
                display: "flex",
                flexDirection: { xs: "column", md: reverse ? "row-reverse" : "row" },
                alignItems: "center",
                gap: { xs: 4, md: 8 },
            }}
        >
            {/* Text side */}
            <Box
                component={motion.div}
                initial={{ opacity: 0, x: textX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                sx={{ flex: 1 }}
            >
                <Box
                    sx={{
                        display: "inline-block",
                        px: 2,
                        py: 0.75,
                        mb: 3,
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.12)",
                        bgcolor: "rgba(255,255,255,0.06)",
                        fontSize: "0.85rem",
                        color: themeColors.text,
                    }}
                >
                    {badge}
                </Box>

                <Typography
                    component="h2"
                    sx={{
                        fontSize: { xs: "2.2rem", sm: "3rem", md: "3.6rem" },
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                        mb: 3,
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        maxWidth: 520,
                        color: themeColors.mutedText,
                        fontSize: { xs: "0.95rem", sm: "1.05rem" },
                        lineHeight: 1.7,
                    }}
                >
                    {description}
                </Typography>

                {/* Thin orange line under the text */}
                <Box
                    sx={{
                        mt: 5,
                        width: 90,
                        height: "1px",
                        background: `linear-gradient(90deg, ${themeColors.accentMid}, transparent)`,
                    }}
                />
            </Box>

            {/* Phone image side */}
            <Box
                component={motion.div}
                initial={{ opacity: 0, x: -textX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                sx={{ flex: 1, display: "flex", justifyContent: "center" }}
            >
                <Box
                    component="img"
                    src={image}
                    alt={imageAlt}
                    sx={{ width: "100%", maxWidth: 560, height: "auto", display: "block" }}
                />
            </Box>
        </Container>
    );
}