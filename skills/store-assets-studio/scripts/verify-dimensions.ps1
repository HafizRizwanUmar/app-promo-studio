param(
  [Parameter(Mandatory = $false)]
  [string]$AssetsDir = "store-assets",

  [Parameter(Mandatory = $false)]
  [switch]$StripAlphaForIOS
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $AssetsDir)) {
  Write-Error "Directory not found: $AssetsDir"
  exit 1
}

$rootPath = (Resolve-Path $AssetsDir).Path

# Optional: Convert iOS PNGs (especially 1024x1024 App Store Icon) from 32-bit ARGB to 24-bit opaque RGB
if ($StripAlphaForIOS) {
  Get-ChildItem -Path $rootPath -Recurse -Filter "*.png" | Where-Object {
    $_.FullName -match "[\\/]ios[\\/]" -or $_.Name -match "1024x1024"
  } | ForEach-Object {
    $src = [System.Drawing.Image]::FromFile($_.FullName)
    if ($src.PixelFormat -ne [System.Drawing.Imaging.PixelFormat]::Format24bppRgb) {
      $bmp = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      $g.Clear([System.Drawing.Color]::Black)
      $g.DrawImage($src, 0, 0, $src.Width, $src.Height)
      $g.Dispose()
      $src.Dispose()
      $tmp = "$($_.FullName).rgb24.png"
      $bmp.Save($tmp, [System.Drawing.Imaging.ImageFormat]::Png)
      $bmp.Dispose()
      Move-Item -Force $tmp $_.FullName
      Write-Host "Flattened alpha -> 24-bit RGB: $($_.Name)"
    } else {
      $src.Dispose()
    }
  }
}

$results = Get-ChildItem -Path $rootPath -Recurse -Filter "*.png" | Sort-Object FullName | ForEach-Object {
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  $w = $img.Width
  $h = $img.Height
  $fmt = $img.PixelFormat.ToString()
  $hasAlpha = $fmt -match "Alpha|Argb"
  $img.Dispose()

  $rel = $_.FullName.Substring($rootPath.Length + 1)
  $kb = [math]::Round($_.Length / 1KB, 1)

  # Check if filename encodes expected dimensions like 1920x1080
  $status = "OK"
  if ($_.Name -match "(\d{2,4})x(\d{2,4})") {
    $expW = [int]$Matches[1]
    $expH = [int]$Matches[2]
    if ($w -ne $expW -or $h -ne $expH) {
      $status = "MISMATCH (expected ${expW}x${expH})"
    }
  }
  if (($rel -match "[\\/]ios[\\/].*1024x1024") -and $hasAlpha) {
    $status = "WARN: iOS 1024x1024 icon has Alpha ($fmt) - re-run with -StripAlphaForIOS"
  }
  if (($_.Name -match "512x512") -and ($kb -gt 1024)) {
    $status = "WARN: Google Play 512x512 icon > 1024 KB"
  }

  [PSCustomObject]@{
    File        = $rel
    Dimensions  = "${w}x${h}"
    PixelFormat = $fmt
    SizeKB      = $kb
    Status      = $status
  }
}

$results | Format-Table -AutoSize

$bad = $results | Where-Object { $_.Status -ne "OK" }
if ($bad) {
  Write-Warning "Found $($bad.Count) asset validation warning(s)/mismatch(es)."
  exit 2
} else {
  Write-Host "All $($results.Count) PNG store assets passed validation!"
}
