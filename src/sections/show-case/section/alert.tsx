import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { Border } from 'src/components/utils';

import { LIST_ALERT } from '../constant';

const list_variant_alert = ['standard', 'filled', 'outlined'] as const;

export function AlertSection() {
  return (
    <>
      {list_variant_alert.map((v) => (
        <Card key={v}>
          <CardHeader title={v} sx={{ textTransform: 'uppercase' }} />
          <CardContent>
            <Border>
              <Stack spacing={2}>
                {LIST_ALERT.map((i) => (
                  <Alert key={i} variant={v} severity={i} onClose={()=>{}}>
                    This is an {i} alert — check it out!
                  </Alert>
                ))}
              </Stack>
            </Border>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
