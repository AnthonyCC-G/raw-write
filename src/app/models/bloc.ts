export type TypeBloc = 'texte' | 'titre' | 'titre-page';
export const COULEUR_PAR_DEFAUT = '#000000';

export interface Bloc {
  id: string;
  type: TypeBloc;
  texte: string;
  couleur: string;
}

export function creerBloc(
  type: TypeBloc,
   texte = '',
   couleur = COULEUR_PAR_DEFAUT,
  ): Bloc {
  return { id: crypto.randomUUID(), type, texte, couleur };
}

export const TYPES_BLOC: Record<TypeBloc, { nom: string; max: number | null }> = {
  'texte': { nom: 'Texte', max: 2800 },
  'titre': { nom: 'Titre', max: 50 },
  'titre-page': { nom: 'Titre de page', max: 36 },
};

