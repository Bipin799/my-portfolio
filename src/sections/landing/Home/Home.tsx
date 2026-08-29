import React from 'react';
import { Link } from 'react-router-dom';

// third-party
import resume from '@/assets/resume.pdf';
import { motion } from 'framer-motion';

// material-ui
import { useTheme, useMediaQuery } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import photo from '@/assets/images/photo.jpg';
import { Code, Devices, GitHub, LinkedIn, Twitter, Email } from '@mui/icons-material';
import { Api, Security, Build } from '@mui/icons-material';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'HTML/CSS', level: 95 },
  { name: 'Material-UI', level: 90 },
  { name: 'Redux', level: 85 },
  { name: 'Node.js', level: 75 },
  { name: 'Git', level: 85 },
];

const services = [
  {
    icon: <Code fontSize="large" />,
    title: 'React Development',
    description:
      'I specialize in building dynamic and interactive web applications using React.js. With a focus on creating seamless user experiences, I utilize React’s component-based architecture to ensure your app is highly maintainable and scalable. From implementing state management with tools like Redux to integrating RESTful APIs and handling complex UI interactions, I provide solutions that not only look great but function smoothly across all platforms. I also optimize performance with techniques like lazy loading and memoization to ensure a fast, responsive app for your users.',
  },
  {
    icon: <Build fontSize="large" />,
    title: 'MERN Stack Development',
    description:
      'I develop full-stack web applications using the powerful MERN stack (MongoDB, Express.js, React, and Node.js). I handle both the backend and frontend development to deliver cohesive, scalable solutions that meet your business needs. On the backend, I build efficient RESTful APIs with Node.js and Express, and use MongoDB for data storage, ensuring smooth data operations. On the frontend, I create interactive UIs with React, providing a seamless and responsive user experience. I prioritize performance, security, and scalability, ensuring the application evolves with your business.',
  },
  {
    icon: <Devices fontSize="large" />,
    title: 'Mobile-Responsive Web Design',
    description:
      'I ensure that your web applications are fully responsive and provide optimal performance on all devices, from desktops to smartphones. With a mobile-first design approach, I focus on creating flexible layouts, adaptive images, and touch-friendly interfaces. I use CSS frameworks like Bootstrap and Material UI, as well as custom media queries, to ensure that your web app looks stunning and functions flawlessly across various screen sizes and resolutions. By prioritizing mobile responsiveness, I help your business reach a wider audience, increasing user engagement and satisfaction.',
  },
  {
    icon: <Api fontSize="large" />,
    title: 'API Integration',
    description:
      'I integrate third-party APIs and build custom APIs to extend the functionality of your web applications. Whether it’s payment gateways, social media, or data services, I ensure seamless and secure connections to external services. I also design and implement custom RESTful APIs or GraphQL endpoints, tailored to your business needs. By ensuring efficient data exchange, scalability, and robust error handling, I help your application interact with other systems and services effectively, providing a richer experience for your users.',
  },
  {
    icon: <Security fontSize="large" />,
    title: 'Security Best Practices',
    description:
      'I implement comprehensive security measures to protect your web applications from common vulnerabilities and attacks, such as cross-site scripting (XSS), SQL injection, and cross-site request forgery (CSRF). By integrating secure authentication methods (JWT, OAuth), encrypting sensitive data, and using HTTPS, I ensure your users’ data remains safe and protected. Regular security audits, vulnerability assessments, and best practices such as data validation and sanitization are part of my development process, keeping your application secure and trustworthy.',
  },
];

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <Paper elevation={isMobile ? 0 : 3} sx={{ p: { xs: 2, md: 6 }, mb: 6, borderRadius: 4 }}>
          <motion.div variants={itemVariants}>
            <Avatar
              alt="Bipin"
              src={photo}
              sx={{
                width: 150,
                height: 150,
                margin: '0 auto 20px',
                border: `4px solid ${theme.palette.primary.main}`,
                boxShadow: theme.shadows[4],
              }}
              component={motion.div}
              whileHover={{ scale: 1.05 }}
            />
          </motion.div>
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '50vh',
              width: '100%',
              position: 'relative',
            }}
          >
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              gutterBottom
              sx={{
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center',
              }}
            >
              Hi, I'm Bipin Prajapati
            </Typography>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 'auto',
              width: '100%',
              paddingTop: '20px',
            }}
          >
            <Typography
              variant={isMobile ? 'h6' : 'h5'}
              color="text.secondary"
              gutterBottom
              sx={{
                fontWeight: 500,
                textAlign: 'center',
              }}
            >
              Frontend Developer | React Developer
            </Typography>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Typography
              variant="body1"
              sx={{
                maxWidth: '800px',
                margin: '0 auto',
                fontSize: isMobile ? '1rem' : '1.1rem',
                lineHeight: 1.6,
              }}
            >
              I'm a passionate frontend developer with 6 months of experience building digital
              experiences. I specialize in React, TypeScript, and modern web technologies, crafting
              responsive and user-friendly applications. My journey in web development started with
              a focus on creating scalable, high-performance websites that deliver an exceptional
              user experience.
            </Typography>
            <Box sx={{ my: 2 }} />
            <Typography
              variant="body1"
              sx={{
                maxWidth: '800px',
                margin: '0 auto',
                fontSize: isMobile ? '1rem' : '1.1rem',
                lineHeight: 1.6,
              }}
            >
              During my short but impactful career, I've gained valuable experience in building and
              optimizing front-end applications, collaborating closely with designers and backend
              teams to deliver seamless digital solutions. I’ve learned the importance of writing
              clean, maintainable code and following industry best practices to ensure that every
              project meets the highest standards.
            </Typography>
            <Box sx={{ my: 2 }} />
            <Typography
              variant="body1"
              sx={{
                maxWidth: '800px',
                margin: '0 auto',
                fontSize: isMobile ? '1rem' : '1.1rem',
                lineHeight: 1.6,
              }}
            >
              I’m driven by the desire to create intuitive interfaces and problem-solving through
              technology. I am always eager to learn new tools, techniques, and frameworks to stay
              ahead of the curve. With a growth mindset, I look forward to continuing my journey in
              frontend development and contributing to innovative projects.
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Box
              sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}
            >
              <Button
                variant="contained"
                color="primary"
                href={resume}
                download="Bipin_Prajapati_Resume.pdf"
                size="large"
                startIcon={<Email />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: theme.shadows[4],
                  '&:hover': {
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                Download Resume
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                component={Link}
                to="/contact"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                  },
                }}
              >
                Contact Me
              </Button>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
              <a href="https://github.com/Bipin799/" target="_blank" rel="noreferrer">
                <IconButton>
                  <GitHub fontSize="large" />
                </IconButton>
              </a>
              <a
                href="https://www.linkedin.com/in/bipin-prajapati-79au"
                target="_blank"
                rel="noreferrer"
              >
                <IconButton>
                  <LinkedIn fontSize="large" />
                </IconButton>
              </a>
              <a
                href="https://x.com/BipinPra710?t=p8HvxLU0Tzj__-56j_H_Nw&s=08"
                target="_blank"
                rel="noreferrer"
              >
                <IconButton>
                  <Twitter fontSize="large" />
                </IconButton>
              </a>
            </Box>
          </motion.div>
        </Paper>
      </motion.div>

      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          My Skills
        </Typography>
        <Grid container spacing={3}>
          {skills.map((skill, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {skill.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {skill.level}%
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      height: 8,
                      bgcolor: 'divider',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        height: '100%',
                        bgcolor: 'primary.main',
                        width: `${skill.level}%`,
                      }}
                    />
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          What I Do
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    height: '100%',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: theme.shadows[8],
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mb: 3,
                      color: 'primary.main',
                    }}
                  >
                    {service.icon}
                  </Box>
                  <Typography variant="h6" align="center" sx={{ mb: 2, fontWeight: 600 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" align="center" color="text.secondary">
                    {service.description}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          Recent Experience
        </Typography>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                React JS Intern @ IT Idol Technologies - Valsad
              </Typography>
              <Chip label="Jun 2025 - Apr 2025" size="small" sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ mb: 2 }}>
                During my internship at IT Idol Technologies,I gained hands-on experience with
                React.js, working on building dynamic and responsive web applications. I
                collaborated closely with senior developers to implement best practices and improve
                code quality. I learned to work with React hooks, state management, and routing.
                Additionally, I developed UI components using Material UI and integrated them into
                the app. I was also involved in debugging and optimizing existing code for better
                performance. Throughout the internship, I received valuable feedback on my work and
                continuously improved my skills in front-end development.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <Chip label="React" size="small" />
                <Chip label="TypeScript" size="small" />
                <Chip label="Redux Toolkit" size="small" />
                <Chip label="Material-UI" size="small" />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                MERN Stack Trainee @ Websycode IT Consulting & Service - Ankleshwar
              </Typography>
              <Chip label="Apr 2024 - May 2024" size="small" sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ mb: 2 }}>
                As a MERN Stack Trainee, I gained hands-on experience in React, Node.js, Express,
                and basic MySQL databases. I worked on building full-stack applications,
                collaborating with teams, and learning best practices for both front-end and
                back-end development.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <Chip label="React" size="small" />
                <Chip label="JavaScript" size="small" />
                <Chip label="CSS-in-JS" size="small" />
                <Chip label="REST APIs" size="small" />
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
          Interested in working together?
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
        >
          I'm currently available for freelance work and full-time positions. Let's discuss how I
          can help bring your project to life.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/contact"
          size="large"
          sx={{
            px: 6,
            py: 1.5,
            borderRadius: 2,
            fontSize: '1.1rem',
            boxShadow: theme.shadows[4],
            '&:hover': {
              boxShadow: theme.shadows[8],
            },
          }}
        >
          Get In Touch
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
