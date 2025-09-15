import { Box, Typography, alpha } from '@mui/material';

// Define theme colors to match JourneyTimeline
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

interface ToolCardProps {
  title: string;
  icon: string; // can be .svg or .png
  filter?: boolean;
}

const ToolCard = ({ title, icon, filter }: ToolCardProps) => {
  return (
    <Box
      sx={{
        width: 120,
        height: 140,
        margin: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        opacity: filter ? 0.3 : 1,
        background: `linear-gradient(135deg, ${alpha(themeColors.background, 0.8)} 0%, ${alpha(themeColors.darkBackground, 0.9)} 100%)`,
        borderRadius: '12px',
        border: `1px solid ${alpha(themeColors.primary, 0.2)}`,
        boxShadow: `0 4px 12px ${alpha(themeColors.primary, 0.1)}`,
        transition: 'all 0.3s ease',
        padding: '1rem',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: `0 8px 24px ${alpha(themeColors.primary, 0.2)}`,
          borderColor: alpha(themeColors.primary, 0.4),
        }
      }}
    >
      <Box
        component="img"
        src={icon}
        alt={title}
        sx={{
          width: '90px',
          height: '90px',
          objectFit: 'contain',
          mb: 1,
          filter: filter ? 'grayscale(100%)' : 'none',
        }}
      />
      <Typography 
        variant="caption" 
        sx={{ 
          fontSize: '0.75rem', 
          color: themeColors.text,
          fontWeight: 500,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
};

export default ToolCard;