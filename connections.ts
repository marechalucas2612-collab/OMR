/**
 * Système de calcul des connexions tactiques au rugby
 */

import {
  FieldPlayer,
  Connection,
  PersonalityType
} from './types';
import { getCompatibility } from './compatibility';

/**
 * Définit les connexions tactiques primaires au rugby
 * Basé sur la proximité de poste et les responsabilités
 */
const TACTICAL_LINKS: Record<number, number[]> = {
  1: [2, 4, 6],           // Pilier gauche → Talonneur, 2ème ligne, Flanker gauche
  2: [1, 3, 4, 5, 8],     // Talonneur → Piliers, 2ème ligne, N°8
  3: [2, 5, 7],           // Pilier droit → Talonneur, 2ème ligne, Flanker droit
  4: [1, 2, 5, 6, 8],     // 2ème ligne gauche → Première ligne, autre 2ème ligne, Flankers, N°8
  5: [2, 3, 4, 7, 8],     // 2ème ligne droit → Première ligne, autre 2ème ligne, Flankers, N°8
  6: [1, 4, 8, 9],        // Flanker gauche → Pilier, 2ème ligne, N°8, Demi de mêlée
  7: [3, 5, 8, 9],        // Flanker droit → Pilier, 2ème ligne, N°8, Demi de mêlée
  8: [2, 4, 5, 6, 7, 9],  // N°8 → Première ligne, 2ème ligne, Flankers, Demi de mêlée
  9: [6, 7, 8, 10],       // Demi de mêlée → Flankers, N°8, Demi d'ouverture
  10: [9, 12, 13, 15],    // Demi d'ouverture → Demi de mêlée, Centres, Arrière
  11: [12, 15],           // Ailier gauche → Centre gauche, Arrière
  12: [9, 10, 11, 13],    // Centre gauche → Demi de mêlée, Demi d'ouverture, Ailier, Centre
  13: [10, 12, 14],       // Centre droit → Demi d'ouverture, Centre gauche, Ailier droit
  14: [13, 15],           // Ailier droit → Centre droit, Arrière
  15: [10, 11, 14]        // Arrière → Demi d'ouverture, Ailiers
};

/**
 * Connections secondaires (influence tactique)
 * Relations moins directes mais importantes tactiquement
 */
const SECONDARY_LINKS: Record<number, number[]> = {
  1: [3, 5, 7, 9],
  2: [6, 7, 9, 10],
  3: [1, 4, 6, 8],
  4: [3, 7, 9, 10],
  5: [1, 6, 9, 10],
  6: [2, 3, 5, 10, 11],
  7: [1, 2, 4, 10, 14],
  8: [1, 3, 10, 11, 14],
  9: [1, 2, 11, 12, 13, 14],
  10: [6, 7, 8, 11, 14],
  11: [9, 10, 13, 14],
  12: [14, 15],
  13: [15, 11],
  14: [9, 10, 12],
  15: [9, 12, 13]
};

/**
 * Calcule la distance entre deux joueurs sur le terrain
 */
function calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

/**
 * Récupère les slots à connecter (primaires)
 */
function getPrimaryConnections(slot: number): number[] {
  return TACTICAL_LINKS[slot] || [];
}

/**
 * Récupère les slots à connecter (secondaires)
 */
function getSecondaryConnections(slot: number): number[] {
  return SECONDARY_LINKS[slot] || [];
}

/**
 * Classe pour gérer les connexions tactiques
 */
export class ConnectionCalculator {
  /**
   * Calcule toutes les connexions pour les joueurs positionné sur le terrain
   * @param fieldPlayers - Joueurs positionnés avec leurs coordonnées
   * @param hoveredPlayerId - ID du joueur survolé (pour filtrage optionnel)
   * @returns Array de connexions calculées
   */
  calculateConnections(
    fieldPlayers: FieldPlayer[],
    hoveredPlayerId: number | null = null
  ): Connection[] {
    const connections: Connection[] = [];
    const playerMap = new Map<number, FieldPlayer>();

    // Crée une map pour accès rapide
    fieldPlayers.forEach(player => {
      playerMap.set(player.slot, player);
    });

    // Calcule les connexions primaires
    fieldPlayers.forEach(fromPlayer => {
      const primarySlots = getPrimaryConnections(fromPlayer.slot);

      primarySlots.forEach(toSlot => {
        const toPlayer = playerMap.get(toSlot);
        if (!toPlayer) return;

        // Évite les doublons
        if (fromPlayer.slot > toSlot) return;

        const compatibility = getCompatibility(
          fromPlayer.personalityType,
          toPlayer.personalityType
        );

        const connection: Connection = {
          fromPlayerId: fromPlayer.id,
          toPlayerId: toPlayer.id,
          fromSlot: fromPlayer.slot,
          toSlot: toSlot,
          type: 'primary',
          compatibility,
          x1: fromPlayer.x,
          y1: fromPlayer.y,
          x2: toPlayer.x,
          y2: toPlayer.y
        };

        connections.push(connection);
      });
    });

    // Calcule les connexions secondaires
    fieldPlayers.forEach(fromPlayer => {
      const secondarySlots = getSecondaryConnections(fromPlayer.slot);

      secondarySlots.forEach(toSlot => {
        const toPlayer = playerMap.get(toSlot);
        if (!toPlayer) return;

        // Évite les doublons
        if (fromPlayer.slot > toSlot) return;

        // Vérifiez que ce n'est pas déjà une connexion primaire
        const isPrimary = getPrimaryConnections(fromPlayer.slot).includes(toSlot);
        if (isPrimary) return;

        const compatibility = getCompatibility(
          fromPlayer.personalityType,
          toPlayer.personalityType
        );

        const connection: Connection = {
          fromPlayerId: fromPlayer.id,
          toPlayerId: toPlayer.id,
          fromSlot: fromPlayer.slot,
          toSlot: toSlot,
          type: 'secondary',
          compatibility,
          x1: fromPlayer.x,
          y1: fromPlayer.y,
          x2: toPlayer.x,
          y2: toPlayer.y
        };

        connections.push(connection);
      });
    });

    return connections;
  }

  /**
   * Filtre les connexions selon les critères
   */
  filterConnections(
    connections: Connection[],
    teamFilter: 'global' | 'defense' | 'attack' = 'global',
    connFilter: 'all' | 'primary' | 'secondary' = 'all',
    hoveredPlayerId: number | null = null
  ): Connection[] {
    return connections.filter(conn => {
      // Filtre par type de connexion
      if (connFilter !== 'all' && conn.type !== connFilter) {
        return false;
      }

      // Filtre par zone du terrain
      if (teamFilter === 'defense') {
        if (conn.fromSlot > 8 || conn.toSlot > 8) {
          return false;
        }
      } else if (teamFilter === 'attack') {
        if (conn.fromSlot < 9 || conn.toSlot < 9) {
          return false;
        }
      }

      // Filtre par joueur survolé
      if (hoveredPlayerId !== null) {
        if (conn.fromPlayerId !== hoveredPlayerId && conn.toPlayerId !== hoveredPlayerId) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Récupère les connexions pour un joueur spécifique
   */
  getPlayerConnections(
    connections: Connection[],
    playerId: number
  ): Connection[] {
    return connections.filter(
      conn => conn.fromPlayerId === playerId || conn.toPlayerId === playerId
    );
  }

  /**
   * Analyse la qualité des connexions d'une équipe
   */
  analyzeTeamConnectivity(connections: Connection[]): {
    averageScore: number;
    poorConnections: Connection[];
    excellentConnections: Connection[];
  } {
    const averageScore = connections.length > 0
      ? connections.reduce((sum, conn) => sum + conn.compatibility.score, 0) / connections.length
      : 1.0;

    const poorConnections = connections.filter(conn => conn.compatibility.color === 'red');
    const excellentConnections = connections.filter(conn => conn.compatibility.color === 'green');

    return {
      averageScore,
      poorConnections,
      excellentConnections
    };
  }
}

// Exporte une instance unique
export const connectionCalculator = new ConnectionCalculator();
