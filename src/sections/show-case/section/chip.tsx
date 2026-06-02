import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { Iconify } from 'src/components/iconify';
import { Border, Center, BorderLabel } from 'src/components/utils';

import { list_color_for_avatar } from '../constant';

const types = ['filled', 'outlined', 'soft'] as const;
export function ChipSection() {
  return (
    <>
      {types.map((type) => (
        <Card key={type}>
          <CardHeader title={type.charAt(0).toUpperCase() + type.slice(1)} />
          <CardContent>
            <Grid container spacing={2} rowSpacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Border>
                  <BorderLabel>Colors</BorderLabel>
                  <Stack spacing={2}>
                    {(
                      [
                        ...list_color_for_avatar.filter((x) => x !== 'inherit'),
                        'black',
                        'white',
                      ] as const
                    ).map((c) => (
                      <Center key={c} gap={2}>
                        <Chip
                          variant={type}
                          avatar={<Avatar>M</Avatar>}
                          color={c}
                          label="Clickable"
                          onClick={() => {}}
                        />
                        <Chip
                          variant={type}
                          avatar={<Avatar>M</Avatar>}
                          color={c}
                          label="Deletabel"
                          onDelete={() => {}}
                        />
                      </Center>
                    ))}
                  </Stack>
                </Border>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Stack spacing={3} height={1}>
                  <Border>
                    <BorderLabel>Custom icon</BorderLabel>
                    <Center gap={2}>
                      <Chip
                        variant={type}
                        icon={<Iconify icon="mingcute:android-2-fill" />}
                        label="Custom icon"
                      />
                      <Chip
                        variant={type}
                        avatar={<Avatar>M</Avatar>}
                        color="info"
                        deleteIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                        label="Custom icon"
                        onDelete={() => {}}
                      />
                    </Center>
                  </Border>
                  <Border flex={1}>
                    <BorderLabel>Disable</BorderLabel>
                    <Center height={1}>
                      <Center gap={2}>
                        <Chip variant={type} disabled label="Disabled" />
                        <Chip
                          variant={type}
                          disabled
                          icon={<Iconify icon="mingcute:android-2-fill" />}
                          label="Disabled"
                        />
                        <Chip
                          variant={type}
                          disabled
                          avatar={<Avatar>M</Avatar>}
                          color="info"
                          deleteIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                          label="Disabled"
                          onDelete={() => {}}
                        />
                      </Center>
                    </Center>
                  </Border>
                  <Border>
                    <BorderLabel>Sizes</BorderLabel>
                    <Center gap={2}>
                      {(['small', 'medium'] as const).map((i) => (
                        <Chip
                          variant={type}
                          key={i}
                          size={i}
                          avatar={<Avatar>M</Avatar>}
                          color="info"
                          deleteIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                          label={i.charAt(0).toUpperCase() + i.slice(1)}
                          onDelete={() => {}}
                        />
                      ))}
                    </Center>
                  </Border>
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
