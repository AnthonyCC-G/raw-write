export type TypeBloc = 'texte' | 'titre' | 'titre-page';

export interface Bloc {
  id: string;
  type: TypeBloc;
  texte: string;
}

export function creerBloc(type: TypeBloc, texte = ''): Bloc {
  return { id: crypto.randomUUID(), type, texte };
}
