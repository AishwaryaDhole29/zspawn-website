import { Box } from '@mui/material';

function LaptopMockup({ children }) {
  return (
    // videoSection.mp4 already includes the laptop frame on a black background,
    // so we only center and size it here without drawing a second border box.
    <Box
      sx={{
        mt: { xs: 4, sm: 5, md: 6 },
        mx: 'auto',
        width: '100%',
        maxWidth: 960,
      }}
    >
      {children}
    </Box>
  );
}

export default LaptopMockup;
