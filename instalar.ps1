# Instala el equipo RyukCat en Windows (Claude Code en tu PC)
# Uso:  powershell -ExecutionPolicy Bypass -File instalar.ps1
$ErrorActionPreference = "Stop"
$Repo   = $PSScriptRoot
$Claude = Join-Path $HOME ".claude"
$Agents = Join-Path $Claude "agents"
$Skills = Join-Path $Claude "skills"
New-Item -ItemType Directory -Force -Path $Agents, $Skills | Out-Null

# 1. ~/.claude/equipo apunta al repo (union de carpetas, no necesita administrador)
$Equipo = Join-Path $Claude "equipo"
if (Test-Path $Equipo) { cmd /c rmdir "$Equipo" | Out-Null }
cmd /c mklink /J "$Equipo" "$Repo" | Out-Null

# 2. Agentes (se copian; vuelve a correr este script despues de un git pull)
Get-ChildItem -Path (Join-Path $Repo "agentes") -Recurse -Filter *.md | ForEach-Object {
  Copy-Item $_.FullName (Join-Path $Agents $_.Name) -Force
}

# 3. Skills externas de skills.txt
$Tmp = Join-Path $env:TEMP ("ryukcat-skills-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $Tmp | Out-Null
Get-Content (Join-Path $Repo "skills.txt") | Where-Object { $_ -notmatch '^\s*(#|$)' } | ForEach-Object {
  $p = $_.Split('|') | ForEach-Object { $_.Trim() }
  $src = $p[0]; $dir = $p[1]; $list = $p[2] -split '\s+'
  $key = $src.Replace('/', '_'); $dest = Join-Path $Tmp $key
  if (-not (Test-Path $dest)) { git clone -q --depth 1 "https://github.com/$src" $dest }
  foreach ($s in $list) {
    $from = Join-Path (Join-Path $dest $dir) $s
    if (Test-Path (Join-Path $from "SKILL.md")) {
      $to = Join-Path $Skills $s
      if (Test-Path $to) { Remove-Item $to -Recurse -Force }
      Copy-Item $from $to -Recurse
    } else { Write-Host "no existe: $src/$dir/$s" }
  }
}
Remove-Item $Tmp -Recurse -Force

# 3b. Skills propias del equipo (skills-propias/)
$Own = Join-Path $Repo "skills-propias"
if (Test-Path $Own) { Get-ChildItem -Path $Own -Directory | ForEach-Object {
  $to = Join-Path $Skills $_.Name; if (Test-Path $to) { Remove-Item $to -Recurse -Force }; Copy-Item $_.FullName $to -Recurse } }

# 4. CLAUDE.md global: instrucciones generales + reglas del equipo (reemplaza versiones anteriores)
$CM = Join-Path $Claude "CLAUDE.md"
$global = Get-Content (Join-Path $Repo "CLAUDE-global.md") -Raw -Encoding UTF8
$equipo = Get-Content (Join-Path $Repo "CLAUDE-equipo.md") -Raw -Encoding UTF8
$old = ""; if (Test-Path $CM) { $old = Get-Content $CM -Raw -Encoding UTF8 }
$old = [regex]::Replace($old, '(?s)\r?\n*## (Recursos multimedia|Mapa de herramientas|Video con IA|Blender|Equipo RyukCat).*?(?=\r?\n## |\z)', '')
$text = ($old.Trim() + "`n`n" + $global.Trim() + "`n`n" + $equipo.Trim()).Trim() + "`n"
[IO.File]::WriteAllText($CM, $text, (New-Object System.Text.UTF8Encoding($false)))

# 5. La sesion principal es el director (Opus)
$SJ = Join-Path $Claude "settings.json"
$NoBom = New-Object System.Text.UTF8Encoding($false)
$cfg = [pscustomobject]@{}
if (Test-Path $SJ) { $cfg = Get-Content $SJ -Raw | ConvertFrom-Json }
$cfg | Add-Member -NotePropertyName agent -NotePropertyValue "director" -Force
[IO.File]::WriteAllText($SJ, ($cfg | ConvertTo-Json -Depth 20), $NoBom)

$n = (Get-ChildItem -Path (Join-Path $Repo "agentes") -Recurse -Filter *.md).Count
Write-Host "Equipo RyukCat instalado en Windows: $n agentes. Sesion principal = director."
