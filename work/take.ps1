param([string]$Script,[string]$Run,[int]$Width=1280,[int]$Height=720,[int]$OutputWidth=1290,[int]$OutputHeight=800,[int]$Time=0,[Parameter(ValueFromRemainingArguments=$true)][string[]]$Flags)
$ErrorActionPreference='Stop'
if(!$env:OUT){$env:OUT=Join-Path $PSScriptRoot 'captures'}
if(!$env:EDGE){$env:EDGE='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'}
node "$PSScriptRoot\take.cjs" $Script $Run "$Width" "$Height" @Flags
if($LASTEXITCODE -ne 0){throw 'Could not prepare capture'}
$uri=[System.Uri]::new((Resolve-Path "$env:OUT\$Run.html").Path).AbsoluteUri
$assets=Join-Path $env:OUT "take$env:SLOT"
$file=Join-Path $env:OUT "$Run.png"
$cmd=@('--headless=new',"--user-data-dir=`"$assets`"",'--disable-background-networking','--no-first-run','--no-default-browser-check','--hide-scrollbars','--force-device-scale-factor=1','--force-color-profile=srgb',"--screenshot=`"$file`"","--window-size=$OutputWidth,$OutputHeight")
if($Time -gt 0){$cmd+="--virtual-time-budget=$Time"}
if($Flags -contains 'audioTest'){$cmd+='--autoplay-policy=no-user-gesture-required'}
$cmd+=$uri
$watch=[System.Diagnostics.Stopwatch]::StartNew()
$proc=Start-Process -FilePath $env:EDGE -ArgumentList $cmd -WindowStyle Hidden -Wait -PassThru -RedirectStandardOutput "$env:OUT\$Run.log" -RedirectStandardError "$env:OUT\$Run.err"
if($proc.ExitCode -ne 0){Get-Content "$env:OUT\$Run.err" -Tail 5;throw $proc.ExitCode}
$watch.Elapsed.TotalSeconds
Get-Item -LiteralPath $file | Format-Table Name,Length,LastWriteTime
