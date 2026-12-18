#!/usr/bin/env bash
#
# covers.sh — Comprime una portada a WebP, lista para subir a R2.
#
# Uso:
#   ./covers.sh <imagen> <salida.webp>
#
# Las 16:9 quedan en 1200 px de ancho y las 4:3 en 800 px.

set -euo pipefail

if [ $# -ne 2 ]; then
  echo "Uso: ./covers.sh <imagen> <salida.webp>" >&2
  exit 1
fi

ENTRADA="$1"
SALIDA="$2"

if [ ! -f "$ENTRADA" ]; then
  echo "Error: no existe la imagen: $ENTRADA" >&2
  exit 1
fi

if [[ "$SALIDA" != *.webp ]]; then
  echo "Error: la salida debe terminar en .webp: $SALIDA" >&2
  exit 1
fi

# También evita pisar la imagen original
if [ -e "$SALIDA" ]; then
  echo "Error: ya existe $SALIDA" >&2
  exit 1
fi

mkdir -p "$(dirname "$SALIDA")"

# Más ancha que 3:2 cuenta como 16:9; si no, como 4:3
ANCHO=$(magick "$ENTRADA" -format '%[fx:w/h>1.5?1200:800]' info:)

# El '>' evita agrandar imágenes pequeñas
magick "$ENTRADA" -resize "${ANCHO}x>" -strip -quality 78 -define webp:method=6 "$SALIDA"

echo "✓ $SALIDA  $(($(stat -c %s "$ENTRADA") / 1000)) KB → $(($(stat -c %s "$SALIDA") / 1000)) KB"
