Write-Host "------------------------------------------------"
Write-Host "🚀 STARTING FEDRAL HOSPITAL SYSTEM (Windows)"
Write-Host "------------------------------------------------"

$cwd = Get-Location

# 1. Ensure Backend is running (Port 8000)
$backendPort = 8000

$backendRunning = Get-NetTCPConnection -LocalPort $backendPort -State Listen -ErrorAction SilentlyContinue

if ($backendRunning) {
    Write-Host "✅ Backend already running on http://127.0.0.1:$backendPort"
}
else {
    Write-Host "⚙️  Starting FEDRAL Backend (Port $backendPort)..."
    $env:PYTHONPATH = "$env:PYTHONPATH;$cwd\backend"
    $pythonExe = "$cwd\.venv\Scripts\python.exe"
    Start-Process -FilePath $pythonExe -ArgumentList "-m", "uvicorn", "app.main:app", "--app-dir", "backend", "--host", "127.0.0.1", "--port", "$backendPort" -RedirectStandardOutput "$cwd\backend.log" -RedirectStandardError "$cwd\backend_err.log" -WindowStyle Hidden
    Write-Host "   Backend started"
    Start-Sleep -Seconds 2
}

# 2. Launch Electron App
$electronDir = "$cwd\desktop-agent"
Write-Host "💻 Launching Hospital Agent App..."
Set-Location $electronDir

# Execute npm run electron:dev and wait for it
try {
    npm run electron:dev
}
finally {
    Set-Location $cwd
}
