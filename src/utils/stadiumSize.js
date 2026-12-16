export const SIZE_LABELS = {
  small: 'Малий',
  medium: 'Середній',
  large: 'Великий',
};

export function getSize(spectators) {
  if (spectators < 20000) return 'small';
  if (spectators <= 50000) return 'medium';
  return 'large';
}

export const MAX_LIGHTING = 2500;
