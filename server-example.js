

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(bodyParser.json());




const playersDatabase = require('./players-data.json');
let assignments = {}; 
let formations = {}; 




app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok',
        timestamp: new Date(),
        uptime: process.uptime()
    });
});


app.get('/api/players', (req, res) => {
    try {
        res.json({
            success: true,
            count: playersDatabase.length,
            data: playersDatabase
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.get('/api/players/:id', (req, res) => {
    try {
        const player = playersDatabase.find(p => p.id === parseInt(req.params.id));
        
        if (!player) {
            return res.status(404).json({ 
                success: false, 
                error: 'Joueur non trouvé' 
            });
        }
        
        res.json({
            success: true,
            data: player
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.get('/api/players/:id/compatibility', (req, res) => {
    try {
        const player = playersDatabase.find(p => p.id === parseInt(req.params.id));
        
        if (!player) {
            return res.status(404).json({ 
                success: false, 
                error: 'Joueur non trouvé' 
            });
        }
        
        res.json({
            success: true,
            playerId: player.id,
            playerName: player.name,
            compatibility: player.compat
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.get('/api/players/:id/stats', (req, res) => {
    try {
        const player = playersDatabase.find(p => p.id === parseInt(req.params.id));
        
        if (!player) {
            return res.status(404).json({ 
                success: false, 
                error: 'Joueur non trouvé' 
            });
        }
        
        
        const stats = {
            playerId: player.id,
            playerName: player.name,
            matches: 18,
            wins: 14,
            losses: 4,
            avgTeamTemp: 74,
            preferredPosition: player.preferredPosition,
            compatibilityAverage: Object.values(player.compat).reduce((a, b) => a + b, 0) / 39
        };
        
        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.post('/api/assignments', (req, res) => {
    try {
        const { slotId, playerId } = req.body;
        
        if (!slotId || !playerId) {
            return res.status(400).json({ 
                success: false, 
                error: 'slotId et playerId requis' 
            });
        }
        
        
        assignments[slotId] = playerId;
        
        res.json({
            success: true,
            message: `Joueur ${playerId} assigné au slot ${slotId}`,
            assignment: { slotId, playerId }
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.put('/api/compatibility', (req, res) => {
    try {
        const { player1Id, player2Id, score } = req.body;
        
        if (!player1Id || !player2Id || score === undefined) {
            return res.status(400).json({ 
                success: false, 
                error: 'Paramètres manquants' 
            });
        }
        
        
        console.log(`Compatibilité mise à jour: ${player1Id}↔${player2Id} = ${score}`);
        
        res.json({
            success: true,
            message: 'Compatibilité mise à jour',
            data: { player1Id, player2Id, score }
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.get('/api/formations/:id', (req, res) => {
    try {
        const formation = formations[req.params.id];
        
        if (!formation) {
            return res.status(404).json({ 
                success: false, 
                error: 'Formation non trouvée' 
            });
        }
        
        res.json({
            success: true,
            data: formation
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.post('/api/formations', (req, res) => {
    try {
        const { name, assignments } = req.body;
        
        if (!name || !assignments) {
            return res.status(400).json({ 
                success: false, 
                error: 'name et assignments requis' 
            });
        }
        
        const formationId = 'fm_' + Date.now();
        
        formations[formationId] = {
            id: formationId,
            name,
            assignments,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        res.json({
            success: true,
            message: 'Formation sauvegardée',
            formationId,
            data: formations[formationId]
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.get('/api/formations', (req, res) => {
    try {
        res.json({
            success: true,
            count: Object.keys(formations).length,
            data: Object.values(formations)
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});


app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route non trouvée',
        path: req.originalUrl
    });
});


app.use((err, req, res, next) => {
    console.error('Erreur serveur:', err);
    res.status(500).json({
        success: false,
        error: 'Erreur serveur interne',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});


app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   OMR Coach Dashboard API              ║
    ║   🚀 Server running on port ${PORT}     ║
    ║   📍 http:
    ╚════════════════════════════════════════╝
    
    Endpoints disponibles:
    - GET  /api/health              → Status du serveur
    - GET  /api/players             → Liste des 40 joueurs
    - GET  /api/players/:id         → Joueur spécifique
    - GET  /api/players/:id/compatibility → Matrice de compatibilité
    - GET  /api/players/:id/stats   → Statistiques du joueur
    - POST /api/assignments         → Sauvegarder une assignation
    - PUT  /api/compatibility       → Mettre à jour compatibilité
    - GET  /api/formations          → Lister les formations
    - GET  /api/formations/:id      → Charger une formation
    - POST /api/formations          → Sauvegarder une formation
    `);
});


