import { Fragment } from "react";
import { Box, Container } from "@mui/material";
import FeatureRow from "../ui/FeatureRow";
import themeColors from "../../theme/theme.js";
import swipePhoto from "../../assets/swipePhone.png";
import discoverPhone from "../../assets/discoverPhone.png";
import explorePhone from "../../assets/explorePhone.png";

// Content for each row. Add a new object here to add another row.
const features = [
    {
        id: "swipe",
        badge: "Swipe to Connect",
        title: "Your network in one swipe",
        description:
            "Discover professionals, explore their profiles, and connect with people who share your ambitions. One swipe can open the door to new opportunities.",
        image: swipePhoto,
        imageAlt: "ZSpawn app screen: swipe, connect and collaborate",
    },
    {
        id: "discover",
        badge: "Discover Professionals",
        title: "Meet people who move you forward",
        description:
            "Explore professional profiles, learn about people's skills and experience, and discover connections that could help you grow your network.",
        image: discoverPhone,
        imageAlt: "ZSpawn app screen showing a professional profile",
        reverse: true,
    },
    {
        id: "explore",
        badge: "Explore Opportunities",
        title: "Discover your next connection",
        description:
            "Explore professionals across different roles and interests. Find new perspectives, build meaningful connections, and expand your professional circle.",
        image: explorePhone,
        imageAlt: "ZSpawn app Explore screen with connection categories",
    },
];

export default function FeaturesSection() {
    return (
        <Box
            component="section"
            id="features"
            sx={{
                bgcolor: themeColors.bg,
                color: themeColors.text,
                py: { xs: 6, md: 10 },
                display: "flex",
                flexDirection: "column",
                gap: { xs: 8, md: 12 },
            }}
        >
            {features.map((feature, index) => (
                <Fragment key={feature.id}>
                    <FeatureRow {...feature} />

                    {/* Thin line after every row except the last one */}
                    {index < features.length - 1 && (
                        <Container maxWidth="lg">
                            <Box sx={{ height: "1px", bgcolor: "rgba(255,255,255,0.08)" }} />
                        </Container>
                    )}
                </Fragment>
            ))}
        </Box>
    );
}