import * as React from 'react';

import Fab from '@mui/material/Fab';
import Menu from '@mui/material/Menu';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { Iconify } from 'src/components/iconify';
import { Border, Center } from 'src/components/utils';

export function MenuSection() {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card>
      <CardHeader title="Basic menu" />
      <CardContent>
        <Border>
          <Center gap={2}>
            <Button
              id={buttonId}
              aria-controls={open ? menuId : undefined}
              aria-haspopup="true"
              aria-expanded={open}
              onClick={handleClick}
            >
              Dashboard
            </Button>
            <Fab size="small" color="primary" variantColor="soft" onClick={handleClick}>
              <Iconify icon="eva:more-vertical-fill" />
            </Fab>
            <Menu
              id={menuId}
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  'aria-labelledby': buttonId,
                },
              }}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
          </Center>
        </Border>
      </CardContent>
    </Card>
  );
}
