#!/bin/sh
# voce/prepara.sh cartella-audio → public/voce (mp3 leggeri, volume uniforme, elenco)
set -e; cd "$(dirname "$0")/.."; mkdir -p public/voce
find "$1" -type f \( -name '*.wav' -o -name '*.mp3' -o -name '*.m4a' -o -name '*.ogg' \) | while read -r f; do n=$(basename "$f"); n=${n%.*}
  grep -q "\`$n\`" voce/copione.md || { echo "nome sconosciuto: $n"; continue; }
  ffmpeg -nostdin -y -v error -i "$f" -af loudnorm=I=-16:TP=-1.5 -ac 1 -ar 44100 -b:a 96k "public/voce/$n.mp3"; done
ls public/voce | sed -n 's/\.mp3$//p' | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");require("fs").writeFileSync("public/voce/lista.json",JSON.stringify(l));const t=[...require("fs").readFileSync("voce/copione.md","utf8").matchAll(/^\| `(\w+_\w+)` \| \d/gm)].map(m=>m[1]);console.log(l.length+" audio, mancano: "+(t.filter(i=>!l.includes(i)).join(" ")||"nessuno"))'
python3 voce/labiale.py
