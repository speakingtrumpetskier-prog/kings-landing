# Run from the source root. Only the generated listening page uses an offline destination.
param([string]$Python='python',[string[]]$Scenes=@('compare','reply','busy','shelter','voyage','pipes','show','stride','dance','probe'))
$ErrorActionPreference='Stop'
node work/build.cjs
if($LASTEXITCODE){throw 'Build failed'}
node work/listen.cjs
if($LASTEXITCODE){throw 'Capture preparation failed'}
$originalGame=$env:GAME
$originalOut=$env:OUT
$originalSlot=$env:SLOT
try{
 $env:GAME=(Resolve-Path 'render/listen.html').Path
 $env:OUT=(Resolve-Path 'render').Path
 $env:SLOT='fieldaudio'
 foreach($part in $Scenes){
  & .\work\take.ps1 'render/listen.js' "mix$part" 640 360 2230 1300 790000 screen $part
  & $Python work/film/strip.py "render/mix$part.png"
  if($LASTEXITCODE){throw 'Invalid stereo take'}
  & $Python work/soundcheck.py "mix$part"
  if($LASTEXITCODE){throw 'Mix failed checks'}
 }
}finally{
 $env:GAME=$originalGame
 $env:OUT=$originalOut
 $env:SLOT=$originalSlot
}
