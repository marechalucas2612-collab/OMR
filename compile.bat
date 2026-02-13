@echo off
REM Script de compilation TypeScript pour le système de compatibilité tactique
REM Utilise les chemins complets pour contourner les problèmes de PATH PowerShell

setlocal enabledelayedexpansion

REM Définir les chemins
set NPM_PATH=%APPDATA%\npm
set PROJECT_DIR=%~dp0
set DIST_DIR=%PROJECT_DIR%dist

REM Vérifier si Node.js est accessible
where /q node
if errorlevel 1 (
    echo ❌ ERREUR: Node.js n'est pas installé
    echo Installez Node.js depuis: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo ==================================================
echo   Compilation TypeScript - Système Tactique
echo ==================================================
echo.
echo 📁 Répertoire: %PROJECT_DIR%
echo 📦 Destination: %DIST_DIR%
echo.

REM Créer le dossier dist s'il n'existe pas
if not exist "%DIST_DIR%" (
    mkdir "%DIST_DIR%"
    echo 📁 Dossier dist créé
)

REM Compiler TypeScript
echo ⏳ Compilation en cours...
echo.

call "%NPM_PATH%\tsc.cmd" ^
    types.ts ^
    compatibility.ts ^
    connections.ts ^
    tacticalUI.ts ^
    --target ES2020 ^
    --module ESNext ^
    --outDir dist ^
    --strict ^
    --declaration ^
    --sourceMap

if errorlevel 1 (
    echo.
    echo ❌ Erreur lors de la compilation
    pause
    exit /b 1
)

echo.
echo ✅ Compilation réussie!
echo.
echo 📊 Fichiers générés:
for %%f in ("%DIST_DIR%\*.js") do echo   - %%~nf
echo.
echo 🚀 Prochaines étapes:
echo   1. Inclure les fichiers dans index.html
echo   2. Importer dans app.js
echo   3. Tester avec les données réelles
echo.

pause
