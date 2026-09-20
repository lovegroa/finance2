import {MouseEvent, useState} from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import {
  BottomNavigation,
  BottomNavigationAction,
  Divider,
  Drawer,
  Paper,
  Stack,
} from '@mui/material';
import {useLocation, useNavigate} from 'react-router-dom';
import {useAppDispatch} from '../../utils/hooks/hooks.utils';
import {actionSignOut} from '../../store/user/user.action';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import CurrencySelect from './currency-select.component';

const pages = [
  {label: 'Accounts', path: '/accounts'},
  {label: 'Targets', path: '/targets'},
  {label: 'Transactions', path: '/transactions'},
];

const mobilePages = [
  {label: 'Home', path: '/', icon: <HomeRoundedIcon />},
  {
    label: 'Accounts',
    path: '/accounts',
    icon: <AccountBalanceWalletRoundedIcon />,
  },
  {label: 'Targets', path: '/targets', icon: <FlagRoundedIcon />},
  {
    label: 'Transactions',
    path: '/transactions',
    icon: <ReceiptLongRoundedIcon />,
  },
];

function Navigation() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);

  const handleOpenUserMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    setMobileSettingsOpen(false);
    dispatch(actionSignOut());
  };

  const currentPath =
    mobilePages.find(page =>
      page.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(page.path)
    )?.path ?? '/';

  return (
    <>
      <AppBar
        elevation={0}
        position="sticky"
        sx={{
          display: {xs: 'none', md: 'block'},
          borderBottom: 1,
          borderColor: 'rgba(255, 255, 255, 0.16)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Button
              color="inherit"
              onClick={() => navigate('/')}
              sx={{
                mr: 3,
                px: 1,
                fontSize: '1.125rem',
                fontWeight: 700,
                letterSpacing: '.16em',
              }}
            >
              Cashola
            </Button>
            <Box sx={{display: 'flex', flexGrow: 1, gap: 0.5}}>
              {pages.map(page => {
                const isActive = location.pathname.startsWith(page.path);
                return (
                  <Button
                    aria-current={isActive ? 'page' : undefined}
                    key={page.path}
                    onClick={() => navigate(page.path)}
                    sx={{
                      color: 'common.white',
                      px: 1.5,
                      opacity: isActive ? 1 : 0.75,
                      '&::after': {
                        bgcolor: 'secondary.main',
                        borderRadius: 1,
                        bottom: 4,
                        content: '""',
                        height: 3,
                        left: 12,
                        opacity: isActive ? 1 : 0,
                        position: 'absolute',
                        right: 12,
                      },
                    }}
                  >
                    {page.label}
                  </Button>
                );
              })}
            </Box>
            <CurrencySelect />
            <Tooltip title="Open settings">
              <IconButton
                aria-controls={anchorElUser ? 'user-menu' : undefined}
                aria-expanded={anchorElUser ? 'true' : undefined}
                aria-haspopup="true"
                aria-label="Open settings"
                color="inherit"
                onClick={handleOpenUserMenu}
              >
                <SettingsIcon />
              </IconButton>
            </Tooltip>
            <Menu
              id="user-menu"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem onClick={handleLogout}>
                <LogoutRoundedIcon fontSize="small" sx={{mr: 1.5}} />
                Sign out
              </MenuItem>
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      <Paper
        component="nav"
        aria-label="Primary navigation"
        elevation={8}
        square
        sx={{
          bottom: 0,
          display: {xs: 'block', md: 'none'},
          left: 0,
          pb: 'env(safe-area-inset-bottom)',
          position: 'fixed',
          right: 0,
          zIndex: theme => theme.zIndex.appBar,
        }}
      >
        <BottomNavigation
          showLabels
          value={currentPath}
          onChange={(_event, value: string) => {
            if (value === 'more') {
              setMobileSettingsOpen(true);
              return;
            }
            navigate(value);
          }}
          sx={{
            height: 64,
            '& .MuiBottomNavigationAction-root': {
              minWidth: 0,
              px: 0.5,
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
            },
          }}
        >
          {mobilePages.map(page => (
            <BottomNavigationAction
              aria-current={currentPath === page.path ? 'page' : undefined}
              icon={page.icon}
              key={page.path}
              label={page.label}
              value={page.path}
            />
          ))}
          <BottomNavigationAction
            icon={<MoreHorizRoundedIcon />}
            label="More"
            value="more"
          />
        </BottomNavigation>
      </Paper>

      <Drawer
        anchor="bottom"
        open={mobileSettingsOpen}
        onClose={() => setMobileSettingsOpen(false)}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            mx: 'auto',
            pb: 'calc(24px + env(safe-area-inset-bottom))',
            width: 'min(100%, 480px)',
          },
        }}
      >
        <Stack spacing={2.5} sx={{p: 3}}>
          <Typography component="h2" variant="h3">
            Settings
          </Typography>
          <Box>
            <Typography
              color="text.secondary"
              component="label"
              display="block"
              sx={{mb: 1}}
              variant="body2"
            >
              Display currency
            </Typography>
            <CurrencySelect fullWidth inverted={false} />
          </Box>
          <Divider />
          <Button
            color="error"
            fullWidth
            onClick={handleLogout}
            startIcon={<LogoutRoundedIcon />}
            variant="outlined"
          >
            Sign out
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
export default Navigation;
