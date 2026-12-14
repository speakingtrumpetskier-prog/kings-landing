param([string]$Name,[string]$Size,[int]$Columns,[Parameter(ValueFromRemainingArguments=$true)][string[]]$Views)
$ErrorActionPreference='Stop'
if(!$env:OUT){$env:OUT=Join-Path $PSScriptRoot 'captures'}
if(!$env:EDGE){$env:EDGE='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'}
node "$PSScriptRoot\proof.cjs" $Name $Size $Columns @Views
if($LASTEXITCODE -ne 0){throw 'No contact sheet prepared'}
$w=[int]$Size.Split('x')[0]*$Columns
$h=[int]$Size.Split('x')[1]*[math]::Ceiling($Views.Length/$Columns)
$uri=[System.Uri]::new((Resolve-Path "$env:OUT\$Name.html").Path).AbsoluteUri
$assets=Join-Path $env:OUT "expose$env:SLOT"
$file=Join-Path $env:OUT "$Name.png"
$budget=if($env:VIRTUAL){[int]$env:VIRTUAL}else{5100}
$cmd=@('--headless=new',"--user-data-dir=`"$assets`"",'--disable-background-networking','--no-first-run','--no-default-browser-check','--hide-scrollbars','--force-device-scale-factor=1',"--virtual-time-budget=$budget","--screenshot=`"$file`"","--window-size=$w,$h",$uri)
$proc=Start-Process -FilePath $env:EDGE -ArgumentList $cmd -WindowStyle Hidden -Wait -PassThru -RedirectStandardOutput "$env:OUT\$Name.log" -RedirectStandardError "$env:OUT\$Name.err"
if($proc.ExitCode -ne 0){Get-Content "$env:OUT\$Name.err" -Tail 5;throw $proc.ExitCode}
Get-Item -LiteralPath $file | Format-Table Name,Length,LastWriteTime
