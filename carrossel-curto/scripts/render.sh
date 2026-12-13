#!/usr/bin/env bash
# Renderiza cada lâmina (#s1..#sN) de um carrossel curto em PNG 1080x1350 e roda a checagem.
# Uso: render.sh <carrossel.html> <pasta-saida>
# Sai com código 3 se a checagem achar problema (contraste, margem, sobreposição, palavras, fonte).
set -euo pipefail
HTML="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
OUT="$2"; mkdir -p "$OUT"; OUT="$(cd "$OUT" && pwd)"
N="$(grep -c '^<section class="s"' "$HTML")"
CH="${CHROME:-}"
if [ -z "$CH" ]; then
  NEWEST="$(ls -d "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/*.app/Contents/MacOS/* 2>/dev/null | sort -t- -k2 -n -r | head -1 || true)"
  for c in "$NEWEST" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "$(command -v chromium || true)" "$(command -v google-chrome || true)"; do
    [ -n "$c" ] && [ -x "$c" ] && CH="$c" && break
  done
fi
[ -z "$CH" ] && { echo "Chrome/Chromium não encontrado. Defina CHROME=/caminho/do/chrome" >&2; exit 1; }
FL=(--headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=6000)
for i in $(seq 1 "$N"); do
  "$CH" "${FL[@]}" --window-size=1080,1350 --screenshot="$OUT/$(printf %02d "$i").png" "file://$HTML#s$i" 2>/dev/null
done
for tentativa in 1 2 3; do
  "$CH" "${FL[@]}" --window-size=1400,1600 --dump-dom "file://$HTML" 2>/dev/null \
    | python3 -c 'import sys,re,html; m=re.search(r"<pre id=\"checagem\"[^>]*>(.*?)</pre>",sys.stdin.read(),re.S); print(html.unescape(m.group(1)) if m else "CHECAGEM: não rodou (abra o HTML e veja o console)")' > "$OUT/checagem.txt"
  grep -q "não rodou" "$OUT/checagem.txt" || break
done
echo "$N lâminas em $OUT"; head -40 "$OUT/checagem.txt"
grep -q "^CHECAGEM: OK" "$OUT/checagem.txt" || exit 3
