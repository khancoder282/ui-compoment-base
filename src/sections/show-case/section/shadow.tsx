import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { LIST_PATTERN } from '../constant';

const LIST_CUSTOM_SHADOWS = [
  'z1',
  'z4',
  'z8',
  'z12',
  'z16',
  'z20',
  'z24',
  'dialog',
  'card',
  'dropdown',
] as const;

export function ShadowSection() {
  return (
    <>
      <Card>
        <CardHeader title="System" subheader="Default shadows of Mui." />
        <CardContent>
          <Grid container spacing={2}>
            {Array.from({ length: 24 }).map((_, index) => (
              <Grid key={index} size={3}>
                <Box
                  sx={{
                    height: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.paper',
                    boxShadow: (theme) => theme.vars.shadows[index + 1],
                    borderRadius: 1,
                  }}
                >
                  z{index + 1}
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Custom" subheader="Extended shadows are used in this template." />
        <CardContent>
          <Grid container spacing={2}>
            {LIST_CUSTOM_SHADOWS.map((shadow) => (
              <Grid key={shadow} size={3}>
                <Box
                  sx={{
                    height: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.paper',
                    boxShadow: (theme) => theme.vars.customShadows[shadow],
                    borderRadius: 1,
                  }}
                >
                  {shadow}
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Custom" subheader="Extended shadows are used in this template." />
        <CardContent>
          <Grid container spacing={2}>
            {LIST_PATTERN.map((color) => (
              <Grid key={color} size={6}>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    '& div': {
                      height: 120,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textTransform: 'capitalize',
                      fontWeight: 'bold',
                      flex: 1,
                      borderRadius: 1.5,
                      boxShadow: (theme) => theme.customShadows[color],
                    },
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: `${color}.main`,
                      color: (theme) => theme.palette.getContrastText(theme.palette[color].main),
                    }}
                  >
                    {color}
                  </Box>
                  <Box
                    sx={{
                      color: `${color}.main`,
                    }}
                  >
                    {color}
                  </Box>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
