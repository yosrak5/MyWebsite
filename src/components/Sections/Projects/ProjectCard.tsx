import { Box, Typography, Button } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { IProjectCard } from '../../../Types/Types';
import { btnStyles } from '../Hero/Hero';

const ProjectCard = ({
  isReversed,
  img,
  className,
  repoUrl,
  siteUrl,
  title,
  description
}: IProjectCard) => {

  const ref = useRef<HTMLDivElement>(null);
  const [cursorPosition, setCursorPosition] = useState({ y: 0, x: 0 });
  const [elementSize, setElementSize] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: any) => {
    setCursorPosition({ y: e.nativeEvent.offsetY, x: e.nativeEvent.offsetX });
  };

  useEffect(() => {
    if (ref.current) {
      setElementSize({ x: ref.current.offsetWidth, y: ref.current.offsetHeight });
    }
  }, []);

  const rotation = `rotateY(${(elementSize.x / 2 - cursorPosition.x) / 25}deg) rotateX(${(elementSize.y / 2 - cursorPosition.y) / 30}deg)`;

  return (
    <Box
      className={className}
      sx={{
        display: 'flex',
        my: { xs: '1em', sm: '2em', md: '3em' },
        flexDirection: { xs: 'column', md: isReversed ? 'row' : 'row-reverse' },
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Image Box */}
      <Box
        sx={{
          width: { xs: '100%', sm: '400px', md: '400px' },
          height: { xs: '200px', sm: '400px', md: '400px' },
          flexShrink: 0,
          position: 'relative'
        }}
      >
        <img
          alt="Project"
          src={img}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '6px',
          }}
        />
      </Box>

      {/* Content Box */}
      <Box
        ref={ref}
        onMouseMove={onMouseMove}
        sx={{
          transition: 'all 0.2s ease',
          transform: { xs: 'none', md: isReversed ? 'translateX(-25%)' : 'translateX(25%)' },
          '&:hover': {
            transform: { xs: 'none', md: `${rotation} ${isReversed ? 'translateX(-25%)' : 'translateX(25%)'}` }
          },
          borderRadius: '6px',
          width: { xs: '94%', sm: '400px', md: '400px' },
          minHeight: '400px', // ensures same height for all cards
          padding: '2em 1.5em',
          boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
          background: 'white',
          color: 'black',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          mt: { xs: '1em', md: 0 }
        }}
      >
        <Box>
          <Typography
            color="black"
            sx={{ fontSize: '1.4em', fontWeight: 500, pb: '.25em' }}
          >
            {title}
          </Typography>
          <Typography
            color="black"
            variant="body2"
            sx={{ fontSize: { xs: '.83em', sm: '.9em' }, fontWeight: 300 }}
          >
            {description}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: '.5em', flexWrap: 'wrap', mt: '1em' }}>
          <a href={siteUrl} rel="noreferrer" target="_blank">
            <Button
              variant="contained"
              sx={{ ...btnStyles, padding: '.5em .8em', color: 'white', border: '1px solid #0092ff' }}
            >
              <Typography fontSize="12px">Live Site</Typography>
            </Button>
          </a>
          <a href={repoUrl} rel="noreferrer" target="_blank">
            <Button
              variant="text"
              sx={{
                ...btnStyles,
                padding: '.5em .8em',
                color: '#0092ff',
                ':hover': { color: '#0092ff' }
              }}
            >
              <Typography fontSize="12px">Check Code</Typography>
            </Button>
          </a>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectCard;
