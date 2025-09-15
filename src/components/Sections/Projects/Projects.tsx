import { useState, useRef } from 'react';
import { Box, Card, CardContent, Typography, Chip, IconButton, alpha } from '@mui/material';
import { PlayArrow, GitHub, Launch } from '@mui/icons-material';
import ProjectModal from './ProjectModal';

// Theme colors
const themeColors = {
  primary: '#6366F1',
  secondary: '#10B981',
  accent: '#8B5CF6',
  background: '#1F2937',
  text: '#F9FAFB',
  darkBackground: '#111827',
};

function Projects({ projectsArray }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const handleCloseModal = () => setModalOpen(false);

  const scrollRight = () => containerRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
  const scrollLeft = () => containerRef.current?.scrollBy({ left: -400, behavior: 'smooth' });

  return (
    <Box
      sx={{
        py: 8,
        px: { xs: 2, md: 4 },
        position: 'relative',
        background: `linear-gradient(135deg, ${alpha(themeColors.darkBackground, 0.95)} 0%, ${alpha('#0F172A', 0.95)} 100%)`,
      }}
      id="projects"
    >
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
        My Projects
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
        {projectsArray.map((project) => (
          <Card
            key={project.id}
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
            onClick={() => handleProjectClick(project)}
          >
            {/* Image */}
            <Box sx={{ position: 'relative', paddingTop: '56.25%' }}>
              <Box
                component="img"
                src={project.image}
                alt={project.title}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderTopLeftRadius: '8px',
                  borderTopRightRadius: '8px',
                }}
              />
            </Box>

            {/* Content */}
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 220 }}>
              <Box>
                <Typography gutterBottom variant="h5" component="h3" sx={{ color: themeColors.text }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: alpha(themeColors.text, 0.8), minHeight: 40 }}>
                  {project.description}
                </Typography>
                {/* Tech Chips */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, minHeight: 32, overflow: 'hidden' }}>
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <Chip
                      key={index}
                      label={tech}
                      size="small"
                      sx={{
                        backgroundColor: alpha(themeColors.primary, 0.15),
                        color: themeColors.text,
                        fontSize: '0.7rem',
                        border: `1px solid ${alpha(themeColors.primary, 0.3)}`,
                      }}
                    />
                  ))}
                  {project.technologies.length > 3 && (
                    <Chip
                      label={`+${project.technologies.length - 3}`}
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

              {/* Icons */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                {project.githubUrl && (
                  <IconButton
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener"
                    sx={{
                      color: themeColors.text,
                      '&:hover': { color: themeColors.primary, backgroundColor: alpha(themeColors.primary, 0.1) },
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GitHub />
                  </IconButton>
                )}
                {project.liveUrl && (
                  <IconButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener"
                    sx={{
                      color: themeColors.text,
                      '&:hover': { color: themeColors.secondary, backgroundColor: alpha(themeColors.secondary, 0.1) },
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Launch />
                  </IconButton>
                )}
                {project.videoDemo && (
                  <IconButton
                    href={project.videoDemo}
                    target="_blank"
                    rel="noopener"
                    sx={{
                      color: themeColors.text,
                      '&:hover': { color: themeColors.accent, backgroundColor: alpha(themeColors.accent, 0.1) },
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <PlayArrow />
                  </IconButton>
                )}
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
          '&:hover': { backgroundColor: themeColors.primary, transform: 'translateY(-50%) rotate(180deg) scale(1.1)' },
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
          '&:hover': { backgroundColor: themeColors.primary, transform: 'translateY(-50%) scale(1.1)' },
          display: { xs: 'none', md: 'flex' },
        }}
      >
        <PlayArrow />
      </IconButton>

      {/* Project Modal */}
      <ProjectModal project={selectedProject} open={modalOpen} onClose={handleCloseModal} />
    </Box>
  );
}

export default Projects;
