import { Bloc, TypeBloc } from './bloc';

export const CARACTERES_PAR_LIGNE = 80;
export const LIGNES_PAR_PAGE = 38;

const LIGNES_FIXES: Record<Exclude<TypeBloc, 'texte'>, number> = {
  titre: 3,
  'titre-page': 5,
};

export function lignesDuBloc(bloc: Bloc): number {
  if (bloc.type === 'texte') {
    return Math.max(1, Math.ceil(bloc.texte.length / CARACTERES_PAR_LIGNE));
  }
  return LIGNES_FIXES[bloc.type];
}

function totalLignes(blocs: Bloc[]): number {
  return blocs.reduce((total, bloc) => total + lignesDuBloc(bloc), 0);
}

// Regroupe les blocs en « paquets » : un ou plusieurs titres, suivis du texte
// qui les suit. Un paquet ne doit jamais être coupé entre deux pages.
function grouper(blocs: Bloc[]): Bloc[][] {
  const paquets: Bloc[][] = [];
  let enCours: Bloc[] = [];

  for (const bloc of blocs) {
    enCours.push(bloc);
    if (bloc.type === 'texte') {
      paquets.push(enCours);
      enCours = [];
    }
  }

  // Des titres à la toute fin du document, sans texte après eux
  if (enCours.length > 0) paquets.push(enCours);

  return paquets;
}

export function repartirEnPages(blocs: Bloc[]): Bloc[][] {
  const pages: Bloc[][] = [[]];
  let lignesUtilisees = 0;

  const placer = (morceau: Bloc[]) => {
    const lignes = totalLignes(morceau);
    const pageCouranteVide = pages[pages.length - 1].length === 0;

    if (lignesUtilisees + lignes > LIGNES_PAR_PAGE && !pageCouranteVide) {
      pages.push([]);
      lignesUtilisees = 0;
    }

    pages[pages.length - 1].push(...morceau);
    lignesUtilisees += lignes;
  };

  for (const paquet of grouper(blocs)) {
    if (totalLignes(paquet) <= LIGNES_PAR_PAGE) {
      placer(paquet);
    } else {
      // Paquet plus grand qu'une page : impossible de le garder ensemble
      paquet.forEach((bloc) => placer([bloc]));
    }
  }

  return pages;
}
