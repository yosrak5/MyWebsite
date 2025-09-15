// pages/index.tsx
import { Box, ThemeProvider, createTheme } from '@mui/material';
import type { NextPage } from 'next';
import { useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

import Hero from '../src/components/Sections/Hero/Hero';
import Perks from '../src/components/Sections/Perks/Perks';
import Projects from '../src/components/Sections/Projects/Projects';
import Experience from '../src/components/Sections/TechTools/TechTools';

//import About from '../src/components/Sections/About/About';
import CTA from '../src/components/Sections/CallToAction/CTA';
import JourneyTimeline from '../src/components/Sections/Journey/JourneyTimeline'; 
import Layout from '../Layout/Layout';
import CursorAnimation from '../src/gsap/CursorAnimation';


import { projectsData } from '../src/components/Sections/Projects/projectsData';
import Certificates from '../src/components/Sections/Certificates/Certificates';


// Define your custom theme colors to match JourneyTimeline
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

// Create a custom theme
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: themeColors.primary,
    },
    secondary: {
      main: themeColors.secondary,
    },
    background: {
      default: themeColors.darkBackground,
      paper: themeColors.background,
    },
    text: {
      primary: themeColors.text,
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 700,
      background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    h3: {
      fontWeight: 600,
      color: themeColors.text,
    },
    h4: {
      fontWeight: 600,
      color: themeColors.text,
    },
    h5: {
      fontWeight: 500,
      color: themeColors.text,
    },
    h6: {
      fontWeight: 500,
      color: themeColors.text,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: `linear-gradient(135deg, ${themeColors.background} 0%, ${themeColors.darkBackground} 100%)`,
          border: `1px solid rgba(99, 102, 241, 0.2)`,
          borderRadius: '12px',
          boxShadow: `0 8px 32px rgba(99, 102, 241, 0.1)`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
        },
        contained: {
          background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
          boxShadow: `0 4px 15px rgba(99, 102, 241, 0.3)`,
          '&:hover': {
            boxShadow: `0 6px 20px rgba(99, 102, 241, 0.4)`,
          },
        },
        outlined: {
          borderColor: themeColors.primary,
          color: themeColors.primary,
          '&:hover': {
            borderColor: themeColors.primary,
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          fontWeight: 500,
        },
        filled: {
          backgroundColor: 'rgba(99, 102, 241, 0.15)',
          color: themeColors.text,
        },
        outlined: {
          borderColor: themeColors.primary,
          color: themeColors.text,
        },
      },
    },
  },
});

const Home: NextPage = () => {
  const ball = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ball && ball.current) {
      CursorAnimation(ball.current);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Layout
        title="Yosra Karoui Personal Portfolio"
        desc="Yosra Karoui, a computer engineer specializing in data engineering and analysis, creating data-driven solutions and dashboards."
      >
        <Box
          sx={{
            margin: '0 auto',
            color: 'white',
            background: `linear-gradient(135deg, ${themeColors.darkBackground} 0%, #0F172A 100%)`,
            minHeight: '100vh',
          }}
        >
          <Hero />
          <Perks />
          <JourneyTimeline /> {/* Moved before Experience */}
          <Experience iconsArray={[]} />
          <Projects projectsArray={projectsData} />
          <Certificates />
          
          <CTA />

          <Box
            ref={ball}
            sx={{
              display: { xs: 'none', md: 'block' },
            }}
            className="ball"
          />
        </Box>
      </Layout>
    </ThemeProvider>
  );
};

export default Home;