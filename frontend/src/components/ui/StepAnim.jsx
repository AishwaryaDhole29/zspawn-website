import { motion } from 'motion/react';
import { Box } from "@mui/material";

function StepAnim({ children, delay = 0 }) {

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: delay / 1000 }}
      sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}
    >
      {children}
    </Box>
  );
}

export default StepAnim;
