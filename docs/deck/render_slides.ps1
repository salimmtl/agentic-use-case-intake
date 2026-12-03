# Renders each slide of a .pptx to PNG with PowerPoint (COM), for visual QA.
param([Parameter(Mandatory = $true)][string]$Pptx, [string]$OutDir = "", [int]$Width = 1600)
$Pptx = (Resolve-Path $Pptx).Path
if (-not $OutDir) { $OutDir = Join-Path (Split-Path $Pptx) "render" }
New-Item -ItemType Directory -Force $OutDir | Out-Null
Get-ChildItem $OutDir -Filter "slide-*.png" | Remove-Item
$app = New-Object -ComObject PowerPoint.Application
try {
    $pres = $app.Presentations.Open($Pptx, $true, $false, $false)
    $h = [int]($Width * $pres.PageSetup.SlideHeight / $pres.PageSetup.SlideWidth)
    for ($i = 1; $i -le $pres.Slides.Count; $i++) {
        $pres.Slides.Item($i).Export((Join-Path $OutDir ("slide-{0:D2}.png" -f $i)), "PNG", $Width, $h)
    }
    $pres.Close()
}
finally {
    # PowerPoint COM attaches to a running instance; never close the user's other open decks.
    if ($app.Presentations.Count -eq 0) { $app.Quit() }
}
Get-ChildItem $OutDir -Filter "slide-*.png" | ForEach-Object { $_.FullName }
