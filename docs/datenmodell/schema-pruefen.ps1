<#
.SYNOPSIS
    Spielt schema.sql auf eine leere PostgreSQL-Datenbank und prüft die
    Zusicherungen mit schema-pruefen.sql (#45).

.DESCRIPTION
    Startet einen Wegwerf-Container ohne veröffentlichte Ports, legt darin
    eine leere Datenbank an, bildet dort mit supabase-nachbilden.sql die
    Rollen und Standardrechte eines Supabase-Projekts nach (#121), spielt
    schema.sql ein und lässt danach schema-pruefen.sql laufen. Zum Schluss
    wird der Container entfernt.

    Lädt nichts aus dem Netz (--pull=never): das Image muss lokal vorhanden
    sein. Nimmt Podman, sonst Docker.

    Eingespielt wird als Rolle "postgres". Im Supabase-Image ist sie wie im
    Betrieb kein Superuser, das Schema muss also ohne Sonderrechte laufen.

.PARAMETER Image
    PostgreSQL-Image. Standard ist das Supabase-Image aus ADR 0006. Ein
    anderes PostgreSQL-Image ab Version 14 sollte auch gehen, z. B.
    postgres:17; die Rollen anon, authenticated und service_role legt dann
    supabase-nachbilden.sql an. Geprüft ist nur das Supabase-Image.

.PARAMETER Schema
    Für eine Gegenprobe: ein anderes Schema statt schema.sql, z. B. ein
    älterer Stand. Standard ist schema.sql in diesem Ordner.

.PARAMETER Pruefung
    Für eine Gegenprobe: andere Prüfungen statt schema-pruefen.sql.

.EXAMPLE
    & '.\docs\datenmodell\schema-pruefen.ps1'
#>
param(
    [string]$Image = 'public.ecr.aws/supabase/postgres:17.6.1.134',
    [string]$Schema = (Join-Path $PSScriptRoot 'schema.sql'),
    [string]$Pruefung = (Join-Path $PSScriptRoot 'schema-pruefen.sql')
)

$ErrorActionPreference = 'Stop'
$hier = $PSScriptRoot
$Schema = (Resolve-Path $Schema).Path
$Pruefung = (Resolve-Path $Pruefung).Path

$engine = if (Get-Command podman -ErrorAction SilentlyContinue) { 'podman' }
          elseif (Get-Command docker -ErrorAction SilentlyContinue) { 'docker' }
          else { throw 'Weder Podman noch Docker gefunden.' }

& $engine image inspect $Image *> $null
if ($LASTEXITCODE -ne 0) {
    throw "Image $Image ist lokal nicht vorhanden. Mit -Image ein vorhandenes PostgreSQL-Image angeben."
}

$name = "mv-schema-pruefen-$(Get-Random)"
& $engine run -d --rm --pull=never --name $name -e "POSTGRES_PASSWORD=$([guid]::NewGuid())" $Image | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Container ließ sich nicht starten.' }

function Psql([string]$datenbank, [string]$pfad) {
    # Die Datei wird in den Container kopiert und dort per Umleitung
    # gelesen. So kommen Umlaute unverändert an, egal welche Kodierung die
    # PowerShell beim Weiterleiten benutzen würde.
    $datei = Split-Path $pfad -Leaf
    & $engine cp $pfad "${name}:/tmp/$datei" | Out-Null
    & $engine exec $name sh -c "psql -U postgres -d $datenbank -v ON_ERROR_STOP=1 < /tmp/$datei"
    if ($LASTEXITCODE -ne 0) { throw "$datei ist mit Fehler abgebrochen (Exit-Code $LASTEXITCODE)." }
}

try {
    # Bereit ist der Server erst, wenn er über TCP antwortet. Während der
    # Ersteinrichtung läuft er nur über den Unix-Socket.
    $bereit = $false
    for ($i = 0; $i -lt 60 -and -not $bereit; $i++) {
        Start-Sleep -Seconds 2
        & $engine exec $name pg_isready -h 127.0.0.1 -U postgres -q
        $bereit = ($LASTEXITCODE -eq 0)
    }
    if (-not $bereit) { throw 'PostgreSQL war nach 120 Sekunden nicht bereit.' }

    & $engine exec $name psql -U postgres -q -c "CREATE DATABASE mv_leer TEMPLATE template0 ENCODING 'UTF8'"
    if ($LASTEXITCODE -ne 0) { throw 'Leere Datenbank ließ sich nicht anlegen.' }
    & $engine exec $name psql -U postgres -d mv_leer -tA -c "SELECT 'Leere Datenbank: ' || version() || ', Tabellen in public: ' || count(*) FROM information_schema.tables WHERE table_schema = 'public'"

    Write-Host "`n=== supabase-nachbilden.sql" -ForegroundColor Cyan
    Psql 'mv_leer' (Join-Path $hier 'supabase-nachbilden.sql')

    Write-Host "`n=== $(Split-Path $Schema -Leaf) einspielen" -ForegroundColor Cyan
    Psql 'mv_leer' $Schema

    Write-Host "`n=== $(Split-Path $Pruefung -Leaf)" -ForegroundColor Cyan
    Psql 'mv_leer' $Pruefung

    Write-Host "`nSchema fehlerfrei eingespielt, alle Prüfungen bestanden." -ForegroundColor Green
}
finally {
    & $engine stop $name *> $null
}
