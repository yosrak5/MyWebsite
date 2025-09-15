import { Box, Button, Container, Grid, Tooltip, Typography, alpha } from '@mui/material';
import gsap from 'gsap';
import { useRef, useEffect } from 'react';
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import HeroSectionAnimation from '../../../gsap/HeroSectionAnimation';
import Image from 'next/image'

// Define theme colors to match JourneyTimeline
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

export const btnStyles = {
  padding: '.77em 1.5em',
  borderRadius: '8px',
  fontWeight: 600,
}

const Hero = () => {
  const ref = useRef();
  const q = gsap
    .utils
    .selector(ref);
  gsap.registerPlugin(ScrollToPlugin);
  useEffect(() => {
    HeroSectionAnimation(q)
  }, [])

  return (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${alpha(themeColors.darkBackground, 0.95)} 0%, ${alpha('#0F172A', 0.95)} 100%)`,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        pt: 8,
      }}
      id="hero"
    >
      <Container
        maxWidth='lg'
        sx={{
          margin: '0 auto',
          py: {
            xs: '4em',
            sm: '5em'
          }
        }}>
        <Grid
          container
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>

          <Grid item xs={12} sm={10} md={8} lg={7}>
            <Box ref={ref}>

              <Typography
                className='t1'
                variant='h1'
                sx={{
                  fontSize: {
                    xs: '2.4em',
                    sm: '3.4em',
                    md: '3.8em'
                  },
                  textAlign: 'left',
                  transform: 'translateY(40px)',
                  opacity: 0,
                  pt: '1em',
                  fontWeight: '700',
                  background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                About Me!   
              </Typography>
              I’m Yosra Karoui, My journey bridges data engineering and analytics, with hands-on experience in cloud platforms and intelligent data pipelines.

I’ve learned to adapt quickly, connect the dots across tools and systems, and deliver reliable solutions that support operational excellence.

I see data not just as numbers, but as a story waiting to be uncovered , and I love building the systems that make that story accessible.
              <Typography
                variant='h2'
                className='secondary t2 t25o0'
                sx={{
                  textAlign: 'left',
                  pt: '1.5em',
                  fontSize: {
                    xs: '1.1em',
                    sm: '1.3em'
                  },
                  maxWidth: '570px',
                  fontWeight: '400',
                  color: themeColors.text,
                }}>  
              </Typography>
              <Typography
                variant='body1'
                className='secondary t2 t25o0'
                sx={{
                  textAlign: 'left',
                  pt: '1em',
                  fontSize: '1.1em',
                  maxWidth: '570px',
                  fontWeight: '300',
                  color: alpha(themeColors.text, 0.8),
                }}>
                
              </Typography>

              <Box
                sx={{
                  my: '2.5em',
                  gap: '.8em',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}>

                
                <a href="/CV___ENG.pdf" download rel="noreferrer" target="_blank">
  <Button
    className='b2'
    variant="contained"
                  sx={{
                    opacity: 0,
                    padding: '.75em 2.5em',
                    flex: { xs: 1, sm: 'inherit' },
                    background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                    boxShadow: `0 4px 15px ${alpha(themeColors.primary, 0.3)}`,
                    '&:hover': {
                      boxShadow: `0 6px 20px ${alpha(themeColors.primary, 0.4)}`,
                    }
                  }}>
    <Typography fontSize='14px'>
      View Resume
    </Typography>
  </Button>
</a>


              </Box>
            </Box>
          </Grid>
          <Grid
            sx={{
              mb: {
                xs: '3.5em',
                sm: '4em',
                lg: '1em'
              },
              mr: {
                sm: '1em',
                md: '2em',
                lg: '0em'
              },
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'flex-end'
            }}
            item
            xs={12}
            sm={12}
            md={12}
            lg={5}>
            <Box
              sx={{
                borderRadius: '12px',
                width: {
                  xs: '100%',
                  sm: '350px',
                  md: '400px'
                }
              }}>
              <Box
                className='mainBox'
                sx={{
                  opacity: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  height: '460px',
                  boxShadow: `2em 3em 0px ${alpha(themeColors.primary, 0.2)}`
                }}>

                <Image
                  layout='fill'
                  style={{
                    opacity: 0,
                    borderRadius: '12px',
                    zIndex: '2'
                  }}
                  className='img1'
                  src="/profile1.jpg"
                  alt="Personal Image" />
                <Box
                  className='gradientBg'
                  sx={{
                    width: '200px',
                    height: '200px',
                    zIndex: '0',
                    position: 'absolute',
                    right: {
                      xs: '-1%',
                      sm: '-5%'
                    },
                    opacity: 0,
                    bottom: '-5%',
                    background: 'transparent',
                    backgroundImage: `radial-gradient(${themeColors.primary} 2px, transparent 0)`,
                    backgroundSize: '15px 13px'
                  }}></Box>
                <Box
                  className='quoteBox'
                  sx={{
                    zIndex: '2',
                    position: 'absolute',
                    bottom: {
                      xs: '0%',
                      lg: '-5%'
                    },
                    width: '100%',
                    right: {
                      sm: '25%'
                    },
                    top: '105%',
                    overflow: 'hidden',
                    opacity: 0,
                    background: themeColors.primary,
                    borderRadius: '8px',
                    padding: '1em'
                  }}>
                  <Typography
                    sx={{
                      fontWeight: '300',
                      fontSize: '.85em',
                      color: themeColors.text,
                    }}
                  >
                    "The people who are crazy enough to think they can change the world are the ones who do." <br />
                    – Steve Jobs
                  </Typography>

                </Box>

              </Box>

            </Box>
          </Grid>

        </Grid>

      </Container>
    </Box>
  )
}

export default Hero