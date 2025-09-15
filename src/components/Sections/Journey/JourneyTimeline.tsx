// src/components/Sections/Journey/JourneyTimeline.tsx

import { useState, useEffect } from 'react';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

import {
  Box,
  Typography,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
  IconButton,
  alpha
} from '@mui/material';
import { 
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  Launch as LaunchIcon,
  Work as WorkIcon,
  School as SchoolIcon
} from '@mui/icons-material';

const JourneyTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Custom colors to match your chart
  const timelineColors = {
    primary: '#6366F1',    // Indigo
    secondary: '#10B981',  // Emerald
    accent: '#8B5CF6',     // Purple
    background: '#1F2937', // Dark gray
    text: '#F9FAFB'        // Light text
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoPlay) {
      interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }, 3000); // Change step every 3 seconds
    }
    return () => clearInterval(interval);
  }, [autoPlay]);

  const steps = [
   {
  label: 'Data Science Intern',
  company: 'Dassault Systèmes',
  period: '2024',
  description: 'Developed a data integration solution (iPaaS) to extract, transform, and load client data from a cloud-hosted database into the 3DEXPERIENCE platform. Designed a dynamic dashboard in Data Perspective Studio for real-time monitoring and analysis.',
  logo: '/dassault.png',
  website: 'https://www.3ds.com/',
  skills: ['iPaaS', 'Node.js', 'ETL', 'SQL Server', 'Data Factory', 'Data Visualization'],
  color: timelineColors.primary,
  icon: <WorkIcon />
 },

  {
  label: 'Data Analyst',
  company: 'Supervizor',
  period: '2025 - Present',
  description: 'Leading the integration of client financial data through intelligent connectors linked to ERP systems, enabling automation of accounting controls and prevention of errors and fraud.',
  logo: '/spz.png',
  website: 'https://www.supervizor.com/',
  skills: ['SnapLogic', 'Python', 'APIs', 'MS SQL Server', 'Azure', 'ERP (SAP, Oracle, NetSuite, Microsoft Dynamics, Sage)', 'Data Lake'],
  color: timelineColors.secondary,
  icon: <WorkIcon />
},
{
  label: 'Future Aspirations',
  company: 'Continuous Growth',
  period: 'Ongoing',
  description: 'Continuously expanding my expertise in cloud technologies and innovative data engineering tools to stay at the forefront of the field.',
  logo: 'https://www.svgrepo.com/show/499831/target.svg',
  skills: ['Cloud Architecture', 'Data Engineering', 'ETL Tools', 'Advanced Analytics'],
  color: timelineColors.accent,
  icon: <RocketLaunchIcon />
}

  ];

  const handleNext = () => setActiveStep((prev) => (prev + 1) % steps.length);
  const handleBack = () => setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
  const toggleAutoPlay = () => setAutoPlay(!autoPlay);

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 4 }, background: `linear-gradient(135deg, ${alpha(timelineColors.background, 0.95)} 0%, ${alpha('#111827', 0.95)} 100%)` }} id="journey">
      <Typography variant="h2" component="h2" gutterBottom align="center" sx={{ mb: 6, color: timelineColors.text }}>
        My Professional Journey
      </Typography>

      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        {/* Auto-play controls */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
         
        </Box>

        <Stepper 
          activeStep={activeStep} 
          orientation={isMobile ? 'vertical' : 'horizontal'} 
          alternativeLabel={!isMobile}
          sx={{
            '& .MuiStepConnector-line': {
              borderColor: alpha(timelineColors.primary, 0.5),
              borderWidth: 2,
              marginTop: isMobile ? 0 : 3.5,
            },
            '& .MuiStepLabel-label': {
              color: timelineColors.text,
            }
          }}
        >
          {steps.map((step, index) => (
            <Step key={step.label}>
              <StepLabel
                optional={isMobile ? null : (
                  <Typography variant="caption" sx={{ color: timelineColors.text }}>
                    {step.period}
                  </Typography>
                )}
                icon={
                  <Box 
                    component="img" 
                    src={step.logo} 
                    alt={step.company}
                   // onClick={() => step.website && window.open(step.website, '_blank')}
                    sx={{ 
                      width: isMobile ? 52 : 65,
                      height: isMobile ? 52 : 65,
                      objectFit: 'contain',
                      cursor: step.website ? 'pointer' : 'default',
                      transition: 'all 0.3s ease',
                      filter: index === activeStep ? 'none' : 'grayscale(50%)',
                      opacity: index === activeStep ? 1 : 0.7,
                      border: index === activeStep ? `3px solid ${step.color}` : 'none',
                      borderRadius: '12px',
                      padding: '6px',
                      backgroundColor: '#fff',
                      boxShadow: index === activeStep ? `0 0 20px ${alpha(step.color, 0.5)}` : theme.shadows[2],
                      '&:hover': {
                        transform: step.website ? 'scale(1.15)' : 'none',
                        boxShadow: step.website ? `0 0 25px ${alpha(step.color, 0.7)}` : theme.shadows[2],
                      }
                    }}
                  />
                }
                onClick={() => {
                  setActiveStep(index);
                  setAutoPlay(false);
                }}
                sx={{ 
                  cursor: 'pointer',
                  '& .MuiStepLabel-label': {
                    marginTop: isMobile ? 1 : 0.5,
                    fontWeight: index === activeStep ? 'bold' : 'normal',
                  }
                }}
              >
                {step.label}
              </StepLabel>
              {isMobile && (
                <StepContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box 
                      component="img" 
                      src={step.logo} 
                      alt={step.company} 
                      onClick={() => step.website && window.open(step.website, '_blank')}
                      sx={{ 
                        width: 48, 
                        height: 48, 
                        objectFit: 'contain',
                        cursor: step.website ? 'pointer' : 'default',
                        borderRadius: '8px',
                        padding: '4px',
                        backgroundColor: '#fff',
                        boxShadow: theme.shadows[3],
                      }} 
                    />
                    <Box>
                      <Typography variant="caption" display="block" gutterBottom sx={{ color: timelineColors.text }}>
                        {step.period}
                      </Typography>
                      <Typography variant="h6" sx={{ color: timelineColors.text }}>{step.company}</Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ mt: 1, color: timelineColors.text }}>{step.description}</Typography>
                  <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {step.skills.map((skill, i) => (
                      <Chip 
                        key={i} 
                        label={skill} 
                        size="small" 
                        variant="outlined" 
                        sx={{ 
                          color: timelineColors.text, 
                          borderColor: alpha(step.color, 0.5),
                          backgroundColor: alpha(step.color, 0.1)
                        }} 
                      />
                    ))}
                  </Box>
                </StepContent>
              )}
            </Step>
          ))}
        </Stepper>

        {/* Desktop detail card */}
        {!isMobile && (
          <Card sx={{ 
            mt: 4, 
            border: `1px solid ${alpha(timelineColors.primary, 0.2)}`, 
            boxShadow: `0 8px 32px ${alpha(timelineColors.primary, 0.1)}`,
            background: `linear-gradient(135deg, ${alpha('#1F2937', 0.8)} 0%, ${alpha('#111827', 0.9)} 100%)`,
            color: timelineColors.text
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box 
                    component="img" 
                    src={steps[activeStep].logo} 
                    alt={steps[activeStep].company} 
                    onClick={() => steps[activeStep].website && window.open(steps[activeStep].website, '_blank')}
                    sx={{ 
                      width: 75, 
                      height: 75, 
                      objectFit: 'contain',
                      cursor: steps[activeStep].website ? 'pointer' : 'default',
                      borderRadius: '12px',
                      padding: '6px',
                      backgroundColor: '#fff',
                      boxShadow: `0 0 20px ${alpha(steps[activeStep].color, 0.4)}`,
                      transition: 'all 0.3s ease',
                      '&:hover': steps[activeStep].website ? {
                        transform: 'scale(1.08)',
                        boxShadow: `0 0 25px ${alpha(steps[activeStep].color, 0.6)}`,
                      } : {},
                    }} 
                  />
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h5" component="h3" sx={{ color: timelineColors.text }}>
                        {steps[activeStep].label}
                      </Typography>
                      {steps[activeStep].website && (
                        <IconButton 
                          size="small" 
                          onClick={() => window.open(steps[activeStep].website, '_blank')} 
                          sx={{ color: steps[activeStep].color }}
                        >
                          <LaunchIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                    <Typography variant="subtitle1" sx={{ color: steps[activeStep].color }}>
                      {steps[activeStep].company}
                    </Typography>
                    <Typography variant="body2" sx={{ color: alpha(timelineColors.text, 0.8) }}>
                      {steps[activeStep].period}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex' }}>
                  <Button 
                    size="small" 
                    onClick={handleBack} 
                    disabled={activeStep === 0} 
                    startIcon={<ArrowBackIcon />} 
                    sx={{ 
                      mr: 1,
                      color: timelineColors.text,
                      borderColor: timelineColors.primary,
                      '&:hover': {
                        backgroundColor: alpha(timelineColors.primary, 0.1),
                      }
                    }}
                    variant="outlined"
                  >
                    Back
                  </Button>
                  <Button 
                    size="small" 
                    onClick={handleNext} 
                    disabled={activeStep === steps.length - 1} 
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      color: '#fff',
                      backgroundColor: timelineColors.primary,
                      '&:hover': {
                        backgroundColor: alpha(timelineColors.primary, 0.8),
                      }
                    }}
                    variant="contained"
                  >
                    Next
                  </Button>
                </Box>
              </Box>

              <Typography variant="body1" paragraph sx={{ color: timelineColors.text }}>
                {steps[activeStep].description}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {steps[activeStep].skills.map((skill, index) => (
                  <Chip 
                    key={index} 
                    label={skill} 
                    size="small" 
                    variant="outlined" 
                    sx={{ 
                      color: timelineColors.text, 
                      borderColor: alpha(steps[activeStep].color, 0.5),
                      backgroundColor: alpha(steps[activeStep].color, 0.1)
                    }} 
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Mobile navigation */}
        {isMobile && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button 
              size="small" 
              onClick={handleBack} 
              disabled={activeStep === 0} 
              startIcon={<ArrowBackIcon />} 
              sx={{ 
                mr: 1,
                color: timelineColors.text,
                borderColor: timelineColors.primary,
              }}
              variant="outlined"
            >
              Back
            </Button>
            <Button 
              size="small" 
              onClick={handleNext} 
              disabled={activeStep === steps.length - 1} 
              endIcon={<ArrowForwardIcon />}
              sx={{
                color: '#fff',
                backgroundColor: timelineColors.primary,
              }}
              variant="contained"
            >
              Next
            </Button>
          </Box>
        )}

        {/* Progress indicator */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          {steps.map((_, index) => (
            <Box
              key={index}
              onClick={() => {
                setActiveStep(index);
                setAutoPlay(false);
              }}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                mx: 0.5,
                cursor: 'pointer',
                backgroundColor: index === activeStep ? timelineColors.primary : alpha(timelineColors.primary, 0.3),
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.3)',
                  backgroundColor: timelineColors.primary,
                }
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default JourneyTimeline;