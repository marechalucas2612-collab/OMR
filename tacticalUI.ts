/**
 * Gestionnaire UI pour l'intégration du système de compatibilité
 */

import {
  Player,
  FieldPlayer,
  UIState,
  PersonalityType
} from './types';
import { compatibilityManager } from './compatibility';
import { connectionCalculator } from './connections';

/**
 * Classe pour gérer l'état et le rendu UI
 */
export class TacticalUIManager {
  private uiState: UIState = {
    selectedPlayerId: null,
    hoveredPlayerId: null,
    currentTeamFilter: 'global',
    currentConnFilter: 'all'
  };

  private connectionsG: SVGElement;
  private positionLabelsG: SVGElement;
  private fieldPlayersG: SVGElement;

  constructor(
    connectionsSelector: string = '#connections',
    positionLabelsSelector: string = '#positionLabels',
    fieldPlayersSelector: string = '#fieldPlayers'
  ) {
    this.connectionsG = document.querySelector(connectionsSelector) as SVGElement;
    this.positionLabelsG = document.querySelector(positionLabelsSelector) as SVGElement;
    this.fieldPlayersG = document.querySelector(fieldPlayersSelector) as SVGElement;
  }

  /**
   * Récupère l'état UI actuel
   */
  getUIState(): UIState {
    return { ...this.uiState };
  }

  /**
   * Définit l'état du joueur survolé
   */
  setHoveredPlayer(playerId: number | null): void {
    this.uiState.hoveredPlayerId = playerId;
  }

  /**
   * Définit l'état du joueur sélectionné
   */
  setSelectedPlayer(playerId: number | null): void {
    this.uiState.selectedPlayerId = playerId;
  }

  /**
   * Définit le filtre de zone
   */
  setTeamFilter(filter: 'global' | 'defense' | 'attack'): void {
    this.uiState.currentTeamFilter = filter;
  }

  /**
   * Définit le filtre de connexion
   */
  setConnectionFilter(filter: 'all' | 'primary' | 'secondary'): void {
    this.uiState.currentConnFilter = filter;
  }

  /**
   * Rend les connexions sur le terrain
   */
  renderConnections(fieldPlayers: FieldPlayer[]): void {
    if (!this.connectionsG) return;

    this.connectionsG.innerHTML = '';

    // Calcule toutes les connexions
    const allConnections = connectionCalculator.calculateConnections(
      fieldPlayers,
      this.uiState.hoveredPlayerId
    );

    // Filtre selon l'état UI
    const filteredConnections = connectionCalculator.filterConnections(
      allConnections,
      this.uiState.currentTeamFilter,
      this.uiState.currentConnFilter,
      this.uiState.hoveredPlayerId
    );

    // Rend chaque connexion
    filteredConnections.forEach(connection => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', connection.x1.toString());
      line.setAttribute('y1', connection.y1.toString());
      line.setAttribute('x2', connection.x2.toString());
      line.setAttribute('y2', connection.y2.toString());
      line.setAttribute('stroke-linecap', 'round');

      // Applique les styles selon la compatibilité et le type
      const isHighlighted = this.uiState.selectedPlayerId !== null &&
        (connection.fromPlayerId === this.uiState.selectedPlayerId ||
          connection.toPlayerId === this.uiState.selectedPlayerId);

      if (connection.type === 'primary') {
        // Couleur selon la compatibilité
        const colorMap = {
          green: '#53c700',
          orange: '#FFB800',
          red: '#FF4444'
        };
        line.setAttribute('stroke', colorMap[connection.compatibility.color]);
        line.setAttribute('stroke-width', isHighlighted ? '5' : '3');
        line.setAttribute('opacity', isHighlighted ? '1' : '0.7');
      } else {
        // Secondaires en pointillés
        const colorMap = {
          green: '#53c700',
          orange: '#FFB800',
          red: '#FF4444'
        };
        line.setAttribute('stroke', colorMap[connection.compatibility.color]);
        line.setAttribute('stroke-width', isHighlighted ? '4' : '2');
        line.setAttribute('stroke-dasharray', '8,4');
        line.setAttribute('opacity', isHighlighted ? '0.9' : '0.5');
      }

      if (isHighlighted) {
        line.setAttribute('filter', 'url(#glow)');
      }

      this.connectionsG.appendChild(line);
    });

    // Met à jour les statistiques
    const analysis = connectionCalculator.analyzeTeamConnectivity(allConnections);
    this.updateStats(analysis);
  }

  /**
   * Crée un jeton de joueur avec event listeners
   */
  createPlayerToken(
    fieldPlayer: FieldPlayer,
    assigned: boolean,
    onHover: (playerId: number | null) => void,
    onSelect: (playerId: number | null) => void
  ): SVGElement {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${fieldPlayer.x},${fieldPlayer.y})`);
    g.classList.add('field-avatar');
    g.dataset.slot = fieldPlayer.slot.toString();
    g.dataset.playerId = fieldPlayer.id.toString();

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', '28');
    circle.setAttribute('fill', assigned ? 'rgba(74, 0, 224, 0.2)' : 'rgba(86, 73, 110, 0.4)');
    circle.setAttribute('stroke', assigned ? '#4A00E0' : '#938DA0');
    circle.setAttribute('stroke-width', assigned ? '3' : '1');

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('y', '6');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', assigned ? '#F9F9F9' : '#CBC9CD');
    text.setAttribute('font-size', '13');
    text.setAttribute('font-weight', '700');
    text.textContent = fieldPlayer.initials;

    g.appendChild(circle);
    g.appendChild(text);

    // Event listeners
    g.addEventListener('mouseenter', () => {
      if (assigned) {
        g.classList.add('hovered');
        onHover(fieldPlayer.id);
      }
    });

    g.addEventListener('mouseleave', () => {
      g.classList.remove('hovered');
      onHover(null);
    });

    g.addEventListener('click', () => {
      if (assigned) {
        const isSelected = this.uiState.selectedPlayerId === fieldPlayer.id;
        onSelect(isSelected ? null : fieldPlayer.id);
      }
    });

    return g;
  }

  /**
   * Rend le label de position
   */
  createPositionLabel(x: number, y: number, name: string): SVGElement {
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', x.toString());
    label.setAttribute('y', (y + 50).toString());
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#ce7fdc');
    label.setAttribute('font-size', '11');
    label.setAttribute('opacity', '0.7');
    label.textContent = name;
    return label;
  }

  /**
   * Affiche les détails du joueur sélectionné
   */
  showPlayerDetails(
    player: FieldPlayer,
    slot: number,
    allConnections: any[]
  ): void {
    const detailSection = document.getElementById('playerDetailSection');
    const detailContent = document.getElementById('playerDetailContent');

    if (!detailContent) return;

    // Récupère les connexions du joueur
    const playerConnections = connectionCalculator.getPlayerConnections(allConnections, player.id);
    const primaryConnections = playerConnections.filter(c => c.type === 'primary').length;
    const secondaryConnections = playerConnections.filter(c => c.type === 'secondary').length;

    // Récupère la compatibilité moyenne
    const avgCompatibility = playerConnections.length > 0
      ? (playerConnections.reduce((sum, c) => sum + c.compatibility.score, 0) / playerConnections.length).toFixed(2)
      : 'N/A';

    detailContent.innerHTML = `
      <div style="margin-bottom: 12px;">
        <div class="player-name" style="font-size: 16px; font-weight: 700; margin-bottom: 4px;">${player.name}</div>
        <div class="player-role" style="font-size: 13px; color: var(--text-muted);">${player.role}</div>
        <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">Type: ${player.personalityType}</div>
      </div>
      <div style="padding-top: 12px; border-top: 1px solid var(--border-subtle);">
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px;">CONNEXIONS</div>
        <div style="display: flex; gap: 16px; margin-bottom: 8px;">
          <div>
            <div style="font-size: 11px; color: var(--connection-primary);">● Primaires</div>
            <div style="font-size: 18px; font-weight: 700; color: var(--text-bright);">${primaryConnections}</div>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--connection-secondary);">● Secondaires</div>
            <div style="font-size: 18px; font-weight: 700; color: var(--text-bright);">${secondaryConnections}</div>
          </div>
        </div>
        <div style="font-size: 11px; color: var(--text-muted); margin-top: 8px;">
          Compatibilité moyenne: <strong>${avgCompatibility}</strong>
        </div>
      </div>
    `;

    if (detailSection) {
      detailSection.style.display = 'block';
    }
  }

  /**
   * Cache les détails du joueur
   */
  hidePlayerDetails(): void {
    const detailSection = document.getElementById('playerDetailSection');
    if (detailSection) {
      detailSection.style.display = 'none';
    }
  }

  /**
   * Met à jour les statistiques affichées
   */
  private updateStats(analysis: any): void {
    const countElement = document.getElementById('primaryCount');
    const secondaryElement = document.getElementById('secondaryCount');

    if (countElement) {
      countElement.textContent = analysis.excellentConnections?.length || '0';
    }
    if (secondaryElement) {
      secondaryElement.textContent = analysis.poorConnections?.length || '0';
    }
  }
}

// Exporte une instance unique
export const tacticalUIManager = new TacticalUIManager();
