Write-Host "------------------------------------------------"
Write-Host "🌐 STARTING FEDRAL WEB SYSTEM (Windows)"
Write-Host "------------------------------------------------"

$cwd = Get-Location

# 1. Ensure Backend is running (Port 8000)
$backendPort = 8000
$frontendPort = 5173

$backendRunning = Get-NetTCPConnection -LocalPort $backendPort -State Listen -ErrorAction SilentlyContinue

if ($backendRunning) {
    Write-Host "✅ Backend already running on http://127.0.0.1:$backendPort"
}
else {
    Write-Host "⚙️  Starting FEDRAL Backend (Port $backendPort)..."
    $env:PYTHONPATH = "$env:PYTHONPATH;$cwd\backend"
    $pythonExe = "$cwd\.venv\Scripts\python.exe"
    Start-Process -FilePath $pythonExe -ArgumentList "-m", "uvicorn", "app.main:app", "--app-dir", "backend", "--host", "127.0.0.1", "--port", "$backendPort" -RedirectStandardOutput "$cwd\backend.log" -RedirectStandardError "$cwd\backend_err.log" -WindowStyle Hidden
    Start-Sleep -Seconds 2
}

# 2. Ensure Frontend is running (Port 5173)
$frontendRunning = Get-NetTCPConnection -LocalPort $frontendPort -State Listen -ErrorAction SilentlyContinue

if ($frontendRunning) {
    Write-Host "✅ Frontend already running on http://localhost:$frontendPort"
}
else {
    Write-Host "⚙️  Starting Frontend (Port $frontendPort)..."
    Set-Location frontend
    Start-Process -FilePath "cmd.exe" -ArgumentList "/c", "npm run dev > frontend.log 2>&1" -WindowStyle Hidden
    Set-Location ..
    
    Write-Host "   Waiting for frontend to initialize..."
    for ($i = 1; $i -le 15; $i++) {
        $frontendRunning = Get-NetTCPConnection -LocalPort $frontendPort -State Listen -ErrorAction SilentlyContinue
        if ($frontendRunning) {
            Write-Host "✅ Frontend initialized."
            break
        }
        Start-Sleep -Seconds 1
    }
}

# 3. Open in Browser
Write-Host "🌐 Opening FEDRAL.AI in your browser..."
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "✨ FEDRAL.AI is ready!"
Write-Host "   - Web UI:  http://localhost:5173"
Write-Host "   - API:     http://localhost:8000"
Write-Host ""
