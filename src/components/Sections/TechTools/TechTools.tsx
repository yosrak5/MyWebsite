import { Container, Typography, Grid, Divider } from '@mui/material';
import { useContext, useEffect } from 'react';
import { ColorModeContext } from '../../../../pages/_app';
import MainTitleAnimation from '../../../gsap/MainTitleAnimation';
import ToolCard from './ToolCard';
import gsap from 'gsap';

const toolsArray = [
  // Programming & Scripting
  { title: 'Python', icon: '/OIP.png', isBackend: true },
  // { title: 'SQL', icon: '/sql.png', isBackend: true },

  // Databases
  { title: 'PostgreSQL', icon: '/postgres.png', isBackend: true },
  // { title: 'SQL', icon: '/icons/sql.png', isBackend: true },
  // { title: 'Bash', icon: '/icons/bash.png', isBackend: true },

  // Data Manipulation
  { title: 'Spark', icon: '/sparkk.png', isBackend: true },
  { title: 'Hadoop', icon: '/hadoop.png', isBackend: true },
  { title: 'Kafka', icon: '/kafka.png', isBackend: true },
  // { title: 'Pandas', icon: '/icons/pandas.png', isBackend: true },

  // ETL & Integration
  { title: 'SnapLogic', icon: '/snaplogic.png', isBackend: true },
  { title: 'Airflow', icon: '/airflow.png', isBackend: true },
  { title: 'dbt', icon: '/dbt.png', isBackend: true },

  // Cloud
  { title: 'Azure', icon: '/azure.png', isBackend: true },
  // { title: 'GCP', icon: '/icons/gcp.png', isBackend: true },
  { title: 'AWS', icon: '/AWS.png', isBackend: true },

  // Tools / Others
  { title: 'Power BI', icon: '/powerbi.png', isBackend: false },
  // { title: 'BI Publisher', icon: '/icons/bi.png', isBackend: false },
  { title: 'Docker', icon: '/docker.png', isBackend: false },
   
  { title: 'Oracle', icon: '/Oracle.png', isBackend: true },
  { title: 'SAP', icon: '/SAP.png', isBackend: false },
  // { title: 'Git', icon: '/icons/git.png', isBackend: false },
  // { title: 'Jira', icon: '/icons/jira.png', isBackend: false },
  
  // { title: 'CI/CD (Jenkins)', icon: '/icons/jenkins.png', isBackend: false },
];
const TechTools = () => {
  const colorMode = useContext(ColorModeContext);

  const isFilterMode = (item: any) =>
    colorMode?.mode === 'light' ? false : item?.filter;

  const frontendTools = toolsArray.filter((tool) => !tool.isBackend);
  const backendTools = toolsArray.filter((tool) => tool.isBackend);

  useEffect(() => {
    MainTitleAnimation('.title1', '.title2');
    gsap.to('.secondTitle', {
      opacity: 1,
      y: 0,
      scrollTrigger: {
        trigger: '.secondTitle',
        start: 'top 70%',
      },
    });
  }, []);

  return (
    <>
      <Container maxWidth="lg" sx={{ py: { xs: '6em' } }}>
        <Grid container justifyContent="center">
          <Grid item xs={12} sx={{ textAlign: 'center', mb: 5 }}>
            <Typography
              className="title1 t25o0"
              variant="h1"
              sx={{ fontSize: { xs: '2.2em', sm: '2.5em', md: '3em' }, fontWeight: 600 }}
            >
             My Technical Expertise
            </Typography>
      {/*
<Typography
  className="secondary title2 t25o0"
  variant="h2"
  sx={{ pt: '1.5em', maxWidth: '570px', mx: 'auto', fontSize: { xs: '.8em', sm: '1em' } }}
>
  Technologies I use for Data Engineering & ETL pipelines
</Typography>
*/}

          </Grid>

          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 3,
            }}
          >
            {toolsArray.map((tool) => (
              <ToolCard key={tool.title} icon={tool.icon} title={tool.title} filter={isFilterMode(tool)} />
            ))}
          </Grid>
        </Grid>
      </Container>
      <Divider />
    </>
  );
};

export default TechTools;
