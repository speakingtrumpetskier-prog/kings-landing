# Optional Windows capture of the 18 cuts and original music.
# Run from the source root with .\work\film\capture.ps1
param([string]$Only='')
$ErrorActionPreference='Stop'
$homeDir=(Resolve-Path "$PSScriptRoot\..\..").Path
Push-Location -LiteralPath $homeDir
try {
 node work/build.cjs
 if($LASTEXITCODE){throw 'Build failed'}
 node work/film/prepare.cjs
 if($LASTEXITCODE){throw 'Recording setup failed'}
 $env:OUT=(Resolve-Path 'render').Path
 $env:SLOT='frontrow'
 $cuts=Get-Content -LiteralPath 'render/order.txt'
 foreach($part in $cuts){
  $id=$part.Split(':')[0]
  if($Only -and $Only -ne $id){continue}
  & .\work\take.ps1 "render/$id.js" $id 1920 1080 3670 2250 360000 screen
  python work/film/strip.py "render/$id.png"
  if($LASTEXITCODE){throw "Could not recover $id"}
 }
 if(!$Only -or $Only -eq 'score'){
  & .\work\take.ps1 render/score.js score 640 360 1570 1030 280000 screen
  python work/film/strip.py render/score.png
  if($LASTEXITCODE){throw 'Could not recover sound'}
 }
 if(!$Only){
  python work/film/splice.py render/Thread.mp4 @cuts --score score
  if($LASTEXITCODE){throw 'Movie assembly failed'}
 }
}finally{
 Pop-Location
}
