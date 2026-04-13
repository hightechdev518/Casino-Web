import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function SeoIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.primary.main;
  const light = theme.palette.primary.light;

  return (
    <Box role="img" aria-label="SEO illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <circle cx="180" cy="120" r="72" fill={light} opacity={0.45} />
        <path
          fill={main}
          d="M156 96h48v48h-48zm24-40a88 88 0 1088 88h-24a64 64 0 11-64-64z"
        />
        <rect x="96" y="200" width="168" height="16" rx="8" fill={main} opacity={0.25} />
      </svg>
    </Box>
  );
}

export default memo(SeoIllustration);
