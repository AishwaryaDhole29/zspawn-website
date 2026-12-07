import { motion } from 'motion/react';
import { Box, Container, Typography } from '@mui/material';
import LaptopMockup from '../ui/LaptopMockup';
import demoVideo from "../../assets/videoSection.mp4";

function AvailabilitySection() {
  return (
    // Semantic <section> keeps this block self-contained when merged with other sections.
    <Box
      component="section"
      sx={{ bgcolor: '#000000', color: '#ffffff', py: { xs: 6, sm: 8, md: 10 } }}
    >
      {/* motion.div fades and slides this container in once, when 15% of it is visible. */}
      <Container
        component={motion.div}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        maxWidth="lg"
      >
        <Typography
          variant="h2"
          component="h2"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          We’re Available on the
          {/* Keep both lines inside one <h2> for accessibility while styling line 2 separately. */}
          <Box component="span" sx={{ display: 'block', color: '#f4a088' }}>
            Android, iOS &amp; Web
          </Box>
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mt: { xs: 2, md: 2.5 },
            mx: 'auto',
            maxWidth: 660,
            textAlign: 'center',
            color: '#b3b3b3',
            fontSize: { xs: '0.95rem', sm: '1.05rem' },
            lineHeight: 1.6,
          }}
        >
          Connect with professionals and explore opportunities directly from our
          website. No app download needed!
        </Typography>

        <LaptopMockup>
          {/* muted + playsInline are required for autoPlay to work across desktop and iOS browsers. */}
          <Box
            component="video"
            src={demoVideo}
            autoPlay
            loop
            muted
            playsInline
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
            }}
          >
            Your browser does not support the video tag.
          </Box>
        </LaptopMockup>
      </Container>
    </Box>
  );
}

export default AvailabilitySection;