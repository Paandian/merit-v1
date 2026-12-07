# Convert generated PNG masters to the WebP files the site uses.
# Requires ffmpeg on PATH.
#
# Usage (from anywhere):
#   powershell -ExecutionPolicy Bypass -File resources/design/prompt-templates/convert-generated.ps1
#   powershell -ExecutionPolicy Bypass -File public/images/site/heroes/convert-generated.ps1
#
# It finds the project root by walking up to package.json, then converts:
#   public/images/site/facilities/*.png
#   public/images/site/heroes/*.png
# A .webp is written next to each PNG. PNG masters are kept.

$ErrorActionPreference = "Stop"

$projectRoot = $PSScriptRoot
while ($projectRoot -and -not (Test-Path (Join-Path $projectRoot "package.json"))) {
  $projectRoot = Split-Path $projectRoot -Parent
}
if (-not $projectRoot) {
  throw "Could not find the project root (no package.json above $PSScriptRoot)."
}

$folders = @(
  (Join-Path $projectRoot "public\images\site\facilities"),
  (Join-Path $projectRoot "public\images\site\heroes")
)

$ffmpeg = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpeg) {
  throw "ffmpeg is not on PATH. Install ffmpeg or convert the PNG files to WebP manually."
}

Write-Output "Project root: $projectRoot"
Write-Output "ffmpeg: $($ffmpeg.Source)"

$converted = 0
foreach ($folder in $folders) {
  if (-not (Test-Path $folder)) {
    Write-Output "Skipping missing folder: $folder"
    continue
  }

  $pngs = @(Get-ChildItem $folder -Filter *.png -File)
  if ($pngs.Count -eq 0) {
    Write-Output "No PNG files in $folder"
    continue
  }

  foreach ($png in $pngs) {
    $out = Join-Path $png.DirectoryName ($png.BaseName + ".webp")
    & $ffmpeg.Source -y -hide_banner -loglevel error -i $png.FullName -c:v libwebp -quality 82 -compression_level 6 $out
    if (Test-Path $out) {
      $kb = [int]((Get-Item $out).Length / 1KB)
      Write-Output "$($png.Name) -> $($png.BaseName).webp ($kb KB)"
      $converted++
    } else {
      Write-Warning "No WebP created for $($png.FullName)"
    }
  }
}

Write-Output "Done. Converted $converted PNG file(s). PNG masters are kept; the site reads the .webp files."
