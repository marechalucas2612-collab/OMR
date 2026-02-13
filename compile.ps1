# Script de compilation TypeScript pour le système de compatibilité tactique
# À exécuter avec: .\compile.ps1

Write-Host ""
Write-Host "=================================================="
Write-Host "  Compilation TypeScript - Système Tactique" -ForegroundColor Cyan
Write-Host "=================================================="
Write-Host ""

# Définir les chemins
$npmPath = "$env:APPDATA\npm"
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$distDir = Join-Path $projectDir "dist"
$tscCmd = Join-Path $npmPath "tsc.cmd"

# Vérifier si tsc est accessible
if (-not (Test-Path $tscCmd)) {
    Write-Host "❌ ERREUR: TypeScript n'est pas installé" -ForegroundColor Red
    Write-Host ""
    Write-Host "Installation requise:"
    Write-Host "  npm install -g typescript"
    Write-Host ""
    Read-Host "Appuyez sur Entrée pour quitter"
    exit 1
}

Write-Host "📁 Répertoire: $projectDir" -ForegroundColor Yellow
Write-Host "📦 Destination: $distDir" -ForegroundColor Yellow
Write-Host ""

# Créer le dossier dist s'il n'existe pas
if (-not (Test-Path $distDir)) {
    New-Item -ItemType Directory -Path $distDir | Out-Null
    Write-Host "📁 Dossier dist créé" -ForegroundColor Green
}

# Compiler TypeScript
Write-Host "⏳ Compilation en cours..." -ForegroundColor Cyan
Write-Host ""

$files = @(
    "types.ts",
    "compatibility.ts",
    "connections.ts",
    "tacticalUI.ts"
)

$args = $files + @(
    "--target", "ES2020",
    "--module", "ESNext",
    "--outDir", "dist",
    "--strict",
    "--declaration",
    "--sourceMap"
)

& $tscCmd $args

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Compilation réussie!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📊 Fichiers générés:" -ForegroundColor Cyan
    
    Get-ChildItem -Path $distDir -Filter "*.js" | ForEach-Object {
        Write-Host "   - $($_.Name)" -ForegroundColor White
    }
    
    Write-Host ""
    Write-Host "📸 Fichiers de déclaration TypeScript (.d.ts):" -ForegroundColor Cyan
    Get-ChildItem -Path $distDir -Filter "*.d.ts" | ForEach-Object {
        Write-Host "   - $($_.Name)" -ForegroundColor White
    }
    
    Write-Host ""
    Write-Host "📈 Tailles:" -ForegroundColor Cyan
    $totalSize = (Get-ChildItem -Path $distDir -Filter "*.js" | Measure-Object -Property Length -Sum).Sum
    Write-Host "   Total JS: $([math]::Round($totalSize / 1KB, 2)) KB" -ForegroundColor White
    
    Write-Host ""
    Write-Host "🚀 Prochaines étapes:" -ForegroundColor Green
    Write-Host "   1. Inclure les fichiers JS dans index.html"
    Write-Host "   2. Importer dans app.js"
    Write-Host "   3. Tester avec les données réelles"
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Erreur lors de la compilation" -ForegroundColor Red
    exit 1
}

Read-Host "Appuyez sur Entrée pour continuer"
