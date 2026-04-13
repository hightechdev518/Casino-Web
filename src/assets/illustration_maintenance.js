import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function MaintenanceIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.warning.main;
  const light = theme.palette.warning.light;

  return (
    <Box role="img" aria-label="Maintenance illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="48" y="56" width="264" height="168" rx="18" fill={light} opacity={0.35} />
        <path
          fill={main}
          d="M176 88h8v64h-8zm24 0h8v64h-8zm-48 32a40 40 0 1040 40h-16a24 24 0 11-24-24z"
        />
        <rect x="88" y="200" width="184" height="14" rx="7" fill={main} opacity={0.35} />
      </svg>
    </Box>
  );
}

export default memo(MaintenanceIllustration);
