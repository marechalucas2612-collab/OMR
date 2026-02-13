/**
 * Système de compatibilité entre personnalités
 * Modulaire pour permettre des modifications faciles
 */

import { PersonalityType, CompatibilityResult } from './types';

/**
 * Matrice de compatibilité améliorée
 * Facilement configurable pour les besoins futurs
 */
const COMPATIBILITY_MATRIX: Record<PersonalityType, Record<PersonalityType, CompatibilityResult>> = {
  // Stratège (A)
  A: {
    A: { score: 0.5, color: 'red', reason: 'Conflit de leadership - Deux stratèges créent une tension' },
    B: { score: 1.5, color: 'green', reason: 'Excellent - Stratège guide le Moteur' },
    C: { score: 1.2, color: 'green', reason: 'Bon - Stratège coordonne avec Régulateur' },
    D: { score: 1.0, color: 'orange', reason: 'Moyen - Stratège encadre l\'Instinctif' }
  },
  // Moteur (B)
  B: {
    A: { score: 1.5, color: 'green', reason: 'Excellent - Moteur dopé par la Stratégie' },
    B: { score: 1.0, color: 'orange', reason: 'Moyen - Deux moteurs créent de la redondance' },
    C: { score: 1.2, color: 'green', reason: 'Bon - Moteur régulé par Régulateur' },
    D: { score: 1.0, color: 'orange', reason: 'Moyen - Moteur et Instinctif trop imprévisibles' }
  },
  // Régulateur (C)
  C: {
    A: { score: 1.2, color: 'green', reason: 'Bon - Régulateur stabilise Stratège' },
    B: { score: 1.2, color: 'green', reason: 'Bon - Régulateur encadre Moteur' },
    C: { score: 1.2, color: 'green', reason: 'Bon - Les Régulateurs se complètent' },
    D: { score: 1.2, color: 'green', reason: 'Bon - Régulateur canalise Instinctif' }
  },
  // Instinctif (D)
  D: {
    A: { score: 1.0, color: 'orange', reason: 'Moyen - Instinctif imprédictible pour Stratège' },
    B: { score: 1.0, color: 'orange', reason: 'Moyen - Instinctif et Moteur peu cohérents' },
    C: { score: 1.2, color: 'green', reason: 'Bon - Régulateur canalise créativité Instinctif' },
    D: { score: 0.7, color: 'red', reason: 'Mauvais - Deux instinctifs = chaos' }
  }
};

/**
 * Récupère le score et couleur de compatibilité entre deux types
 * @param typeA - Type de personnalité du premier joueur
 * @param typeB - Type de personnalité du deuxième joueur
 * @returns Résultat de compatibilité (score, couleur, raison)
 */
export function getCompatibility(typeA: PersonalityType, typeB: PersonalityType): CompatibilityResult {
  return COMPATIBILITY_MATRIX[typeA][typeB];
}

/**
 * Classe pour gérer la matrice de compatibilité
 * Permet une configuration facile pour les modifications futures
 */
export class CompatibilityManager {
  private matrix = COMPATIBILITY_MATRIX;

  /**
   * Récupère la matrice complète
   */
  getMatrix() {
    return { ...this.matrix };
  }

  /**
   * Met à jour un résultat de compatibilité
   * @param typeA - Type de personnalité du premier joueur
   * @param typeB - Type de personnalité du deuxième joueur
   * @param compatibility - Nouveau résultat
   */
  setCompatibility(
    typeA: PersonalityType,
    typeB: PersonalityType,
    compatibility: CompatibilityResult
  ) {
    this.matrix[typeA][typeB] = compatibility;
  }

  /**
   * Récupère le score de compatibilité
   */
  getScore(typeA: PersonalityType, typeB: PersonalityType): number {
    return this.matrix[typeA][typeB].score;
  }

  /**
   * Récupère la couleur de compatibilité
   */
  getColor(typeA: PersonalityType, typeB: PersonalityType): string {
    return this.matrix[typeA][typeB].color;
  }

  /**
   * Récupère la raison
   */
  getReason(typeA: PersonalityType, typeB: PersonalityType): string {
    return this.matrix[typeA][typeB].reason;
  }

  /**
   * Calcule un score global pour une équipe
   */
  teamCompatibilityScore(players: { personalityType: PersonalityType }[]): number {
    if (players.length < 2) return 1.0;

    let totalScore = 0;
    let pairCount = 0;

    for (let i = 0; i < players.length; i++) {
      for (let j = i + 1; j < players.length; j++) {
        totalScore += this.getScore(players[i].personalityType, players[j].personalityType);
        pairCount++;
      }
    }

    return pairCount > 0 ? totalScore / pairCount : 1.0;
  }
}

// Exporte une instance unique
export const compatibilityManager = new CompatibilityManager();
