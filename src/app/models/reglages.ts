export type Style = 'classique' | 'moderne';

export interface Reglages {
  style: Style;
}

export const STYLES: Record<Style, { nom: string; css: string; pdf: 'times' | 'helvetica' }> = {
  classique: { nom: 'Classique', css: "'Times New Roman', Times, serif", pdf: 'times' },
  moderne: { nom: 'Moderne', css: 'Helvetica, Arial, sans-serif', pdf: 'helvetica' },
};

export const REGLAGES_PAR_DEFAUT: Reglages = {
  style: 'classique',
};
