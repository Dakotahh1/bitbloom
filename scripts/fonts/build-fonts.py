"""Builds the font files the app serves from public/fonts (see docs/DESIGN.md, Tipografía).

    atkinson/atkinson-next.woff2        interface text: titles, buttons and reading
    atkinson/atkinson-mono.woff2        code (the default code font)
    recursive/recursive-mono.woff2      optional code font
    recursive/recursive-mono-casual.woff2  optional code font, rounder
    recursive/recursive-wordmark.woff2  the word "Bitbloom" next to the logo, unchanged since 1.0

Atkinson Hyperlegible Next and Mono (Braille Institute, 2025) are copied as they come in
Fontsource's Latin subset, which covers Spanish. Recursive is one variable family with axes
for casual vs. linear shapes and for monospace; each style here pins every axis but the weight,
and the wordmark also pins the weight and keeps only the letters of "Bitbloom", so it weighs
a couple of kilobytes. All fonts are under the SIL Open Font License 1.1.

Requirements: pip install fonttools brotli
Sources: @fontsource-variable/atkinson-hyperlegible-next, ...-mono and ...recursive (dev dependencies).
Run from the repository root:  python scripts/fonts/build-fonts.py
"""

import shutil
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
NODE = ROOT / 'node_modules/@fontsource-variable'
PUBLIC = ROOT / 'public/fonts'

ATKINSON = {
    'atkinson-next.woff2': NODE / 'atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
    'atkinson-mono.woff2': NODE / 'atkinson-hyperlegible-mono/files/atkinson-hyperlegible-mono-latin-wght-normal.woff2',
}
ATKINSON_LICENSE = NODE / 'atkinson-hyperlegible-next/LICENSE'

RECURSIVE = NODE / 'recursive/files/recursive-latin-full-normal.woff2'
RECURSIVE_STYLES = {
    'mono': {'MONO': 1, 'CASL': 0},
    'mono-casual': {'MONO': 1, 'CASL': 1},
}
WORDMARK_TEXT = 'Bbilmot'


def report(target: Path) -> None:
    print(f'{target.relative_to(ROOT)}  {max(1, target.stat().st_size // 1024)} KB')


def copy_atkinson() -> None:
    out = PUBLIC / 'atkinson'
    out.mkdir(parents=True, exist_ok=True)
    for name, source in ATKINSON.items():
        if not source.exists():
            raise SystemExit(f'Missing {source}. Run npm install first.')
        shutil.copyfile(source, out / name)
        report(out / name)
    shutil.copyfile(ATKINSON_LICENSE, out / 'LICENSE.txt')


def build_recursive() -> None:
    if not RECURSIVE.exists():
        raise SystemExit(f'Missing {RECURSIVE}. Run npm install first.')
    out = PUBLIC / 'recursive'
    out.mkdir(parents=True, exist_ok=True)
    for name, axes in RECURSIVE_STYLES.items():
        # Upright, no cursive forms; weight stays variable (300 to 1000).
        style = instancer.instantiateVariableFont(TTFont(RECURSIVE), {**axes, 'slnt': 0, 'CRSV': 0.5})
        style.flavor = 'woff2'
        style.save(out / f'recursive-{name}.woff2')
        report(out / f'recursive-{name}.woff2')

    # The wordmark: Recursive Casual Black, only the letters it needs.
    mark = instancer.instantiateVariableFont(
        TTFont(RECURSIVE), {'MONO': 0, 'CASL': 1, 'wght': 900, 'slnt': 0, 'CRSV': 0.5}
    )
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['kern']
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=WORDMARK_TEXT)
    subsetter.subset(mark)
    mark.flavor = 'woff2'
    mark.save(out / 'recursive-wordmark.woff2')
    report(out / 'recursive-wordmark.woff2')


def main() -> None:
    copy_atkinson()
    build_recursive()


if __name__ == '__main__':
    main()
