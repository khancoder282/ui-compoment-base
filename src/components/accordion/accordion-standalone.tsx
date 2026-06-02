import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import { accordionClasses } from '@mui/material/Accordion';

export function AccordionStandalone(props: BoxProps) {
  return (
    <Box
      {...props}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        [`& .${accordionClasses.root}`]: {
          '& .MuiAccordionSummary-content': {
            my: 2.5
          },
          borderRadius: 2,
          backgroundColor: (theme) => theme.alpha(theme.palette.grey['500Channel'], 0.16),
        },
        [`& .${accordionClasses.root}.Mui-expanded`]: {
          margin: 0,
          boxShadow: 'none',
        },
        [`& .${accordionClasses.root}::before`]: {
          all: 'unset',
        },
        ...props.sx,
      }}
    />
  );
}
