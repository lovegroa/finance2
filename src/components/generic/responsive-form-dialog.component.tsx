import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {FormEventHandler, ReactNode, useId} from 'react';

type ResponsiveFormDialogProps = {
  actions: ReactNode;
  children: ReactNode;
  onClose: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  title: string;
};

const ResponsiveFormDialog: React.FC<ResponsiveFormDialogProps> = ({
  actions,
  children,
  onClose,
  onSubmit,
  title,
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const titleId = useId();

  return (
    <Dialog
      aria-labelledby={titleId}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      onClose={onClose}
      open
      PaperProps={{
        sx: {
          maxHeight: fullScreen ? '100dvh' : 'calc(100dvh - 64px)',
        },
      }}
    >
      <Box
        component="form"
        onSubmit={onSubmit}
        sx={{
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        <DialogTitle component="div" id={titleId} sx={{px: {xs: 2, sm: 3}}}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            spacing={2}
          >
            <Typography component="h2" variant="h3">
              {title}
            </Typography>
            <IconButton aria-label={`Close ${title}`} onClick={onClose}>
              <CloseRoundedIcon />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent dividers sx={{p: {xs: 2, sm: 3}}}>
          {children}
        </DialogContent>
        <DialogActions
          sx={{
            alignItems: 'stretch',
            flexDirection: {xs: 'column-reverse', sm: 'row'},
            gap: 1,
            p: {xs: 2, sm: 3},
            '& .MuiButton-root': {
              m: '0 !important',
              width: {xs: '100%', sm: 'auto'},
            },
          }}
        >
          {actions}
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default ResponsiveFormDialog;
