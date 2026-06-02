import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import { accordionClasses } from '@mui/material/Accordion';

export function AccordionWrapper(props: BoxProps) {
  return (
    <Box
      {...props}
      sx={{
        transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'var(--palette-divider)',
        [`& .${accordionClasses.root}.Mui-expanded`]: {
          margin: 0,
          background: 'none',
          boxShadow: 'none',
        },
        [`& .${accordionClasses.root}.Mui-expanded::before`]: {
          opacity: 1,
        },
        ...props.sx,
      }}
    />
  );
}
