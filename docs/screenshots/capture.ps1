$ErrorActionPreference = "Stop"
$root = "C:\Users\shaik\examsaathi"
$out = Join-Path $root "docs\screenshots"
$log = Join-Path $out "preview.log"
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$vite = Join-Path $root "examsaathi-frontend\node_modules\vite\bin\vite.js"

$server = Start-Process -FilePath "node" -ArgumentList "`"$vite`" preview --host 127.0.0.1 --port 4173 --strictPort" -WorkingDirectory (Join-Path $root "examsaathi-frontend") -PassThru -WindowStyle Hidden -RedirectStandardOutput $log -RedirectStandardError "$log.err"
try {
  $ready = $false
  for ($i = 0; $i -lt 40; $i++) {
    try { $r = Invoke-WebRequest -Uri "http://127.0.0.1:4173/" -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { $ready = $true; break } } catch {}
    Start-Sleep -Milliseconds 500
  }
  if (-not $ready) { throw "Preview server did not start. See $log" }

  $shots = @(
    @{ p = "/";                                  f = "home-mobile.png";          s = "360,900" },
    @{ p = "/";                                  f = "home-desktop.png";         s = "1280,900" },
    @{ p = "/guide";                             f = "guide-mobile.png";         s = "360,900" },
    @{ p = "/guide";                             f = "guide-desktop.png";        s = "1280,900" },
    @{ p = "/guide/class10";                     f = "class10-guide-desktop.png"; s = "1280,1000" },
    @{ p = "/class10/bihar/short-notes/science"; f = "chapter-notes-mobile.png"; s = "360,900" },
    @{ p = "/class10/bihar/short-notes/science"; f = "chapter-notes-desktop.png"; s = "1280,1000" },
    @{ p = "/contact";                           f = "contact-mobile.png";       s = "360,900" },
    @{ p = "/contact";                           f = "contact-desktop.png";      s = "1280,1000" }
  )
  foreach ($x in $shots) {
    $file = Join-Path $out $x.f
    & $chrome --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=5000 "--window-size=$($x.s)" "--screenshot=$file" "http://127.0.0.1:4173$($x.p)" 2>$null | Out-Null
    Write-Output ("{0}: {1}" -f $x.f, (Test-Path $file))
  }
} finally {
  if ($server -and -not $server.HasExited) { Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue }
}
