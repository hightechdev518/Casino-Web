import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function PageNotFoundIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.text.secondary;
  const bg = theme.palette.action.hover;

  return (
    <Box role="img" aria-label="Page not found illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="40" y="56" width="280" height="168" rx="20" fill={bg} />
        <text
          x="50%"
          y="46%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill={main}
          fontSize="64"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          404
        </text>
        <rect x="96" y="188" width="168" height="14" rx="7" fill={main} opacity={0.2} />
      </svg>
    </Box>
  );
}

export default memo(PageNotFoundIllustration);
