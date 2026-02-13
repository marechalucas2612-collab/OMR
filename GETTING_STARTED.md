# OMR Club - Coach Dashboard
## Guide de Démarrage Rapide

---

## 📁 Structure du Projet

```
OMR/
├── index.html              ← Interface principale (Frontend)
├── style.css               ← Styles et thème
├── players-data.js         ← Base de données des 40 joueurs
├── config.js               ← Configuration et fonctions API
├── server-example.js       ← Backend Node.js (optionnel)
├── package.json            ← Dépendances NPM
├── .env.example            ← Variables d'environnement
├── README.md               ← Documentation complète
├── GETTING_STARTED.md      ← Ce fichier
└── /api                    ← (À créer) Endpoints API
```

---

## 🚀 Démarrage RAPIDE (Frontend seul - Mode Local)

### 1️⃣ Dossier du projet
```bash
cd "c:\Users\carro\OneDrive\Desktop\DEV PRO\OMR"
```

### 2️⃣ Lancer serveur Python simple
```bash
python -m http.server 8000
```

### 3️⃣ Ouvrir dans le navigateur
```
http://localhost:8000
```

✅ **C'est prêt !** Le dashboard fonctionne avec les données locales (`playersDatabase` du fichier `players-data.js`)

---

## 🔌 Intégration avec Backend (Optional - Pour Persistance)

### Prérequis
- Node.js 14+ installé
- npm installé

### 1️⃣ Installer les dépendances
```bash
npm install
```

### 2️⃣ Lancer le serveur backend
```bash
npm start
# Ou avec auto-reload en dev:
npm run dev
```

Le serveur démarre sur: `http://localhost:5000`

### 3️⃣ Modifier `config.js` (optionnel)

Par défaut, le frontend utilise les données locales. Pour utiliser l'API:

```javascript
// Dans config.js - modifier:
const CONFIG = {
    API_BASE_URL: 'http://localhost:5000/api',  // ← Votre API
    FALLBACK_TO_LOCAL: false,  // ← Ne pas utiliser données locales
    DEBUG: true
};
```

### 4️⃣ Charger depuis l'API dans `index.html`

Remplacer:
```javascript
const players = playersDatabase.map(p => ({ ... }));
```

Par:
```javascript
let players = [];
(async () => {
    players = await OMR_API.fetchPlayersData();
    renderSidebar(players);
    renderField();
})();
```

---

## 📊 Endpoints API Disponibles

**Base URL:** `http://localhost:5000/api`

### Consulter les données

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/health` | Vérifier l'API |
| GET | `/players` | Liste complète (40 joueurs) |
| GET | `/players/:id` | Joueur spécifique |
| GET | `/players/:id/compatibility` | Matrice de compatibilité |
| GET | `/players/:id/stats` | Stats du joueur |
| GET | `/formations` | Lister les formations |
| GET | `/formations/:id` | Charger une formation |

### Modifier les données

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/assignments` | Assigner joueur → Position |
| PUT | `/compatibility` | Mettre à jour compatibilité |
| POST | `/formations` | Sauvegarder formation |

---

## 🧪 Tester l'API avec cURL

```bash
# Vérifier la connexion
curl http://localhost:5000/api/health

# Récupérer tous les joueurs
curl http://localhost:5000/api/players

# Récupérer un joueur
curl http://localhost:5000/api/players/1

# Récupérer compatibilité du joueur 1
curl http://localhost:5000/api/players/1/compatibility

# Sauvegarder une assignation
curl -X POST http://localhost:5000/api/assignments \
  -H "Content-Type: application/json" \
  -d '{"slotId": 1, "playerId": 15}'
```

---

## 🗄️ Connecter une VRAIE Base de Données

### Option A: MongoDB

```bash
npm install mongoose
```

Modifier `server-example.js`:
```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/omr-club');

const playerSchema = new mongoose.Schema({
    id: Number,
    name: String,
    profile: String,
    compat: Object
});

const Player = mongoose.model('Player', playerSchema);

app.get('/api/players', async (req, res) => {
    const players = await Player.find();
    res.json({ success: true, data: players });
});
```

### Option B: PostgreSQL

```bash
npm install pg
```

Modifier `server-example.js`:
```javascript
const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.POSTGRESQL_URI
});

app.get('/api/players', async (req, res) => {
    const result = await client.query('SELECT * FROM players');
    res.json({ success: true, data: result.rows });
});
```

---

## 📋 Workflow Complet

### Phase 1: Développement Local ✅
```bash
cd OMR
python -m http.server 8000
# Ouvrir http://localhost:8000
# ✅ Fonctionne avec données locales
```

### Phase 2: Ajouter Backend
```bash
npm install
npm start
# Modifiez config.js pour utiliser l'API
# ✅ Dashboard connectable au serveur
```

### Phase 3: Connecter DB
```bash
# Adapter server.js pour MySQL/MongoDB/PostgreSQL
npm start
# ✅ Données persistantes
```

### Phase 4: Déployer
```bash
# Push sur Heroku / Vercel / Votre serveur
# Frontend sur CDN
# Backend sur serveur prod
```

---

## 🐛 Dépannage

### "Impossible de charger depuis API"
→ Vérifier que le serveur est lancé: `npm start`
→ Vérifier `API_BASE_URL` dans `config.js`
→ Ouvrir console (F12) pour voir les erreurs

### "Données ne se sauvegardent pas"
→ Normal si vous utilisez données locales
→ Connecter l'API pour persister (voir Phase 2)

### "Erreur CORS"
→ Ajouter dans `server-example.js`:
```javascript
app.use(cors({
    origin: 'http://localhost:8000'
}));
```

---

## 💡 Tips

- **Données locales = Plus rapide pour dev**
- **API = Nécessaire pour multi-utilisateur**
- **Cache = Utiliser localStorage pour offline**
- **Import/Export = Prévoir un backup JSON**

---

## 📞 Support

Tous les fichiers contiennent des commentaires détaillés.
Consultez `README.md` pour la documentation complète.

---

## ✅ Checklist Mise en Place

- [ ] Frontend fonctionne localement (Python http.server)
- [ ] Données affichées correctement (40 joueurs)
- [ ] Drag & drop fonctionne
- [ ] Selection et lignes de compatibilité OK
- [ ] Node.js installé
- [ ] npm install exécuté
- [ ] Serveur backend lance (npm start)
- [ ] API répond (curl test)
- [ ] Frontend connecté à API
- [ ] Données persistent après reload

---

**Bonne chance ! 🏉**
