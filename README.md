# OMR Club - Coach Dashboard
## Documentation - Intégration Base de Données

---

## 📋 Structure Actuelle

### Fichiers:
- **index.html** → Interface principale (terrain + sidebar + tactical panel)
- **style.css** → Styles (thème sombre, emeraude/violet)
- **players-data.js** → Base de données des 40 joueurs avec compatibilités
- **README.md** → Ce fichier

---

## 🗂️ Structure des Données des Joueurs

Chaque joueur dans `playersDatabase` (players-data.js):

```javascript
{
    id: 1,                              // ID unique (1-40)
    name: "Antoine Dubois",             // Nom complet
    profile: "Connector",               // ARGIOS Profile: Connector, Organizer, Strategist, 
                                        //                 Executor, Analyst, Inventor, Motivator
    initials: "AD",                     // 2-3 caractères pour affichage sur terrain
    preferredPosition: 1,               // Position préférée (1-15) ou null
    compat: {                           // Compatibilité avec autres joueurs (0-100)
        2: 85,
        3: 78,
        4: 92,
        // ... d'autres joueurs
    }
}
```

### Types de profils ARGIOS:
- **Connector** → Lie les gens ensemble, crée du lien
- **Organizer** → Organise, structure, gère l'ordre
- **Strategist** → Réfléchit, planifie, analyse les stratégies
- **Executor** → Exécute, agit, brise les obstacles
- **Analyst** → Analyse, examine, vérifie les détails
- **Inventor** → Innove, crée, explore de nouvelles idées
- **Motivator** → Inspire, motive, booste l'énergie

---

## 🔄 Comment Intégrer une Vraie Base de Données

### Option 1: API REST (Recommandée)

Créer un fichier `config.js`:

```javascript
// config.js
const API_BASE_URL = 'http://localhost:5000/api';  // ou votre serveur

async function fetchPlayersData() {
    try {
        const response = await fetch(`${API_BASE_URL}/players`);
        if (!response.ok) throw new Error('Erreur API');
        return await response.json();
    } catch (error) {
        console.error('Erreur de chargement des joueurs:', error);
        return playersDatabase; // Fallback sur les données locales
    }
}
```

Puis dans `index.html`, remplacer:

```javascript
const players = playersDatabase.map(p => ({
    // ...
}));
```

Par:

```javascript
// Charger les données depuis API
let players = [];
(async () => {
    const data = await fetchPlayersData();
    players = data.map(p => ({
        id: p.id,
        name: p.name,
        profile: p.profile,
        initials: p.initials,
        compat: p.compat,
        preferredPosition: p.preferredPosition
    }));
    
    // Initialiser le dashboard après chargement
    renderSidebar(players);
    renderField();
})();
```

### Option 2: Base de Données JSON (Simple, pour dev)

Créer `data.json`:

```json
{
    "players": [
        {
            "id": 1,
            "name": "Antoine Dubois",
            "profile": "Connector",
            ...
        }
    ]
}
```

Puis charger:

```javascript
fetch('data.json')
    .then(r => r.json())
    .then(data => {
        players = data.players;
        renderSidebar(players);
        renderField();
    });
```

### Option 3: Backend Node.js + MongoDB

Exemple endpoint `/api/players`:

```javascript
// server.js (Node.js)
app.get('/api/players', async (req, res) => {
    const players = await Players.find().lean();
    res.json(players);
});

app.get('/api/players/:id/compat', async (req, res) => {
    const player = await Players.findById(req.params.id);
    res.json(player.compat);
});
```

---

## 📡 Format d'Échange API (Recommandé)

Endpoint: `GET /api/players`

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Antoine Dubois",
            "profile": "Connector",
            "initials": "AD",
            "preferredPosition": 1,
            "compat": {
                "2": 85,
                "3": 78,
                ...
            }
        },
        ...
    ]
}
```

Endpoint: `PUT /api/players/:id/compat/:otherId`

**Request body:**
```json
{
    "score": 92
}
```

---

## 🔌 Intégration Pas à Pas

1. **Créer le fichier d'export/fetch** (config.js ou équivalent)

2. **Modifier le chargement** dans index.html:
   ```javascript
   // Au lieu de:
   const players = playersDatabase.map(...)
   
   // Faire:
   const playersData = await fetchPlayersData();
   const players = playersData.map(...)
   ```

3. **Tester localement** avec les données statiques (playersDatabase)

4. **Déployer le backend** avec l'API

5. **Mettre à jour API_BASE_URL** en production

---

## 🛠️ Démarrage Rapide (Local)

### Serveur Python (pour tester localement):

```bash
cd "c:\Users\carro\OneDrive\Desktop\DEV PRO\OMR"
python -m http.server 8000
```

Puis ouvrir: `http://localhost:8000`

---

## 💾 Sauvegarder les Changements

Actuellement, quand un joueur est drag & drop sur le terrain, les données sont modifiées **uniquement en JavaScript** (mémoire du navigateur).

Pour persister les changements:

```javascript
// Dans renderField() au moment du drop:
async function savePlayerAssignment(slotId, playerId) {
    await fetch(`${API_BASE_URL}/assignments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            slotId,
            playerId,
            timestamp: new Date()
        })
    });
}
```

---

## 📊 Exemple de Compatibilité Réelle

Les valeurs de compatibilité (0-100) représentent:
- **70-100**: Vert - Bonne collaboration
- **40-69**: Jaune - Collaboration neutre
- **0-39**: Rouge - Problèmes potentiels

Ces valeurs pourraient provenir de:
- Tests ARGIOS historiques
- Retours de matchs passés
- Analyses d'équipe
- Machine learning sur les performances

---

## 🔐 Authentification (Si nécessaire)

```javascript
async function fetchWithAuth(url, options = {}) {
    const token = localStorage.getItem('auth_token');
    const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    return fetch(url, { ...options, headers });
}
```

---

## 📱 Format Mobile

Le dashboard est responsive. Sur mobile:
- Le terrain prend la full width
- La sidebar se replie
- Les contrôles s'adaptent

---

## 🚀 Prochaines Étapes

1. ✅ Préparer la structure des données ← **DONE**
2. Créer l'API backend
3. Intégrer authentification (login coach)
4. Ajouter persistance des formations
5. Ajouter historique des matchs
6. Intégrer vraie base de données (MongoDB, PostgreSQL, etc.)
7. Ajouter système d'export PDF

---

## ❓ Questions?

Le code est structuré pour être facilement extensible. Chaque fonction majeure est bien isolée:
- `renderSidebar()` → Affichage liste
- `renderField()` → Affichage terrain
- `renderConnections()` → Affichage compatibilité
- `selectPlayer()` → Gestion sélection

Vous pouvez modifier chaque partie indépendamment !

