import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function SeverErrorIllustration({ ...other }) {
  const theme = useTheme();
  const fill = theme.palette.error.main;

  return (
    <Box role="img" aria-label="Server error illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="40" y="48" width="280" height="176" rx="20" fill={fill} opacity={0.1} />
        <text
          x="50%"
          y="46%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill={fill}
          fontSize="56"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          500
        </text>
        <rect x="88" y="188" width="184" height="14" rx="7" fill={fill} opacity={0.28} />
      </svg>
    </Box>
  );
}

export default memo(SeverErrorIllustration);
