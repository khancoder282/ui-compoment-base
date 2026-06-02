import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Badge from '@mui/material/Badge';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { Iconify } from 'src/components/iconify';
import { Border, Center } from 'src/components/utils';

import { LIST_PATTERN } from '../constant';

const list_status = ['always', 'online', 'busy', 'offline', 'invisible'] as const;

export function BadgeSection() {
  return (
    <>
      <Card>
        <CardHeader title="Standard" />
        <CardContent>
          <Border>
            <Center sx={{ gap: 3 }}>
              <Badge badgeContent={4}>
                <Iconify width={24} icon="solar:letter-bold" />
              </Badge>
              {LIST_PATTERN.map((color) => (
                <Badge key={color} badgeContent={4} color={color}>
                  <Iconify width={24} icon="solar:letter-bold" />
                </Badge>
              ))}
              <Badge badgeContent={4}>
                <Typography>Typography</Typography>
              </Badge>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Dot" />
        <CardContent>
          <Border>
            <Center sx={{ gap: 3 }}>
              <Badge variant="dot">
                <Iconify width={24} icon="solar:letter-bold" />
              </Badge>
              {LIST_PATTERN.map((color) => (
                <Badge key={color} variant="dot" color={color}>
                  <Iconify width={24} icon="solar:letter-bold" />
                </Badge>
              ))}
              <Badge variant="dot">
                <Typography>Typography</Typography>
              </Badge>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Status" />
        <CardContent>
          <Border>
            <Center sx={{ gap: 3 }}>
              {list_status.map((s) => (
                <Badge key={s} variant="dot" status={s}>
                  <Box
                    sx={{
                      borderRadius: 5,
                      height: 40,
                      width: 40,
                      bgcolor: (t) => t.vars.palette.grey['400'],
                    }}
                  />
                </Badge>
              ))}
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Maximum value" />
        <CardContent>
          <Border>
            <Center sx={{ gap: 3 }}>
              <Badge badgeContent={99} color="error">
                <Iconify width={24} icon="solar:letter-bold" />
              </Badge>
              <Badge badgeContent={100} color="error">
                <Iconify width={24} icon="solar:letter-bold" />
              </Badge>
              <Badge max={999} badgeContent={1000} color="error">
                <Iconify width={24} icon="solar:letter-bold" />
              </Badge>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Badge overlap" />
        <CardContent>
          <Border>
            <Center sx={{ gap: 3 }}>
              <Badge color="info" badgeContent=" ">
                <Box
                  sx={{
                    bgcolor: 'warning.main',
                    width: 40,
                    height: 40,
                  }}
                />
              </Badge>
              <Badge color="info" badgeContent=" " variant="dot">
                <Box
                  sx={{
                    bgcolor: 'warning.main',
                    width: 40,
                    height: 40,
                  }}
                />
              </Badge>
              <Badge color="info" overlap="circular" badgeContent=" ">
                <Box
                  sx={{
                    bgcolor: 'warning.main',
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                  }}
                />
              </Badge>
              <Badge color="info" overlap="circular" badgeContent=" " variant="dot">
                <Box
                  sx={{
                    bgcolor: 'warning.main',
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                  }}
                />
              </Badge>
            </Center>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
