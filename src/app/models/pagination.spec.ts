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
  const titre = () => creerBloc('titre', 'Un titre');
  const titrePage = () => creerBloc('titre-page', 'Chapitre 1');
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

  it('emmène un titre sur la page suivante avec le texte qui le suit', () => {
    // Reste 4 lignes : le titre (3) tiendrait seul, mais pas avec son texte (5)
    const pages = repartirEnPages([texte(LIGNES_PAR_PAGE - 4), titre(), texte(5)]);
    expect(tailles(pages)).toEqual([1, 2]);
  });

  it('garde ensemble plusieurs titres de suite et le texte qui suit', () => {
    // Reste 9 lignes : les deux titres (5 + 3) tiendraient, mais pas avec le texte (3)
    const pages = repartirEnPages([
      texte(LIGNES_PAR_PAGE - 9),
      titrePage(),
      titre(),
      texte(3),
    ]);
    expect(tailles(pages)).toEqual([1, 3]);
  });

  it('place les blocs un par un quand le groupe dépasse une page', () => {
    const blocs = [titre(), texte(LIGNES_PAR_PAGE)];
    const pages = repartirEnPages(blocs);
    expect(tailles(pages)).toEqual([1, 1]);
    expect(pages.flat()).toEqual(blocs);
  });

  it('laisse un titre en fin de document sur la dernière page', () => {
    const pages = repartirEnPages([texte(2), titre()]);
    expect(tailles(pages)).toEqual([2]);
  });
});