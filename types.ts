/**
 * Types et interfaces pour le système de gestion tactique de rugby
 */

/**
 * Types de personnalité des joueurs
 * A: Stratège - Leader tactique, vision du jeu
 * B: Moteur - Polyvalent, dynamique, adaptable
 * C: Régulateur - Stable, coordinateur, communicateur
 * D: Instinctif - Réactif, opportuniste, créatif
 */
export type PersonalityType = 'A' | 'B' | 'C' | 'D';

/**
 * Rôles de poste au rugby
 */
export type RugbyRole = 
  | 'Pilier'
  | 'Talonneur'
  | 'Deuxième ligne'
  | 'Flanker'
  | 'N°8'
  | 'Demi de mêlée'
  | 'Demi d\'ouverture'
  | 'Centre'
  | 'Ailier'
  | 'Arrière';

/**
 * Couleurs de compatibilité
 */
export type CompatibilityColor = 'red' | 'orange' | 'green';

/**
 * Interface Player
 */
export interface Player {
  id: number;
  name: string;
  role: RugbyRole;
  personalityType: PersonalityType;
  initials: string;
}

/**
 * Interface pour les positions sur le terrain
 */
export interface FieldPosition {
  x: number;
  y: number;
  name: string;
  pos: string;
}

/**
 * Joueur positionné sur le terrain
 */
export interface FieldPlayer extends Player {
  slot: number;
  x: number;
  y: number;
}

/**
 * Résultat de compatibilité
 */
export interface CompatibilityResult {
  score: number;
  color: CompatibilityColor;
  reason: string;
}

/**
 * Connection entre deux joueurs
 */
export interface Connection {
  fromPlayerId: number;
  toPlayerId: number;
  fromSlot: number;
  toSlot: number;
  type: 'primary' | 'secondary';
  compatibility: CompatibilityResult;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * État de l'UI
 */
export interface UIState {
  selectedPlayerId: number | null;
  hoveredPlayerId: number | null;
  currentTeamFilter: 'global' | 'defense' | 'attack';
  currentConnFilter: 'all' | 'primary' | 'secondary';
}
