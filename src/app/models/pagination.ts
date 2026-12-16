import { Bloc, TypeBloc } from './bloc';

export const CARACTERES_PAR_LIGNE = 80;
export const LIGNES_PAR_PAGE = 38;

const LIGNES_FIXES: Record<Exclude<TypeBloc, 'texte'>, number> = {
  'titre': 3,
  'titre-page': 5,
};

export function lignesDuBloc(bloc: Bloc): number {
  if (bloc.type === 'texte') {
    return Math.max(1, Math.ceil(bloc.texte.length / CARACTERES_PAR_LIGNE));
  }
  return LIGNES_FIXES[bloc.type];
}

export function repartirEnPages(blocs: Bloc[]): Bloc[][] {
  const pages: Bloc[][] = [[]];
  let lignesUtilisees = 0;

  for (const bloc of blocs) {
    const lignes = lignesDuBloc(bloc);
    const pageCouranteVide = pages[pages.length - 1].length === 0;

    if (lignesUtilisees + lignes > LIGNES_PAR_PAGE && !pageCouranteVide) {
      pages.push([]);
      lignesUtilisees = 0;
    }

    pages[pages.length - 1].push(bloc);
    lignesUtilisees += lignes;
  }

  return pages;
}