import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import CardContent from '@mui/material/CardContent';

import { Iconify } from 'src/components/iconify';
import { Border, Center } from 'src/components/utils';

export function BreadcrumbsSection() {
  return (
    <>
      <Card>
        <CardHeader title="Text" />
        <CardContent>
          <Border sx={{ py: 5 }}>
            <Center>
              <Breadcrumbs aria-label="breadcrumb">
                <Link underline="hover" color="inherit" href="#">
                  MUI
                </Link>
                <Link underline="hover" color="inherit" href="#">
                  Core
                </Link>
                <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
              </Breadcrumbs>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Icon" />
        <CardContent>
          <Border sx={{ py: 5 }}>
            <Center>
              <Breadcrumbs aria-label="breadcrumb">
                <Link sx={{ display: 'flex', gap: 0.5 }} underline="hover" color="inherit" href="#">
                  <Iconify icon="solar:home-angle-bold-duotone" /> MUI
                </Link>
                <Link sx={{ display: 'flex', gap: 0.5 }} underline="hover" color="inherit" href="#">
                  <Iconify icon="solar:atom-bold-duotone" />
                  Core
                </Link>
                <Typography sx={{ color: 'text.primary', display: 'flex', gap: 0.5 }}>
                  <Iconify icon="solar:bell-bing-bold-duotone" />
                  Breadcrumbs
                </Typography>
              </Breadcrumbs>
            </Center>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
