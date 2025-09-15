import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  Chip,
  Grid,
  Divider
} from '@mui/material';
import { Close, GitHub, Launch, PlayArrow } from '@mui/icons-material';

const ProjectModal = ({ project, open, onClose }) => {
  if (!project) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h4">{project.title}</Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Box
            component="img"
            src={project.image}
            alt={project.title}
            sx={{ width: '100%', borderRadius: 1, mb: 2 }}
          />
          
          <Typography variant="body1" paragraph>
            {project.detailedDescription}
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Features</Typography>
              <ul>
                {project.features.map((feature, index) => (
                  <li key={index}>
                    <Typography variant="body2">{feature}</Typography>
                  </li>
                ))}
              </ul>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Technologies</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {project.technologies.map((tech, index) => (
                  <Chip key={index} label={tech} />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>
        
        <Box display="flex" justifyContent="flex-end" gap={1}>
          {project.githubUrl && (
            <IconButton 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener"
              size="large"
            >
              <GitHub />
            </IconButton>
          )}
          
          {project.liveUrl && (
            <IconButton 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener"
              size="large"
            >
              <Launch />
            </IconButton>
          )}
          
          {project.videoDemo && (
            <IconButton 
              href={project.videoDemo} 
              target="_blank" 
              rel="noopener"
              size="large"
            >
              <PlayArrow />
            </IconButton>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
