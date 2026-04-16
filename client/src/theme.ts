import { createTheme } from "@mui/material";

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "html, body, #root": {
          height: "100%",
          margin: 0,
          padding: 0,
          overflow: "hidden", // optional if you want no scroll
        },
        body: {
          backgroundImage: `url('bg2.webp')`,
          backgroundSize: "cover", // <-- makes image fully visible
          backgroundPosition: "top center", // adjust to keep top aligned
          backgroundRepeat: "no-repeat",
          backgroundColor: "#000",
        },
      },
    },
  },

  palette: {
    mode: "dark",
    primary: { main: "#00bcd4" },
    background: { default: "#121212", paper: "#1e1e1e" },
  },
  shape: { borderRadius: 12 },
});

export default theme;
