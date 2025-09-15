import { useState, useEffect } from 'react';
import { Box, Button, Container, Typography, alpha } from "@mui/material";
import { useRouter } from "next/router";
import gsap from 'gsap';

// Using the same theme colors from Projects component
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

const CTA = () => {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    gsap.to(".CTAbox", {
      left: '0%',
      duration: .8,
      scrollTrigger: {
        trigger: '.CTAbox',
        start: 'top 65%'
      }
    });
    gsap.to(".CTAcontainer p", {
      delay: .8,
      opacity: 1,
      scrollTrigger: {
        trigger: '.CTAbox',
        start: 'top 65%'
      }
    });
    gsap.to(".ctabtn", {
      delay: .95,
      opacity: 1,
      scrollTrigger: {
        trigger: '.CTAbox',
        start: 'top 65%'
      }
    });
  }, []);

  return (
    <Box
      sx={{
        width: '100%',
        height: { xs: '350px', sm: '300px' },
        my: '6em',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Box
        className='CTAbox'
        sx={{
          width: "100%",
          height: "100%",
          top: 0,
          left: '-100%',
          position: 'absolute',
          background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.accent} 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Container
          className='CTAcontainer'
          maxWidth='lg'
          sx={{
            margin: '0 auto',
            py: '3em',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2
          }}
        >
          <Typography
            className='t25o0'
            sx={{
              color: themeColors.text,
              fontSize: {
                xs: '1.5em',
                sm: '2em',
                md: '2.5em'
              },
              fontWeight: 700,
              mb: 2,
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            What's holding you back? Let's work together!
          </Typography>
          
          <Box
            sx={{
              margin: '1.5em 0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Button
              onClick={() => router.push('/contact')}
              className='ctabtn'
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              sx={{
                opacity: 0,
                color: isHovered ? themeColors.primary : themeColors.text,
                backgroundColor: isHovered ? themeColors.text : 'transparent',
                border: `2px solid ${themeColors.text}`,
                mt: '.5em',
                padding: '0.75em 2.5em',
                fontWeight: 600,
                fontSize: '1.1rem',
                borderRadius: '50px',
                transition: 'all 0.3s ease-in-out',
                boxShadow: isHovered 
                  ? `0 6px 20px ${alpha(themeColors.accent, 0.4)}` 
                  : 'none',
                '&:hover': {
                  backgroundColor: themeColors.text,
                  color: themeColors.primary,
                  transform: 'translateY(-3px)',
                  boxShadow: `0 6px 20px ${alpha(themeColors.accent, 0.4)}`,
                }
              }}
              variant='outlined'
            >
              Get In Touch
            </Button>
          </Box>
        </Container>

        {/* Decorative elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '-20%',
            right: '-5%',
            width: '250px',
            height: '250px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(themeColors.text, 0.1)} 0%, transparent 70%)`,
            zIndex: 1
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-10%',
            left: '-5%',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(themeColors.text, 0.1)} 0%, transparent 70%)`,
            zIndex: 1
          }}
        />
      </Box>
    </Box>
  );
};

export default CTA;