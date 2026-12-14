# Optional recording of the instrumental score. Run at the source root.
param([string]$Python='python',[string]$Encoder='ffmpeg',[switch]$GateOnly)
$ErrorActionPreference='Stop'
$previousGame=$env:GAME
$previousOut=$env:OUT
$previousSlot=$env:SLOT
try{
 node work/build.cjs
 if($LASTEXITCODE){throw 'Game build failed'}
 node work/listen.cjs
 if($LASTEXITCODE){throw 'Audio page failed'}
 node -e "let f=require('fs');f.writeFileSync('render/suite.js',f.readFileSync('work/film/transport.js','utf8')+'\n'+f.readFileSync('work/film/album.js','utf8'))"
 if($LASTEXITCODE){throw 'Audio scene preparation failed'}
 $env:GAME=(Resolve-Path render/listen.html).Path
 $env:OUT=(Resolve-Path render).Path
 $env:SLOT='recordingBars'
 $sets=if($GateOnly){@(3)}else{@(0,1,2,3)}
 foreach($i in $sets){
  & .\work\take.ps1 render/suite.js "band$i" 640 360 3490 2180 2380000 screen $i
  & $Python work/film/strip.py "render/band$i.png"
  if($LASTEXITCODE){throw 'Invalid track'}
  Get-Content "render/band$i.json"
 }
 if($GateOnly){return}
 & $Python work/film/album.py $Encoder
 if($LASTEXITCODE){throw 'Album export failed'}
}finally{
 $env:GAME=$previousGame
 $env:OUT=$previousOut
 $env:SLOT=$previousSlot
}
