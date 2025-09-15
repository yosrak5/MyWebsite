import { useState } from 'react';
import gsap from 'gsap';
import { Box, Typography, Divider, Grid, IconButton, alpha } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Email, GitHub, LinkedIn, LocationOn, Phone } from '@mui/icons-material';

// Using the same theme colors from Projects component
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

const styles = {
  mt: '1em',
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  flexWrap: 'wrap',
  color: 'white'
}

function Footer() {
  const router = useRouter();
  const [hoveredLink, setHoveredLink] = useState(null);

  return (
    <Box sx={{
      background: `linear-gradient(135deg, ${alpha(themeColors.darkBackground, 0.98)} 0%, ${alpha('#0F172A', 0.98)} 100%)`,
      color: themeColors.text,
      borderTop: `1px solid ${alpha(themeColors.primary, 0.2)}`,
    }}>
      <Box
        sx={{
          width: '100%',
          minHeight: '250px',
          display: 'flex',
          margin: '0 auto',
          py: 4
        }}
      >
        <Grid
          sx={{
            gap: '2em',
            mx: {
              xs: '3vw',
              lg: 'auto'
            },
            my: '2em'
          }}
          maxWidth='lg'
          container
        >
           
          <Grid item xs={12} sm={4} md={3}>
            <Typography 
              variant='h1' 
              fontSize='1.4em' 
              fontWeight='600'
              sx={{
                background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              Quick Links
            </Typography>

            <Box className='link' sx={styles}>
              <Typography 
                className='FooterLink'
                onClick={() => { router.push('/'); gsap.to(window, { duration: .8, scrollTo: `#hero` }) }}
                sx={{
                  cursor: 'pointer',
                  color: hoveredLink === 'home' ? themeColors.primary : alpha(themeColors.text, 0.8),
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: themeColors.primary
                  }
                }}
                onMouseEnter={() => setHoveredLink('home')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                Home
              </Typography>
              
              <Link 
                href='/contact'
                style={{
                  color: hoveredLink === 'contact' ? themeColors.primary : alpha(themeColors.text, 0.8),
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={() => setHoveredLink('contact')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                Contact
              </Link>
              
              <Typography 
                className='FooterLink'
                onClick={() => { router.push('/'); gsap.to(window, { duration: .5, scrollTo: `#about` }) }}
                sx={{
                  cursor: 'pointer',
                  color: hoveredLink === 'about' ? themeColors.primary : alpha(themeColors.text, 0.8),
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: themeColors.primary
                  }
                }}
                onMouseEnter={() => setHoveredLink('about')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                About
              </Typography>
              
              <Typography 
                className='FooterLink'
                onClick={() => { router.push('/'); gsap.to(window, { duration: .5, scrollTo: `#projects` }) }}
                sx={{
                  cursor: 'pointer',
                  color: hoveredLink === 'projects' ? themeColors.primary : alpha(themeColors.text, 0.8),
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: themeColors.primary
                  }
                }}
                onMouseEnter={() => setHoveredLink('projects')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                Projects
              </Typography>
            </Box>

          </Grid>
          <Grid item xs={12} sm={3} md={4}>
            <Typography 
              variant='h1' 
              fontSize='1.4em' 
              fontWeight='600'
              sx={{
                background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              Get In Touch
            </Typography>
            
            <Box className='link' sx={styles}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Email sx={{ color: themeColors.secondary, fontSize: '20px' }} />
                <Typography variant='h1' fontSize='1em' sx={{ color: alpha(themeColors.text, 0.8) }}>
                  yosra.karoui1@outlook.com
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocationOn sx={{ color: themeColors.secondary, fontSize: '20px' }} />
                <Typography variant='h1' fontSize='1em' sx={{ color: alpha(themeColors.text, 0.8) }}>
                  Tunis/Tunisia
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Phone sx={{ color: themeColors.secondary, fontSize: '20px' }} />
                <Typography variant='h1' fontSize='1em' sx={{ color: alpha(themeColors.text, 0.8) }}>
                  +216 92 536 640
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton 
                  href='https://github.com/yosrak5' 
                  target='_blank' 
                  rel="noreferrer"
                  sx={{ 
                    color: themeColors.text,
                    backgroundColor: alpha(themeColors.primary, 0.1),
                    '&:hover': { 
                      backgroundColor: themeColors.primary,
                    }
                  }}
                >
                  <GitHub />
                </IconButton>
                
                <IconButton 
                 href='https://www.linkedin.com/in/yosra-k-948594234/' 
                  target='_blank' 
                  rel="noreferrer"
                  sx={{ 
                    color: themeColors.text,
                    backgroundColor: alpha(themeColors.primary, 0.1),
                    '&:hover': { 
                      backgroundColor: themeColors.primary,
                    }
                  }}
                >
                  <LinkedIn />
                </IconButton>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
      
      {/* Removed Copyright section as requested */}
    </Box>
  );
}

export default Footer;