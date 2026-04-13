import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function MotivationIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.primary.main;
  const light = theme.palette.primary.light;

  return (
    <Box role="img" aria-label="Motivation illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <circle cx="180" cy="120" r="80" fill={light} opacity={0.4} />
        <path
          fill={main}
          d="M156 132c12 24 36 36 48 48l24-24c-12-12-24-36-48-48zm48-48l24 24-12 12-24-24zm-72 72l24 24-12 12-24-24z"
        />
        <rect x="96" y="208" width="168" height="12" rx="6" fill={main} opacity={0.22} />
      </svg>
    </Box>
  );
}

export default memo(MotivationIllustration);
