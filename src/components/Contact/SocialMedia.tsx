import {Box} from "@mui/material"
import SocialMediaIcon from './SocialMediaIcon';

export const SocialMediaArray = [
    {
        title: 'LinkedIn',
        href: 'https://www.linkedin.com/in/yosra-k-948594234/',
        color: '#0e76a8',
        svg: 'https://www.svgrepo.com/show/449804/linkedin.svg'

    }, {
        color: '#ffffffff',
        title: 'Github',
        href: 'https://github.com/yosrak5',
        svg: 'https://www.svgrepo.com/show/450156/github.svg'
    }
]

const SocialMedia = () => {

    return (
        <Box sx={{
            pt: '1em',
            pb:'3em',
            display: 'flex'
        }}>
            {SocialMediaArray.map(icon => {

                return <SocialMediaIcon
                    svg={icon.svg}
                    key={icon.href}
                    title={icon.title}
                    href={icon.href}
                    color={icon.color}/>
            })}
        </Box>

    )
}

export default SocialMedia
