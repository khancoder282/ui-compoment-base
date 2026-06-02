
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { camelToText } from '../constant';

const LIST_TYPOGRAPHY = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'subtitle1',
  'subtitle2',
  'body1',
  'body2',
  'caption',
  'overline',
] as const;

const LIST_COLOR_TEXT = [
  'textPrimary',
  'textSecondary',
  'textDisabled',
  'error',
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
] as const;

export function TypographySection() {
  return (
    <>
      {LIST_TYPOGRAPHY.map((variant) => (
        <Card key={variant}>
          <CardHeader title={variant} />
          <CardContent>
            <Box
              sx={{
                px: 3,
                py: 6,
                borderRadius: 1.5,
                boxShadow: '0 0 0 1px rgba(var(--palette-grey-500Channel) / 16%)',
              }}
            >
              <Typography variant={variant}>How can you choose a typeface?</Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader title="Colors" />
        <CardContent>
          <Grid container spacing={2}>
            {LIST_COLOR_TEXT.map((color) => (
              <Grid size={6} key={color}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 1.5,
                    boxShadow: '0 0 0 1px rgba(var(--palette-grey-500Channel) / 16%)',
                  }}
                >
                  <Typography
                    variant="h6"
                    color={color}
                    sx={{ textTransform: 'capitalize' }}
                    mb={1}
                  >
                    {camelToText(color)}
                  </Typography>
                  <Typography variant="body1" color={color}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                    incididunt ut labore et dolore magna aliqua.
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
