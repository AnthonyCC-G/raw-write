export type Style = 'classique' | 'moderne';
export type Taille = 'standard' | 'paragraphe' | 'titre';

export interface Reglages {
  style: Style;
  taille: Taille;
  couleur: string;
}

export const STYLES: Record<Style, { nom: string; css: string; pdf: 'times' | 'helvetica' }> = {
  classique: { nom: 'Classique', css: "'Times New Roman', Times, serif", pdf: 'times' },
  moderne: { nom: 'Moderne', css: 'Helvetica, Arial, sans-serif', pdf: 'helvetica' },
};

export const TAILLES: Record<Taille, { nom: string; pt: number }> = {
  standard: { nom: 'Texte standard', pt: 12 },
  paragraphe: { nom: 'Titre de paragraphe', pt: 16 },
  titre: { nom: 'Titre', pt: 22 },
};

export const REGLAGES_PAR_DEFAUT: Reglages = {
  style: 'classique',
  taille: 'standard',
  couleur: '#000000',
};