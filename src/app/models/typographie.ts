import { TypeBloc } from './bloc';

export const INTERLIGNE = 1.5;

export const TYPOGRAPHIE: Record<
  TypeBloc,
  { pt: number; gras: boolean; margeHauteEm: number }
> = {
  'texte': { pt: 12, gras: false, margeHauteEm: 0 },
  'titre': { pt: 16, gras: true, margeHauteEm: 1.5 },
  'titre-page': { pt: 22, gras: true, margeHauteEm: 2.5 },
};
