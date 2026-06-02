export const LIST_PATTERN = [
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'error',
] as const;

export function camelToText(str: string) {
  return str
    .replace(/([A-Z])/g, ' $1')
    .toLowerCase()
    .trim();
}

export const LIST_ALERT = ['info', 'success', 'warning', 'error'] as const;

export const list_color_for_avatar = [
  'default',
  'inherit',
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'error',
] as const;


export const colors = [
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