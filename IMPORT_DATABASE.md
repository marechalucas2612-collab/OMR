# 🎯 Guide d'Importation de Base de Données Joueurs

Ce guide explique comment importer une vraie base de données avec les joueurs réels, leurs noms, et leurs profils de personnalité.

## 📋 Méthode 1: Importer depuis un fichier JSON

### Étape 1: Créer votre fichier JSON

Créez un fichier `players-database.json` à la racine du projet avec la structure suivante:

```json
{
  "players": [
    {
      "id": 1,
      "name": "Antoine Dupont",
      "initials": "AD",
      "profile": "Meneur de jeu",
      "personalityType": "A",
      "club": "Toulouse",
      "position": "Demi de mêlée",
      "number": 9
    },
    {
      "id": 2,
      "name": "Grégory Alldritt",
      "initials": "GA",
      "profile": "Battant",
      "personalityType": "B",
      "club": "La Rochelle",
      "position": "N°8",
      "number": 8
    },
    {
      "id": 3,
      "name": "Maxime Médard",
      "initials": "MM",
      "profile": "Régulateur",
      "personalityType": "C",
      "club": "Toulouse",
      "position": "Arrière",
      "number": 15
    }
  ]
}
```

### Étape 2: Charger le JSON dans app.js

Remplacez la création des joueurs au début de `app.js`:

```javascript
let players = [];

// Charger les joueurs depuis le JSON
async function loadPlayers() {
    try {
        const response = await fetch('players-database.json');
        const data = await response.json();
        players = data.players;
        console.log(`${players.length} joueurs chargés`);
        
        // Initialiser l'app après le chargement
        initializeApp();
    } catch (error) {
        console.error('Erreur lors du chargement des joueurs:', error);
        // Fallback sur les données de test
        createDefaultPlayers();
        initializeApp();
    }
}

function createDefaultPlayers() {
    players = Array.from({ length: 40 }, (_, i) => ({
        id: i + 1,
        name: `Joueur ${i + 1}`,
        initials: `J${i + 1}`,
        profile: ['Inventeur', 'Organisateur', 'Truc', 'bidule'][i % 4],
        personalityType: ['A', 'B', 'C', 'D'][i % 4]
    }));
}

// Charger les joueurs au démarrage
loadPlayers();
```

Ensuite, enveloppez le code d'initialisation dans une fonction:

```javascript
function initializeApp() {
    renderSidebar(players);
    renderField();
    renderConnections();
}
```

---

## 📊 Méthode 2: Importer depuis un Google Sheets

### Étape 1: Créer votre feuille Google Sheets

Créez une feuille avec les colonnes suivantes:
- **ID** (numéro unique)
- **Nom** (nom complet du joueur)
- **Initiales** (2-3 lettres)
- **Profil** (rôle/fonction)
- **Type Personnalité** (A, B, C, ou D)
- **Club** (optionnel)
- **Position** (optionnel)
- **Numéro** (optionnel)

### Étape 2: Publier en tant que CSV

1. Allez dans **Fichier** → **Télécharger** → **Valeurs séparées par des virgules (CSV)**
2. Agissez comme document CSV

### Étape 3: Convertir CSV en JSON

Créez un utilitaire `csv-to-json.js`:

```javascript
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',');
    
    return lines.slice(1).map((line, idx) => {
        const values = line.split(',');
        return {
            id: idx + 1,
            name: values[1]?.trim() || `Joueur ${idx + 1}`,
            initials: values[2]?.trim() || 'XX',
            profile: values[3]?.trim() || 'Profileur',
            personalityType: values[4]?.trim() || 'C',
            club: values[5]?.trim(),
            position: values[6]?.trim(),
            number: parseInt(values[7]) || null
        };
    });
}

// Utilisation
fetch('your-spreadsheet.csv')
    .then(r => r.text())
    .then(csv => {
        players = parseCSV(csv);
        initializeApp();
    });
```

---

## 🗄️ Méthode 3: Importer depuis une API externe

### Exemple avec une API REST:

```javascript
async function loadPlayersFromAPI() {
    try {
        const response = await fetch('https://api.yourserver.com/api/players', {
            headers: {
                'Authorization': 'Bearer YOUR_TOKEN',
                'Content-Type': 'application/json'
            }
        });
        
        const data = await response.json();
        
        // Mapper les données de l'API au format attendu
        players = data.players.map((p, idx) => ({
            id: p.id || idx + 1,
            name: p.fullName || p.name,
            initials: (p.firstName?.[0] + p.lastName?.[0]).toUpperCase(),
            profile: p.role || 'Joueur',
            personalityType: p.personalityType || assignPersonalityType(p),
            club: p.club,
            position: p.position,
            number: p.jerseyNumber
        }));
        
        initializeApp();
    } catch (error) {
        console.error('Erreur API:', error);
    }
}
```

---

## 🧠 Assignation Automatique du Type de Personnalité

Si vous n'avez pas les types de personnalité, vous pouvez les assigner automatiquement:

```javascript
function assignPersonalityType(player) {
    const positionMap = {
        'Meneur': 'A',           // Stratège
        'N°8': 'B',              // Moteur
        'Deuxième ligne': 'C',   // Régulateur
        'Ailier': 'D'            // Instinctif
    };
    
    const position = player.position || '';
    
    for (const [key, type] of Object.entries(positionMap)) {
        if (position.includes(key)) return type;
    }
    
    // Assignation aléatoire par défaut
    return ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)];
}
```

---

## 📝 Structure Complète pour une Vraie Équipe

Exemple de `players-database.json` avec une vraie équipe de rugby:

```json
{
  "players": [
    {
      "id": 1,
      "name": "Antoine Dupont",
      "initials": "AD",
      "profile": "Meneur de jeu",
      "personalityType": "A",
      "club": "Toulouse",
      "position": "Demi de mêlée",
      "number": 9
    },
    {
      "id": 2,
      "name": "Grégory Alldritt",
      "initials": "GA",
      "profile": "Battant",
      "personalityType": "B",
      "club": "La Rochelle",
      "position": "N°8",
      "number": 8
    },
    {
      "id": 3,
      "name": "Maxime Médard",
      "initials": "MM",
      "profile": "Arrière de confiance",
      "personalityType": "C",
      "club": "Toulouse",
      "position": "Arrière",
      "number": 15
    },
    {
      "id": 4,
      "name": "Louis Bielle-Biarrey",
      "initials": "LBB",
      "profile": "Ailier dynamique",
      "personalityType": "D",
      "club": "La Rochelle",
      "position": "Ailier",
      "number": 11
    }
  ]
}
```

---

## 🔧 Utilisation Complète dans app.js

Voici un template complet:

```javascript
let players = [];

// Configuration
const CONFIG = {
    dataSource: 'JSON', // 'JSON', 'CSV', ou 'API'
    jsonPath: 'players-database.json',
    apiEndpoint: 'https://api.yourserver.com/players'
};

async function loadPlayers() {
    try {
        if (CONFIG.dataSource === 'JSON') {
            const response = await fetch(CONFIG.jsonPath);
            const data = await response.json();
            players = data.players;
        } else if (CONFIG.dataSource === 'API') {
            await loadPlayersFromAPI();
        }
        
        console.log(`✅ ${players.length} joueurs chargés`);
        initializeApp();
    } catch (error) {
        console.error('❌ Erreur de chargement:', error);
        createDefaultPlayers();
        initializeApp();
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

function initializeApp() {
    renderSidebar(players);
    renderField();
    renderConnections();
    document.getElementById('optimizeTeamBtn').addEventListener('click', generateOptimalTeamComposition);
}

// Charger au démarrage
loadPlayers();
```

---

## ✨ Astuces Pratiques

### 1. **Valider votre fichier JSON**
```bash
# Utilisez un validateur en ligne ou en terminal
node -e "console.log(JSON.stringify(require('./players-database.json'), null, 2))"
```

### 2. **Ajouter de la persistance (localStorage)**
```javascript
function savePlayers() {
    localStorage.setItem('players', JSON.stringify(players));
    console.log('✅ Joueurs sauvegardés');
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('players');
    if (saved) {
        players = JSON.parse(saved);
        return true;
    }
    return false;
}
```

### 3. **Exporter la composition en JSON**
```javascript
function exportTeamComposition() {
    const composition = Object.entries(fieldAssignments)
        .map(([slot, player]) => ({
            position: footballPositions[slot - 1]?.name,
            number: slot,
            player: player?.name
        }));
    
    const json = JSON.stringify(composition, null, 2);
    console.log(json);
    // Télécharger le fichier
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'composition.json';
    a.click();
}
```

---

## 🚀 Prochaines Étapes

1. ✅ Créez votre fichier `players-database.json`
2. ✅ Mettez à jour `app.js` pour charger les données
3. ✅ Testez l'importation dans le navigateur
4. ✅ Système de compatibilité automatique qui s'applique
5. ✅ Utilisez le bouton "Composition Optimale" pour générer l'équipe!

