import {Avatar, Box, Container, Paper, Stack, Typography} from '@mui/material';
import {ReactNode} from 'react';
import Icon from '../../assets/icon.png';

type AuthLayoutProps = {
  children: ReactNode;
  subtitle: string;
  title: string;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({children, subtitle, title}) => (
  <Box
    sx={{
      alignItems: 'center',
      background:
        'linear-gradient(150deg, rgba(44, 24, 47, 0.08), rgba(245, 0, 87, 0.05))',
      display: 'flex',
      minHeight: '100dvh',
      py: {xs: 3, sm: 6},
    }}
  >
    <Container maxWidth="xs">
      <Stack alignItems="center" spacing={1.25} sx={{mb: 2.5}}>
        <Avatar
          alt=""
          src={Icon}
          sx={{bgcolor: 'primary.main', height: 56, width: 56}}
        />
        <Typography
          color="primary.main"
          fontWeight={700}
          letterSpacing=".14em"
          variant="h3"
        >
          CASHOLA
        </Typography>
      </Stack>
      <Paper
        elevation={0}
        sx={{
          border: 1,
          borderColor: 'divider',
          p: {xs: 2.5, sm: 4},
        }}
      >
        <Typography component="h1" textAlign="center" variant="h2">
          {title}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{mb: 3, mt: 0.75}}
          textAlign="center"
        >
          {subtitle}
        </Typography>
        {children}
      </Paper>
    </Container>
  </Box>
);

export default AuthLayout;
