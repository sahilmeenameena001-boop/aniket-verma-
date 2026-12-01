"""Extract the AV monogram and wordmark from LOGO/AV 1.pdf into SVG assets.

Usage (from the project root):  python -I scripts/extract-logo.py
Requires PyMuPDF (pip install pymupdf).
Writes: public/logo/*.svg, public/favicon.svg and src/marks.js (AV + WORDMARK paths;
SCALES is kept as-is for the morph animation).
"""
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(sys.argv[0]).resolve().parent.parent
PDF = ROOT / 'LOGO' / 'AV 1.pdf'
PLUM = '#38283d'

page = pymupdf.open(PDF)[0]
drawings = page.get_drawings()


def fmt(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


def to_path(draws, fx=lambda p: p):
    """Convert PyMuPDF drawing items to one SVG path string, mapping points through fx."""
    out = []
    for d in draws:
        cur = None
        for it in d['items']:
            kind = it[0]
            if kind == 'l':
                p1, p2 = fx(it[1]), fx(it[2])
                if cur is None or abs(cur[0] - p1[0]) > 1e-3 or abs(cur[1] - p1[1]) > 1e-3:
                    if cur is not None:
                        out.append('Z')
                    out.append(f'M{fmt(p1[0])} {fmt(p1[1])}')
                out.append(f'L{fmt(p2[0])} {fmt(p2[1])}')
                cur = p2
            elif kind == 'c':
                p1, c1, c2, p2 = (fx(x) for x in it[1:5])
                if cur is None or abs(cur[0] - p1[0]) > 1e-3 or abs(cur[1] - p1[1]) > 1e-3:
                    if cur is not None:
                        out.append('Z')
                    out.append(f'M{fmt(p1[0])} {fmt(p1[1])}')
                out.append(f'C{fmt(c1[0])} {fmt(c1[1])} {fmt(c2[0])} {fmt(c2[1])} {fmt(p2[0])} {fmt(p2[1])}')
                cur = p2
            elif kind == 're':
                r = it[1]
                a, b = fx((r.x0, r.y0)), fx((r.x1, r.y1))
                if cur is not None:
                    out.append('Z')
                out.append(f'M{fmt(a[0])} {fmt(a[1])}H{fmt(b[0])}V{fmt(b[1])}H{fmt(a[0])}')
                cur = None
            elif kind == 'qu':
                q = it[1]
                pts = [fx((p.x, p.y)) for p in (q.ul, q.ur, q.lr, q.ll)]
                if cur is not None:
                    out.append('Z')
                out.append('M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts))
                cur = None
        out.append('Z')
    return re.sub(r'(Z)+', 'Z', ''.join(out))


def bbox(draws):
    r = draws[0]['rect']
    for d in draws[1:]:
        r = r | d['rect']
    return r


# Classify: background (full-page rect), wordmark (black fill), monogram (plum fills)
mono = [d for d in drawings if d.get('fill') and abs(d['fill'][0] - 0.2196) < 0.02]
word = [d for d in drawings if d.get('fill') == (0.0, 0.0, 0.0)]
assert mono and word, 'Unexpected logo structure'

mb, wb = bbox(mono), bbox(word)
pad = 1

# 1) Monogram in its own tight box
mono_vb = f'{fmt(mb.x0 - pad)} {fmt(mb.y0 - pad)} {fmt(mb.width + 2 * pad)} {fmt(mb.height + 2 * pad)}'
mono_d = to_path(mono, lambda p: (p[0], p[1]))

# 2) Monogram fitted into the 52x48 box used by the morph animation (centred)
W, H = 52, 48
s = min(W / mb.width, H / mb.height)
ox = (W - mb.width * s) / 2 - mb.x0 * s
oy = (H - mb.height * s) / 2 - mb.y0 * s
av_d = to_path(mono, lambda p: (p[0] * s + ox, p[1] * s + oy))

# 3) Wordmark normalised to origin
word_d = to_path(word, lambda p: (p[0] - wb.x0, p[1] - wb.y0))
word_vb = f'0 0 {fmt(wb.width)} {fmt(wb.height)}'

# 3b) Split the wordmark into individual letters (for staggered text animation).
#     Subpaths whose horizontal extents overlap belong to the same glyph (e.g. an A and its counter).
def x_extent(sub):
    nums = [float(n) for n in re.findall(r'-?\d*\.?\d+', sub)]
    xs = nums[0::2]
    return min(xs), max(xs)


glyphs = []
for x0, x1, sub in sorted(((*x_extent('M' + s), 'M' + s) for s in word_d.split('M') if s), key=lambda t: t[0]):
    if glyphs and x0 <= glyphs[-1][1] + 0.2:
        g = glyphs[-1]
        glyphs[-1] = (g[0], max(g[1], x1), g[2] + sub)
    else:
        glyphs.append((x0, x1, sub))
glyph_ds = [g[2] for g in glyphs]

# 4) Full lockup (monogram above wordmark), transparent background
lx0, ly0 = min(mb.x0, wb.x0) - 4, mb.y0 - 4
lw, lh = max(mb.x1, wb.x1) - lx0 + 4, wb.y1 - ly0 + 4
full_mono = to_path(mono, lambda p: (p[0] - lx0, p[1] - ly0))
full_word = to_path(word, lambda p: (p[0] - lx0, p[1] - ly0))

out = ROOT / 'public' / 'logo'
out.mkdir(parents=True, exist_ok=True)
svg = lambda vb, body: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>\n'
(out / 'av-monogram.svg').write_text(svg(mono_vb, f'<path fill="{PLUM}" d="{mono_d}"/>'))
(out / 'av-wordmark.svg').write_text(svg(word_vb, f'<path fill="#1d2024" d="{word_d}"/>'))
lock_vb = f'0 0 {fmt(lw)} {fmt(lh)}'
(out / 'av-logo.svg').write_text(svg(lock_vb, f'<path fill="{PLUM}" d="{full_mono}"/><path fill="#1d2024" d="{full_word}"/>'))
(out / 'av-logo-light.svg').write_text(svg(lock_vb, f'<path fill="#c9a46b" d="{full_mono}"/><path fill="#eae5df" d="{full_word}"/>'))
(ROOT / 'public' / 'favicon.svg').write_text(
    svg('-8 -10 68 68', f'<rect x="-8" y="-10" width="68" height="68" rx="14" fill="#f5efe2"/><path fill="{PLUM}" d="{av_d}"/>')
)

marks = ROOT / 'src' / 'marks.js'
scales = re.search(r"export const SCALES = '(.*?)';", marks.read_text()).group(1)
marks.write_text(
    "// Generated by scripts/extract-logo.py from LOGO/AV 1.pdf (AV, WORDMARK).\n"
    "// AV is the official monogram fitted to the 52x48 box shared with SCALES for MorphSVG.\n"
    f"export const AV = '{av_d}';\n"
    f"export const SCALES = '{scales}';\n"
    f"export const WORDMARK = '{word_d}';\n"
    f"export const WORDMARK_VIEWBOX = '{word_vb}';\n"
    "// One path per letter of the wordmark, left to right (used for staggered text animation).\n"
    "export const WORDMARK_GLYPHS = [\n" + ''.join(f"  '{g}',\n" for g in glyph_ds) + "];\n"
)
print('monogram bbox', mb, 'wordmark bbox', wb)
print('AV path chars', len(av_d), 'wordmark chars', len(word_d), 'glyphs', len(glyph_ds))
