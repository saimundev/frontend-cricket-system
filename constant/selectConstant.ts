export const PItCH_TYPES = ['grass', 'artificial', 'hybrite'] as const;
export type PitchType = (typeof PItCH_TYPES)[number];
export const pitchTypes: { label: string; value: PitchType }[] = [
  { label: 'Grass', value: 'grass' },
  { label: 'Artificial Turf', value: 'artificial' },
  { label: 'Hybrite', value: 'hybrite' },
];
