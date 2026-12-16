import { creerBloc } from './bloc';
import { LIGNES_PAR_PAGE, lignesDuBloc, repartirEnPages } from './pagination';

describe('lignesDuBloc', () => {
  it('compte 1 ligne pour un texte vide', () => {
    expect(lignesDuBloc(creerBloc('texte', ''))).toBe(1);
  });

  it('arrondit à la ligne supérieure pour un texte', () => {
    expect(lignesDuBloc(creerBloc('texte', 'a'.repeat(80)))).toBe(1);
    expect(lignesDuBloc(creerBloc('texte', 'a'.repeat(81)))).toBe(2);
    expect(lignesDuBloc(creerBloc('texte', 'a'.repeat(240)))).toBe(3);
  });

  it('compte un nombre fixe de lignes pour les titres', () => {
    expect(lignesDuBloc(creerBloc('titre', 'Un titre'))).toBe(3);
    expect(lignesDuBloc(creerBloc('titre-page', 'Chapitre 1'))).toBe(5);
  });
});

describe('repartirEnPages', () => {
  const texte = (lignes: number) => creerBloc('texte', 'a'.repeat(lignes * 80));
  const tailles = (pages: unknown[][]) => pages.map(p => p.length);

  it('renvoie une page vide quand il n\'y a aucun bloc', () => {
    expect(repartirEnPages([])).toEqual([[]]);
  });

  it('garde sur une seule page des blocs qui tiennent dans le budget', () => {
    const pages = repartirEnPages([texte(10), texte(10), texte(8)]);
    expect(tailles(pages)).toEqual([3]);
  });

  it('accepte une page pleine exactement, puis passe à la suivante', () => {
    const moitie = LIGNES_PAR_PAGE / 2;
    const pages = repartirEnPages([texte(moitie), texte(moitie), texte(1)]);
    expect(tailles(pages)).toEqual([2, 1]);
  });

  it('place un bloc plus long qu\'une page seul sur sa page', () => {
    const pages = repartirEnPages([texte(LIGNES_PAR_PAGE + 12), texte(2)]);
    expect(tailles(pages)).toEqual([1, 1]);
  });

  it('conserve l\'ordre des blocs', () => {
    const blocs = [texte(20), texte(20), texte(20)];
    expect(repartirEnPages(blocs).flat()).toEqual(blocs);
  });
});