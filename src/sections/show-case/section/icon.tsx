
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Tooltip from '@mui/material/Tooltip';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';

import { Iconify } from 'src/components/iconify';
import icons from 'src/components/iconify/icon-sets';

const IconKey = Object.keys(icons);
const IconGroup = [
  ...IconKey.reduce((pre, current) => {
    const key = current.split(':')[0];
    pre.add(key);
    return pre;
  }, new Set<string>()),
];

export function IconSection() {
  return (
    <>
      {IconGroup.map((gr) => (
        <Card key={gr}>
          <CardHeader sx={{ textTransform: 'capitalize' }} title={gr} />
          <CardContent>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, rowGap: 1 }}>
              {IconKey.filter((x) => x.startsWith(gr)).map((i) => (
                <Tooltip key={i} title={i}>
                  <IconButton
                    sx={{
                      height: 48,
                      width: 48,
                      borderRadius: 1,
                      bgcolor: 'background.default',
                      transition: 'all 300ms',
                      '&:hover': {
                        color: 'text.primary',
                      },
                    }}
                    onClick={() => window.navigator.clipboard.writeText(i)}
                  >
                    <Iconify icon={i as any} />
                  </IconButton>
                </Tooltip>
              ))}
            </Box>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
