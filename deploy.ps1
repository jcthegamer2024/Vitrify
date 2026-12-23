$ErrorActionPreference = 'Stop'

$cli = Get-Command spicetify -CommandType Application -ErrorAction Stop | Select-Object -First 1
$configOutput = & $cli.Source path userdata
if ($LASTEXITCODE -ne 0 -or @($configOutput).Count -ne 1) {
    throw 'Spicetify did not return a configuration directory. Run spicetify first.'
}

$configDir = ([string]$configOutput).Trim()
if ($configDir -notmatch '^(?:[A-Za-z]:[\\/]|\\\\)' -or
    -not (Test-Path -LiteralPath $configDir -PathType Container)) {
    throw 'Spicetify did not return an existing absolute configuration directory.'
}

$themeDir = Join-Path (Join-Path $configDir 'Themes') 'Vitrify'
if ([IO.Path]::GetFullPath($themeDir) -eq [IO.Path]::GetFullPath($PSScriptRoot)) {
    Write-Output 'Vitrify is already in the active theme directory.'
    return
}

New-Item -ItemType Directory -Path $themeDir -Force | Out-Null
foreach ($file in @('user.css', 'color.ini', 'theme.js', 'assets')) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination $themeDir -Recurse -Force
}

Write-Output "Deployed Vitrify to $themeDir"
