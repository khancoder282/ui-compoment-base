import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { Border } from 'src/components/utils';

import AlertDemo from './dialog/alert';
import { SampleDemo } from './dialog/sample';
import AlertDialogSlide from './dialog/transition';

export function DialogSection() {
  return (
    <>
      <Card>
        <CardHeader title="Simple" />
        <CardContent>
          <Border>
            <SampleDemo />
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Alerts" />
        <CardContent>
          <Border>
            <AlertDemo />
          </Border>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Transitions" />
        <CardContent>
          <Border>
            <AlertDialogSlide />
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
