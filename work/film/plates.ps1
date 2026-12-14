param([string]$Python='python',[int[]]$Parts=@(0,1,2,3,4,5))
$ErrorActionPreference='Stop'
$previousGame=$env:GAME
$previousOut=$env:OUT
$previousSlot=$env:SLOT
try{
 node work/build.cjs
 if($LASTEXITCODE){throw 'Game build failed'}
 node work/film/river.cjs
 if($LASTEXITCODE){throw 'Scene preparation failed'}
 node -e "let f=require('fs');f.appendFileSync('render/river.js','\n'+f.readFileSync('work/film/plates.js','utf8'))"
 if($LASTEXITCODE){throw 'Capture helper failed'}
 $env:OUT=(Resolve-Path 'render').Path
 $env:SLOT='riverPlates'
 $env:GAME=(Resolve-Path 'outputs/Kings-Landing.html').Path
 foreach($part in $Parts){
  & .\work\take.ps1 render/river.js "plate$part" 2560 1440 3640 2240 540000 screen plates $part
  & $Python work/film/strip.py "render/plate$part.png"
  if($LASTEXITCODE){throw "Could not read photographs $part"}
  & $Python work/film/plates.py "plate$part"
  if($LASTEXITCODE){throw 'Invalid photographic record'}
 }
}finally{
 $env:GAME=$previousGame
 $env:OUT=$previousOut
 $env:SLOT=$previousSlot
}
