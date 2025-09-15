import { useState, useRef, useContext } from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  TextField,
  Divider,
  alpha,
  Alert
} from '@mui/material';
import emailjs from '@emailjs/browser';
import { ColorModeContext } from './_app';
import Layout from '../Layout/Layout';
import ContactBox from '../src/components/Contact/ContactBox';
import SocialMedia from '../src/components/Contact/SocialMedia';

// Using the same theme colors from Projects component
const themeColors = {
  primary: '#6366F1',    // Indigo
  secondary: '#10B981',  // Emerald
  accent: '#8B5CF6',     // Purple
  background: '#1F2937', // Dark gray
  text: '#F9FAFB',       // Light text
  darkBackground: '#111827',
};

const Contact = () => {
  const colorMode = useContext(ColorModeContext);
  const form = useRef();
  const [status, setStatus] = useState(0);
  const [email, setEmail] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate all fields
    if (!form.current || !email || !formData.name || !formData.message) {
      setStatus(400);
      setLoading(false);
      return;
    }

    // Enhanced email validation
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      setStatus(400);
      setLoading(false);
      return;
    }

    try {
      // Using the newer emailjs.send method instead of sendForm
      const templateParams = {
        from_name: formData.name,
        from_email: email,
        to_name: "Yosra Karoui",
        phone: formData.phone,
        message: formData.message,
        reply_to: email
      };

      const result = await emailjs.send(
        'service_fvka279',
        'template_veigfx8',
        templateParams,
        'dodNt_Uzvw-fPYdgn' // Public key
      );
      
      console.log("SUCCESS:", result);
      setStatus(200);
      
      // Reset form
      setEmail('');
      setFormData({ name: '', phone: '', message: '' });
      
    } catch (error) {
      console.error("FAILED...", error);
      setStatus(500); // Use 500 for server errors
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout
      title='Yosra Karoui contact page'
      desc='If you have questions or need help you can contact me at yosra.karoui1@outlook.com | Or Send a Message through the form.'
    >
      <Box sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${alpha(themeColors.darkBackground, 0.95)} 0%, ${alpha('#0F172A', 0.95)} 100%)`,
        color: themeColors.text,
        overflowX: 'hidden',
        py: 4,
      }}>
        <Container maxWidth='lg' sx={{ margin: '0 auto', pt: '6em', position: 'relative' }}>
          {/* Decorative elements */}
          <Box sx={{
            width: '150px',
            height: '150px',
            zIndex: '0',
            position: 'absolute',
            top: { xs: '60%', sm: '75%' },
            transform: 'rotate(15deg)',
            right: { xs: '80%', sm: '86%' },
            background: 'transparent',
            backgroundImage: `radial-gradient(${themeColors.primary} 2px, transparent 0)`,
            backgroundSize: '15px 13px',
            opacity: 0.3
          }}></Box>
          
          <Box sx={{
            width: '90px',
            height: '90px',
            zIndex: '0',
            position: 'absolute',
            top: { xs: '6%', sm: '5%' },
            right: '-4%',
            background: 'transparent',
            backgroundImage: `radial-gradient(${themeColors.primary} 2px, transparent 0)`,
            backgroundSize: '15px 13px',
            opacity: 0.3
          }}></Box>

          {/* Header section */}
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant='h1'
              sx={{
                fontSize: { xs: '2.4em', sm: '3.4em', md: '3.8em' },
                fontWeight: 700,
                background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              Let's achieve the impossible together
            </Typography>
            
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '.9em', sm: '1em' },
                maxWidth: '570px',
                margin: '0 auto',
                fontWeight: 300,
                color: alpha(themeColors.text, 0.8)
              }}
            >
              If you need help or have some questions, I'll be there ready and happy to help.
            </Typography>
          </Box>

          {/* Contact form */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ width: { xs: '100%', md: '600px' } }}>
              <Box
                ref={form}
                onSubmit={sendEmail}
                component='form'
                sx={{
                  background: `linear-gradient(135deg, ${alpha(themeColors.background, 0.9)} 0%, ${alpha(themeColors.darkBackground, 0.95)} 100%)`,
                  padding: 4,
                  borderRadius: 2,
                  border: `1px solid ${alpha(themeColors.primary, 0.2)}`,
                  boxShadow: `0 8px 32px ${alpha(themeColors.primary, 0.1)}`,
                }}
              >
                {status === 200 && (
                  <Alert severity="success" sx={{ mb: 2 }}>
                    Message sent successfully! I'll get back to you soon.
                  </Alert>
                )}
                
                {status === 400 && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    Please fill all required fields correctly.
                  </Alert>
                )}
                
                {status === 500 && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    There was a problem sending your message. Please try again or contact me directly at yosra.karoui1@outlook.com
                  </Alert>
                )}

                <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                  <TextField
                    name="name"
                    label="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: themeColors.text,
                        '& fieldset': {
                          borderColor: alpha(themeColors.primary, 0.3),
                        },
                        '&:hover fieldset': {
                          borderColor: themeColors.primary,
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: themeColors.primary,
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: alpha(themeColors.text, 0.7),
                      },
                    }}
                  />
                  
                  <TextField
                    name="phone"
                    type="tel"
                    label="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: themeColors.text,
                        '& fieldset': {
                          borderColor: alpha(themeColors.primary, 0.3),
                        },
                        '&:hover fieldset': {
                          borderColor: themeColors.primary,
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: themeColors.primary,
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: alpha(themeColors.text, 0.7),
                      },
                    }}
                  />
                </Box>

                <TextField
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Email"
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 2,
                    '& .MuiOutlinedInput-root': {
                      color: themeColors.text,
                      '& fieldset': {
                        borderColor: alpha(themeColors.primary, 0.3),
                      },
                      '&:hover fieldset': {
                        borderColor: themeColors.primary,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: themeColors.primary,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: alpha(themeColors.text, 0.7),
                    },
                  }}
                />

                <TextField
                  name="message"
                  label="Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  multiline
                  rows={4}
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 2,
                    '& .MuiOutlinedInput-root': {
                      color: themeColors.text,
                      '& fieldset': {
                        borderColor: alpha(themeColors.primary, 0.3),
                      },
                      '&:hover fieldset': {
                        borderColor: themeColors.primary,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: themeColors.primary,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: alpha(themeColors.text, 0.7),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  sx={{
                    mt: 4,
                    py: 1.5,
                    background: loading 
                      ? alpha(themeColors.primary, 0.5) 
                      : `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.accent})`,
                    color: themeColors.text,
                    fontWeight: 600,
                    '&:hover': {
                      background: loading 
                        ? alpha(themeColors.primary, 0.5) 
                        : `linear-gradient(45deg, ${alpha(themeColors.primary, 0.8)}, ${alpha(themeColors.accent, 0.8)})`,
                      transform: loading ? 'none' : 'translateY(-2px)',
                      boxShadow: loading ? 'none' : `0 4px 20px ${alpha(themeColors.primary, 0.3)}`,
                    },
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </Box>

              <Divider sx={{ my: 4, borderColor: alpha(themeColors.primary, 0.2) }} />

              <Box sx={{ my: 3 }}>
                <ContactBox 
                  href='mailto:yosra.karoui1@outlook.com'
                  target='_blank'
                  t1='Get in touch' 
                  t2='Email Address' 
                  t3='yosra.karoui1@outlook.com'
                />
                <ContactBox 
                  t1='Location'
                  t2='Currently living in' 
                  t3='Tunis/Tunisia'
                />
                <ContactBox 
                  href='https://api.whatsapp.com/send/?phone=21692536640'
                  target='_blank'
                  t1='Contact Directly' 
                  t2='Phone Number' 
                  t3='+216 92 536 640'
                />
              </Box>
            </Box>
          </Box>

          <SocialMedia />
        </Container>
      </Box>
    </Layout>
  );
};

export default Contact;