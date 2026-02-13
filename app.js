const players = [
        {
            "id": 1,
            "name": "Antoine Dupont",
            "initials": "AD",
            "profile": "Inventeur",
            "personalityType": "A",
            "club": "Toulouse",
            "position": "Demi de mêlée",
            "avatar":"/avatars/avatar1.png",
            "number": 9
        },
        {
            "id": 2,
            "name": "Grégory Alldritt",
            "initials": "GA",
            "profile": "Organisateur",
            "personalityType": "B",
            "club": "La Rochelle",
            "position": "N°8",
            "avatar":"/avatars/avatar2.png",
            "number": 8
        },
        {
            "id": 3,
            "name": "Maxime Médard",
            "initials": "MM",
            "profile": "connecteur",
            "personalityType": "C",
            "club": "Toulouse",
            "position": "Arrière",
            "avatar":"/avatars/avatar3.png",
            "number": 15
        },
        {
            "id": 4,
            "name": "Louis Bielle-Biarrey",
            "initials": "LBB",
            "profile": "truc",
            "personalityType": "D",
            "club": "La Rochelle",
            "position": "Ailier droit",
            "avatar":"/avatars/avatar4.png",
            "number": 14
        },
        {
            "id": 5,
            "name": "Peato Mauvaka",
            "initials": "PM",
            "profile": "bidule",
            "personalityType": "C",
            "club": "Toulouse",
            "position": "Talonneur",
            "avatar":"/avatars/avatar5.png",
            "number": 2
        },
        {
            "id": 6,
            "name": "Julien Marchand",
            "initials": "JM",
            "profile": "organisateur",
            "personalityType": "B",
            "club": "La Rochelle",
            "position": "Talonneur",
            "avatar":"/avatars/avatar6.png",
            "number": 2
        },
        {
            "id": 7,
            "name": "Cyril Cazeaux",
            "initials": "CC",
            "profile": "bidule",
            "personalityType": "C",
            "club": "Bordeaux",
            "position": "Pilier",
            "avatar":"/avatars/avatar7.png",
            "number": 1
        },
        {
            "id": 8,
            "name": "Uini Atonio",
            "initials": "UA",
            "profile": "organisateur",
            "personalityType": "B",
            "club": "La Rochelle",
            "position": "Pilier",
            "avatar":"/avatars/avatar8.png",
            "number": 3
        },
        {
            "id": 9,
            "name": "Paul Willemse",
            "initials": "PW",
            "profile": "organisateur",
            "personalityType": "B",
            "club": "Montpellier",
            "position": "Deuxième ligne",
            "avatar":"/avatars/avatar9.png",
            "number": 5
        },
        {
            "id": 10,
            "name": "Romain Taofifenua",
            "initials": "RT",
            "profile": "bidule",
            "personalityType": "C",
            "club": "Toulouse",
            "position": "Deuxième ligne",
            "avatar":"/avatars/avatar10.png",
            "number": 4
        },
        {
            "id": 11,
            "name": "François Cros",
            "initials": "FC",
            "profile": "Inventeur",
            "personalityType": "A",
            "club": "Toulouse",
            "position": "Flanker",
            "avatar":"/avatars/avatar11.png",
            "number": 6
        },
        {
            "id": 12,
            "name": "Mohamed Haouas",
            "initials": "MH",
            "profile": "organisateur",
            "personalityType": "B",
            "club": "Montpellier",
            "position": "Pilier",
            "avatar":"/avatars/avatar12.png",
            "number": 1
        },
        {
            "id": 13,
            "name": "Virimi Vakatawa",
            "initials": "VV",
            "profile": "truc",
            "personalityType": "D",
            "club": "Racing 92",
            "position": "Centre",
            "avatar":"/avatars/avatar13.png",
            "number": 12
        },
        {
            "id": 14,
            "name": "Romain Ntamack",
            "initials": "RN",
            "profile": "Inventeur",
            "personalityType": "A",
            "club": "Toulouse",
            "position": "Demi d'ouverture",
            "avatar":"/avatars/avatar14.png",
            "number": 10
        },
        {
            "id": 15,
            "name": "Matthieu Jalibert",
            "initials": "MJ",
            "profile": "Inventeur",
            "personalityType": "A",
            "club": "Bordeaux",
            "position": "Demi d'ouverture",
            "avatar":"/avatars/avatar15.png",
            "number": 10
        },
        {
            "id": 16,
            "name": "Teddy Thomas",
            "initials": "TT",
            "profile": "Organisateur",
            "personalityType": "B",
            "club": "Racing 92",
            "position": "Ailier gauche",
            "avatar":"/avatars/avatar16.jpg",
            "number": 11
        },
        {
            "id": 17,
            "name": "Gabin Villière",
            "initials": "GV",
            "profile": "Organisateur",
            "personalityType": "B",
            "club": "Toulon",
            "position": "Ailier droit",
            "avatar":"/avatars/avatar17.jpg",
            "number": 14
        },
        {
            "id": 18,
            "name": "Damian Penaud",
            "initials": "DP",
            "profile": "Organisateur",
            "personalityType": "B",
            "club": "Clermont",
            "position": "Arrière",
            "avatar":"/avatars/avatar18.jpg",
            "number": 15
        },
        {
            "id": 19,
            "name": "Anthony Jelonch",
            "initials": "AJ",
            "profile": "organisateur",
            "personalityType": "B",
            "club": "Toulouse",
            "position": "Flanker",
            "avatar":"/avatars/avatar19.jpg",
            "number": 7
        },
        {
            "id": 20,
            "name": "Gael Fickou",
            "initials": "GF",
            "profile": "truc",
            "personalityType": "C",
            "club": "Stade Français",
            "position": "Centre",
            "avatar":"/avatars/avatar20.jpg",
            "number": 13
        },
        {
            "id": 21,
            "name": "Charles Ollivon",
            "initials": "CO",
            "profile": "Inventeur",
            "personalityType": "A",
            "club": "Toulon",
            "position": "N°8",
            "avatar":"/avatars/avatar21.jpg",
            "number": 8
        },
        {
            "id": 22,
            "name": "Thibault Flament",
            "initials": "TF",
            "profile": "bidule",
            "personalityType": "C",
            "club": "Stade Français",
            "position": "Deuxième ligne",
            "avatar":"/avatars/avatar22.jpg",
            "number": 4
        },
        {
            "id": 23,
            "name": "Fabien Galthié",
            "initials": "FG",
            "profile": "Demi de mêlée senior",
            "personalityType": "A",
            "club": "Montpellier",
            "position": "Demi de mêlée",
            "avatar":"/avatars/avatar23.jpg",
            "number": 9
        },
        {
            "id": 24,
            "name": "Jean-Baptiste Gros",
            "initials": "JBG",
            "profile": "Pilier aggressive",
            "personalityType": "B",
            "club": "Toulouse",
            "position": "Pilier",
            "avatar":"/avatars/avatar24.jpg",
            "number": 1
        },
        {
            "id": 25,
            "name": "Léo Coly",
            "initials": "LC",
            "profile": "Flanker énergique",
            "personalityType": "D",
            "club": "La Rochelle",
            "position": "Flanker",
            "avatar":"/avatars/avatar25.jpg",
            "number": 7
        },
        {
            "id": 26,
            "name": "Noé Bussière",
            "initials": "NB",
            "profile": "Demi d'ouverture alternative",
            "personalityType": "C",
            "club": "Brive",
            "position": "Demi d'ouverture",
            "avatar":"/avatars/avatar26.jpg",
            "number": 10
        },
        {
            "id": 27,
            "name": "Sevu Reece",
            "initials": "SR",
            "profile": "Ailier précis",
            "personalityType": "A",
            "club": "Racing 92",
            "position": "Ailier",
            "avatar":"/avatars/avatar27.jpg",
            "number": 11
        },
        {
            "id": 28,
            "name": "Anthony Bouthier",
            "initials": "AB",
            "profile": "Arrière de secours",
            "personalityType": "C",
            "club": "Toulouse",
            "position": "Arrière",
            "avatar":"/avatars/avatar28.jpg",
            "number": 15
        },
        {
            "id": 29,
            "name": "Janis Brugnara",
            "initials": "JB",
            "profile": "Pilier fiable",
            "personalityType": "C",
            "club": "Grenoble",
            "position": "Pilier",
            "avatar":"/avatars/avatar29.jpg",
            "number": 3
        },
        {
            "id": 30,
            "name": "Boris Pamo",
            "initials": "BP",
            "profile": "Pilier polyvalent",
            "personalityType": "B",
            "club": "Clermont",
            "position": "Pilier",
            "avatar":"/avatars/avatar30.jpg",
            "number": 1
        },
        {
            "id": 31,
            "name": "Florian Verhaeghe",
            "initials": "FV",
            "profile": "Deuxième ligne jeune",
            "personalityType": "D",
            "club": "Toulouse",
            "position": "Deuxième ligne",
            "avatar":"/avatars/avatar31.jpg",
            "number": 5
        },
        {
            "id": 32,
            "name": "Sam Lousi",
            "initials": "SL",
            "profile": "Flanker athlétique",
            "personalityType": "B",
            "club": "Brive",
            "position": "Flanker",
            "avatar":"/avatars/avatar32.jpg",
            "number": 6
        },
        {
            "id": 33,
            "name": "Matthieu Hériteau",
            "initials": "MH",
            "profile": "Centre défenseur",
            "personalityType": "C",
            "club": "Perpignan",
            "position": "Centre",
            "avatar":"/avatars/avatar33.jpg",
            "number": 12
        },
        {
            "id": 34,
            "name": "Raphaël Lagarde",
            "initials": "RL",
            "profile": "Talonneur alternatif",
            "personalityType": "B",
            "club": "Montpellier",
            "position": "Talonneur",
            "avatar":"/avatars/avatar34.jpg",
            "number": 2
        },
        {
            "id": 35,
            "name": "Baptiste Pesenti",
            "initials": "BP",
            "profile": "N°8 de banc",
            "personalityType": "D",
            "club": "Clermont",
            "position": "N°8",
            "avatar":"/avatars/avatar35.jpg",
            "number": 8
        },
        {
            "id": 36,
            "name": "Joss Jaimari",
            "initials": "JJ",
            "profile": "Demi d'ouverture prospect",
            "personalityType": "A",
            "club": "Stade Français",
            "position": "Demi d'ouverture",
            "avatar":"/avatars/avatar36.jpg",
            "number": 10
        },
        {
            "id": 37,
            "name": "Shatner Tabuai-Fidow",
            "initials": "STF",
            "profile": "Centre impact",
            "personalityType": "B",
            "club": "Lyon",
            "position": "Centre",
            "avatar":"/avatars/avatar37.jpg",
            "number": 12
        },
        {
            "id": 38,
            "name": "Timothée Lamothe",
            "initials": "TL",
            "profile": "Ailier de transition",
            "personalityType": "C",
            "club": "Toulonnais",
            "position": "Ailier",
            "avatar":"/avatars/avatar38.jpg",
            "number": 11
        },
        {
            "id": 39,
            "name": "Jérôme Luatua",
            "initials": "JL",
            "profile": "Flanker expérience",
            "personalityType": "A",
            "club": "Bordeaux",
            "position": "Flanker",
            "avatar":"/avatars/avatar39.jpg",
            "number": 6
        },
        {
            "id": 40,
            "name": "Théo Mkhize",
            "initials": "TM",
            "profile": "Arrière jeune talent",
            "personalityType": "D",
            "club": "Montpellier",
            "position": "Arrière",
            "avatar":"/avatars/avatar40.jpg",
            "number": 15
        }
    ];
const __profileMap = { 'A': 'inventeur', 'B': 'organisateur', 'C': 'truc', 'D': 'bidule' };
for (let i = 0; i < players.length; i++) {
    const p = players[i];
    if (p && p.personalityType && __profileMap[p.personalityType]) {
        p.profile = __profileMap[p.personalityType];
    }
}


function createDefaultPlayers() {
    players = Array.from({ length: 40 }, (_, i) => ({
        id: i + 1,
        name: `Joueur ${i + 1}`,
        initials: `J${i + 1}`,
        profile: ['Inventeur', 'Organisateur', 'Régulateur', 'Instinctif'][i % 4],
        personalityType: ['A', 'B', 'C', 'D'][i % 4]
    }));
}



const footballPositions = [
    { x: 280, y: 360, name: 'Pilier gauche', pos: '1' },
    { x: 400, y: 360, name: 'Talonneur', pos: '2' },
    { x: 520, y: 360, name: 'Pilier droit', pos: '3' },
    { x: 320, y: 460, name: '2ème ligne', pos: '4' },
    { x: 480, y: 460, name: '2ème ligne', pos: '5' },
    { x: 240, y: 560, name: 'Flanker', pos: '6' },
    { x: 560, y: 560, name: 'Flanker', pos: '7' },
    { x: 400, y: 590, name: 'N°8', pos: '8' },
    { x: 400, y: 690, name: 'Demi de mêlée', pos: '9' },
    { x: 400, y: 780, name: 'Demi d\'ouverture', pos: '10' },
    { x: 180, y: 920, name: 'Ailier gauche', pos: '11' },
    { x: 340, y: 880, name: 'Centre', pos: '12' },
    { x: 460, y: 880, name: 'Centre', pos: '13' },
    { x: 620, y: 920, name: 'Ailier droit', pos: '14' },
    { x: 400, y: 1040, name: 'Arrière', pos: '15' }
];
const slots = footballPositions.map(p => ({ x: p.x, y: p.y, name: p.name, pos: p.pos }));
const fieldAssignments = {};
let currentTeamFilter = 'global';
let currentConnFilter = 'all';
let selectedPlayerId = null;
let dragState = null;
let dragCandidate = null; // temporary state for detecting click vs drag on field items
let playersOverlayEl = null;
let playersOverlayObserver = null;

const playerListEl = document.getElementById('playerList');
const fieldPlayersG = document.getElementById('fieldPlayers');
const connectionsG = document.getElementById('connections');
const positionLabelsG = document.getElementById('positionLabels');
const searchInput = document.getElementById('playerSearch');
const playerModal = document.getElementById('playerModal');
const closeModalBtn = document.getElementById('closeModalBtn');


closeModalBtn.addEventListener('click', () => {
    playerModal.style.display = 'none';
});

playerModal.addEventListener('click', (e) => {
    if (e.target === playerModal) {
        playerModal.style.display = 'none';
    }
});

function showPlayerModal(player, slotIdx) {
    if (!player) return;
    const avatarLargeEl = document.getElementById('playerAvatarLarge');
    if (player.avatar) {
        avatarLargeEl.innerHTML = '';
        const img = document.createElement('img');
        img.src = player.avatar;
        img.alt = player.name;
        img.className = 'player-avatar-large-img';
        avatarLargeEl.appendChild(img);
    } else {
        avatarLargeEl.textContent = player.initials;
    }
    document.getElementById('playerModalName').textContent = player.name;
    document.getElementById('playerModalProfile').textContent = player.profile;
    document.getElementById('playerModalType').textContent = player.personalityType;
    document.getElementById('playerModalNumber').textContent = slotIdx || 'N.P.';
    
    const positionName = slotIdx ? footballPositions[slotIdx - 1]?.name : 'Non positionné';
    document.getElementById('playerModalPosition').textContent = positionName;

    const compatibilityGrid = document.getElementById('compatibilityGrid');
    compatibilityGrid.innerHTML = '';
    const types = ['A', 'B', 'C', 'D'];
    const typeNames = { 'A': 'inventeur', 'B': 'organisateur', 'C': 'truc', 'D': 'bidule' };
    
    types.forEach(type => {
        const score = compatibilityScores[player.personalityType][type];
        let colorClass = 'bad';
        if (score >= 1.2) colorClass = 'good';
        else if (score >= 1.0) colorClass = 'neutral';
        
        const div = document.createElement('div');
        div.className = `compatibility-type ${colorClass}`;
        div.innerHTML = `
            <div class="compatibility-label">${typeNames[type]}</div>
            <div class="compatibility-score">${score.toFixed(1)}</div>
        `;
        compatibilityGrid.appendChild(div);
    });

    const tacticalLinks = computeTacticalLinks();
    const connectionsList = document.getElementById('connectionsList');
    connectionsList.innerHTML = '';

    const connections = [];
    tacticalLinks.forEach(link => {
        if ((link.fromPos === slotIdx && fieldAssignments[link.toPos]) ||
            (link.toPos === slotIdx && fieldAssignments[link.fromPos])) {
            
            const connectedSlot = link.fromPos === slotIdx ? link.toPos : link.fromPos;
            const connectedPlayer = fieldAssignments[connectedSlot];
            
            if (connectedPlayer) {
                connections.push({
                    player: connectedPlayer,
                    type: link.type,
                    slot: connectedSlot
                });
            }
        }
    });

    if (connections.length === 0) {
        connectionsList.innerHTML = '<p style="color: var(--text-muted); font-size: 13px;">Aucune connexion sur le terrain</p>';
    } else {
        connections.forEach(conn => {
            const div = document.createElement('div');
            div.className = `connection-item ${conn.type}`;
            const typeLabel = conn.type === 'primary' ? 'Primaire' : 'Secondaire';
            div.innerHTML = `
                <span class="connection-player">${conn.player.name}</span>
                <span class="connection-type">${typeLabel}</span>
            `;
            connectionsList.appendChild(div);
        });
    }

    playerModal.style.display = 'flex';
}

function computeTacticalLinks() {
    const links = [];
    const primaryPairs = [
        [1, 2], [2, 3], [4, 5], [6, 8], [8, 7],
        [9, 10], [12, 13], [11, 15], [15, 14]
    ];
    const secondaryPairs = [
        [1, 4], [1, 13], [2, 4], [2, 5], [2, 8], [2, 11], [3, 5], [3, 14],
        [4, 13], [5, 14], [6, 11], [6, 12], [8, 15], [7, 12], [7, 11],
        [9, 15], [10, 15], [12, 11]
    ];

    primaryPairs.forEach(([a, b]) => {
        links.push({ fromPos: a, toPos: b, type: 'primary' });
    });
    secondaryPairs.forEach(([a, b]) => {
        links.push({ fromPos: a, toPos: b, type: 'secondary' });
    });

    return links;
}

function buildLinksForField() {
    const links = [];
    const tacticalLinks = computeTacticalLinks();
    const slotMap = {};

    document.querySelectorAll('#fieldPlayers g').forEach(g => {
        const slot = Number(g.dataset.slot);
        const playerId = g.dataset.playerId ? Number(g.dataset.playerId) : null;
        const transform = g.getAttribute('transform');
        const m = transform && transform.match(/translate\(([^,]+),([^\)]+)\)/);
        if (m) slotMap[slot] = { slot, playerId, x: Number(m[1]), y: Number(m[2]) };
    });

    tacticalLinks.forEach(l => {
        const nodeA = slotMap[l.fromPos];
        const nodeB = slotMap[l.toPos];
        if (nodeA && nodeB && nodeA.playerId && nodeB.playerId) {
            links.push({ a: nodeA, b: nodeB, type: l.type });
        }
    });

    return links;
}

function renderConnections() {
  connectionsG.innerHTML = '';
  const tacticalLinks = computeTacticalLinks();
  const slotMap = {};

  document.querySelectorAll('#fieldPlayers g').forEach(g => {
    const slot = Number(g.dataset.slot);
    const playerId = g.dataset.playerId ? Number(g.dataset.playerId) : null;
    const transform = g.getAttribute('transform');
    const m = transform && transform.match(/translate\(([^,]+),([^\)]+)\)/);
    if (m) slotMap[slot] = { slot, playerId, x: Number(m[1]), y: Number(m[2]) };
  });

  const allConnections = [];
  tacticalLinks.forEach(tacticalLink => {
    const nodeA = slotMap[tacticalLink.fromPos];
    const nodeB = slotMap[tacticalLink.toPos];
    
    if (nodeA && nodeB && nodeA.playerId && nodeB.playerId) {
      if (currentTeamFilter === 'defense' && (tacticalLink.fromPos > 8 || tacticalLink.toPos > 8)) {
        return;
      }
      if (currentTeamFilter === 'attack' && (tacticalLink.fromPos < 9 || tacticalLink.toPos < 9)) {
        return;
      }
      if (currentConnFilter !== 'all' && tacticalLink.type !== currentConnFilter) {
        return;
      }

      allConnections.push({
        fromPos: tacticalLink.fromPos,
        toPos: tacticalLink.toPos,
        type: tacticalLink.type,
        x1: nodeA.x,
        y1: nodeA.y,
        x2: nodeB.x,
        y2: nodeB.y,
        playerId1: nodeA.playerId,
        playerId2: nodeB.playerId
      });
    }
  });

  allConnections.forEach(connection => {

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', connection.x1);
    line.setAttribute('y1', connection.y1);
    line.setAttribute('x2', connection.x2);
    line.setAttribute('y2', connection.y2);
    line.setAttribute('stroke-linecap', 'round');

    const isHighlighted = selectedPlayerId &&
      (selectedPlayerId === connection.playerId1 || selectedPlayerId === connection.playerId2);

    if (connection.type === 'primary') {
      line.setAttribute('stroke', '#53c700');
      line.setAttribute('stroke-width', isHighlighted ? '4' : '2');
      line.setAttribute('opacity', isHighlighted ? '0.9' : '0.5');
    } else {
      line.setAttribute('stroke', '#FFB800');
      line.setAttribute('stroke-width', isHighlighted ? '3' : '1.5');
      line.setAttribute('stroke-dasharray', '8,4');
      line.setAttribute('opacity', isHighlighted ? '0.8' : '0.35');
    }

    if (isHighlighted) {
      line.setAttribute('filter', 'url(#glow)');
    }

    connectionsG.appendChild(line);
  });

  updateTeamTemperature();
}

function updateTeamTemperature() {
  const fieldPlayers = [];
  document.querySelectorAll('#fieldPlayers g').forEach(g => {
    const playerId = g.dataset.playerId ? Number(g.dataset.playerId) : null;
    if (playerId) {
      const player = players.find(p => p.id === playerId);
      if (player) fieldPlayers.push(player);
    }
  });

  const totalPlayers = fieldPlayers.length;

  if (totalPlayers < 2) {
    document.getElementById('temperatureLabel').innerHTML = 'Température: ○ Aucune';
    const progressBar = document.getElementById('temperatureBar');
    if (progressBar) {
      progressBar.classList.remove('good', 'neutral', 'tension', 'none');
      progressBar.classList.add('none');
      progressBar.querySelector('.progress-fill').style.width = '0%';
    }
    return;
  }

  let goodPairs = 0;
  let totalPairs = 0;

  for (let i = 0; i < fieldPlayers.length; i++) {
    for (let j = i + 1; j < fieldPlayers.length; j++) {
      const player1 = fieldPlayers[i];
      const player2 = fieldPlayers[j];
      const compatibility = compatibilityScores[player1.personalityType][player2.personalityType];
      totalPairs++;
      
      if (compatibility >= 1.2) {
        goodPairs++;
      }
    }
  }

  const goodPairRatio = totalPairs > 0 ? goodPairs / totalPairs : 0;
  const percentage = Math.round(goodPairRatio * 100);

  let temperatureText = '';
  let colorClass = '';
  
  if (goodPairRatio >= 0.75) {
    temperatureText = '🟢 Bonne';
    colorClass = 'good';
  } else if (goodPairRatio >= 0.5) {
    temperatureText = '🟡 Neutre';
    colorClass = 'neutral';
  } else {
    temperatureText = '🔴 Tension';
    colorClass = 'tension';
  }

  document.getElementById('temperatureLabel').innerHTML = `Température: ${temperatureText}`;

  const progressBar = document.getElementById('temperatureBar');
  if (progressBar) {
    progressBar.classList.remove('good', 'neutral', 'tension', 'none');
    progressBar.classList.add(colorClass);
    
    const progressFill = progressBar.querySelector('.progress-fill');
    if (progressFill) {
      progressFill.style.width = Math.max(0, Math.min(100, percentage)) + '%';
    }
  }
}

function renderSidebar(list) {
    // assign hue mapping for personality types (like CodePen)
    const hueMap = { 'A': 165, 'B': 291, 'C': 338, 'D': 210 };

    // cleanup any leftover overlay elements to avoid visual stacking issues
    try {
        if (playersOverlayObserver) { playersOverlayObserver.disconnect(); playersOverlayObserver = null; }
        const existingOv = document.getElementById('players-overlay');
        if (existingOv && existingOv.parentNode) existingOv.parentNode.removeChild(existingOv);
        playersOverlayEl = null;
    } catch (e) {}

    playerListEl.innerHTML = '';
    
    // Create overlay container once
    if (!playersOverlayEl) {
        try {
            playerListEl.style.position = 'relative';
            const ov = document.createElement('div');
            ov.id = 'players-overlay';
            ov.style.position = 'absolute';
            ov.style.inset = '0';
            ov.style.pointerEvents = 'none';
            ov.style.userSelect = 'none';
            ov.style.zIndex = '1';
            ov.style.opacity = '0';
            ov.style.transition = 'opacity 0.3s ease-out';
            playerListEl.appendChild(ov);
            playersOverlayEl = ov;
        } catch (e) {}
    }
    
    const overlayInner = playersOverlayEl;
    if (overlayInner) overlayInner.innerHTML = '';

    list.forEach((p, idx) => {
        const div = document.createElement('div');
        div.className = 'player-card';
        div.dataset.id = p.id;
        div.draggable = true;

        // assign hue based on personality type or fallback to index cycling
        const hue = hueMap[p.personalityType] || (165 + idx * 80) % 360;
        div.style.setProperty('--hue', hue);
        div.style.setProperty('--saturation', '85%');
        div.style.setProperty('--lightness', '52%');

        const avatarWrap = document.createElement('div');
        avatarWrap.className = 'player-avatar';
        if (p.avatar) {
            const img = document.createElement('img');
            img.src = p.avatar;
            img.alt = p.name;
            img.className = 'player-avatar-img';
            avatarWrap.appendChild(img);
        } else {
            avatarWrap.textContent = p.initials;
        }

        const info = document.createElement('div');
        info.className = 'player-info';
        const nameEl = document.createElement('div');
        nameEl.className = 'player-name';
        nameEl.textContent = p.name;
        const roleEl = document.createElement('div');
        roleEl.className = 'player-role';
        roleEl.textContent = p.profile;
        info.appendChild(nameEl);
        info.appendChild(roleEl);

        div.appendChild(avatarWrap);
        div.appendChild(info);

        div.addEventListener('dragstart', (e) => {
            dndLog('SIDEBAR dragstart', { playerId: p.id });
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('playerId', p.id);
            e.dataTransfer.setData('source', 'sidebar');
            div.classList.add('dragging');
        });
        div.addEventListener('dragend', (e) => {
            dndLog('SIDEBAR dragend', { playerId: p.id });
            div.classList.remove('dragging');
            try { removeDragGhost(); } catch (err) {}
            if (dragState && dragState.source === 'sidebar' && dragState.playerId === p.id) {
                dragState = null;
            }
        });

        // Pointer-based drag start for sidebar items (fallback when native HTML5 DnD/drop isn't firing)
        div.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            dndLog('SIDEBAR mousedown start', { playerId: p.id, clientX: e.clientX, clientY: e.clientY });
            dragState = {
                playerId: p.id,
                fromSlot: 0,
                source: 'sidebar'
            };
            div.classList.add('dragging');
            e.preventDefault();
        });

        playerListEl.appendChild(div);

        // Add pointer hover handlers to reproduce CodePen hover effect per card
        div.addEventListener('pointerenter', () => {
            div.classList.add('hovered');
        });
        div.addEventListener('pointerleave', () => {
            div.classList.remove('hovered');
        });

        // Track cursor position to create light beam effect that follows pointer
        div.addEventListener('pointermove', (e) => {
            const rect = div.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            div.style.setProperty('--light-x', `${x}px`);
            div.style.setProperty('--light-y', `${y}px`);
        });

        // initialize per-card spotlight variables
        div.style.setProperty('--spot', '0');
        div.style.setProperty('--spot-x', '50%');
        div.style.setProperty('--spot-y', '50%');
    });

    // compute per-card spotlight intensity (no cloned overlay)
    const refreshSpotlight = (e) => {
        const rect = playerListEl.getBoundingClientRect();
        // if pointer outside list, clear spots
        if (!e || e.clientX < rect.left || e.clientY < rect.top || e.clientX > rect.right || e.clientY > rect.bottom) {
            playerListEl.querySelectorAll('.player-card').forEach(card => {
                card.style.setProperty('--spot', '0');
            });
            return;
        }

        const px = e.clientX - rect.left + playerListEl.scrollLeft;
        const py = e.clientY - rect.top + playerListEl.scrollTop;
        const radius = 220; // spotlight radius

        playerListEl.querySelectorAll('.player-card').forEach(card => {
            const cRect = card.getBoundingClientRect();
            const cx = cRect.left - rect.left + (cRect.width / 2) + playerListEl.scrollLeft;
            const cy = cRect.top - rect.top + (cRect.height / 2) + playerListEl.scrollTop;
            const dx = px - cx;
            const dy = py - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const intensity = Math.max(0, 1 - (dist / radius));
            card.style.setProperty('--spot', intensity.toFixed(3));
            // compute relative coordinates inside card for spill position
            const localX = px - (cRect.left - rect.left) - playerListEl.scrollLeft;
            const localY = py - (cRect.top - rect.top) - playerListEl.scrollTop;
            card.style.setProperty('--spot-x', `${localX}px`);
            card.style.setProperty('--spot-y', `${localY}px`);
        });
    };

    // wire pointer and scroll events
    playerListEl.addEventListener('pointermove', refreshSpotlight, { passive: true });
    playerListEl.addEventListener('pointerleave', () => refreshSpotlight(null));
    playerListEl.addEventListener('scroll', (e) => {
        // if user scrolls without moving pointer, recompute using last known pointer position
        // simulate an event centered in viewport so cards update visually
        const fake = { clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 };
        refreshSpotlight(fake);
    }, { passive: true });

}

// DnD debug helper: logs to console and to an on-screen overlay for visibility
function dndLog(...args) {
    try { console.log(...args); } catch (e) {}
    // Remove any existing on-screen dnd-log overlay (we no longer render it)
    try {
        const existing = document.getElementById('dnd-log');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    } catch (e) {}
}

function updatePlayersOverlay() {
    if (!playersOverlayEl) return;
    const playerListEl = document.getElementById('playerList');
    if (!playerListEl) return;

    // Get all real card positions
    const realCards = playerListEl.querySelectorAll('.player-card:not(#players-overlay .player-card)');
    const overlayCards = playersOverlayEl.querySelectorAll('.player-card');

    // Sync each overlay card's position/size with its real counterpart
    realCards.forEach((realCard, idx) => {
        let overlayCard = overlayCards[idx];
        if (!overlayCard) {
            overlayCard = realCard.cloneNode(true);
            overlayCard.classList.add('overlay-card');
            overlayCard.classList.remove('dragging', 'hovered');
            overlayCard.style.position = 'absolute';
            overlayCard.style.pointerEvents = 'none';
            overlayCard.style.userSelect = 'none';
            playersOverlayEl.appendChild(overlayCard);
            overlayCards[idx] = overlayCard;
        }

        const rect = realCard.getBoundingClientRect();
        const listRect = playerListEl.getBoundingClientRect();

        overlayCard.style.left = (rect.left - listRect.left) + 'px';
        overlayCard.style.top = (rect.top - listRect.top) + 'px';
        overlayCard.style.width = rect.width + 'px';
        overlayCard.style.height = rect.height + 'px';
    });

    // Remove excess overlay cards if list shrunk
    while (overlayCards.length > realCards.length) {
        const excess = playersOverlayEl.querySelector('.player-card:last-child');
        if (excess) excess.parentNode.removeChild(excess);
    }
}

// Drag ghost helper: shows a small avatar following the cursor during pointer-based drags
function ensureDragGhost() {
    let g = document.getElementById('dnd-ghost');
    if (!g) {
        g = document.createElement('div');
        g.id = 'dnd-ghost';
        g.style.position = 'fixed';
        g.style.pointerEvents = 'none';
        g.style.zIndex = 99998;
        g.style.width = '56px';
        g.style.height = '56px';
        g.style.borderRadius = '50%';
        g.style.overflow = 'hidden';
        g.style.display = 'flex';
        g.style.alignItems = 'center';
        g.style.justifyContent = 'center';
        g.style.background = 'rgba(0,0,0,0.25)';
        g.style.color = '#fff';
        g.style.fontWeight = '700';
        g.style.fontSize = '12px';
        g.style.boxShadow = '0 6px 18px rgba(0,0,0,0.35)';
        g.style.transition = 'transform 0.5s linear';
        g.style.animation = 'float 1.5s ease-in-out infinite';
        document.body.appendChild(g);
    }
    return g;
}

function updateDragGhost(x, y, playerId) {
    try {
        const g = ensureDragGhost();
        const p = players.find(pp => pp.id === playerId);
        g.style.left = (x + 12) + 'px';
        g.style.top = (y + 12) + 'px';
        g.innerHTML = '';
        if (p && p.avatar) {
            const img = document.createElement('img');
            img.src = p.avatar;
            img.alt = p.name;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            g.appendChild(img);
        } else if (p) {
            g.textContent = p.initials || p.name.slice(0,2).toUpperCase();
        } else {
            g.textContent = '';
        }
    } catch (e) {}
}

function removeDragGhost() {
    try {
        const g = document.getElementById('dnd-ghost');
        if (g && g.parentNode) g.parentNode.removeChild(g);
    } catch (e) {}
}

function renderField() {
    fieldPlayersG.innerHTML = '';
    positionLabelsG.innerHTML = '';

    let positionedCount = 0;

    slots.forEach((s, idx) => {
        const slotIdx = idx + 1;
        const assigned = fieldAssignments[slotIdx];

        if (assigned) positionedCount++;

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('transform', `translate(${s.x},${s.y})`);
        g.classList.add('field-avatar');
        g.dataset.slot = slotIdx;

        if (assigned) g.dataset.playerId = assigned.id;

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', 28);

        circle.setAttribute('fill', assigned ? 'rgba(74, 0, 224, 0.2)' : 'rgba(86, 73, 110, 0.4)');
        circle.setAttribute('stroke', assigned ? '#4A00E0' : '#938DA0');
        circle.setAttribute('stroke-width', assigned ? '3' : '1');

        g.appendChild(circle);
        if (assigned && assigned.avatar) {
            const svgRoot = document.getElementById('pitch');
            let defs = svgRoot.querySelector('defs');
            if (!defs) {
                defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
                svgRoot.insertBefore(defs, svgRoot.firstChild);
            }
            if (!defs.querySelector('#avatar-clip')) {
                const clip = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
                clip.setAttribute('id', 'avatar-clip');
                const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                c.setAttribute('cx', '0');
                c.setAttribute('cy', '0');
                c.setAttribute('r', '28');
                clip.appendChild(c);
                defs.appendChild(clip);
            }

            const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
            img.setAttribute('href', assigned.avatar);
            img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', assigned.avatar);
            img.setAttribute('width', '56');
            img.setAttribute('height', '56');
            img.setAttribute('x', '-28');
            img.setAttribute('y', '-28');
            img.setAttribute('preserveAspectRatio', 'xMidYMid slice');
            img.setAttribute('clip-path', 'url(#avatar-clip)');
            g.appendChild(img);
        } else {
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('y', 6);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', assigned ? '#F9F9F9' : '#CBC9CD');
            text.setAttribute('font-size', '13');
            text.setAttribute('font-weight', '700');
            text.textContent = assigned ? assigned.initials : s.pos;
            g.appendChild(text);
        }

        if (assigned) {
            g.style.cursor = 'grab';
            g.addEventListener('mousedown', (e) => {
                if (e.button !== 0) return;
                dndLog('FIELD mousedown candidate', { playerId: assigned.id, slot: slotIdx, clientX: e.clientX, clientY: e.clientY });
                dragCandidate = {
                    playerId: assigned.id,
                    fromSlot: slotIdx,
                    startX: e.clientX,
                    startY: e.clientY,
                    el: g
                };
                g.classList.add('dragging-candidate');
                e.preventDefault();
            });
        }

        g.addEventListener('dragover', (e) => {
            e.preventDefault();
            try { e.dataTransfer.dropEffect = 'move'; } catch (err) {}
            dndLog('SLOT dragover', { slot: slotIdx });
            if (!g.classList.contains('dragging')) {
                g.classList.add('drag-over');
            }
        });
        g.addEventListener('dragleave', (e) => {
            dndLog('SLOT dragleave', { slot: slotIdx });
            g.classList.remove('drag-over');
        });
        g.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dndLog('SLOT drop', { slot: slotIdx, clientX: e.clientX, clientY: e.clientY });
            g.classList.remove('drag-over');

            const playerId = Number(e.dataTransfer.getData('playerId'));
            const source = e.dataTransfer.getData('source');
            const fromSlot = e.dataTransfer.getData('fromSlot') ? Number(e.dataTransfer.getData('fromSlot')) : 0;

            dndLog('SLOT drop dataTransfer', { playerId, source, fromSlot });
            try { removeDragGhost(); } catch (err) {}
            dragCandidate = null;

            const player = players.find(p => p.id === playerId);
            if (!player) return;

            if (source === 'field' && fromSlot > 0 && fromSlot !== slotIdx) {
                delete fieldAssignments[fromSlot];
            }

            fieldAssignments[slotIdx] = player;
            renderField();
            renderConnections();
            renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
        });

        if (assigned) {
            g.addEventListener('click', (e) => {
                showPlayerModal(assigned, slotIdx);
                selectedPlayerId = assigned.id;
                renderConnections();
            });

            g.addEventListener('mouseenter', () => {
                g.classList.add('hovering');
            });
            g.addEventListener('mouseleave', () => {
                g.classList.remove('hovering');
            });
        }

        fieldPlayersG.appendChild(g);

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', s.x);
        label.setAttribute('y', s.y + 50);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('fill', '#ce7fdc');
        label.setAttribute('font-size', '11');
        label.setAttribute('opacity', '0.7');
        label.textContent = s.name;
        positionLabelsG.appendChild(label);
    });

    document.getElementById('positionedCount').textContent = `${positionedCount}/15`;
    document.getElementById('progressBar').style.width = `${(positionedCount / 15) * 100}%`;

    const pitch = document.getElementById('pitch');
    if (pitch && !pitch.hasAttribute('data-drop-enabled')) {
        pitch.setAttribute('data-drop-enabled', 'true');
        pitch.addEventListener('dragover', (e) => {
            e.preventDefault();
            try { e.dataTransfer.dropEffect = 'none'; } catch (err) {}
            dndLog('PITCH dragover', { clientX: e.clientX, clientY: e.clientY });
        });
        pitch.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dndLog('PITCH drop', { clientX: e.clientX, clientY: e.clientY });

            const source = e.dataTransfer.getData('source');
            const fromSlot = e.dataTransfer.getData('fromSlot') ? Number(e.dataTransfer.getData('fromSlot')) : 0;

            dndLog('PITCH drop dataTransfer', { source, fromSlot });
            try { removeDragGhost(); } catch (err) {}
            dragCandidate = null;

            if (source === 'field' && fromSlot > 0) {
                delete fieldAssignments[fromSlot];
                renderField();
                renderConnections();
                renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
            }
        });
    }
}

function showPlayerDetails(player, slotIdx) {
    const detailSection = document.getElementById('playerDetailSection');
    const detailContent = document.getElementById('playerDetailContent');

    const tacticalLinks = computeTacticalLinks();
    const connectedPositions = [];

    tacticalLinks.forEach(link => {
        if (link.fromPos === slotIdx && fieldAssignments[link.toPos]) {
            connectedPositions.push({
                player: fieldAssignments[link.toPos],
                pos: link.toPos,
                type: link.type
            });
        } else if (link.toPos === slotIdx && fieldAssignments[link.fromPos]) {
            connectedPositions.push({
                player: fieldAssignments[link.fromPos],
                pos: link.fromPos,
                type: link.type
            });
        }
    });

    const primaryConnections = connectedPositions.filter(c => c.type === 'primary').length;
    const secondaryConnections = connectedPositions.filter(c => c.type === 'secondary').length;

    detailContent.innerHTML = `
                <div style="margin-bottom: 12px;">
                    <div class="player-name" style="font-size: 16px; font-weight: 700; margin-bottom: 4px;">${player.name}</div>
                    <div class="player-role" style="font-size: 13px; color: var(--text-muted);">${player.profile}</div>
                    <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">Position ${slots[slotIdx - 1].pos} - ${slots[slotIdx - 1].name}</div>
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
                        💡 Les connexions de ce joueur sont maintenant en surbrillance sur le terrain
                    </div>
                </div>
            `;

    detailSection.style.display = 'block';
}

function hidePlayerDetails() {
    document.getElementById('playerDetailSection').style.display = 'none';
}

document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTeamFilter = btn.dataset.filter;
        renderConnections();
    });
});

document.querySelectorAll('[data-conn]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-conn]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentConnFilter = btn.dataset.conn;
        renderConnections();
    });
});

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = players.filter(p =>
        !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id) &&
        (p.name.toLowerCase().includes(searchTerm) || p.profile.toLowerCase().includes(searchTerm))
    );
    renderSidebar(filtered);
});

const compatibilityScores = {
    'A': { 'A': 0.5, 'B': 1.5, 'C': 1.2, 'D': 1.0 },
    'B': { 'A': 1.5, 'B': 1.0, 'C': 1.2, 'D': 1.0 },
    'C': { 'A': 1.2, 'B': 1.2, 'C': 1.2, 'D': 1.2 },
    'D': { 'A': 1.0, 'B': 1.0, 'C': 1.2, 'D': 0.7 }
};

function generateOptimalTeamComposition() {
    Object.keys(fieldAssignments).forEach(key => {
        delete fieldAssignments[key];
    });

    const tacticalLinks = computeTacticalLinks();
    const availablePlayers = [...players];
    const positionedSlots = {};

    function computeGoodPairRatio(assignments) {
        const placed = [];
        for (let s = 1; s <= 15; s++) {
            const p = assignments[s];
            if (p) placed.push(p);
        }

        let goodPairs = 0;
        let totalPairs = 0;
        for (let i = 0; i < placed.length; i++) {
            for (let j = i + 1; j < placed.length; j++) {
                const compat = compatibilityScores[placed[i].personalityType][placed[j].personalityType];
                totalPairs++;
                if (compat >= 1.2) goodPairs++;
            }
        }
        return totalPairs > 0 ? (goodPairs / totalPairs) : 0;
    }

    function incrementalScoreForSlot(slot, candidate, currentAssignments) {
        let score = 0;
        for (let s = 1; s <= 15; s++) {
            const other = currentAssignments[s];
            if (!other) continue;
            const compat = compatibilityScores[candidate.personalityType][other.personalityType];
            const link = tacticalLinks.find(l => (Number(l.fromPos) === slot && Number(l.toPos) === s) || (Number(l.toPos) === slot && Number(l.fromPos) === s));
            const weight = link ? (link.type === 'primary' ? 1.5 : 1.0) : 0.6;
            if (compat >= 1.2) score += 1 * weight;
            else if (compat >= 1.0) score += 0.5 * weight;
        }
        return score;
    }

    const avail = [...availablePlayers];
    for (let slot = 1; slot <= 15; slot++) {
        let best = null;
        let bestVal = -Infinity;
        for (let i = 0; i < avail.length; i++) {
            const cand = avail[i];
            const val = incrementalScoreForSlot(slot, cand, positionedSlots);
            if (val > bestVal) {
                bestVal = val;
                best = cand;
            }
        }
        if (best) {
            fieldAssignments[slot] = best;
            positionedSlots[slot] = best;
            const idx = avail.indexOf(best);
            if (idx > -1) avail.splice(idx, 1);
        }
    }

    let improved = true;
    let passes = 0;
    while (improved && passes < 4) {
        improved = false;
        passes++;
        const currentRatio = computeGoodPairRatio(fieldAssignments);

        const unplaced = players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id));
        for (let slot = 1; slot <= 15; slot++) {
            const original = fieldAssignments[slot];
            for (let u = 0; u < unplaced.length; u++) {
                const cand = unplaced[u];
                fieldAssignments[slot] = cand;
                const newRatio = computeGoodPairRatio(fieldAssignments);
                if (newRatio > currentRatio + 1e-6) {
                    unplaced[u] = original;
                    improved = true;
                    break;
                } else {
                    fieldAssignments[slot] = original;
                }
            }
            if (improved) break;
        }
    }


    renderField();
    renderConnections();
    renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
}

document.getElementById('optimizeTeamBtn').addEventListener('click', () => {
    generateOptimalTeamComposition();
});

document.getElementById('resetPositionsBtn').addEventListener('click', () => {
    Object.keys(fieldAssignments).forEach(key => {
        delete fieldAssignments[key];
    });
    renderField();
    renderConnections();
    renderSidebar(players);
});

document.addEventListener('mousemove', (e) => {
    // If we have a drag candidate (clicked but not moved yet), detect movement threshold
    if (!dragState && dragCandidate) {
        const dx = e.clientX - dragCandidate.startX;
        const dy = e.clientY - dragCandidate.startY;
        const distSq = dx * dx + dy * dy;
        if (distSq > 36) { // >6px movement
            // convert candidate to active drag
            dragState = {
                playerId: dragCandidate.playerId,
                fromSlot: dragCandidate.fromSlot,
                source: 'field'
            };
            try { dragCandidate.el.classList.remove('dragging-candidate'); } catch (err) {}
            try { dragCandidate.el.classList.add('dragging'); } catch (err) {}
            dndLog('CONVERT candidate->dragState', { ...dragState });
            try { updateDragGhost(e.clientX, e.clientY, dragState.playerId); } catch (err) {}
            dragCandidate = null;
        } else {
            // not moved enough yet
            return;
        }
    }

    if (!dragState) return;
    dndLog('DOC mousemove', { dragState: { ...dragState }, clientX: e.clientX, clientY: e.clientY });
    try { updateDragGhost(e.clientX, e.clientY, dragState.playerId); } catch (err) {}

    const element = document.elementFromPoint(e.clientX, e.clientY);
    const slot = element?.closest('[data-slot]');
    
    document.querySelectorAll('[data-slot]').forEach(s => {
        s.classList.remove('drag-over');
    });
    
    if (slot) {
        slot.classList.add('drag-over');
    }
});

document.addEventListener('mouseup', (e) => {
    // If we never converted the mousedown into a drag, treat it as a click
    if (!dragState) {
        if (dragCandidate) {
            dndLog('DOC mouseup: candidate -> click', { candidate: { ...dragCandidate }, clientX: e.clientX, clientY: e.clientY });
            const player = players.find(p => p.id === dragCandidate.playerId);
            if (player) {
                showPlayerModal(player, dragCandidate.fromSlot);
                selectedPlayerId = player.id;
                renderConnections();
            }
            try { dragCandidate.el.classList.remove('dragging-candidate'); } catch (err) {}
            dragCandidate = null;
            try { removeDragGhost(); } catch (err) {}
        }
        return;
    }
    dndLog('DOC mouseup', { dragState: { ...dragState }, clientX: e.clientX, clientY: e.clientY });

    const element = document.elementFromPoint(e.clientX, e.clientY);
    const slot = element?.closest('[data-slot]');
    
    document.querySelectorAll('[data-slot]').forEach(s => {
        s.classList.remove('drag-over');
    });

    const slotNum = slot ? Number(slot.getAttribute('data-slot')) : null;

    if (slotNum && slotNum > 0) {
        const player = players.find(p => p.id === dragState.playerId);
        if (player) {
            if (dragState.source === 'field' && dragState.fromSlot !== slotNum) {
                delete fieldAssignments[dragState.fromSlot];
            }
            fieldAssignments[slotNum] = player;
            renderField();
            renderConnections();
            renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
        }
    } else if (dragState.source === 'field') {
        // If we released and didn't target a slot, remove the player from its original slot.
        // This covers dropping on pitch background (no slot) as well as outside the pitch.
        dndLog('DOC mouseup: no slot targeted, removing from original slot', { fromSlot: dragState.fromSlot });
        const from = dragState.fromSlot;
        if (from && fieldAssignments[from]) {
            delete fieldAssignments[from];
            renderField();
            renderConnections();
            renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
        }
    }

    document.querySelectorAll('[data-slot]').forEach(s => {
        s.classList.remove('dragging');
    });
    try { removeDragGhost(); } catch (err) {}
    
    dragState = null;
});

// Ensure any legacy overlay is hidden — we now use per-card spotlighting
document.addEventListener('pointermove', (e) => {
    const playerListEl = document.getElementById('playerList');
    if (!playerListEl) return;
    if (playersOverlayEl) {
        try { playersOverlayEl.style.display = 'none'; } catch (err) {}
    }
    // nothing else here — per-card spotlight handled inside renderSidebar
}, { passive: true });

document.addEventListener('dragover', (e) => {
    e.preventDefault();
    dndLog('DOC dragover', { clientX: e.clientX, clientY: e.clientY });
});

document.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();

    dndLog('DOC drop', { hasDragState: !!dragState, clientX: e.clientX, clientY: e.clientY });

    try { removeDragGhost(); } catch (err) {}
    dragCandidate = null;

    if (dragState) {
        const element = document.elementFromPoint(e.clientX, e.clientY);
        const slot = element?.closest('[data-slot]');
        const slotNum = slot ? Number(slot.getAttribute('data-slot')) : null;

        if (slotNum && slotNum > 0) {
            const player = players.find(p => p.id === dragState.playerId);
            if (player) {
                if (dragState.source === 'field' && dragState.fromSlot !== slotNum) {
                    delete fieldAssignments[dragState.fromSlot];
                }
                fieldAssignments[slotNum] = player;
                renderField();
                renderConnections();
                renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
            }
        }
        // if we dropped but not on a slot, and the drag came from the field, remove the player
        if ((!slotNum || slotNum <= 0) && dragState.source === 'field') {
            const from = dragState.fromSlot;
            if (from && fieldAssignments[from]) {
                delete fieldAssignments[from];
                renderField();
                renderConnections();
                renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
            }
        }
        dragState = null;
        try { removeDragGhost(); } catch (err) {}
        return;
    }

    const playerId = Number(e.dataTransfer.getData('playerId'));
    const source = e.dataTransfer.getData('source');
    
    const element = document.elementFromPoint(e.clientX, e.clientY);
    const slot = element?.closest('[data-slot]');
    const slotNum = slot ? Number(slot.getAttribute('data-slot')) : null;

    if (slotNum && slotNum > 0 && source === 'sidebar') {
        const player = players.find(p => p.id === playerId);
        if (player) {
            fieldAssignments[slotNum] = player;
            removeDragGhost();
            renderField();
            renderConnections();
            renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
        }
    } else {
        // If dropping native DnD from a field-origin drag (dataTransfer), and not on a slot, remove assignment
        const fromSlot = e.dataTransfer.getData('fromSlot') ? Number(e.dataTransfer.getData('fromSlot')) : null;
        if ((!slotNum || slotNum <= 0) && source === 'field' && fromSlot && fieldAssignments[fromSlot]) {
            delete fieldAssignments[fromSlot];
            removeDragGhost();
            renderField();
            renderConnections();
            renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
        }
    }

    // Additional safeguard: if the dragged player (native or dragState) is not present on any slot after the drop
    // and the drag originated from the field, remove from its original slot to ensure it returns to sidebar.
    try {
        const droppedPlayerId = dragState ? dragState.playerId : (playerId || null);
        const originSource = dragState ? dragState.source : source;
        const originFrom = dragState ? dragState.fromSlot : (fromSlot || null);
        if (originSource === 'field' && droppedPlayerId) {
            const stillPlaced = Object.values(fieldAssignments).some(fp => fp && fp.id === droppedPlayerId);
            if (!stillPlaced && originFrom && fieldAssignments[originFrom]) {
                dndLog('DOC drop: cleanup removing from original slot', { playerId: droppedPlayerId, from: originFrom });
                delete fieldAssignments[originFrom];
                removeDragGhost();
                renderField();
                renderConnections();
                renderSidebar(players.filter(p => !Object.values(fieldAssignments).some(fp => fp && fp.id === p.id)));
            }
        }
    } catch (err) {}
});

renderSidebar(players);
renderField();
renderConnections();

