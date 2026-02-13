/**
 * DOCUMENTATION - Système de Compatibilité Tactique Rugby
 * 
 * Cette architecture implémente un système complet de calcul de compatibilité
 * entre joueurs de rugby basé sur 4 types de personnalité.
 */

/**
 * ============================================================================
 * 1. TYPES DE PERSONNALITÉ
 * ============================================================================
 * 
 * A - STRATÈGE (Leader tactique)
 *     → Vision d'ensemble du jeu
 *     → Parait les coups, anticipe
 *     → Exemples: Demi d'ouverture, Centre experté
 * 
 * B - MOTEUR (Polyvalent dynamique)
 *     → Adaptatif, réagit bien aux changements
 *     → Haute intensité, engagement constant
 *     → Exemples: N°8, Flanker, Ailier
 * 
 * C - RÉGULATEUR (Stable, coordinateur)
 *     → Stabilité, communication, coordination
 *     → Référent du groupe, calme en pression
 *     → Exemples: Capitaine, Talonneur, Centre
 * 
 * D - INSTINCTIF (Réactif, créatif)
 *     → Intuition, opportunisme, créativité
 *     → Réactions rapides, jeu libre
 *     → Exemples: Arrière, Centre, Ailier créatif
 */

/**
 * ============================================================================
 * 2. MATRICE DE COMPATIBILITÉ
 * ============================================================================
 * 
 * RÈGLES:
 * -------
 * A + B = 1.5 (EXCELLENT) ✓ Stratège guide le Moteur
 * A + A = 0.5 (MAUVAIS)   ✗ Conflit de leadership
 * C + * = 1.2 (BON)       ✓ Régulateur s'adapte à tous
 * B + D = 1.0 (MOYEN)     ~ Moteur et Instinctif imprévisibles
 * D + D = 0.7 (MAUVAIS)   ✗ Deux instinctifs = chaos
 * 
 * COULEURS:
 * ---------
 * GREEN  (1.5, 1.2) = Excellent/bon → Paire synergique
 * ORANGE (1.0)      = Moyen        → Paire fonctionnelle
 * RED    (0.5, 0.7) = Mauvais      → Paire conflictuelle
 */

/**
 * ============================================================================
 * 3. CONNEXIONS TACTIQUES
 * ============================================================================
 * 
 * PRIMAIRES (Liens directs de poste):
 * -----------------------------------
 * Basées sur la proximité géographique et les responsabilités:
 * - Mêlée (postes 1-8)
 * - Ligne d'attaque (postes 9-15)
 * 
 * SECONDAIRES (Influence tactique):
 * --------------------------------
 * Relations moins directes mais importantes:
 * - Couverture défensive
 * - Appui offensif
 * - Relais stratégiques
 * 
 * Exemple pour le poste 10 (Demi d'ouverture):
 * - Connexions PRIMAIRES: 9 (Demi mêlée), 12-13 (Centres), 15 (Arrière)
 * - Connexions SECONDAIRES: 6-7-8 (Avants), 11-14 (Ailiers)
 */

/**
 * ============================================================================
 * 4. UTILISATION EN TYPESCRIPT
 * ============================================================================
 */

/// EXEMPLE 1: Récupérer la compatibilité entre deux joueurs
/*
import { getCompatibility } from './compatibility';

const typeA = 'A'; // Stratège
const typeB = 'B'; // Moteur

const result = getCompatibility(typeA, typeB);
console.log(result);
// Output: {
//   score: 1.5,
//   color: 'green',
//   reason: 'Excellent - Stratège guide le Moteur'
// }
*/

/// EXEMPLE 2: Créer des joueurs avec types de personnalité
/*
import { Player, FieldPlayer } from './types';

const players: Player[] = [
  {
    id: 1,
    name: 'Dupont',
    role: 'Demi d\'ouverture',
    personalityType: 'A', // Stratège
    initials: 'DU'
  },
  {
    id: 2,
    name: 'Penaud',
    role: 'Ailier',
    personalityType: 'B', // Moteur
    initials: 'PE'
  }
];
*/

/// EXEMPLE 3: Calculer les connexions d'une équipe
/*
import { connectionCalculator } from './connections';

const fieldPlayers: FieldPlayer[] = [
  // Joueurs positionnés avec leurs coordonnées
];

const connections = connectionCalculator.calculateConnections(fieldPlayers);
const analysis = connectionCalculator.analyzeTeamConnectivity(connections);

console.log(`Compatibilité moyenne: ${analysis.averageScore}`);
console.log(`Paires excellentes: ${analysis.excellentConnections.length}`);
console.log(`Paires conflictuelles: ${analysis.poorConnections.length}`);
*/

/// EXEMPLE 4: Filtrer les connexions
/*
const filtered = connectionCalculator.filterConnections(
  connections,
  'defense',        // Zone: global, defense, ou attack
  'primary',        // Type: all, primary, ou secondary
  3                 // ID du joueur survolé (optionnel)
);
*/

/// EXEMPLE 5: Gérer l'UI avec le state hoveredPlayerId
/*
import { tacticalUIManager } from './tacticalUI';

// Définir le joueur survolé
tacticalUIManager.setHoveredPlayer(12);

// Affiche uniquement les connexions du joueur 12
tacticalUIManager.renderConnections(fieldPlayers);

// Désactiver
tacticalUIManager.setHoveredPlayer(null);
*/

/**
 * ============================================================================
 * 5. MODIFICATION DE LA MATRICE DE COMPATIBILITÉ
 * ============================================================================
 */

/// Exemple: Modifier un résultat de compatibilité
/*
import { compatibilityManager } from './compatibility';

// Définir une nouvelle compatibilité
compatibilityManager.setCompatibility('A', 'D', {
  score: 1.3,
  color: 'green',
  reason: 'Stratège et Instinctif créent du dynamisme'
});

// Récupérer un score
const score = compatibilityManager.getScore('A', 'D'); // 1.3

// Calcul de compatibilité globale d'une équipe
const teamScore = compatibilityManager.teamCompatibilityScore(players);
*/

/**
 * ============================================================================
 * 6. ARCHITECTURE ET MODULARITÉ
 * ============================================================================
 * 
 * types.ts              → Interfaces et types (Player, Connection, etc.)
 * compatibility.ts      → Logique de compatibilité et matrice
 * connections.ts        → Calcul des connexions tactiques
 * tacticalUI.ts        → Gestion UI et rendu SVG
 * 
 * Pour ajouter une nouvelle logique:
 * 1. Définir l'interface dans types.ts
 * 2. Implémenter dans le bon module
 * 3. Exporter une instance ou fonction
 * 4. Utiliser dans app.js
 */

/**
 * ============================================================================
 * 7. CALCUL DE SCORE DE CONNEXION VISUELLE
 * ============================================================================
 * 
 * Les attributs SVG (x1, y1, x2, y2) sont calculés automatiquement:
 * 
 * Connection {
 *   x1: fromPlayer.x,
 *   y1: fromPlayer.y,
 *   x2: toPlayer.x,
 *   y2: toPlayer.y,
 *   type: 'primary' | 'secondary'
 * }
 * 
 * Rendu:
 * - Primaires: Lignes pleines avec couleur selon compatibilité
 * - Secondaires: Lignes pointillées (8,4) avec couleur réduite
 * - Survolé: Plus épais et plus visibile (filter glow)
 */

export {};
