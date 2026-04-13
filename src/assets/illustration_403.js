import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function ForbiddenIllustration({ ...other }) {
  const theme = useTheme();
  const fill = theme.palette.error.main;

  return (
    <Box role="img" aria-label="Forbidden illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="48" y="48" width="264" height="184" rx="20" fill={fill} opacity={0.12} />
        <path
          fill={fill}
          d="M180 72a64 64 0 100 128 64 64 0 000-128zm-8 40h16v48h-16zm8 64a8 8 0 118.001-.001A8 8 0 01180 176z"
        />
      </svg>
    </Box>
  );
}

export default memo(ForbiddenIllustration);
