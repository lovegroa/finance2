import AddRoundedIcon from '@mui/icons-material/AddRounded';
import {Box, Button, Stack, Typography} from '@mui/material';

type PageHeaderProps = {
  actionLabel?: string;
  description?: string;
  onAction?: () => void;
  title: string;
};

const PageHeader: React.FC<PageHeaderProps> = ({
  actionLabel,
  description,
  onAction,
  title,
}) => (
  <Stack
    alignItems={{xs: 'stretch', sm: 'center'}}
    direction={{xs: 'column', sm: 'row'}}
    justifyContent="space-between"
    spacing={2}
    sx={{mb: {xs: 2, md: 3}}}
  >
    <Box>
      <Typography component="h1" variant="h1">
        {title}
      </Typography>
      {description ? (
        <Typography color="text.secondary" sx={{mt: 0.5}}>
          {description}
        </Typography>
      ) : null}
    </Box>
    {actionLabel && onAction ? (
      <Button
        onClick={onAction}
        startIcon={<AddRoundedIcon />}
        variant="contained"
      >
        {actionLabel}
      </Button>
    ) : null}
  </Stack>
);

export default PageHeader;
