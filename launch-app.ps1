$ErrorActionPreference = "Stop"
$appDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
$serverScript = Join-Path $appDirectory "app-server.js"
$appUrl = "http://127.0.0.1:41737/"
$healthUrl = "http://127.0.0.1:41737/__health"

try {
	$nodeCommand = Get-Command node.exe -ErrorAction Stop
	$chromeCandidates = @(
		"$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
		"${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
		"$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe",
		"$env:ProgramFiles(x86)\Microsoft\Edge\Application\msedge.exe",
		"$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
		"$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
	)
	$browser = $chromeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
	if (-not $browser) {
		throw "Google Chrome or Microsoft Edge was not found."
	}

	$serverReady = $false
	try {
		$health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 2
		$serverReady = $health.app -eq "david-bright-path"
	} catch {
		$serverReady = $false
	}

	if (-not $serverReady) {
		Start-Process -FilePath $nodeCommand.Source -ArgumentList @("`"$serverScript`"") -WorkingDirectory $appDirectory -WindowStyle Hidden
		for ($attempt = 0; $attempt -lt 30; $attempt++) {
			Start-Sleep -Milliseconds 300
			try {
				$health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 2
				if ($health.app -eq "david-bright-path") {
					$serverReady = $true
					break
				}
			} catch {
				$serverReady = $false
			}
		}
	}

	if (-not $serverReady) {
		throw "The local app server did not start. Check that Node.js is installed and port 41737 is available."
	}

	$desktopDirectory = [Environment]::GetFolderPath("Desktop")
	$shortcutPath = Join-Path $desktopDirectory "Brigt Way.lnk"
	$shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($shortcutPath)
	$shortcut.TargetPath = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
	$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""
	$shortcut.WorkingDirectory = $appDirectory
	$shortcut.IconLocation = (Join-Path $appDirectory "icon-512.png")
	$shortcut.Description = "Open Brigt Way BECE Practice Desk"
	$shortcut.Save()

	$startMenuDirectory = Join-Path ([Environment]::GetFolderPath("Programs")) "Brigt Way"
	if (-not (Test-Path $startMenuDirectory)) {
		New-Item -ItemType Directory -Path $startMenuDirectory -Force | Out-Null
	}
	$startMenuShortcut = Join-Path $startMenuDirectory "Brigt Way.lnk"
	$startShortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($startMenuShortcut)
	$startShortcut.TargetPath = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
	$startShortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$PSCommandPath`""
	$startShortcut.WorkingDirectory = $appDirectory
	$startShortcut.IconLocation = (Join-Path $appDirectory "icon-512.png")
	$startShortcut.Description = "Open Brigt Way BECE Practice Desk"
	$startShortcut.Save()

	Start-Process -FilePath $browser -ArgumentList @("--app=$appUrl")
} catch {
	$message = "David Bright Path could not start.`n`n$($_.Exception.Message)"
	(New-Object -ComObject WScript.Shell).Popup($message, 0, "David Bright Path", 16) | Out-Null
	exit 1
}
