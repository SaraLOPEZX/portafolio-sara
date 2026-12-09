$ErrorActionPreference = 'Stop'
$projectPath = Split-Path -Parent $PSScriptRoot
$fileName = 'Sara_Londono_Lopez_Desarrolladora_Junior'
$sourcePath = Join-Path $PSScriptRoot "$fileName.html"
$targetPath = Join-Path $projectPath "public/$fileName.pdf"
$profilePath = Join-Path $projectPath 'node_modules/.cv-browser'
$browser = @(
    "$(${env:ProgramFiles(x86)})/Google/Chrome/Application/chrome.exe"
    "$env:ProgramFiles/Google/Chrome/Application/chrome.exe"
    "$(${env:ProgramFiles(x86)})/Microsoft/Edge/Application/msedge.exe"
    "$env:ProgramFiles/Microsoft/Edge/Application/msedge.exe"
) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1

if (-not $browser) { throw 'Se necesita Chrome o Edge para exportar el CV.' }

$sourceUrl = ([uri]$sourcePath).AbsoluteUri
$browserArgs = @(
    '--headless=new'
    '--disable-gpu'
    '--no-first-run'
    '--no-pdf-header-footer'
    "--user-data-dir=`"$profilePath`""
    "--print-to-pdf=`"$targetPath`""
    "`"$sourceUrl`""
)

$process = Start-Process -FilePath $browser -ArgumentList $browserArgs -WindowStyle Hidden -Wait -PassThru
if ($process.ExitCode -ne 0 -or -not (Test-Path -LiteralPath $targetPath -PathType Leaf)) {
    throw 'La exportación del CV falló.'
}
Get-Item -LiteralPath $targetPath | Select-Object Name, Length
