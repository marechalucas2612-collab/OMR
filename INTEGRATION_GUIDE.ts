/**
 * Guide d'intégration du système de compatibilité tactique
 * 
 * Ce fichier montre comment intégrer les modules TypeScript
 * dans l'application existante (app.js)
 * 
 * Les files TypeScript doivent être compilées ou utilisées via module bundler
 */

/**
 * ============================================================================
 * INTÉGRATION DANS app.js
 * ============================================================================
 * 
 * Importations à ajouter en haut de app.js:
 */

/*
// Import des types (si utilisation de TypeScript/JSDoc)
import {
  Player,
  FieldPlayer,
  Connection,
  PersonalityType
} from './types';

// Import des managers
import { compatibilityManager } from './compatibility';
import { connectionCalculator } from './connections';
import { tacticalUIManager } from './tacticalUI';
*/

/**
 * ============================================================================
 * 1. EXTENSION DU SYSTÈME DE JOUEURS
 * ============================================================================
 * 
 * Les joueurs doivent avoir un type de personnalité
 */

const playersWithPersonality = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  name: `Joueur ${i + 1}`,
  initials: `J${i + 1}`,
  profile: ['Pilier', 'Talonneur', 'Deuxième ligne', 'Troisième ligne', 'Demi de mêlée', 'Demi d\'ouverture', 'Centre', 'Ailier', 'Arrière'][i % 9],
  // NOUVEAU: Type de personnalité assigné
  personalityType: ['A', 'B', 'C', 'D'][i % 4] // Auto-assignation pour démo
}));

/**
 * ============================================================================
 * 2. MODIFICATION DE renderField()
 * ============================================================================
 * 
 * Remplacer la création des jetons par celle du manager:
 */

/*
function renderField() {
  fieldPlayersG.innerHTML = '';
  positionLabelsG.innerHTML = '';

  let positionedCount = 0;

  slots.forEach((s, idx) => {
    const slotIdx = idx + 1;
    const assigned = fieldAssignments[slotIdx];

    if (assigned) positionedCount++;

    // UTILISER LE MANAGER TACTIQUE UI
    const token = tacticalUIManager.createPlayerToken(
      {
        ...assigned,
        slot: slotIdx,
        x: s.x,
        y: s.y
      },
      !!assigned,
      (playerId) => {
        // Callback quand on survole
        tacticalUIManager.setHoveredPlayer(playerId);
        renderConnections(); // Re-rendre les connexions filtrées
      },
      (playerId) => {
        // Callback quand on clique
        tacticalUIManager.setSelectedPlayer(playerId);
        
        if (playerId && assigned) {
          const slotIndex = slots.findIndex(slot => slot.x === s.x && slot.y === s.y);
          tacticalUIManager.showPlayerDetails(assigned, slotIndex + 1, allConnections);
        } else {
          tacticalUIManager.hidePlayerDetails();
        }
        
        renderConnections(); // Re-rendre avec sélection
      }
    );

    fieldPlayersG.appendChild(token);

    // Position label
    const label = tacticalUIManager.createPositionLabel(s.x, s.y, s.name);
    positionLabelsG.appendChild(label);
  });

  document.getElementById('positionedCount').textContent = `${positionedCount}/15`;
  document.getElementById('progressBar').style.width = `${(positionedCount / 15) * 100}%`;
}
*/

/**
 * ============================================================================
 * 3. MODIFICATION DE renderConnections()
 * ============================================================================
 * 
 * Utiliser le nouveau système de calcul de connexions:
 */

/*
function renderConnections() {
  // Récupérer les joueurs positionnés avec leurs coordonnées
  const fieldPlayers = [];
  document.querySelectorAll('#fieldPlayers g').forEach(g => {
    const slot = Number(g.dataset.slot);
    const playerId = g.dataset.playerId ? Number(g.dataset.playerId) : null;
    const transform = g.getAttribute('transform');
    const m = transform && transform.match(/translate\(([^,]+),([^\)]+)\)/);
    
    if (m && playerId) {
      const player = fieldAssignments[slot];
      if (player) {
        fieldPlayers.push({
          ...player,
          slot,
          x: Number(m[1]),
          y: Number(m[2])
        });
      }
    }
  });

  // Calculer et rendre les connexions avec le manager
  const allConnections = connectionCalculator.calculateConnections(fieldPlayers);
  tacticalUIManager.renderConnections(fieldPlayers, allConnections);
}
*/

/**
 * ============================================================================
 * 4. ÉVÉNEMENTS DE FILTRE
 * ============================================================================
 * 
 * Modifier les event listeners pour mettre à jour le state:
 */

/*
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.dataset.filter;
    tacticalUIManager.setTeamFilter(filter);
    
    renderConnections();
  });
});

document.querySelectorAll('[data-conn]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-conn]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.dataset.conn;
    tacticalUIManager.setConnectionFilter(filter);
    
    renderConnections();
  });
});
*/

/**
 * ============================================================================
 * 5. AFFICHAGE DE STATISTIQUES AVANCÉES (OPTIONNEL)
 * ============================================================================
 * 
 * Ajouter dans la section des statistiques:
 */

function displayAdvancedStats() {
  // Récupérer les joueurs positionnés
  const fieldPlayers = [];
  // ... récupérer fieldPlayers ...

  // Analyser la compatibilité
  const allConnections = connectionCalculator.calculateConnections(fieldPlayers);
  const analysis = connectionCalculator.analyzeTeamConnectivity(allConnections);

  // Affiche les stats
  const statsHTML = `
    <div class="stat-card">
      <div class="stat-label">Compatibilité Moyenne</div>
      <div class="stat-value">${analysis.averageScore.toFixed(2)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Paires Excellentes</div>
      <div class="stat-value">${analysis.excellentConnections.length}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Paires à Surveiller</div>
      <div class="stat-value" style="color: #FF4444;">${analysis.poorConnections.length}</div>
    </div>
  `;

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    statsSection.insertAdjacentHTML('beforeend', statsHTML);
  }
}

/**
 * ============================================================================
 * 6. EXEMPLE COMPLET: PERSONNALITÉS RÉALISTES
 * ============================================================================
 * 
 * Assign des personnalités selon les rôles réalistes:
 */

const positionPersonalities = {
  'Demi d\'ouverture': 'A',      // Stratège (vision du jeu)
  'Demi de mêlée': 'C',           // Régulateur (coordination)
  'Talonneur': 'C',               // Régulateur (leader)
  'N°8': 'B',                     // Moteur (dynamique)
  'Flanker': 'B',                 // Moteur (intensité)
  'Centre': 'A',                  // Stratège (vision offensive)
  'Ailier': 'D',                  // Instinctif (créativité)
  'Arrière': 'D'                  // Instinctif (opportunisme)
};

/**
 * ============================================================================
 * 7. CONFIGURATION PERSONNALISÉE
 * ============================================================================
 * 
 * Pour modifier la matrice de compatibilité:
 */

/*
// Rendre le système plus strict sur les conflits
compatibilityManager.setCompatibility('A', 'A', {
  score: 0.3,  // Au lieu de 0.5
  color: 'red',
  reason: 'Conflit majeur de leadership'
});

// Améliorer la compatibilité C + D
compatibilityManager.setCompatibility('C', 'D', {
  score: 1.3,  // Au lieu de 1.2
  color: 'green',
  reason: 'Régulateur canalise créativité Instinctif efficacement'
});
*/

/**
 * ============================================================================
 * 8. ÉTAPES D'IMPLÉMENTATION
 * ============================================================================
 * 
 * 1. ✓ Copier les fichiers types.ts, compatibility.ts, connections.ts, tacticalUI.ts
 * 2. ✓ Compiler TypeScript ou utiliser un bundler (Webpack, Vite)
 * 3. □ Mettre à jour renderField() pour utiliser tacticalUIManager
 * 4. □ Mettre à jour renderConnections() avec le nouveau calculateur
 * 5. □ Ajouter personalityType aux joueurs
 * 6. □ Tester l'affichage des connexions filtrées
 * 7. □ Implémenter le hover avec hoveredPlayerId
 * 8. □ Ajouter les statistiques avancées (optionnel)
 */

/**
 * ============================================================================
 * 9. COMMANDES TYPESCRIPT/BUNDLER
 * ============================================================================
 * 
 * Avec tsc (TypeScript Compiler):
 * > tsc --target ES2020 --module ESNext *.ts
 * 
 * Avec Vite (recommandé):
 * > npm install -D vite
 * > vite
 * 
 * Avec Webpack:
 * > npm install -D webpack webpack-cli ts-loader
 * > webpack
 */

export {};
