import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { LIST_PATTERN } from '../constant';

const LIST_LEVE_COLOR = ['lighter', 'light', 'main', 'dark', 'darker'] as const;

export function ColorSection() {
  const theme = useTheme();
  return LIST_PATTERN.map((color) => (
    <Card key={color}>
      <CardHeader title={color.charAt(0).toUpperCase() + color.slice(1)} />
      <CardContent>
        <Grid container>
          {LIST_LEVE_COLOR.map((name) => (
            <Grid
              size={4}
              key={name}
              color={theme.palette.getContrastText(theme.palette[color][name])}
            >
              <Box sx={{ bgcolor: theme.palette[color][name], px: 2, py: 3 }}>
                <Typography variant="h6" mb={1}>
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                </Typography>
                {theme.palette[color][name]}
              </Box>
            </Grid>
          ))}
          {([50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const).map((name) => (
            <Grid
              size={4}
              key={name}
              color={theme.palette.getContrastText(theme.palette.grey[name])}
            >
              <Box sx={{ bgcolor: theme.palette.grey[name], px: 2, py: 3 }}>
                <Typography variant="h6" mb={1}>
                  {name}
                </Typography>
                {theme.palette.grey[name]}
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  ));
}
