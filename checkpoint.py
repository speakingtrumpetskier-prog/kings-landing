"""Make a clean, rebuildable snapshot. Run python checkpoint.py <edition> [output_folder]."""
import hashlib, shutil, subprocess, sys, zipfile, os, datetime
from pathlib import Path
root = Path(__file__).resolve().parent
os.chdir(root)
edition=sys.argv[1]
out=Path(sys.argv[2] if len(sys.argv)>2 else 'releases').resolve()
out.mkdir(exist_ok=True,parents=True)
stem='Kings-Landing-'+edition
subprocess.run(['node','work/build.cjs'],check=True)
html=Path('outputs/Kings-Landing.html')
check=out/(stem+'-Source.zip')
dest=out/(stem+'.html')
if dest.exists() or check.exists(): raise RuntimeError('Use a fresh edition for each checkpoint')
files=[Path('README.md'),Path('DEVELOPMENT.md'),Path('checkpoint.py'),html]
for sub in ['work/src','work/samples','work/materials','work/testdata','work/film']:
 files.extend(p for p in Path(sub).rglob('*') if p.is_file())
files.extend(p for p in Path('work').glob('*') if p.suffix in ('.cjs','.js','.cpp','.ps1','.py','.md','.glsl') and p.is_file())
for pattern in ['*.md','*.txt','*.json']:
 files.extend(Path('.').glob(pattern))
assert Path('work/src/shell.html') in files
with zipfile.ZipFile(check,'x',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for f in sorted(set(files)):
  z.write(f)
with zipfile.ZipFile(check,'r') as z:
 assert z.testzip() is None and z.read(html.as_posix())==html.read_bytes()
shutil.copyfile(html,dest)
print(datetime.datetime.now().isoformat(),len(set(files)),'files',dest,check,hashlib.sha256(dest.read_bytes()).hexdigest())
