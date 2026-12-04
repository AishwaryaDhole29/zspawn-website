import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#080808", // Deep black background
      paper: "#141414", // Slightly lighter black for buttons/cards
    },
    primary: {
      main: "#FFFFFF", // Crisp white for main buttons
    },
    secondary: {
      main: "#FF9E80", // Peach/Coral highlight color
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#A0A0A0", // Soft gray for subtitles
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: "none", // Keeps button text normal (not ALL CAPS)
      fontWeight: 600,
    },
  },
});

export default theme;
