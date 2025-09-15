// src/components/Sections/Certificates/Certificates.tsx
import { useState, useRef } from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Dialog, 
  DialogContent, 
  IconButton, 
  Chip, 
  alpha 
} from '@mui/material';
import { Close, Launch, PlayArrow } from '@mui/icons-material';

// Theme colors (same as Projects component)
const themeColors = {
  primary: '#6366F1',
  secondary: '#10B981',
  accent: '#8B5CF6',
  background: '#1F2937',
  text: '#F9FAFB',
  darkBackground: '#111827',
};

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  image: string;
  description: string;
  skills: string[];
  certificateUrl: string;
  date: string;
}

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const certificates: Certificate[] = [
    { id: 1, title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", image: "/Aws2.png", description: "Hands-on experience with compute, networking, database and security services. AWS Cloud computing and Cloud Architecture.", skills: ["Cloud Computing", "AWS Services", "Cloud Architecture", "Networking", "Security"], certificateUrl: "https://www.credly.com/badges/c4e70e30-98d9-4693-a36c-1d199174136e/linked_in?t=skvlzx", date: "2023" },
    { id: 2, title: "Natural Language Processing Specialization", issuer: "Coursera", image: "/nlp.jpg", description: "Classification and Vector Spaces, Probabilistic Models, Sequence Models, Attention Models.", skills: ["NLP", "Machine Learning", "Deep Learning", "Transformers", "Attention Models"], certificateUrl: "https://coursera.org/share/1230f0e2fb5d54ea99ab0185e8d067ef", date: "2023" },
    { id: 3, title: "Data Analytics and Visualization Job Simulation", issuer: "Forage - Accenture", image: "/forage.jpg", description: "Project Understanding, Data Cleaning & Modeling, Data Visualization & Storytelling, Present to the Client.", skills: ["Data Analysis", "Data Visualization", "Storytelling", "Client Presentation"], certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_FjxoPSaTbGYRK346d_1698494520810_completion_certificate.pdf", date: "2023" },
    { id: 4, title: "Applications of AI for Anomaly Detection", issuer: "NVIDIA", image: "/nvidia.jpg", description: "XGBoost, GANs, Autoencoders, AI applications for anomaly detection.", skills: ["AI", "Anomaly Detection", "XGBoost", "GANs", "Autoencoders"], certificateUrl: "https://learn.nvidia.com/certificates?id=c7ba7e9bffe844d39f45c926c1086a33", date: "2023" },
    { id: 5, title: "Data Analytics Consulting Virtual Internship", issuer: "Forage - KPMG", image: "/kpmg.jpg", description: "Data Quality Assessment, Data Insights, Data Insights and Presentation.", skills: ["Data Quality", "Consulting", "Data Insights", "Presentation"], certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/KPMG%20AU/m7W4GMqeT3bh9Nb2c_KPMG%20AU_FjxoPSaTbGYRK346d_1698495938250_completion_certificate.pdf", date: "2023" },
    { id: 6, title: "Data Analytics Consulting Virtual Internship", issuer: "Forage - PwC", image: "/pwc.jpg", description: "Call Center Trends, Customer Retention, Diversity and Inclusion analysis.", skills: ["Data Analytics", "Consulting", "Customer Analytics", "Diversity & Inclusion"], certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/PwC%20Switzerland/a87GpgE6tiku7q3gu_PwC%20Switzerland_FjxoPSaTbGYRK346d_1698491862781_completion_certificate.pdf", date: "2023" },
    { id: 7, title: "Python for Data Science, AI & Development", issuer: "IBM - Coursera", image: "/ibm.jpg", description: "Pandas, Numpy, Web Scraping, Beautiful Soup for data science applications.", skills: ["Python", "Pandas", "Numpy", "Web Scraping", "Data Science"], certificateUrl: "https://www.coursera.org/account/accomplishments/verify/4WJ6E9QXE83V", date: "2023" },
    { id: 8, title: "Data Visualisation: Empowering Business with Effective Insights", issuer: "Forage - Tata", image: "/tata.jpg", description: "Framing the Business Scenario, Choosing the Right Visuals, Creating Effective Visuals, Communicating Insights.", skills: ["Data Visualization", "Business Insights", "Dashboarding", "Storytelling"], certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Tata/MyXvBcppsW2FkNYCX_Tata_FjxoPSaTbGYRK346d_1698498741859_completion_certificate.pdf", date: "2023" },
    { id: 9, title: "Fine Tune BERT for Text Classification with TensorFlow", issuer: "Coursera", image: "/bert.jpg", description: "Advanced techniques for fine-tuning BERT models for text classification tasks using TensorFlow.", skills: ["BERT", "TensorFlow", "NLP", "Text Classification", "Deep Learning"], certificateUrl: "https://www.coursera.org/account/accomplishments/certificate/NDFWDU5MHUGM", date: "2023" }
  ];

  const handleCertificateClick = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedCertificate(null);
  };

  const handleViewCertificate = (url: string) => {
    window.open(url, '_blank');
  };

  const scrollRight = () => containerRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
  const scrollLeft = () => containerRef.current?.scrollBy({ left: -400, behavior: 'smooth' });

  return (
    <Box sx={{ 
      py: 8, 
      px: { xs: 2, md: 4 }, 
      position: 'relative', 
      background: `linear-gradient(135deg, ${alpha(themeColors.darkBackground, 0.95)} 0%, ${alpha('#0F172A', 0.95)} 100%)`,
    }} id="certificates">
      
      <Typography 
        variant="h2" 
        component="h2" 
        gutterBottom 
        align="center" 
        sx={{ 
          mb: 6, 
          fontWeight: 700, 
          background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        My Professional Certificates
      </Typography>

      {/* Horizontal scroll container with stretched cards */}
      <Box 
        ref={containerRef} 
        sx={{ 
          display: 'flex', 
          overflowX: 'auto', 
          gap: 4, 
          scrollBehavior: 'smooth', 
          '&::-webkit-scrollbar': { display: 'none' }, 
          py: 2, 
          px: 1, 
          alignItems: 'stretch', // ensures all cards have same height
        }}
      >
        {certificates.map((certificate) => (
          <Card 
            key={certificate.id} 
            sx={{ 
              minWidth: 320, 
              flex: '0 0 320px', 
              display: 'flex', 
              flexDirection: 'column',
              height: 500, // fixed height for all cards
              background: `linear-gradient(135deg, ${alpha(themeColors.background, 0.9)} 0%, ${alpha(themeColors.darkBackground, 0.95)} 100%)`,
              color: themeColors.text,
              cursor: 'pointer',
              transition: 'all 0.3s ease-in-out',
              border: `1px solid ${alpha(themeColors.primary, 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(themeColors.primary, 0.1)}`,
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: `0 12px 40px ${alpha(themeColors.primary, 0.2)}`,
                borderColor: alpha(themeColors.primary, 0.4),
              },
            }} 
            onClick={() => handleCertificateClick(certificate)}
          >
            {/* Image */}
            <Box sx={{ position: 'relative', paddingTop: '56.25%' }}>
              <Box 
                component="img" 
                src={certificate.image} 
                alt={certificate.title}
                sx={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain', 
                  p: 2,
                  backgroundColor: '#f5f5f5'
                }} 
              />
            </Box>
            
            {/* Content */}
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 220 }}>
              <Box>
                <Typography gutterBottom variant="h5" component="h3" sx={{ color: themeColors.text }}>
                  {certificate.title}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, color: alpha(themeColors.text, 0.8) }}>
                  {certificate.issuer} • {certificate.date}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: alpha(themeColors.text, 0.8), minHeight: 40 }}>
                  {certificate.description.length > 100 
                    ? `${certificate.description.substring(0, 100)}...` 
                    : certificate.description}
                </Typography>
                
                {/* Skills Chips */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, minHeight: 32, overflow: 'hidden' }}>
                  {certificate.skills.slice(0, 3).map((skill, index) => (
                    <Chip 
                      key={index} 
                      label={skill} 
                      size="small" 
                      sx={{ 
                        backgroundColor: alpha(themeColors.primary, 0.15),
                        color: themeColors.text,
                        fontSize: '0.7rem',
                        border: `1px solid ${alpha(themeColors.primary, 0.3)}`,
                      }} 
                    />
                  ))}
                  {certificate.skills.length > 3 && (
                    <Chip 
                      label={`+${certificate.skills.length - 3}`} 
                      size="small" 
                      sx={{ 
                        backgroundColor: alpha(themeColors.accent, 0.15),
                        color: themeColors.text,
                        fontSize: '0.7rem',
                        border: `1px solid ${alpha(themeColors.accent, 0.3)}`,
                      }} 
                    />
                  )}
                </Box>
              </Box>
              
              {/* View Certificate Button */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  endIcon={<Launch />}
                  sx={{
                    color: themeColors.text,
                    borderColor: alpha(themeColors.primary, 0.5),
                    '&:hover': {
                      borderColor: themeColors.primary,
                      backgroundColor: alpha(themeColors.primary, 0.1)
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewCertificate(certificate.certificateUrl);
                  }}
                >
                  View Certificate
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Scroll Arrows */}
      <IconButton 
        onClick={scrollLeft} 
        sx={{ 
          position: 'absolute', 
          top: '50%', 
          left: 10, 
          transform: 'translateY(-50%) rotate(180deg)',
          backgroundColor: alpha(themeColors.primary, 0.8),
          color: themeColors.text,
          '&:hover': { 
            backgroundColor: themeColors.primary,
            transform: 'translateY(-50%) rotate(180deg) scale(1.1)'
          },
          display: { xs: 'none', md: 'flex' },
        }}
      >
        <PlayArrow />
      </IconButton>
      
      <IconButton 
        onClick={scrollRight} 
        sx={{ 
          position: 'absolute', 
          top: '50%', 
          right: 10, 
          transform: 'translateY(-50%)',
          backgroundColor: alpha(themeColors.primary, 0.8),
          color: themeColors.text,
          '&:hover': { 
            backgroundColor: themeColors.primary,
            transform: 'translateY(-50%) scale(1.1)'
          },
          display: { xs: 'none', md: 'flex' },
        }}
      >
        <PlayArrow />
      </IconButton>

      {/* Certificate Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        {selectedCertificate && (
          <>
            <DialogContent sx={{ position: 'relative' }}>
              <IconButton 
                aria-label="close" 
                onClick={handleCloseDialog} 
                sx={{ 
                  position: 'absolute', 
                  right: 8, 
                  top: 8, 
                  color: (theme) => theme.palette.grey[500], 
                  zIndex: 10 
                }}
              >
                <Close />
              </IconButton>
              
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Box 
                  component="img" 
                  src={selectedCertificate.image} 
                  alt={selectedCertificate.title} 
                  sx={{ 
                    maxWidth: '100%', 
                    maxHeight: 300, 
                    objectFit: 'contain', 
                    mb: 2 
                  }} 
                />
              </Box>
              
              <Typography variant="h4" component="h2" gutterBottom align="center">
                {selectedCertificate.title}
              </Typography>
              
              <Typography variant="h6" color="primary" gutterBottom align="center">
                {selectedCertificate.issuer}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" gutterBottom align="center">
                Issued: {selectedCertificate.date}
              </Typography>
              
              <Typography variant="body1" paragraph sx={{ mt: 2 }}>
                {selectedCertificate.description}
              </Typography>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Skills & Technologies:
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 3 }}>
                {selectedCertificate.skills.map((skill, index) => (
                  <Chip key={index} label={skill} variant="outlined" />
                ))}
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button 
                  variant="contained" 
                  size="large" 
                  endIcon={<Launch />}
                  onClick={() => handleViewCertificate(selectedCertificate.certificateUrl)}
                  sx={{ mx: 'auto' }}
                >
                  View Certificate
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Certificates;