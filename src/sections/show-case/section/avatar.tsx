import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import AvatarGroup from '@mui/material/AvatarGroup';

import { Border } from 'src/components/utils';
import { Iconify } from 'src/components/iconify';
import { Center } from 'src/components/utils/center';

import { list_color_for_avatar } from '../constant';

export function AvatarSection() {
  return (
    <>
      <Card>
        <CardHeader title="Image" />
        <CardContent>
          <Border>
            <Center>
              <Stack direction="row" spacing={2}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Avatar key={index} src={`/assets/images/avatar/avatar-${index + 1}.webp`} />
                ))}
              </Stack>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Icon" />
        <CardContent>
          <Border>
            <Center>
              <Stack direction="row" spacing={2}>
                {list_color_for_avatar.map((color) => (
                  <Avatar key={color} color={color}>
                    <Iconify icon="solar:add-folder-outline" />
                  </Avatar>
                ))}
              </Stack>
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Letter" />
        <CardContent>
          <Border>
            <Center sx={{ flexWrap: 'wrap', gap: 2 }}>
              {Array.from({ length: 26 }).map((_, index) => (
                <Avatar key={index} color={list_color_for_avatar[index % 8]}>
                  {String.fromCharCode(65 + index)}
                </Avatar>
              ))}
              {['1', '@', '#'].map((item) => (
                <Avatar key={item}>{item}</Avatar>
              ))}
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Variant" />
        <CardContent>
          <Border>
            <Center sx={{ flexWrap: 'wrap', gap: 2 }}>
              {(['circular', 'rounded', 'square'] as const).map((item) => (
                <Avatar key={item} variant={item} color="primary">
                  <Iconify icon="solar:add-folder-outline" />
                </Avatar>
              ))}
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Grouped" />
        <CardContent>
          <Border>
            <Center sx={{ flexWrap: 'wrap', gap: 2 }}>
              <Stack spacing={3} alignItems="center">
                {[24, 32, 40, 48, 56].map((x) => (
                  <AvatarGroup
                    key={x}
                    max={4}
                    sx={{
                      '&>*': {
                        width: x,
                        height: x,
                        fontSize: Math.min(x * 0.5, 14),
                      },
                    }}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Avatar key={index} src={`/assets/images/avatar/avatar-${index + 1}.webp`} />
                    ))}
                  </AvatarGroup>
                ))}
                <AvatarGroup compact>
                  {Array.from({ length: 2 }).map((_, index) => (
                    <Avatar key={index} src={`/assets/images/avatar/avatar-${index + 5}.webp`} />
                  ))}
                </AvatarGroup>
              </Stack>
            </Center>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
