# Optional six-scene recording using the gameplay sound graph.
# Run from the folder containing work and outputs. See SOUND.md.
param([string]$Python='python',[string]$Encoder='ffmpeg')
$ErrorActionPreference='Stop'
$previousGame=$env:GAME
$previousOut=$env:OUT
$previousSlot=$env:SLOT
try{
 node work/build.cjs
 if($LASTEXITCODE){throw 'Game build failed'}
 node work/listen.cjs
 if($LASTEXITCODE){throw 'Audio page failed'}
 node work/film/river.cjs
 if($LASTEXITCODE){throw 'Scene preparation failed'}
 $env:OUT=(Resolve-Path 'render').Path
 $env:SLOT='riverFilm'
 $env:GAME=(Resolve-Path 'outputs/Kings-Landing.html').Path
 foreach($part in 0,1,2,3,4,5){
  & .\work\take.ps1 render/river.js "riverCut$part" 1920 1080 3670 2250 360000 screen video $part
  & $Python work/film/strip.py "render/riverCut$part.png"
  if($LASTEXITCODE){throw "Could not read video pass $part"}
 }
 $env:GAME=(Resolve-Path 'render/listen.html').Path
 & .\work\take.ps1 render/river.js playtrack 640 360 2270 1350 910000 screen sound
 & $Python work/film/strip.py render/playtrack.png
 if($LASTEXITCODE){throw 'Could not read stereo mix'}
 & $Python work/film/assembly.py $Encoder riverCut playtrack outputs/Kings-Landing-By-Ear.mp4
 if($LASTEXITCODE){throw 'Could not assemble MP4'}
}finally{
 $env:GAME=$previousGame
 $env:OUT=$previousOut
 $env:SLOT=$previousSlot
}
