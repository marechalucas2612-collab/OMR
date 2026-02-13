/**
 * Exemple de test et démo du système de compatibilité
 * 
 * Ce fichier peut être utilisé pour:
 * - Tester les fonctionnalités isolément
 * - Valider la matrice de compatibilité
 * - Générer des rapports d'équipe
 */

import { 
  getCompatibility,
  compatibilityManager,
  CompatibilityManager 
} from './compatibility';
import { 
  connectionCalculator,
  ConnectionCalculator 
} from './connections';
import { Player, FieldPlayer, PersonalityType } from './types';

/**
 * ============================================================================
 * SECTION 1: Tests de Compatibilité
 * ============================================================================
 */

console.log('=== TESTS DE COMPATIBILITÉ ===\n');

// Test 1: A + B = 1.5 (Excellent)
console.log('Test 1: Stratège (A) + Moteur (B)');
const testAB = getCompatibility('A', 'B');
console.log(`  Score: ${testAB.score} (attendu: 1.5)`);
console.log(`  Couleur: ${testAB.color} (attendu: green)`);
console.log(`  Raison: ${testAB.reason}\n`);

// Test 2: A + A = 0.5 (Conflit)
console.log('Test 2: Stratège (A) + Stratège (A)');
const testAA = getCompatibility('A', 'A');
console.log(`  Score: ${testAA.score} (attendu: 0.5)`);
console.log(`  Couleur: ${testAA.color} (attendu: red)`);
console.log(`  Raison: ${testAA.reason}\n`);

// Test 3: C + D = 1.2 (Bon)
console.log('Test 3: Régulateur (C) + Instinctif (D)');
const testCD = getCompatibility('C', 'D');
console.log(`  Score: ${testCD.score} (attendu: 1.2)`);
console.log(`  Couleur: ${testCD.color} (attendu: green)`);
console.log(`  Raison: ${testCD.reason}\n`);

/**
 * ============================================================================
 * SECTION 2: Équipe Exemple
 * ============================================================================
 */

console.log('=== ÉQUIPE EXEMPLE ===\n');

// Créer une équipe réaliste
const sampleTeam: FieldPlayer[] = [
  {
    id: 1,
    name: 'Antoine Dupont',
    role: 'Demi de mêlée',
    personalityType: 'C' as PersonalityType,
    initials: 'AD',
    slot: 9,
    x: 400,
    y: 690
  },
  {
    id: 2,
    name: 'Romain Ntamack',
    role: 'Demi d\'ouverture',
    personalityType: 'A' as PersonalityType,
    initials: 'RN',
    slot: 10,
    x: 400,
    y: 780
  },
  {
    id: 3,
    name: 'Virimi Vakatawa',
    role: 'Centre',
    personalityType: 'B' as PersonalityType,
    initials: 'VV',
    slot: 12,
    x: 340,
    y: 880
  },
  {
    id: 4,
    name: 'Juan Imhoff',
    role: 'Ailier',
    personalityType: 'D' as PersonalityType,
    initials: 'JI',
    slot: 14,
    x: 620,
    y: 920
  },
  {
    id: 5,
    name: 'Melvyn Jaminet',
    role: 'Arrière',
    personalityType: 'D' as PersonalityType,
    initials: 'MJ',
    slot: 15,
    x: 400,
    y: 1040
  }
];

console.log('Équipe:');
sampleTeam.forEach(player => {
  console.log(`  ${player.slot}. ${player.name} (${player.role}) - Type: ${player.personalityType}`);
});
console.log();

/**
 * ============================================================================
 * SECTION 3: Analyse des Connexions
 * ============================================================================
 */

console.log('=== ANALYSE DES CONNEXIONS ===\n');

const connections = connectionCalculator.calculateConnections(sampleTeam);
console.log(`Total de connexions: ${connections.length}\n`);

// Afficher les connexions primaires
console.log('Connexions Primaires:');
connections
  .filter(c => c.type === 'primary')
  .forEach(conn => {
    const fromPlayer = sampleTeam.find(p => p.id === conn.fromPlayerId);
    const toPlayer = sampleTeam.find(p => p.id === conn.toPlayerId);
    console.log(`  ${fromPlayer?.name} (${conn.fromSlot}) ↔ ${toPlayer?.name} (${conn.toSlot})`);
    console.log(`    Compatibilité: ${conn.compatibility.score} (${conn.compatibility.color}) - ${conn.compatibility.reason}`);
  });

console.log();

/**
 * ============================================================================
 * SECTION 4: Rapport d'Équipe
 * ============================================================================
 */

console.log('=== RAPPORT D\'ÉQUIPE ===\n');

const analysis = connectionCalculator.analyzeTeamConnectivity(connections);

console.log(`Compatibilité moyenne: ${analysis.averageScore.toFixed(2)}/1.5`);
console.log(`Pourcentage: ${((analysis.averageScore / 1.5) * 100).toFixed(1)}%\n`);

console.log(`✅ Paires Excellentes: ${analysis.excellentConnections.length}`);
analysis.excellentConnections.forEach(conn => {
  const from = sampleTeam.find(p => p.id === conn.fromPlayerId);
  const to = sampleTeam.find(p => p.id === conn.toPlayerId);
  console.log(`   • ${from?.name} ↔ ${to?.name} (${conn.compatibility.score})`);
});

console.log();

console.log(`⚠️  Paires Critiques: ${analysis.poorConnections.length}`);
analysis.poorConnections.forEach(conn => {
  const from = sampleTeam.find(p => p.id === conn.fromPlayerId);
  const to = sampleTeam.find(p => p.id === conn.toPlayerId);
  console.log(`   • ${from?.name} ↔ ${to?.name} (${conn.compatibility.score}) - ${conn.compatibility.reason}`);
});

console.log();

/**
 * ============================================================================
 * SECTION 5: Filtrages
 * ============================================================================
 */

console.log('=== FILTRAGES ===\n');

// Filtrer par type de personnalité
console.log('Joueurs de type Stratège (A):');
sampleTeam
  .filter(p => p.personalityType === 'A')
  .forEach(p => console.log(`  • ${p.name}`));

console.log();

// Filtrer les excellentes connexions uniquement
console.log('Excellentes Connexions:');
const excellentOnly = connectionCalculator.filterConnections(
  connections,
  'global',
  'all'
);
const excellent = excellentOnly.filter(c => c.compatibility.color === 'green');
console.log(`${excellent.length} connexions excellentes`);

console.log();

/**
 * ============================================================================
 * SECTION 6: Modifier la Matrice (Démonstration)
 * ============================================================================
 */

console.log('=== MODIFICATION DE LA MATRICE ===\n');

console.log('Avant modification:');
const beforeD = getCompatibility('D', 'D');
console.log(`  D + D = ${beforeD.score} (${beforeD.color})`);

console.log('\nModification: D + D → 1.0 (orange)');
compatibilityManager.setCompatibility('D', 'D', {
  score: 1.0,
  color: 'orange',
  reason: 'Instinctifs créent du dynamisme mais de l\'imprédictibilité'
});

console.log('\nAprès modification:');
const afterD = compatibilityManager.getScore('D', 'D');
const colorD = compatibilityManager.getColor('D', 'D');
const reasonD = compatibilityManager.getReason('D', 'D');
console.log(`  D + D = ${afterD} (${colorD}) - ${reasonD}`);

console.log();

/**
 * ============================================================================
 * SECTION 7: Statistiques d'Équipe
 * ============================================================================
 */

console.log('=== STATISTIQUES D\'ÉQUIPE ===\n');

// Répartition des types
const typeDistribution: Record<PersonalityType, number> = {
  'A': 0, 'B': 0, 'C': 0, 'D': 0
};

sampleTeam.forEach(p => {
  typeDistribution[p.personalityType]++;
});

console.log('Répartition des personnalités:');
Object.entries(typeDistribution).forEach(([type, count]) => {
  const typeNames = { A: 'Stratège', B: 'Moteur', C: 'Régulateur', D: 'Instinctif' };
  const percentage = (count / sampleTeam.length * 100).toFixed(1);
  console.log(`  ${type}: ${typeNames[type as PersonalityType]} - ${count} joueurs (${percentage}%)`);
});

console.log();

// Score de compatibilité global
const globalScore = compatibilityManager.teamCompatibilityScore(sampleTeam);
console.log(`Score de compatibilité global: ${globalScore.toFixed(2)}/1.5`);
console.log(`Qualité: ${globalScore >= 1.2 ? '✅ Excellente' : globalScore >= 1.0 ? '⚠️ Bonne' : '❌ Faible'}`);

console.log();

/**
 * ============================================================================
 * SECTION 8: Recommandations
 * ============================================================================
 */

console.log('=== RECOMMANDATIONS ===\n');

// Identifier les conflits
const conflicts = connections.filter(c => c.compatibility.color === 'red');
if (conflicts.length > 0) {
  console.log('⚠️ Attention aux conflits:');
  conflicts.forEach(conn => {
    const from = sampleTeam.find(p => p.id === conn.fromPlayerId);
    const to = sampleTeam.find(p => p.id === conn.toPlayerId);
    console.log(`  • ${from?.name} (${from?.personalityType}) ↔ ${to?.name} (${to?.personalityType})`);
    console.log(`    → ${conn.compatibility.reason}`);
  });
  console.log();
}

// Suggestions d'amélioration
console.log('💡 Suggestions:');
if (typeDistribution['C'] < 2) {
  console.log('  • Ajouter un Régulateur pour plus de stabilité');
}
if (typeDistribution['A'] > 2) {
  console.log('  • Trop de Stratèges - Risque de conflit de leadership');
}
if (typeDistribution['D'] > 3) {
  console.log('  • Trop d\'Instinctifs - Risque de chaos tactique');
}

console.log();
console.log('=== FIN DES TESTS ===');

export {};
