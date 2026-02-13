


const CONFIG = {
    
    API_BASE_URL: process.env.API_URL || 'http:
    
    
    REQUEST_TIMEOUT: 10000,
    
    
    FALLBACK_TO_LOCAL: true,
    
    
    DEBUG: false
};


async function fetchPlayersData() {
    try {
        if (CONFIG.DEBUG) console.log('📡 Chargement des joueurs depuis API...');
        
        const response = await fetch(`${CONFIG.API_BASE_URL}/players`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: CONFIG.REQUEST_TIMEOUT
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (CONFIG.DEBUG) console.log('✅ Données reçues:', data);
        
        return data;
    } catch (error) {
        console.error('❌ Erreur API:', error);
        
        if (CONFIG.FALLBACK_TO_LOCAL && typeof playersDatabase !== 'undefined') {
            console.warn('⚠️ Utilisation des données locales (playersDatabase)');
            return playersDatabase;
        }
        
        throw error;
    }
}


async function fetchPlayerCompatibility(playerId) {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/players/${playerId}/compatibility`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) throw new Error('Erreur API');
        
        return await response.json();
    } catch (error) {
        console.error(`❌ Erreur compatibilité joueur ${playerId}:`, error);
        return null;
    }
}


async function savePlayerAssignment(slotId, playerId) {
    try {
        if (CONFIG.DEBUG) console.log(`📤 Sauvegarde: Joueur ${playerId} → Position ${slotId}`);
        
        const response = await fetch(`${CONFIG.API_BASE_URL}/assignments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                slotId,
                playerId,
                timestamp: new Date().toISOString()
            })
        });

        if (!response.ok) throw new Error('Erreur API');
        
        if (CONFIG.DEBUG) console.log('✅ Assignation sauvegardée');
        
        return await response.json();
    } catch (error) {
        console.warn('⚠️ Impossible de sauvegarder l\'assignation:', error);
        return null;
    }
}


async function updateCompatibility(player1Id, player2Id, score) {
    try {
        if (CONFIG.DEBUG) console.log(`📤 Update: Compatibilité ${player1Id}↔${player2Id} = ${score}`);
        
        const response = await fetch(`${CONFIG.API_BASE_URL}/compatibility`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                player1Id,
                player2Id,
                score,
                timestamp: new Date().toISOString()
            })
        });

        if (!response.ok) throw new Error('Erreur API');
        
        return await response.json();
    } catch (error) {
        console.error('❌ Erreur update compatibilité:', error);
        return null;
    }
}


async function loadFormation(formationId) {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/formations/${formationId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) throw new Error('Formation non trouvée');
        
        return await response.json();
    } catch (error) {
        console.error('❌ Erreur chargement formation:', error);
        return null;
    }
}


async function saveFormation(formationName, assignments) {
    try {
        if (CONFIG.DEBUG) console.log(`📤 Sauvegarde formation: "${formationName}"`);
        
        const response = await fetch(`${CONFIG.API_BASE_URL}/formations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formationName,
                assignments,
                timestamp: new Date().toISOString()
            })
        });

        if (!response.ok) throw new Error('Erreur API');
        
        return await response.json();
    } catch (error) {
        console.error('❌ Erreur sauvegarde formation:', error);
        return null;
    }
}


async function fetchPlayerStats(playerId) {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/players/${playerId}/stats`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) throw new Error('Stats non trouvées');
        
        return await response.json();
    } catch (error) {
        console.error(`❌ Erreur stats joueur ${playerId}:`, error);
        return null;
    }
}


async function testAPIConnection() {
    try {
        if (CONFIG.DEBUG) console.log('🧪 Test connexion API...');
        
        const response = await fetch(`${CONFIG.API_BASE_URL}/health`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        console.log('✅ API en ligne et accessible');
        return true;
    } catch (error) {
        console.warn('⚠️ API non accessible:', error.message);
        return false;
    }
}


if (typeof window !== 'undefined') {
    window.OMR_API = {
        fetchPlayersData,
        fetchPlayerCompatibility,
        savePlayerAssignment,
        updateCompatibility,
        loadFormation,
        saveFormation,
        fetchPlayerStats,
        testAPIConnection,
        CONFIG
    };
}


console.log('🎯 OMR API Config loaded');
if (CONFIG.DEBUG) console.log('API Base URL:', CONFIG.API_BASE_URL);


