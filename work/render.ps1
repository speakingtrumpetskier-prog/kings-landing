param([string]$Shot="probe",[string]$Name="screen",[int]$W=1200,[int]$H=720,[int]$Time=2200)
$ErrorActionPreference='Stop'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$uri = [System.Uri]::new((Resolve-Path "$PSScriptRoot\..\outputs\Kings-Landing.html").Path).AbsoluteUri
if($Shot -eq 'bench'){$uri = [System.Uri]::new((Resolve-Path "$PSScriptRoot\bench.html").Path).AbsoluteUri}
if($Shot -eq 'mix'){
 $uri = [System.Uri]::new((Resolve-Path "$PSScriptRoot\mix.html").Path).AbsoluteUri
}elseif($Shot -eq 'smoke' -or $Shot -eq 'reload'){
 $uri = [System.Uri]::new((Resolve-Path "$PSScriptRoot\smoke.html").Path).AbsoluteUri
 if($Shot -eq 'reload'){$uri += '?reload'}
}elseif($Shot -ne 'live'){$uri += "#$Shot"}
$args1=@('--headless=new',"--user-data-dir=`"$PSScriptRoot\edgeProfile`"",'--disable-background-networking','--no-first-run','--no-default-browser-check','--hide-scrollbars','--force-device-scale-factor=1',"--virtual-time-budget=$Time","--screenshot=`"$PSScriptRoot\$Name.png`"","--window-size=$W,$H",$uri)
if($Time -eq 0){$args1=$args1 | Where-Object {$_ -notmatch 'virtual-time'}}
$p=Start-Process -FilePath $edge -ArgumentList $args1 -WindowStyle Hidden -Wait -PassThru -RedirectStandardOutput "$PSScriptRoot\text" -RedirectStandardError "$PSScriptRoot\err"
if($p.ExitCode -ne 0){Get-Content "$PSScriptRoot\err" -Tail 12;throw $p.ExitCode}
Get-Item -LiteralPath "$PSScriptRoot\$Name.png"| Select-Object Name,Length,LastWriteTime
