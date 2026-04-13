import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function DocIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.primary.main;
  const light = theme.palette.primary.light;

  return (
    <Box role="img" aria-label="Documentation illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="40" y="40" width="280" height="200" rx="16" fill={light} opacity={0.35} />
        <rect x="72" y="88" width="160" height="12" rx="4" fill={main} opacity={0.35} />
        <rect x="72" y="116" width="216" height="12" rx="4" fill={main} opacity={0.22} />
        <rect x="72" y="144" width="200" height="12" rx="4" fill={main} opacity={0.22} />
        <path
          fill={main}
          d="M120 52h120v48H120zm16 16v16h88V68zm-8 72h144v96H112zm16 16v64h112v-64z"
        />
      </svg>
    </Box>
  );
}

export default memo(DocIllustration);
