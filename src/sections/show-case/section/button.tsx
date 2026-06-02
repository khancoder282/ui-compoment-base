import React from 'react';

import Fab from '@mui/material/Fab';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';
import ButtonGroup from '@mui/material/ButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import CircularProgress from '@mui/material/CircularProgress';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { Tap } from 'src/components/animate';
import { Iconify } from 'src/components/iconify';
import { Border, Center, BorderLabel } from 'src/components/utils';

import { LIST_PATTERN, list_color_for_avatar } from '../constant';

const colors = [
  'inherit',
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'error',
  'black',
  'white',
] as const;

const size = ['small', 'medium', 'large', 'xLarge'] as const;
const variants = ['contained', 'outlined', 'text', 'soft'] as const;
const fabColorList = ['default', 'inherit', ...LIST_PATTERN] as const;
const fabSizeList = ['small', 'medium', 'large'] as const;
const fabVariantList = ['default', 'outline', 'soft'] as const;

export function ButtonSection() {
  const [alignment, setAlignment] = React.useState<string | null>('left');

  const [formats, setFormats] = React.useState(() => ['bold', 'italic']);

  const handleFormat = (_event: React.MouseEvent<HTMLElement>, newFormats: string[]) => {
    setFormats(newFormats);
  };

  const handleAlignment = (_event: React.MouseEvent<HTMLElement>, newAlignment: string | null) => {
    setAlignment(newAlignment);
  };
  return (
    <>
      {variants.map((x) => (
        <Card key={x}>
          <CardHeader title={x} sx={{ textTransform: 'capitalize' }} />
          <CardContent>
            <Stack spacing={5} mt={3}>
              <Border>
                <BorderLabel>Colors</BorderLabel>
                <Center gap={3}>
                  {colors.map((c) => (
                    <Button key={c} variant={x} color={c} sx={{ textTransform: 'capitalize' }}>
                      {c}
                    </Button>
                  ))}
                </Center>
              </Border>
              <Border>
                <BorderLabel>With icon & loading</BorderLabel>
                <Center gap={3}>
                  <Button
                    variant={x}
                    color="error"
                    startIcon={<Iconify icon="solar:letter-outline" />}
                  >
                    Icon left
                  </Button>
                  <Button
                    variant={x}
                    color="error"
                    endIcon={<Iconify icon="solar:letter-outline" />}
                  >
                    Icon right
                  </Button>
                  <Button
                    variant={x}
                    color="black"
                    endIcon={<Iconify icon="solar:letter-outline" />}
                    loading
                  >
                    Icon right
                  </Button>
                  <Button variant={x} color="white" disabled>
                    Loading...
                  </Button>
                  <Button
                    startIcon={<CircularProgress color="inherit" size={16} />}
                    variant={x}
                    color="error"
                    disabled
                    size="large"
                  >
                    Start
                  </Button>
                  <Button
                    endIcon={<CircularProgress color="inherit" size={16} />}
                    variant={x}
                    color="error"
                    disabled
                    size="large"
                  >
                    End
                  </Button>
                </Center>
              </Border>
              <Border>
                <BorderLabel>Sizes</BorderLabel>
                <Stack spacing={3}>
                  <Center gap={3}>
                    {size.map((s) => (
                      <Button color="info" variant={x} size={s} key={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </Button>
                    ))}
                  </Center>
                  <Center gap={3}>
                    {size.map((s) => (
                      <Button
                        startIcon={<CircularProgress color="inherit" size={16} />}
                        color="info"
                        variant={x}
                        size={s}
                        key={s}
                        disabled
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </Button>
                    ))}
                  </Center>
                  <Center gap={3}>
                    {size.map((s) => (
                      <Button
                        endIcon={<CircularProgress color="inherit" size={16} />}
                        color="info"
                        variant={x}
                        size={s}
                        key={s}
                        disabled
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </Button>
                    ))}
                  </Center>
                </Stack>
              </Border>
            </Stack>
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader title="Icon button" />
        <CardContent>
          <Grid
            container
            sx={{
              '& > * > *': {
                height: 1,
              },
            }}
            spacing={3}
            rowSpacing={4}
          >
            <Grid size={6}>
              <Border>
                <BorderLabel>Base</BorderLabel>
                <Center gap={1}>
                  <IconButton>
                    <Iconify icon="solar:letter-outline" />
                  </IconButton>
                  <IconButton color="primary">
                    <Iconify icon="solar:letter-outline" />
                  </IconButton>
                  <IconButton color="secondary">
                    <Iconify icon="solar:letter-outline" />
                  </IconButton>
                  <IconButton disabled>
                    <Iconify icon="solar:letter-outline" />
                  </IconButton>
                </Center>
              </Border>
            </Grid>
            <Grid size={6}>
              <Border>
                <BorderLabel>Colors</BorderLabel>
                <Center gap={1}>
                  {list_color_for_avatar.map((c) => (
                    <IconButton color={c}>
                      <Iconify icon="solar:letter-outline" />
                    </IconButton>
                  ))}
                </Center>
              </Border>
            </Grid>
            <Grid size={6}>
              <Border>
                <BorderLabel>Size</BorderLabel>
                <Center gap={2}>
                  <IconButton size="small" color="info">
                    <Iconify width={18} icon="solar:letter-outline" />
                  </IconButton>
                  <IconButton size="medium" color="info">
                    <Iconify width={20} icon="solar:letter-outline" />
                  </IconButton>
                  <IconButton size="large" color="info">
                    <Iconify width={24} icon="solar:letter-outline" />
                  </IconButton>
                </Center>
              </Border>
            </Grid>
            <Grid size={6}>
              <Border>
                <BorderLabel>With Animations</BorderLabel>
                <Center gap={2}>
                  <Tap component={IconButton} size="small" color="info">
                    <Iconify width={18} icon="solar:letter-outline" />
                  </Tap>
                  <Tap component={IconButton} size="medium" color="info">
                    <Iconify width={20} icon="solar:letter-outline" />
                  </Tap>
                  <Tap component={IconButton} size="large" color="info">
                    <Iconify width={24} icon="solar:letter-outline" />
                  </Tap>
                </Center>
              </Border>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Fab button" />
        <CardContent>
          <Stack gap={3}>
            {fabVariantList.map((variant) => (
              <Border key={variant}>
                <BorderLabel textTransform="capitalize">{variant}</BorderLabel>
                <Stack pt={3} gap={2} divider={<Divider sx={{ borderStyle: 'dashed' }} />}>
                  <Center gap={2}>
                    {fabColorList.map((shape) => (
                      <Fab variantColor={variant} color={shape} key={shape}>
                        <Iconify width={24} icon="solar:letter-outline" />
                      </Fab>
                    ))}
                  </Center>
                  <Center gap={2}>
                    {fabColorList.map((shape) => (
                      <Fab variantColor={variant} color={shape} key={shape} variant="extended">
                        <Iconify width={24} sx={{ mr: 1 }} icon="solar:letter-outline" />
                        {shape.charAt(0).toUpperCase() + shape.slice(1)}
                      </Fab>
                    ))}
                  </Center>
                  <Center gap={2}>
                    {fabSizeList.map((s) => (
                      <Fab variantColor={variant} color="info" size={s} key={s}>
                        <Iconify width={24} icon="solar:letter-outline" />
                      </Fab>
                    ))}
                    {fabSizeList.map((s) => (
                      <Fab variantColor={variant} color="info" size={s} key={s} variant="extended">
                        <Iconify sx={{ mr: 1 }} width={24} icon="solar:letter-outline" />
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </Fab>
                    ))}
                  </Center>
                  <Center gap={2}>
                    <Fab variantColor={variant} disabled>
                      <Iconify width={24} icon="solar:letter-outline" />
                    </Fab>
                    <Fab variantColor={variant} disabled variant="extended">
                      <Iconify sx={{ mr: 1 }} width={24} icon="solar:letter-outline" />
                      Disabled
                    </Fab>
                  </Center>
                </Stack>
              </Border>
            ))}

            <Border>
              <BorderLabel textTransform="capitalize">With Animate</BorderLabel>
              <Center gap={2}>
                {fabSizeList.map((x) => (
                  <Tap component={Fab} variant="extended" variantColor="soft" color="info" size={x}>
                    <Iconify sx={{ mr: 1 }} icon="solar:letter-outline" />
                    {x.charAt(0).toUpperCase() + x.slice(1)}
                  </Tap>
                ))}
              </Center>
            </Border>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Button group" />
        <CardContent>
          <Grid container spacing={3} rowSpacing={3}>
            {groupType.map((x) => (
              <Grid key={x} size={{ xs: 12, sm: 6 }}>
                <Border>
                  <BorderLabel textTransform="capitalize">{x}</BorderLabel>
                  <Center>
                    <Stack spacing={2}>
                      {colors.map((color) => (
                        <ButtonGroup key={color} color={color} variant={x}>
                          {['One', 'Two', 'Three', 'Four'].map((i) => (
                            <Button key={i}>{i}</Button>
                          ))}
                        </ButtonGroup>
                      ))}
                      <ButtonGroup disabled variant={x}>
                        {['One', 'Two', 'Three', 'Four'].map((i) => (
                          <Button key={i}>{i}</Button>
                        ))}
                      </ButtonGroup>
                    </Stack>
                  </Center>
                </Border>
              </Grid>
            ))}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border height={1}>
                <BorderLabel textTransform="capitalize">sizes</BorderLabel>
                <Center gap={2}>
                  {fabSizeList.map((x) => (
                    <ButtonGroup key={x} size={x}>
                      {['One', 'Two', 'Three', 'Four'].map((i) => (
                        <Button key={i}>{i}</Button>
                      ))}
                    </ButtonGroup>
                  ))}
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel textTransform="capitalize">Orientation</BorderLabel>
                <Center gap={2}>
                  {variants.map((x) => (
                    <ButtonGroup orientation="vertical" key={x} variant={x}>
                      {['One', 'Two', 'Three', 'Four'].map((i) => (
                        <Button key={i}>{i}</Button>
                      ))}
                    </ButtonGroup>
                  ))}
                  <ButtonGroup orientation="vertical" disabled>
                    {['One', 'Two', 'Three', 'Four'].map((i) => (
                      <Button key={i}>{i}</Button>
                    ))}
                  </ButtonGroup>
                </Center>
              </Border>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Toggle button" />
        <CardContent>
          <Grid container spacing={3} rowSpacing={4}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Exclusive selection</BorderLabel>
                <Center py={3}>
                  <ToggleButtonGroup
                    value={alignment}
                    exclusive
                    onChange={handleAlignment}
                    aria-label="text alignment"
                  >
                    <ToggleButton value="left" aria-label="left aligned">
                      <Iconify icon="ic:round-format-align-left" />
                    </ToggleButton>
                    <ToggleButton value="center" aria-label="centered">
                      <Iconify icon="ic:round-format-align-center" />
                    </ToggleButton>
                    <ToggleButton value="right" aria-label="right aligned">
                      <Iconify icon="ic:round-format-align-right" />
                    </ToggleButton>
                    <ToggleButton value="justify" aria-label="justified" disabled>
                      <Iconify icon="ic:round-format-align-justify" />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Multiple selection</BorderLabel>
                <Center py={3}>
                  <ToggleButtonGroup
                    value={formats}
                    onChange={handleFormat}
                    aria-label="text formatting"
                  >
                    <ToggleButton value="bold" aria-label="bold">
                      <Iconify icon="ic:round-format-bold" />
                    </ToggleButton>
                    <ToggleButton value="italic" aria-label="italic">
                      <Iconify icon="ic:round-format-italic" />
                    </ToggleButton>
                    <ToggleButton value="underlined" aria-label="underlined">
                      <Iconify icon="ic:round-format-underlined" />
                    </ToggleButton>
                    <ToggleButton value="color" aria-label="color" disabled>
                      <Iconify icon="ic:baseline-format-color-fill" />
                      <Iconify icon="ic:baseline-arrow-drop-down" />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Sizes</BorderLabel>
                <Center py={3} sx={{ flexDirection: 'column', gap: 3 }}>
                  {fabSizeList.map((s) => (
                    <ToggleButtonGroup
                      value={alignment}
                      exclusive
                      onChange={handleAlignment}
                      aria-label="text alignment"
                      key={s}
                      size={s}
                    >
                      <ToggleButton value="left" aria-label="left aligned">
                        <Iconify icon="ic:round-format-align-left" />
                      </ToggleButton>
                      <ToggleButton value="center" aria-label="centered">
                        <Iconify icon="ic:round-format-align-center" />
                      </ToggleButton>
                      <ToggleButton value="right" aria-label="right aligned">
                        <Iconify icon="ic:round-format-align-right" />
                      </ToggleButton>
                      <ToggleButton value="justify" aria-label="justified" disabled>
                        <Iconify icon="ic:round-format-align-justify" />
                      </ToggleButton>
                    </ToggleButtonGroup>
                  ))}
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border height={1}>
                <BorderLabel>Disables</BorderLabel>
                <Center py={3} sx={{ flexDirection: 'column', gap: 3 }}>
                  <ToggleButtonGroup
                    value={alignment}
                    exclusive
                    onChange={handleAlignment}
                    aria-label="text alignment"
                    disabled
                  >
                    <ToggleButton value="left" aria-label="left aligned">
                      <Iconify icon="ic:round-format-align-left" />
                    </ToggleButton>
                    <ToggleButton value="center" aria-label="centered">
                      <Iconify icon="ic:round-format-align-center" />
                    </ToggleButton>
                    <ToggleButton value="right" aria-label="right aligned">
                      <Iconify icon="ic:round-format-align-right" />
                    </ToggleButton>
                    <ToggleButton value="justify" aria-label="justified" disabled>
                      <Iconify icon="ic:round-format-align-justify" />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border height={1}>
                <BorderLabel>Colors</BorderLabel>
                <Center py={3} sx={{ gap: 1 }}>
                  {fabColorList
                    .filter((x) => x !== 'default')
                    .map((c) => (
                      <ToggleButtonGroup
                        key={c}
                        value={alignment}
                        exclusive
                        onChange={handleAlignment}
                        aria-label="text alignment"
                        color={c}
                        size="small"
                      >
                        <ToggleButton value="left" aria-label="left aligned">
                          <Iconify icon="ic:round-format-align-left" />
                        </ToggleButton>
                        <ToggleButton value="center" aria-label="centered">
                          <Iconify icon="ic:round-format-align-center" />
                        </ToggleButton>
                        <ToggleButton value="right" aria-label="right aligned">
                          <Iconify icon="ic:round-format-align-right" />
                        </ToggleButton>
                      </ToggleButtonGroup>
                    ))}
                </Center>
              </Border>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Border height={1}>
                <BorderLabel>Vertical</BorderLabel>
                <Center py={3} sx={{ gap: 1 }}>
                  <ToggleButtonGroup
                    value={alignment}
                    exclusive
                    onChange={handleAlignment}
                    aria-label="text alignment"
                    size="small"
                    orientation="vertical"
                  >
                    <ToggleButton value="left" aria-label="left aligned">
                      <Iconify icon="ic:round-format-align-left" />
                    </ToggleButton>
                    <ToggleButton value="center" aria-label="centered">
                      <Iconify icon="ic:round-format-align-center" />
                    </ToggleButton>
                    <ToggleButton value="right" aria-label="right aligned">
                      <Iconify icon="ic:round-format-align-right" />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Center>
              </Border>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

const groupType = ['contained', 'outlined', 'text', 'soft'] as const;
