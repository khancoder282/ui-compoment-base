import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Checkbox from '@mui/material/Checkbox';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import FormControlLabel from '@mui/material/FormControlLabel';

import { Border, Center } from 'src/components/utils';

import { LIST_PATTERN } from '../constant';

export function CheckboxSection() {
  return (
    <>
      <Card>
        <CardHeader title="Basic" />
        <CardContent>
          <Border>
            <Center gap={1}>
              <Checkbox />
              <Checkbox checked />
              <Checkbox indeterminate />
              <Checkbox disabled />
              <Checkbox disabled checked />
              <Checkbox disabled indeterminate />
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Sizes" />
        <CardContent>
          <Border>
            <Center gap={1}>
              <FormControlLabel control={<Checkbox size="small" />} label="Small" />
              <FormControlLabel control={<Checkbox />} label="Medium" />
              <FormControlLabel control={<Checkbox size="large" />} label="Large" />
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Color" />
        <CardContent>
          <Border>
            <Stack gap={1}>
              <Center>
                <FormControlLabel
                  sx={{ width: 160 }}
                  control={<Checkbox checked color="default" />}
                  label="Default"
                />
                <FormControlLabel
                  sx={{ width: 160 }}
                  control={<Checkbox indeterminate color="default" />}
                  label="Default"
                />
              </Center>
              {LIST_PATTERN.map((color) => (
                <Center key={color}>
                  <FormControlLabel
                    sx={{ width: 160 }}
                    control={<Checkbox checked color={color} />}
                    label={color.charAt(0).toUpperCase() + color.slice(1)}
                  />
                  <FormControlLabel
                    sx={{ width: 160 }}
                    control={<Checkbox indeterminate color={color} />}
                    label={color.charAt(0).toUpperCase() + color.slice(1)}
                  />
                </Center>
              ))}
              <Center>
                <FormControlLabel
                  sx={{ width: 160 }}
                  control={<Checkbox checked disabled color="default" />}
                  label="Disabled"
                />
                <FormControlLabel
                  sx={{ width: 160 }}
                  control={<Checkbox indeterminate disabled color="default" />}
                  label="Disabled"
                />
              </Center>
            </Stack>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
