#!/bin/bash
# Dodaje skan/zdjęcie do zrodla/: zmniejsza do max 2000 px, zapisuje jako JPG.
# Użycie: zrodla/dodaj.sh <plik> <ID osoby> <opis_rok>
# Przykład: zrodla/dodaj.sh ~/Downloads/skan.png I8 chrzest_1819  ->  zrodla/I8_chrzest_1819.jpg
set -euo pipefail
if [ $# -ne 3 ]; then echo "Użycie: $0 <plik> <ID> <opis_rok>"; exit 1; fi
dir="$(cd "$(dirname "$0")" && pwd)"
cel="$dir/$2_$3.jpg"
if [ -e "$cel" ]; then echo "Plik już istnieje: $cel"; exit 1; fi
sips -Z 2000 -s format jpeg -s formatOptions 80 "$1" --out "$cel" >/dev/null
echo "Zapisano: $cel ($(du -h "$cel" | cut -f1))"
echo "Dopisz w zrodla/opisy.js pod \"$2\":"
echo "  { plik: \"$2_$3.jpg\", tytul: \"\", oryginal: \"\", tlumaczenie: \"\" },"
