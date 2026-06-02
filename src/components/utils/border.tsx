
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Border = styled(Box)(({ theme }) => ({
  minWidth: 0,
  width: '100%',
  position: 'relative',
  borderRadius: '12px',
  backgroundColor: 'rgba(var(--palette-grey-500Channel) / 4%)',
  boxShadow: '0 0 0 1px rgba(var(--palette-grey-500Channel) / 16%)',
  padding: theme.spacing(3),
}));

export const BorderLabel = styled(Box)(({ theme }) => ({
  top: '0px',
  left: '0px',
  zIndex: 1,
  position: 'absolute',
  display: 'inline-flex',
  marginLeft: 'calc(2.5 * var(--spacing))',
  padding: 'calc(0.25 * var(--spacing)) var(--spacing)',
  color: 'var(--palette-text-primary)',
  borderRadius: '16px',
  backgroundColor: theme.vars.palette.common.white,
  transform: 'translateY(-50%)',
  fontSize: '0.75rem',
  fontWeight: 600,
  border: '1px solid rgba(var(--palette-grey-500Channel) / 24%)',
  [theme.getColorSchemeSelector('dark')]: {
    backgroundColor: theme.vars.palette.background.neutral,
  },
}));
