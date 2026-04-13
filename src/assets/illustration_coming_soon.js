import { memo } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

function ComingSoonIllustration({ ...other }) {
  const theme = useTheme();
  const main = theme.palette.primary.main;
  const light = theme.palette.primary.light;

  return (
    <Box role="img" aria-label="Coming soon illustration" {...other}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid meet">
        <rect x="56" y="64" width="248" height="152" rx="18" fill={light} opacity={0.35} />
        <path
          fill={main}
          d="M120 120h120v16H120zm0 40h88v16H120zm40-96h40v40h-40zm-40 0h40v40h-40zm80 0h40v40h-40z"
        />
        <rect x="96" y="200" width="168" height="14" rx="7" fill={main} opacity={0.25} />
      </svg>
    </Box>
  );
}

export default memo(ComingSoonIllustration);
