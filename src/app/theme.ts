import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#24658f",
    },
    background: {
      paper: "#ffffff",
    },
  },

  typography: {
    fontFamily: '"Inter", sans-serif',
    fontWeightRegular: 400,
  },

  shape: {
    borderRadius: 16,
  },
});
