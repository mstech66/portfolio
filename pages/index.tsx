import { Paper, ThemeProvider, createTheme } from "@material-ui/core";
import AboutBento from "@/components/AboutBento";
import Downloadables from "@/components/Downloadables";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import Projects from "@/components/Projects";
import SkillsContainer from "@/components/SkillsContainer";

const theme = createTheme({
  palette: {
    type: "dark",
    primary: {
      main: "#fafafa",
    },
    secondary: {
      main: "#e0e0e0",
    },
  },
  typography: {
    allVariants: {
      color: "#fafafa",
    },
  },
});

export default function HomePage() {
  return (
    <ThemeProvider theme={theme}>
      <Paper
        style={{
          height: "100%",
          borderRadius: "0px",
          backgroundColor: "transparent",
          boxShadow: "unset",
        }}
      >
        <div className="App" id="top">
          <main className="bento-shell">
            <div className="bento-top-row">
              <Intro />
              <div className="bento-right-stack">
                <div className="bento-right-top">
                  <AboutBento />
                  <SkillsContainer />
                </div>
                <Downloadables />
              </div>
            </div>

            <div className="bento-projects-grid">
              <Projects />
            </div>
          </main>

          <Footer />
        </div>
      </Paper>
    </ThemeProvider>
  );
}
