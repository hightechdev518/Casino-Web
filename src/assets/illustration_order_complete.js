import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function OrderCompleteIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.success.main;
  const light = theme.palette.success.light;

  return (
    <Box role="img" aria-label="Order complete illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <circle cx="180" cy="120" r="72" fill={light} opacity={0.45} />
        <path
          fill="none"
          stroke={main}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M140 124l28 28 52-60"
        />
        <rect x="96" y="200" width="168" height="14" rx="7" fill={main} opacity={0.25} />
      </svg>
    </Box>
  );
}

export default memo(OrderCompleteIllustration);
