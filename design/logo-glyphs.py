# Draws the two DA logos' letters as SVG paths, at the scale of logos.ts
# (capitals 200 tall, their top at y = 0, the baseline at y = 200):
#  - sans: Switzer Semibold's lowercase i, in the place of lower-600's I;
#  - serif: "i" and "Agency" in Geist Serif (Regular: its only weight), the heart and the ®
#    kept, with lower-600's gaps around the heart.
# Prints JSON for app/logos.ts. python3 design/logo-glyphs.py (needs fonttools
# and brotli; Switzer comes from the iloveagency Dropbox folder).
import json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

SWITZER = "/Users/vinz/Library/CloudStorage/Dropbox/Projets/iloveagency/Fonts/Switzer_Complete/Fonts/OTF/Switzer-Semibold.otf"
GEIST = "/Users/vinz/code/iloveagency/node_modules/geist/dist/fonts/geist-serif/GeistSerif-Regular.woff2"

def bounds(gs, name):
    p = BoundsPen(gs); gs[name].draw(p); return p.bounds

def path(gs, name, s, dx):
    """The glyph, scaled by s, its origin moved to dx on the baseline (y = 200)."""
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    gs[name].draw(TransformPen(pen, (s, 0, 0, -s, dx, 200)))
    return pen.getCommands()

def kern(font, left, right):
    """Pair kerning from GPOS, format 1 or 2 lookups only; 0 if none."""
    if "GPOS" not in font: return 0
    gpos = font["GPOS"].table
    for lookup in gpos.LookupList.Lookup:
        for st in lookup.SubTable:
            if lookup.LookupType == 9: st = st.ExtSubTable
            if getattr(st, "LookupType", lookup.LookupType) != 2: continue
            cov = st.Coverage.glyphs
            if left not in cov: continue
            if st.Format == 1:
                for pvr in st.PairSet[cov.index(left)].PairValueRecord:
                    if pvr.SecondGlyph == right and pvr.Value1: return pvr.Value1.XAdvance or 0
            elif st.Format == 2:
                c1 = st.ClassDef1.classDefs.get(left, 0); c2 = st.ClassDef2.classDefs.get(right, 0)
                v = st.Class1Record[c1].Class2Record[c2].Value1
                if v and getattr(v, "XAdvance", 0): return v.XAdvance
    return 0

out = {}

# Sans: the i takes the I's slot (0 to 39.57), centred on it.
f = TTFont(SWITZER); gs = f.getGlyphSet(); cmap = f.getBestCmap()
cap = bounds(gs, cmap[ord("I")])[3]
s = 200 / cap
xmin, ymin, xmax, ymax = bounds(gs, cmap[ord("i")])
dx = (39.57 - (xmax - xmin) * s) / 2 - xmin * s
out["sans"] = {"letterI": path(gs, cmap[ord("i")], s, dx), "top": round(200 - ymax * s, 2)}

# Serif. Needs brotli to read the WOFF2.
f = TTFont(GEIST)
gs = f.getGlyphSet(); cmap = f.getBestCmap()
cap = bounds(gs, cmap[ord("H")])[3]
s = 200 / cap
i = cmap[ord("i")]; ixmin, _, ixmax, iymax = bounds(gs, i)
letterI = path(gs, i, s, -ixmin * s)
iwidth = (ixmax - ixmin) * s
heartX = iwidth + 72
x = heartX + 200 + 68
names = [cmap[ord(c)] for c in "Agency"]
x -= bounds(gs, names[0])[0] * s  # the A's left edge on the gap
parts, lows, right = [], [], 0
for k, n in enumerate(names):
    parts.append(path(gs, n, s, x))
    b = bounds(gs, n)
    lows.append(b[1]); right = x + b[2] * s
    x += gs[n].width * s + (kern(f, n, names[k + 1]) * s if k + 1 < len(names) else 0)
registeredX = right + 10
out["serif"] = {
    "letterI": letterI, "word": " ".join(parts), "heartX": round(heartX, 2), "registeredX": round(registeredX, 2),
    # The ®, 61.16 by 60, scaled down to the x-height: the top of the y.
    "xHeight": round(200 - bounds(gs, cmap[ord("y")])[3] * s, 2),
    "width": round(registeredX + 61.16 * (200 - bounds(gs, cmap[ord("y")])[3] * s) / 60, 2), "height": round(200 - min(lows) * s, 2), "top": round(min(0, 200 - iymax * s), 2),
}
print(json.dumps(out))
