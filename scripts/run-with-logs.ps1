Param(
  [Parameter(Mandatory = $true)]
  [ValidateSet("dev", "server")]
  [string]$Mode,

  [Parameter(Mandatory = $true)]
  [string]$Command,

  [int]$RetentionDays = 14
)

# Resolve project root and logs directory
$ScriptDir   = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Resolve-Path (Join-Path $ScriptDir "..")
Set-Location $ProjectRoot

$LogDir = Join-Path $ProjectRoot "logs"
if (!(Test-Path $LogDir)) {
  New-Item -ItemType Directory -Path $LogDir | Out-Null
}

# Zip yesterday logs (once per day)
$Yesterday = (Get-Date).AddDays(-1).ToString("yyyy-MM-dd")
$ZipPath   = Join-Path $LogDir ("logs-" + $Yesterday + ".zip")

if (!(Test-Path $ZipPath)) {
  $YesterdayLogs = Get-ChildItem $LogDir -Filter ("*" + $Yesterday + "*.log") -ErrorAction SilentlyContinue
  if ($YesterdayLogs -and $YesterdayLogs.Count -gt 0) {
    try {
      $toZip = $YesterdayLogs | Select-Object -ExpandProperty FullName
      Compress-Archive -Path $toZip -DestinationPath $ZipPath -Force
      Remove-Item $toZip -Force -ErrorAction SilentlyContinue
      Write-Host ("Zipped yesterday logs -> " + $ZipPath)
    } catch {
      Write-Warning ("Failed to zip yesterday logs: " + $_.Exception.Message)
    }
  }
}

# Clean old files
$Cutoff = (Get-Date).AddDays(-$RetentionDays)
Get-ChildItem $LogDir -File | Where-Object { $_.LastWriteTime -lt $Cutoff } |
  ForEach-Object {
    try {
      Remove-Item $_.FullName -Force -ErrorAction Stop
      Write-Host ("Deleted old log: " + $_.Name)
    } catch {
      Write-Warning ("Failed to delete " + $_.FullName + ": " + $_.Exception.Message)
    }
  }

# Hourly log filename
$Stamp   = Get-Date -Format "yyyy-MM-dd_HH"
$LogFile = Join-Path $LogDir ($Mode + "-" + $Stamp + ".log")
Write-Host ("Logging to: " + $LogFile)
Write-Host ("Command   : " + $Command)
Write-Host ""

# Execute via cmd.exe /c and mirror output to file and console
$cmdExe = $env:ComSpec  # usually C:\Windows\System32\cmd.exe

# Sanitize: remove single quotes so cmd does not treat 'npx' as a literal
$CommandSanitized = $Command -replace "'", ""
Write-Host ("Sanitized : " + $CommandSanitized)
Write-Host ""

$arg = "/c " + $CommandSanitized

# Run and tee output
& $cmdExe $arg 2>&1 | Tee-Object -FilePath $LogFile -Append
