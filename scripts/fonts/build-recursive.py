"""Builds the Recursive font files used by the app (see docs/DESIGN.md, Tipografía).

Recursive is one variable family with axes for casual vs. linear shapes and for monospace.
The app needs four fixed styles, each keeping only the weight axis:

    recursive-casual.woff2       titles, buttons and Pip  (CASL 1)
    recursive-linear.woff2       reading text             (CASL 0)
    recursive-mono.woff2         code                     (MONO 1)
    recursive-mono-casual.woff2  optional code font       (MONO 1, CASL 1)

Pinning the other axes makes each file a fraction of the full font, so the browser
downloads less and CSS needs no font-variation-settings.

Requirements: pip install fonttools brotli
Source: the Latin subset of @fontsource-variable/recursive (a dev dependency).
Run from the repository root:  python scripts/fonts/build-recursive.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'node_modules/@fontsource-variable/recursive/files/recursive-latin-full-normal.woff2'
OUT = ROOT / 'public/fonts/recursive'

STYLES = {
    'casual': {'MONO': 0, 'CASL': 1},
    'linear': {'MONO': 0, 'CASL': 0},
    'mono': {'MONO': 1, 'CASL': 0},
    'mono-casual': {'MONO': 1, 'CASL': 1},
}


def main() -> None:
    if not SOURCE.exists():
        raise SystemExit(f'Missing {SOURCE}. Run npm install first.')
    OUT.mkdir(parents=True, exist_ok=True)
    for name, axes in STYLES.items():
        font = TTFont(SOURCE)
        # Upright, no cursive forms; weight stays variable (300 to 1000).
        style = instancer.instantiateVariableFont(font, {**axes, 'slnt': 0, 'CRSV': 0.5})
        style.flavor = 'woff2'
        target = OUT / f'recursive-{name}.woff2'
        style.save(target)
        print(f'{target.relative_to(ROOT)}  {target.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
