import "../styles/globals.css";
import type { AppProps } from "next/app";
import NextHeadSeo from "next-head-seo";
import { CssBaseline, ThemeProvider } from "@mui/material";
import MenuBar from "../components/common/MenuBar";
import { theme } from "../styles/theme";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <NextHeadSeo
        title="42Tokyo Stats"
        description="42Tokyoの統計情報を表示するWebサイト"
        og={{ type: "website" }}
      />
      <CssBaseline />
      <MenuBar />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
