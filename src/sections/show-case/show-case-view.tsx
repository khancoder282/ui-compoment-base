import type { SxProps } from '@mui/material/styles';

import { Link, useSearchParams } from 'react-router';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/system/Container';
import Typography from '@mui/material/Typography';

import { PageNotFoundIllustration } from 'src/asset/illustrations/page-not-found';

import * as Sections from './section';
import { camelToText } from './constant';

function NotFound() {
  return (
    <Box p={5} textAlign="center">
      <PageNotFoundIllustration />
      <Typography variant="h4" mt={5}>
        Not found component
      </Typography>
    </Box>
  );
}

const Foundation = ['ColorSection', 'IconSection', 'TypographySection', 'ShadowSection'];

const Sectionkeys = Object.keys(Sections);

export default function ShowCaseView() {
  const [search] = useSearchParams();
  const section = search.get('section') ?? 'Typography';
  const SectionComponent = Sections[section as keyof typeof Sections] ?? NotFound;
  return (
    <Stack direction="row" py={10}>
      <Stack
        p={3}
        pr={0}
        sx={{
          position: 'sticky',
          top: (theme) => theme.spacing(3),
          height: 'fit-content',
          minWidth: 200,
        }}
      >
        <Typography variant="subtitle2" textTransform="uppercase">
          Foundation
        </Typography>

        <MenuListSection
          section={section}
          listKey={Sectionkeys.filter((x) => Foundation.includes(x))}
        />

        <Typography variant="subtitle2" textTransform="uppercase">
          Component
        </Typography>

        <MenuListSection
          section={section}
          listKey={Sectionkeys.filter((x) => !Foundation.includes(x))}
        />
      </Stack>
      <Container maxWidth="lg">
        <Box p={3}>
          <Stack
            spacing={3}
            p={3}
            borderRadius={3}
            bgcolor="background.neutral"
            boxShadow={(theme) => theme.vars.shadows[1]}
          >
            <SectionComponent />
          </Stack>
        </Box>
      </Container>
    </Stack>
  );
}

function MenuListSection({
  listKey,
  sx,
  section,
}: {
  listKey: string[];
  sx?: SxProps;
  section: string;
}) {
  return (
    <Box
      component="ul"
      sx={{
        position: 'relative',
        my: 2,
        '&::before': {
          content: "''",
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '1px',
          bgcolor: 'divider',
        },
        ...sx,
      }}
    >
      {listKey.map((key) => (
        <Box
          component="li"
          key={key}
          sx={{
            '& + li': {
              mt: 1,
            },
            position: 'relative',
            pl: 2,
            color: 'text.secondary',
            fontSize: '0.8125rem',
            '&:hover': {
              color: 'text.primary',
            },
            '& a': {
              color: 'inherit',
              textDecoration: 'none',
              textTransform: 'capitalize',
            },
            ...(key === section && {
              color: 'text.primary',
              fontWeight: 'fontWeightBold',
              '&::before': {
                top: '50%',
                width: 0,
                content: '""',
                height: 0,
                position: 'absolute',
                borderStyle: 'solid',
                transform: 'translate(-50%, -50%)',
                left: 4,
                borderWidth: '6px 0 6px 6px',
                borderColor: 'transparent transparent transparent var(--palette-text-primary)',
                zIndex: 9,
              },
            }),
          }}
        >
          <Link to={{ search: `?section=${key}` }}>{camelToText(key.replace('Section', ''))}</Link>
        </Box>
      ))}
    </Box>
  );
}
