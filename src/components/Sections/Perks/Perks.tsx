import {Box, Container, Typography, Divider} from '@mui/material';
import PerkCard from './PerkCard';
import {useEffect} from 'react';
import gsap from 'gsap';
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import MainTitleAnimation from '../../../gsap/MainTitleAnimation';
import HandymanIcon from '@mui/icons-material/Handyman';
import HttpIcon from '@mui/icons-material/Http';
import DevicesIcon from '@mui/icons-material/Devices';
import StorageIcon from '@mui/icons-material/Storage';
import SettingsEthernetIcon from '@mui/icons-material/SettingsEthernet';
import BarChartIcon from '@mui/icons-material/BarChart';


export const centeredStyles = {
    alignItems: 'center',
    textAlign: 'center',
    margin: '0 auto',
    width: '100%',
    display: 'flex',
    flexDirection: 'column'
}

gsap.registerPlugin(ScrollTrigger);


const perksArray = [
  {
    title: 'Reliable Data Pipelines',
    Icon: StorageIcon,
    text: 'I design and maintain robust ETL pipelines that move data efficiently from various sources to cloud or on-premise warehouses, ensuring clean, reliable, and timely data for analysis.',
  },
  {
    title: 'Backend & Data Engineering',
    Icon: SettingsEthernetIcon,
    text: 'I implement business logic and data transformations with proven frameworks and tools. I build scalable APIs and automate data workflows to integrate systems and support data-driven decision-making.',
  },
  {
    title: 'Analytics & Visualization',
    Icon: BarChartIcon,
    text: 'I create dashboards and reports using tools like Power BI, turning raw data into actionable insights. I focus on presenting data clearly to help teams make informed decisions.',
  }
];

const Perks = () => {

  useEffect(() => {
    MainTitleAnimation('.h1','.h2')
  }, [])

  return (
    <>
      <Container
        maxWidth='lg'
        sx={{
          margin: '0 auto',
          my: '4em'
        }}
      >
        <Box sx={centeredStyles}>
          <Typography
            className='h1 t25o0'
            variant='h1'
            sx={{
              fontSize: {
                xs: '2.2em',
                sm: '2.5em',
                md: '3em'
              }
            }}
            fontWeight='600'
          >
            Building Strong Data Solutions
          </Typography>
        {/*<Typography
            variant='h2'
            className='secondary h2'
            sx={{
              pt: '1.5em',
              transform: 'translateY(15px)',
              opacity: 0,
              maxWidth: '570px',
              fontSize: {
                xs: '.8em',
                sm: '1em'
              }
            }}
          >
            I focus on creating efficient, reliable, and scalable data systems that help businesses unlock insights and drive decisions. I’m looking for a full-time opportunity to apply these skills to impactful projects.
          </Typography>   */}

          <Box
            sx={{
              mt: '3em',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '5%',
              justifyContent: {
                xs: 'center',
                sm: 'space-between'
              }
            }}
          >
            {perksArray.map(perk => {
              return <PerkCard key={perk.title} title={perk.title} text={perk.text} Icon={perk.Icon}/>
            })}
          </Box>
        </Box>
      </Container>
      <Divider />
    </>
  )
}

export default Perks
