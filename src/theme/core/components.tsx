import type { Theme, CSSObject, Components } from '@mui/material/styles';

import { varAlpha } from 'minimal-shared/utils';

import '@mui/material/Badge';
import '@mui/material/Button';
import '@mui/material/TextField';
import '@mui/material/AvatarGroup';
import Box from '@mui/material/Box';
import SvgIcon from '@mui/material/SvgIcon';
import { listClasses } from '@mui/material/List';
import { paperClasses } from '@mui/material/Paper';
import { menuItemClasses } from '@mui/material/MenuItem';
import { formLabelClasses } from '@mui/material/FormLabel';
import { autocompleteClasses } from '@mui/material/Autocomplete';

import { Iconify } from 'src/components/iconify';

declare module '@mui/material/TextField' {
  interface TextFieldPropsColorOverrides {
    inherit: true;
  }
}

declare module '@mui/material/AvatarGroup' {
  interface AvatarGroupOwnProps {
    compact?: boolean;
  }
}

declare module '@mui/material/ButtonGroup' {
  interface ButtonGroupPropsColorOverrides {
    black: true;
    white: true;
  }
  interface ButtonGroupPropsVariantOverrides {
    soft: true;
  }
}

declare module '@mui/material/ToggleButtonGroup' {
  interface ToggleButtonGroupPropsColorOverrides {
    inherit: true;
  }
}

declare module '@mui/material/Badge' {
  interface BadgeOwnProps {
    status?: 'always' | 'online' | 'busy' | 'offline' | 'invisible';
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    black: true;
    white: true;
  }
  interface ButtonPropsSizeOverrides {
    xLarge: true;
  }
  interface ButtonPropsVariantOverrides {
    soft: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    black: true;
    white: true;
  }
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

declare module '@mui/material/Fab' {
  interface FabOwnProps {
    variantColor?: 'default' | 'outline' | 'soft';
  }
}

const backgroundImageBlur: CSSObject = {
  backgroundSize: '50%, 50%',
  backgroundRepeat: 'no-repeat',
  backdropFilter: 'blur(20px)',
  backgroundPosition: 'right top, left bottom',
  backgroundImage:
    'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3BhaW50MF9yYWRpYWxfNDQ2NF81NTMzOCkiIGZpbGwtb3BhY2l0eT0iMC4xIi8+CjxkZWZzPgo8cmFkaWFsR3JhZGllbnQgaWQ9InBhaW50MF9yYWRpYWxfNDQ2NF81NTMzOCIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgxMjAgMS44MTgxMmUtMDUpIHJvdGF0ZSgtNDUpIHNjYWxlKDEyMy4yNSkiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMDBCOEQ5Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwQjhEOSIgc3RvcC1vcGFjaXR5PSIwIi8+CjwvcmFkaWFsR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+Cg=="), url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3BhaW50MF9yYWRpYWxfNDQ2NF81NTMzNykiIGZpbGwtb3BhY2l0eT0iMC4xIi8+CjxkZWZzPgo8cmFkaWFsR3JhZGllbnQgaWQ9InBhaW50MF9yYWRpYWxfNDQ2NF81NTMzNyIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDEyMCkgcm90YXRlKDEzNSkgc2NhbGUoMTIzLjI1KSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGRjU2MzAiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRkY1NjMwIiBzdG9wLW9wYWNpdHk9IjAiLz4KPC9yYWRpYWxHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K")',
};

// ----------------------------------------------------------------------

const MuiBackdrop: Components<Theme>['MuiBackdrop'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      backgroundColor: varAlpha(theme.vars.palette.grey['900Channel'], 0.8),
    }),
    invisible: {
      background: 'transparent',
    },
  },
};

const MuiButton: Components<Theme>['MuiButton'] = {
  defaultProps: {
    disableElevation: true,
    color: 'inherit',
  },
  styleOverrides: {
    text: ({ theme, ownerState: { color } }) => ({
      ...(color === 'black' && {
        color: theme.vars.palette.common.black,
        '&:hover': {
          color: varAlpha(theme.vars.palette.common.blackChannel, 0.8),
        },
      }),
      ...(color === 'white' && {
        color: theme.vars.palette.common.white,
        '&:hover': {
          color: varAlpha(theme.vars.palette.common.whiteChannel, 0.8),
        },
      }),
    }),
    root: ({ theme, ownerState: { size, variant, color = 'inherit', disabled, loading } }) => ({
      ...(size === 'xLarge' && {
        padding: theme.spacing(1.5, 3),
        minHeight: 56,
      }),
      ...(variant === 'soft' &&
        !loading &&
        !disabled &&
        (color in theme.vars.palette
          ? {
              backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.16),
              color: theme.vars.palette[color as ColorType].main,
              [theme.getColorSchemeSelector('dark')]: {
                color: theme.vars.palette[color as ColorType].light,
              },
              '&:hover': {
                backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.32),
              },
            }
          : {
              ...(color === 'black' && {
                color: theme.vars.palette.common.black,
                backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.08),
                '&:hover': {
                  backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.16),
                },
              }),
              ...(color === 'white' && {
                color: theme.vars.palette.common.white,
                backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
                '&:hover': {
                  backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.16),
                },
              }),
              ...(color === 'inherit' && {
                color: theme.vars.palette.common.black,
                backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.08),
                '&:hover': {
                  backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.16),
                },
                [theme.getColorSchemeSelector('dark')]: {
                  color: theme.vars.palette.common.white,
                  backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
                  '&:hover': {
                    backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.16),
                  },
                },
              }),
            })),
      ...((disabled || loading) &&
        variant === 'soft' && {
          color: theme.vars.palette.action.disabled,
          backgroundColor: theme.vars.palette.action.disabledBackground,
        }),
    }),

    contained: ({ theme, ownerState: { color = 'inherit' } }) => ({
      ...(color in theme.vars.customShadows && {
        '&:hover': {
          boxShadow: theme.vars.customShadows[color as keyof typeof theme.vars.customShadows],
        },
      }),
      ...(color === 'white' && {
        backgroundColor: theme.vars.palette.common.white,
        color: theme.vars.palette.grey[800],
        '&:hover': {
          backgroundColor: theme.vars.palette.grey[400],
          boxShadow: theme.vars.customShadows.z8,
        },
      }),
      ...(color === 'black' && {
        color: theme.vars.palette.common.white,
        backgroundColor: theme.vars.palette.grey[900],
        '&:hover': {
          backgroundColor: theme.vars.palette.grey[800],
          boxShadow: theme.vars.customShadows.z8,
        },
      }),
      ...((color === 'inherit' || !color) && {
        color: theme.vars.palette.common.white,
        backgroundColor: theme.vars.palette.grey[800],
        '&:hover': {
          backgroundColor: theme.vars.palette.grey[700],
          boxShadow: theme.vars.customShadows.z8,
        },
        [theme.getColorSchemeSelector('dark')]: {
          backgroundColor: theme.vars.palette.common.white,
          color: theme.vars.palette.grey[800],
          '&:hover': {
            backgroundColor: theme.vars.palette.grey[400],
          },
        },
      }),
    }),
    outlined: ({ theme, ownerState: { color } }) => ({
      ...((color === 'inherit' || !color) && {
        border: `1px solid ${theme.vars.palette.divider}`,
        '&:hover': {
          borderColor: theme.vars.palette.text.primary,
        },
      }),
      ...(color === 'white' && {
        borderColor: theme.vars.palette.grey[600],
        color: theme.vars.palette.common.white,
        '&:hover': {
          borderColor: theme.vars.palette.common.white,
          background: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
        },
      }),
      ...(color === 'black' && {
        borderColor: theme.vars.palette.grey[800],
        color: theme.vars.palette.common.black,
        '&:hover': {
          borderColor: theme.vars.palette.common.black,
          background: varAlpha(theme.vars.palette.common.blackChannel, 0.08),
        },
      }),
    }),
    sizeLarge: {
      minHeight: 48,
    },
  },
};

const MuiCard: Components<Theme>['MuiCard'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      zIndex: 0,
      position: 'relative',
      boxShadow: theme.vars.customShadows.card,
      borderRadius: Number(theme.shape.borderRadius) * 2,
    }),
  },
};

const MuiCardHeader: Components<Theme>['MuiCardHeader'] = {
  defaultProps: {
    titleTypographyProps: { variant: 'h6' },
    subheaderTypographyProps: { variant: 'body2' },
  },
  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(3, 3, 0),
    }),
  },
};

const MuiCardContent: Components<Theme>['MuiCardContent'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(3),
    }),
  },
};

const MuiOutlinedInput: Components<Theme>['MuiOutlinedInput'] = {
  styleOverrides: {
    root: ({ ownerState: { color } }) => ({
      '&.Mui-focused fieldset': {
        borderColor: color,
      },
    }),
    notchedOutline: ({ theme }) => ({
      borderColor: varAlpha(theme.vars.palette.grey['500Channel'], 0.2),
    }),
  },
};

const MuiFilledInput: Components<Theme>['MuiFilledInput'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: theme.spacing(1),
      '&::before, &::after': {
        all: 'unset',
      },
    }),
  },
};

const MuiInput: Components<Theme>['MuiInput'] = {
  styleOverrides: {
    root: ({ theme, ownerState: { color } }) => ({
      '&:before': {
        borderBottom: `1px solid ${theme.vars.palette.divider}`,
      },
      '&:after': {
        borderColor: color,
        borderBottom: `2px solid`,
        transform: 'scaleX(0)',
        transition: theme.transitions.create('transform', {
          duration: theme.transitions.duration.short,
          easing: 'cubic-bezier(0, 0, 0.2, 1)',
        }),
      },
      '&.Mui-focused:after': {
        transform: 'scaleX(1)',
      },
    }),
  },
};

const MuiPaper: Components<Theme>['MuiPaper'] = {
  defaultProps: { elevation: 0 },
  styleOverrides: {
    root: { backgroundImage: 'none' },
    outlined: ({ theme }) => ({
      borderColor: varAlpha(theme.vars.palette.grey['500Channel'], 0.16),
    }),
  },
};

const MuiTableCell: Components<Theme>['MuiTableCell'] = {
  styleOverrides: {
    head: ({ theme }) => ({
      fontSize: theme.typography.pxToRem(14),
      color: theme.vars.palette.text.secondary,
      fontWeight: theme.typography.fontWeightSemiBold,
      backgroundColor: theme.vars.palette.background.neutral,
    }),
  },
};

const MuiMenuItem: Components<Theme>['MuiMenuItem'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      ...theme.typography.body2,
    }),
  },
};

const MuiLink: Components<Theme>['MuiLink'] = {
  defaultProps: { underline: 'hover' },
};

const MuiFormControlLabel: Components<Theme>['MuiFormControlLabel'] = {
  styleOverrides: {
    label: ({ theme }) => ({
      ...theme.typography.body2,
    }),
  },
};

const MuiCheckbox: Components<Theme>['MuiCheckbox'] = {
  defaultProps: {
    size: 'medium',
    icon: (
      <SvgIcon>
        <path d="M17.9 2.318A5 5 0 0 1 22.895 7.1l.005.217v10a5 5 0 0 1-4.783 4.995l-.217.005h-10a5 5 0 0 1-4.995-4.783l-.005-.217v-10a5 5 0 0 1 4.783-4.996l.217-.004h10Zm-.5 1.5h-9a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4Z" />
      </SvgIcon>
    ),
    checkedIcon: (
      <SvgIcon>
        <path d="M17 2a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm-1.625 7.255-4.13 4.13-1.75-1.75a.881.881 0 0 0-1.24 0c-.34.34-.34.89 0 1.24l2.38 2.37c.17.17.39.25.61.25.23 0 .45-.08.62-.25l4.75-4.75c.34-.34.34-.89 0-1.24a.881.881 0 0 0-1.24 0Z" />
      </SvgIcon>
    ),
    indeterminateIcon: (
      <SvgIcon>
        <path d="M17,2 C19.7614,2 22,4.23858 22,7 L22,7 L22,17 C22,19.7614 19.7614,22 17,22 L17,22 L7,22 C4.23858,22 2,19.7614 2,17 L2,17 L2,7 C2,4.23858 4.23858,2 7,2 L7,2 Z M15,11 L9,11 C8.44772,11 8,11.4477 8,12 C8,12.5523 8.44772,13 9,13 L15,13 C15.5523,13 16,12.5523 16,12 C16,11.4477 15.5523,11 15,11 Z" />
      </SvgIcon>
    ),
  },
};

const MuiRadio: Components<Theme>['MuiRadio'] = {
  defaultProps: {
    size: 'small',
    icon: (
      <SvgIcon>
        <path
          d="M12 2C13.9778 2 15.9112 2.58649 17.5557 3.6853C19.2002 4.78412 20.4819 6.3459 21.2388 8.17317C21.9957 10.0004 22.1937 12.0111 21.8079 13.9509C21.422 15.8907 20.4696 17.6725 19.0711 19.0711C17.6725 20.4696 15.8907 21.422 13.9509 21.8079C12.0111 22.1937 10.0004 21.9957 8.17317 21.2388C6.3459 20.4819 4.78412 19.2002 3.6853 17.5557C2.58649 15.9112 2 13.9778 2 12C2 6.477 6.477 2 12 2ZM12 3.5C9.74566 3.5 7.58365 4.39553 5.98959 5.98959C4.39553 7.58365 3.5 9.74566 3.5 12C3.5 14.2543 4.39553 16.4163 5.98959 18.0104C7.58365 19.6045 9.74566 20.5 12 20.5C14.2543 20.5 16.4163 19.6045 18.0104 18.0104C19.6045 16.4163 20.5 14.2543 20.5 12C20.5 9.74566 19.6045 7.58365 18.0104 5.98959C16.4163 4.39553 14.2543 3.5 12 3.5Z"
          fill="currentColor"
        />
      </SvgIcon>
    ),
    checkedIcon: (
      <SvgIcon>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM12 8C10.9391 8 9.92172 8.42143 9.17157 9.17157C8.42143 9.92172 8 10.9391 8 12C8 13.0609 8.42143 14.0783 9.17157 14.8284C9.92172 15.5786 10.9391 16 12 16C13.0609 16 14.0783 15.5786 14.8284 14.8284C15.5786 14.0783 16 13.0609 16 12C16 10.9391 15.5786 9.92172 14.8284 9.17157C14.0783 8.42143 13.0609 8 12 8Z"
          fill="currentColor"
        />
      </SvgIcon>
    ),
  },
};

const MuiAccordion: Components<Theme>['MuiAccordion'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: theme.spacing(1),
      background: 'none',
      '&.Mui-expanded': {
        boxShadow: theme.vars.customShadows.z8,
        background: theme.vars.palette.background.paper,
      },
      '& .MuiAccordionDetails-root': {
        fontWeight: 400,
        fontSize: '0.875rem',
        color: theme.vars.palette.text.secondary,
      },
    }),
  },
};

const MuiAccordionSummary: Components<Theme>['MuiAccordionSummary'] = {
  defaultProps: {
    expandIcon: (
      <Box component="span" sx={{ color: 'text.primary' }} className="accordion__icon__container">
        <SvgIcon className="accordion__icon__plus" viewBox="0 0 24 24">
          <g fill="none">
            <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q-.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
            <path
              fill="currentColor"
              d="M11 20a1 1 0 1 0 2 0v-7h7a1 1 0 1 0 0-2h-7V4a1 1 0 1 0-2 0v7H4a1 1 0 1 0 0 2h7z"
            />
          </g>
        </SvgIcon>
        <SvgIcon className="accordion__icon__minus" viewBox="0 0 24 24">
          <g fill="none" fillRule="evenodd">
            <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q-.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
            <path fill="currentColor" d="M3 12a1 1 0 0 1 1-1h16a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1" />
          </g>
        </SvgIcon>
      </Box>
    ),
  },
  styleOverrides: {
    root: ({ ownerState: { expandIcon } }) => {
      const transition = '150ms cubic-bezier(0.4, 0, 1, 1)';
      const isHandle = (expandIcon as any)?.props.className === 'accordion__icon__container';

      return {
        '& .MuiAccordionSummary-content': { margin: 0 },

        ...(isHandle && {
          '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'none' },

          '& [class*="accordion__icon__"]': {
            width: '18px',
            height: '18px',
            position: 'absolute',
            transition: `transform ${transition}, opacity ${transition}`,
          },

          '& .accordion__icon__plus': { transform: 'scale(1)', opacity: 1 },
          '& .accordion__icon__minus': { transform: 'scale(0.4)', opacity: 0 },

          '& .Mui-expanded': {
            '& .accordion__icon__plus': { transform: 'scale(0.4)', opacity: 0 },
            '& .accordion__icon__minus': { transform: 'scale(1)', opacity: 1 },
          },

          '& .accordion__icon__container': {
            display: 'flex',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center',
            width: '24px',
            height: '24px',
          },

          '& svg': {
            fontSize: '1.5rem',
            fill: 'currentColor',
            transition: 'fill 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          },
        }),
      };
    },
  },
};

type ColorType = 'info' | 'success' | 'warning' | 'error';
const createStandardColor =
  (type: ColorType) =>
  ({ theme }: { theme: Theme }) => ({
    color: theme.vars.palette[type].darker,
    backgroundColor: theme.vars.palette[type].lighter,
    [theme.getColorSchemeSelector('dark')]: {
      backgroundColor: theme.vars.palette[type].darker,
      color: theme.vars.palette[type].lighter,
    },
  });

const createFilledColor =
  (type: ColorType) =>
  ({ theme }: { theme: Theme }): CSSObject => ({
    backgroundColor: theme.vars.palette.Alert[`${type}FilledBg`],
    color: theme.palette[type].contrastText,
  });

const createOutlineColor =
  (type: ColorType) =>
  ({ theme }: { theme: Theme }): CSSObject => ({
    color: theme.vars.palette[type].darker,
    backgroundColor: theme.alpha(theme.vars.palette[type].main, 0.08),
    borderColor: theme.alpha(theme.vars.palette[type].main, 0.16),
    [theme.getColorSchemeSelector('dark')]: {
      color: theme.vars.palette[type].lighter,
    },
  });

const MuiAlert: Components<Theme>['MuiAlert'] = {
  defaultProps: {
    iconMapping: {
      info: <Iconify width={24} icon="solar:info-circle-bold" />,
      success: <Iconify width={24} icon="solar:check-circle-bold" />,
      warning: <Iconify width={24} icon="solar:danger-triangle-bold" />,
      error: <Iconify width={24} icon="solar:danger-bold" />,
    },
  },
  styleOverrides: {
    standardInfo: createStandardColor('info'),
    standardSuccess: createStandardColor('success'),
    standardWarning: createStandardColor('warning'),
    standardError: createStandardColor('error'),
    filledInfo: createFilledColor('info'),
    filledSuccess: createFilledColor('success'),
    filledWarning: createFilledColor('warning'),
    filledError: createFilledColor('error'),
    outlinedInfo: createOutlineColor('info'),
    outlinedSuccess: createOutlineColor('success'),
    outlinedWarning: createOutlineColor('warning'),
    outlinedError: createOutlineColor('error'),
  },
};

const MuiTextField: Components<Theme>['MuiTextField'] = {
  defaultProps: {
    color: 'inherit',
    slotProps: {
      select: {
        IconComponent: (props) => <Iconify icon="eva:arrow-ios-downward-fill" {...props} />,
      },
    },
  },
};

const MuiFormLabel: Components<Theme>['MuiFormLabel'] = {
  styleOverrides: {
    root: ({ theme, ownerState }) => ({
      color: 'text.secondary',
      [`&.${formLabelClasses.focused}`]: {
        fontWeight: 600,
        color: ownerState.color,
      },
    }),
  },
};

const MuiAutocomplete: Components<Theme>['MuiAutocomplete'] = {
  defaultProps: {
    popupIcon: <Iconify icon="eva:arrow-ios-downward-fill" width={20} />,
    slotProps: {
      clearIndicator: {
        children: <Iconify icon="carbon:close" width={20} />,
      },
      chip: {
        deleteIcon: <Iconify icon="solar:close-circle-bold" width="1rem" />,
      },
    },
  },
  styleOverrides: {
    paper: ({ theme }) => ({
      ...backgroundImageBlur,
      [`& .${autocompleteClasses.listbox}`]: {
        padding: theme.spacing(1),
      },
      [`& .${autocompleteClasses.option}`]: {
        padding: theme.spacing(0.75, 1),
        borderRadius: theme.spacing(0.75),
        '&:not(:last-of-type)': {
          marginBottom: theme.spacing(0.5),
        },
        '&[aria-selected="true"]': {
          background: `${theme.vars.palette.action.selected} !important`,
          '&.Mui-focused': {
            background: `${theme.vars.palette.action.focus} !important`,
          },
        },
      },
    }),
    tag: ({ theme }) => ({
      height: 24,
      borderRadius: theme.spacing(1),
      '& span': {
        padding: theme.spacing(0, 1),
      },
    }),
  },
};

const MuiPopper: Components<Theme>['MuiPopper'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      [`& .${paperClasses.root}`]: {
        ...backgroundImageBlur,
        borderRadius: theme.spacing(1.25),
        [`& .${listClasses.root}`]: {
          padding: theme.spacing(1, 0),
        },
        [`& .${menuItemClasses.root}`]: {
          padding: theme.spacing(0.75, 1),
          border: theme.spacing(0.75),
          '&:not(:last-of-type)': {
            marginBottom: theme.spacing(0.5),
          },
        },
      },
    }),
  },
};

const MuiAvatar: Components<Theme>['MuiAvatar'] = {
  styleOverrides: {
    root: ({ ownerState, theme }) => {
      if (!ownerState.color || ownerState.color === 'default')
        return {
          [theme.getColorSchemeSelector('dark')]: {
            '--palette-Avatar-defaultBg': theme.vars.palette.grey[700],
            color: theme.vars.palette.action.active,
          },
        };
      if (ownerState.color === 'inherit') {
        return {
          backgroundColor: theme.vars.palette.grey[800],
          color: theme.vars.palette.common.white,
          [theme.getColorSchemeSelector('dark')]: {
            color: theme.vars.palette.grey[800],
            backgroundColor: theme.vars.palette.common.white,
          },
        };
      }

      if (ownerState.color && ownerState.color in theme.vars.palette) {
        const color = ownerState.color as ColorType;
        return {
          backgroundColor: theme.vars.palette[color].main,
          color: theme.vars.palette[color].contrastText,
        };
      }

      try {
        return {
          backgroundColor: ownerState.color,
          color: theme.palette.getContrastText(ownerState.color),
        };
      } catch (error) {
        console.warn(error);
        return {};
      }
    },
  },
};

const MuiAvatarGroup: Components<Theme>['MuiAvatarGroup'] = {
  styleOverrides: {
    root: ({ ownerState: { compact } }) => ({
      ...(compact === true && {
        width: 48,
        height: 48,
        position: 'relative',
        '& .MuiAvatar-root': {
          margin: '0px',
          width: '28px',
          height: '28px',
          position: 'absolute',
        },
        '& .MuiAvatar-root:first-of-type': {
          left: 0,
          bottom: 0,
          zIndex: 9,
        },
        '& .MuiAvatar-root:last-of-type': {
          top: 0,
          right: 0,
        },
      }),
    }),
  },
};

const MuiFab: Components<Theme>['MuiFab'] = {
  defaultProps: {
    size: 'medium',
    color: 'default',
    variantColor: 'default',
  },
  styleOverrides: {
    root: ({ theme, ownerState: { color = 'default', variantColor = 'default', disabled } }) => ({
      ...(color === 'default' && {
        color: theme.vars.palette.grey[800],
        backgroundColor: theme.vars.palette.grey[300],
        boxShadow: theme.customShadows.z8,
      }),
      ...(color === 'inherit' && {
        color: theme.vars.palette.common.white,
        backgroundColor: theme.vars.palette.grey[800],
        boxShadow: theme.customShadows.z8,
        [theme.getColorSchemeSelector('dark')]: {
          backgroundColor: theme.vars.palette.common.white,
          color: theme.vars.palette.grey[800],
        },
      }),
      ...(color &&
        color in theme.vars.palette && {
          boxShadow: theme.customShadows[color as ColorType],
        }),

      ...(variantColor === 'soft' &&
        !disabled &&
        (color in theme.vars.palette
          ? {
              backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.16),
              color: theme.vars.palette[color as ColorType].main,
              [theme.getColorSchemeSelector('dark')]: {
                color: theme.vars.palette[color as ColorType].light,
              },
              '&:hover': {
                backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.32),
              },
              boxShadow: 'none',
            }
          : {
              ...(color === 'inherit' && {
                color: theme.vars.palette.common.black,
                backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.08),
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.16),
                },
                [theme.getColorSchemeSelector('dark')]: {
                  color: theme.vars.palette.common.white,
                  backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
                  '&:hover': {
                    backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.16),
                  },
                },
              }),
            })),
    }),
  },
};

const MuiBadge: Components<Theme>['MuiBadge'] = {
  styleOverrides: {
    badge: ({ theme, ownerState: { color, status } }) => ({
      ...((!color || color === 'default') && {
        color: theme.vars.palette.grey['800'],
        backgroundColor: theme.vars.palette.grey['300'],
      }),
      ...(status && {
        top: 'inherit',
        left: 'inherit',
        bottom: '14%',
        right: '14%',
        width: 10,
        height: 10,
        borderRadius: 5,
        transform: 'scale(1) translate(50%, 50%)',
        '&::before, &::after': {
          content: '""',
          borderRadius: '1px',
          backgroundColor: theme.vars.palette.common.white,
        },
      }),
      ...(status === 'always' && {
        backgroundColor: theme.vars.palette.warning.main,
        '&::before': {
          width: 2,
          height: 4,
          transform: 'translate(1px, -1px)',
        },
        '&::after': {
          width: 2,
          height: 4,
          transform: 'translate(0px, 1px) rotate(125deg)',
        },
      }),
      ...(status === 'online' && {
        backgroundColor: theme.vars.palette.success.main,
      }),
      ...(status === 'busy' && {
        backgroundColor: theme.vars.palette.error.main,
        '&::before': {
          width: 6,
          height: 2,
        },
      }),
      ...(status === 'offline' && {
        backgroundColor: theme.vars.palette.text.disabled,
        '&::before': {
          width: 6,
          height: 6,
          borderRadius: '50%',
        },
      }),
      ...(status === 'invisible' && {
        display: 'none',
      }),
    }),
  },
};

const MuiButtonGroup: Components<Theme>['MuiButtonGroup'] = {
  defaultProps: {
    variant: 'contained',
    color: 'inherit',
  },
  styleOverrides: {
    grouped: ({ theme, ownerState: { color, disabled, variant } }) => ({
      ...(color &&
        color in theme.vars.palette && {
          borderColor: varAlpha(theme.vars.palette[color as ColorType].darkChannel, 0.48),
          transition: 'all 0.2s ease-in-out',
          ...(variant === 'outlined' && {
            '&:hover': {
              borderColor: theme.vars.palette[color as ColorType].main,
              boxShadow: 'currentcolor 0px 0px 0px 0.75px;',
            },
          }),
        }),
      ...(color === 'inherit' &&
        variant === 'outlined' && {
          borderColor: theme.vars.palette.divider,
          '&:hover': {
            borderColor: 'currentcolor',
            boxShadow: 'currentcolor 0px 0px 0px 0.75px;',
          },
        }),
      ...(variant === 'outlined' &&
        color === 'black' && {
          '&:hover': {
            backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.08),
            boxShadow: 'currentcolor 0px 0px 0px 0.75px;',
          },
        }),
      ...(variant === 'outlined' &&
        color === 'white' && {
          borderColor: theme.vars.palette.grey[500],
          '&:hover': {
            borderColor: 'currentColor',
            backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
            boxShadow: 'currentcolor 0px 0px 0px 0.75px;',
          },
        }),

      ...(variant === 'text' && {
        ...(color === 'white' && {
          '&:hover': {
            backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
          },
        }),
        ...(color === 'black' && {
          '&:hover': {
            backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
          },
        }),
      }),

      ...(color === 'black' && {
        borderColor: theme.vars.palette.divider,
        ...(variant === 'outlined' && {
          borderColor: theme.vars.palette.common.black,
          color: theme.vars.palette.common.black,
        }),
      }),
      ...(disabled && {
        borderColor: `${theme.vars.palette.action.disabledBackground} !important`,
      }),
    }),
  },
};

const MuiToggleButtonGroup: Components<Theme>['MuiToggleButtonGroup'] = {
  defaultProps: {
    color: 'inherit',
  },
  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(0.5),
      border: '1px solid',
      borderColor: theme.vars.palette.divider,
      gap: theme.spacing(0.5),
    }),
    grouped: ({ theme, ownerState: { color } }) => ({
      border: 'none !important',
      borderRadius: theme.spacing(1),
      margin: 0,
      '&.Mui-selected': {
        ...(color === 'inherit' && {
          color: theme.vars.palette.text.primary,
          backgroundColor: varAlpha(theme.vars.palette.text.primaryChannel, 0.08),
        }),
      },
    }),
  },
};

const MuiChip: Components<Theme>['MuiChip'] = {
  defaultProps: {
    deleteIcon: <Iconify icon="solar:close-circle-bold" />,
  },
  styleOverrides: {
    root: ({ theme, ownerState: { color, variant } }) => ({
      fontWeight: 500,
      ...(color === 'black' && {
        color: theme.vars.palette.common.white,
        backgroundColor: theme.vars.palette.grey[900],
        '& .MuiChip-deleteIcon': {
          color: varAlpha(theme.vars.palette.common.whiteChannel, 0.32),
          '&:hover': {
            color: varAlpha(theme.vars.palette.common.whiteChannel, 0.48),
          },
        },
      }),
      ...(color === 'white' && {
        backgroundColor: theme.vars.palette.common.white,
        color: theme.vars.palette.grey[900],
        '& .MuiChip-deleteIcon': {
          color: varAlpha(theme.vars.palette.grey['900Channel'], 0.32),
          '&:hover': {
            color: varAlpha(theme.vars.palette.grey['900Channel'], 0.48),
          },
        },
      }),
      ...(variant === 'soft' && {
        ...(color &&
          color in theme.vars.palette && {
            color: theme.vars.palette[color as ColorType].main,
            backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.16),
            '&.MuiChip-clickable:hover': {
              backgroundColor: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.32),
            },
            '& .MuiChip-deleteIcon': {
              color: theme.vars.palette[color as ColorType].main,
              '&:hover': {
                color: varAlpha(theme.vars.palette[color as ColorType].mainChannel, 0.56),
              },
            },
            [theme.getColorSchemeSelector('dark')]: {
              color: theme.vars.palette[color as ColorType].light,
            },
          }),
        ...(color == 'white' && {
          color: theme.vars.palette.common.white,
          backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.32),
          '& .MuiChip-deleteIcon': {
            color: theme.vars.palette.common.white,
            '&:hover': {
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.56),
            },
          },
          '&.MuiChip-clickable:hover': {
            backgroundColor: varAlpha(theme.vars.palette.common.whiteChannel, 0.48),
          },
        }),

        ...(color == 'black' && {
          color: theme.vars.palette.common.black,
          backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.32),
          '& .MuiChip-deleteIcon': {
            color: theme.vars.palette.common.black,
            '&:hover': {
              color: varAlpha(theme.vars.palette.common.blackChannel, 0.56),
            },
          },
          '&.MuiChip-clickable:hover': {
            backgroundColor: varAlpha(theme.vars.palette.common.blackChannel, 0.48),
          },
        }),
      }),
    }),
    avatar: ({ theme, ownerState: { color, variant } }) => ({
      ...(color &&
        color in theme.vars.palette && {
          color: theme.vars.palette[color as ColorType].lighter,
          backgroundColor: theme.vars.palette[color as ColorType].dark,
        }),
      ...(color &&
        color === 'white' && {
          backgroundColor: theme.vars.palette.grey['300'],
          color: theme.vars.palette.grey['900'],
        }),
      ...(color &&
        color === 'black' && {
          backgroundColor: theme.vars.palette.grey['700'],
          color: theme.vars.palette.grey['200'],
        }),

      ...(variant === 'soft' && {
        ...(color &&
          color === 'white' && {
            backgroundColor: theme.vars.palette.grey['500'],
            color: theme.vars.palette.common.white,
          }),
        ...(color &&
          color === 'black' && {
            backgroundColor: theme.vars.palette.grey['800'],
            color: theme.vars.palette.common.black,
          }),
      }),
    }),
  },
};

export const MuiDialog: Components<Theme>['MuiDialog'] = {
  styleOverrides: {
    backdrop: ({ theme }) => ({
      backgroundColor: varAlpha(theme.vars.palette.grey['800Channel'], 0.48),
    }),
    paper: ({ theme }) => ({
      boxShadow: theme.customShadows.dialog,
      borderRadius: theme.spacing(2),
    }),
  },
};

export const MuiDialogTitle: Components<Theme>['MuiDialogTitle'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(3),
    }),
  },
};

export const MuiDialogContent: Components<Theme>['MuiDialogContent'] = {
  styleOverrides: {
    root: ({ theme, ownerState }) => ({
      padding: theme.spacing(0, 3),
      ...(ownerState.dividers && {
        padding: theme.spacing(3),
        paddingTop: 0,
        borderTop: 'none',
        borderBottomStyle: 'dashed',
      }),
    }),
  },
};

export const MuiDialogActions: Components<Theme>['MuiDialogActions'] = {
  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(3),
    }),
  },
};

const MuiMenu: Components<Theme>['MuiMenu'] = {
  styleOverrides: {
    paper: ({ theme }) => ({
      ...backgroundImageBlur,
      [`& ul`]: {
        padding: theme.spacing(1),
      },
      [`& li`]: {
        padding: theme.spacing(0.75, 1),
        borderRadius: theme.spacing(0.75),
        '&:not(:last-of-type)': {
          marginBottom: theme.spacing(0.5),
        },
        '&[aria-selected="true"]': {
          background: `${theme.vars.palette.action.selected} !important`,
          '&.Mui-focused': {
            background: `${theme.vars.palette.action.focus} !important`,
          },
        },
      },
    }),
  },
};

// ----------------------------------------------------------------------

export const components = {
  MuiAlert,
  MuiCard,
  MuiAvatar,
  MuiLink,
  MuiPaper,
  MuiRadio,
  MuiButton,
  MuiBackdrop,
  MuiMenuItem,
  MuiCheckbox,
  MuiTableCell,
  MuiCardHeader,
  MuiCardContent,
  MuiOutlinedInput,
  MuiFilledInput,
  MuiFormControlLabel,
  MuiAccordion,
  MuiAccordionSummary,
  MuiTextField,
  MuiFormLabel,
  MuiAutocomplete,
  MuiInput,
  MuiAvatarGroup,
  MuiBadge,
  MuiFab,
  MuiButtonGroup,
  MuiToggleButtonGroup,
  MuiChip,
  MuiDialog,
  MuiDialogTitle,
  MuiDialogContent,
  MuiDialogActions,
  MuiPopper,
  MuiMenu,
};
