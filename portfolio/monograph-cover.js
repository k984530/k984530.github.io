// won-space.com Studio Anthology — Monograph Cover & Spine Generator
// Every volume is art-directed as a different published art book: full-bleed type posters,
// obi-banded cloth, colour-field compositions, clothbound foil patterns, tipped-in riso plates,
// quarter bindings and blind-stamped numerals. Each cover renders synchronized PBR maps
// (albedo, bump, packed roughness+metalness) so cloth, paper, ink and foil catch light differently.
// Store app icons never appear here — they live in the inspect panel and the archive drawer.

const BW = 768;
const BH = 1080;
const HINGE = 48;
const L = 86;
const R = 724;
const CW = R - L;
const CX = (L + R) / 2;

const SPINE_W = 160;
const SPINE_H = 1536;

const INK = "#151514";
const BONE = "#E9E4D8";
const CHALK = "#F3F0E9";
const RED = "#D9202C";
const SILVER = "#D9DCE0";

// Bookbinding colourways. cloth = board covering, fg = type, a/b = secondary inks, band = paper onlay.
const STOCKS = {
    oxblood: { cloth: "#5B161D", fg: BONE, a: BONE, b: "#C9A29C", band: BONE, spot: "#E8343F" },
    wine: { cloth: "#3C1220", fg: BONE, a: "#C9A29C", b: "#7A2B3A", band: BONE, spot: "#E8343F" },
    forest: { cloth: "#1E3A2F", fg: BONE, a: "#93A08D", b: BONE, band: BONE, spot: RED },
    pine: { cloth: "#22302B", fg: BONE, a: "#93A08D", b: "#3F574C", band: BONE, spot: RED },
    olive: { cloth: "#4B4B30", fg: BONE, a: BONE, b: "#2A2B1B", band: CHALK, spot: RED },
    moss: { cloth: "#34402F", fg: BONE, a: "#93A08D", b: BONE, band: "#CDC6B8", spot: RED },
    plum: { cloth: "#2F2036", fg: BONE, a: SILVER, b: "#6E4B5E", band: BONE, spot: "#E8343F" },
    mauve: { cloth: "#6E4B5E", fg: BONE, a: BONE, b: "#2F2036", band: CHALK, spot: "#E8343F" },
    charcoal: { cloth: "#2A2A2C", fg: BONE, a: BONE, b: "#3B3B3E", band: BONE, spot: RED },
    ink: { cloth: "#131313", fg: BONE, a: BONE, b: "#2C2C2E", band: BONE, spot: RED },
    clay: { cloth: "#8F4C47", fg: BONE, a: BONE, b: "#5B161D", band: CHALK, spot: INK },
    red: { cloth: "#C81F2A", fg: INK, a: INK, b: BONE, band: BONE, spot: BONE },
    stone: { cloth: "#8B8882", fg: INK, a: INK, b: BONE, band: BONE, spot: RED },
    sage: { cloth: "#93A08D", fg: INK, a: "#1E3A2F", b: BONE, band: BONE, spot: RED },
    rose: { cloth: "#C9A29C", fg: INK, a: "#5B161D", b: BONE, band: CHALK, spot: RED },
    oat: { cloth: "#CDC6B8", fg: INK, a: "#2A2A2C", b: "#5B161D", c: "#4B4B30", band: CHALK, spot: RED },
    bone: { cloth: BONE, fg: INK, a: INK, b: "#5B161D", c: "#1E3A2F", band: CHALK, spot: RED },
    chalk: { cloth: CHALK, fg: INK, a: INK, b: "#8B8882", c: "#5B161D", band: BONE, spot: RED },
};

// Hand-curated art direction for all 43 volumes (keyed by apps.json `name`).
const EDITIONS = {
    AnyPick: { arch: "field", comp: "duet", stock: "oxblood", type: "serif" },
    LoveExpert: { arch: "poster", stock: "clay", shape: "disc" },
    RizzChat: { arch: "split", comp: "v", stock: "wine", type: "serif" },
    FaceMatch: { arch: "field", comp: "halo", stock: "ink", type: "serif" },
    MODEE: { arch: "poster", stock: "chalk", shape: "bar", wrap: "paper" },
    Anythoughts: { arch: "field", comp: "quarters", stock: "bone", type: "grot", wrap: "paper" },
    CatsThoughts: { arch: "field", comp: "tower", stock: "oat", type: "grot" },
    DogsThoughts: { arch: "obi", motif: "waves", stock: "moss", type: "serif" },
    GeniePlanner: { arch: "obi", motif: "grid", stock: "stone", type: "grot" },
    Lookey: { arch: "field", comp: "rings", stock: "charcoal", type: "grot" },
    BlahChats: { arch: "pattern", motif: "circle", stock: "sage", foil: "ink" },
    Selah: { arch: "numeral", stock: "chalk", type: "serif", wrap: "paper" },
    AppHub: { arch: "split", comp: "h", stock: "charcoal", type: "grot" },
    Growvi: { arch: "field", comp: "sun", stock: "sage", type: "serif" },
    Wealtha: { arch: "pattern", motif: "chevron", stock: "forest", foil: "silver" },
    ChartingSkill: { arch: "field", comp: "stairs", stock: "ink", type: "grot" },
    CryptoSkills: { arch: "numeral", stock: "olive", type: "grot" },
    MobileCode: { arch: "obi", motif: "bars", stock: "pine", type: "mono" },
    TheArtOfSeduction: { arch: "poster", stock: "red", shape: "none" },
    VibePlanning: { arch: "split", comp: "v", stock: "stone", type: "grot" },
    FriendAI: { arch: "field", comp: "duet", stock: "mauve", type: "serif" },
    CryptoAI: { arch: "pattern", motif: "diamond", stock: "charcoal", foil: "silver" },
    HeartAI: { arch: "plate", scene: "discs", stock: "wine" },
    SweetSleep: { arch: "plate", scene: "moon", stock: "mauve" },
    MindMapAI: { arch: "obi", motif: "dots", stock: "oxblood", type: "grot" },
    SecretMinds: { arch: "numeral", stock: "ink", type: "serif" },
    CatsDiary: { arch: "pattern", motif: "triangle", stock: "clay", foil: "bone" },
    StatUP: { arch: "poster", stock: "ink", shape: "bar" },
    GhostLens: { arch: "plate", scene: "discs", stock: "stone" },
    CryptoInsight: { arch: "split", comp: "h", stock: "forest", type: "serif" },
    StarDiary: { arch: "pattern", motif: "star", stock: "plum", foil: "silver" },
    Kova: { arch: "poster", stock: "bone", shape: "disc", wrap: "paper" },
    LifeGame: { arch: "field", comp: "quarters", stock: "pine", type: "grot" },
    RagePal: { arch: "poster", stock: "oxblood", shape: "half" },
    MyIdol: { arch: "split", comp: "v", stock: "rose", type: "serif" },
    Starlight: { arch: "field", comp: "star", stock: "charcoal", type: "anton" },
    LastFlame: { arch: "field", comp: "peaks", stock: "wine", type: "serif" },
    SquadRush: { arch: "poster", stock: "olive", shape: "bar" },
    PianoShower: { arch: "pattern", motif: "keys", stock: "bone", foil: "ink", wrap: "paper" },
    SummonDefense: { arch: "field", comp: "stairs", stock: "forest", type: "grot" },
    AuctionDefense: { arch: "numeral", stock: "clay", type: "grot" },
    Muryang: { arch: "poster", stock: "plum", shape: "disc" },
    NorthernDuke: { arch: "pattern", motif: "scallop", stock: "wine", foil: "silver" },
};

const FALLBACK_ROTATION = [
    { arch: "field", comp: "sun", stock: "forest", type: "serif" },
    { arch: "obi", motif: "dots", stock: "charcoal", type: "grot" },
    { arch: "numeral", stock: "oxblood", type: "serif" },
    { arch: "pattern", motif: "diamond", stock: "olive", foil: "bone" },
    { arch: "plate", scene: "sun", stock: "moss" },
    { arch: "split", comp: "h", stock: "plum", type: "serif" },
];

const F_SERIF = '"Cormorant Garamond", Georgia, serif';
const F_GROT = '"Jost", "IBM Plex Sans KR", sans-serif';
const F_POSTER = '"Anton", "IBM Plex Sans KR", "Jost", sans-serif';
const F_MONO = '"IBM Plex Mono", "IBM Plex Sans KR", monospace';
const F_KO = '"IBM Plex Sans KR", "Jost", sans-serif';

// Canvas text does not trigger webfont downloads on its own, so the showcase awaits these first.
export function ensureCoverFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const latin = "AaKkOoVv0129·—№";
    const specs = [
        ['400 40px "Anton"', latin],
        ['500 40px "Cormorant Garamond"', latin],
        ['italic 400 40px "Cormorant Garamond"', latin],
        ['400 40px "Cormorant Garamond"', latin],
        ['500 40px "Jost"', latin],
        ['600 40px "Jost"', latin],
        ['500 40px "IBM Plex Mono"', latin],
        ['700 40px "IBM Plex Sans KR"', "무량대수"],
    ];
    // Covers are first drawn immediately with fallback faces; this resolves only once the real
    // faces have actually settled, however slow the connection, so the redraw is never skipped.
    return Promise.all(specs.map(([font, text]) => document.fonts.load(font, text).catch(() => null)));
}

function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i += 1) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function hasKorean(str) {
    return /[가-힣]/.test(str || "");
}

function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
    return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex) {
    const [r, g, b] = hexToRgb(hex);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function formatDate(iso) {
    return (iso || "").replace(/-/g, ".");
}

function platformLabel(project) {
    const parts = [];
    if (project.ios) parts.push("iOS");
    if (project.android) parts.push("Android");
    return parts.join(" · ") || "Web";
}

export function getCoverSpec(entry) {
    const p = entry.project;
    const seed = hashString(`${p.name}:${entry.catalogIndex}`);
    const art = EDITIONS[p.name] || FALLBACK_ROTATION[entry.catalogIndex % FALLBACK_ROTATION.length];
    const base = STOCKS[art.stock] || STOCKS.charcoal;
    const light = luminance(base.cloth) > 0.42;
    const stock = {
        ...base,
        name: art.stock,
        light,
        dim: mixHex(base.fg, base.cloth, 0.38),
        board: mixHex(base.cloth, "#000000", light ? 0.16 : 0.3),
    };
    const title = p.title || p.name;
    const roman = /^[IVX]+$/.test(entry.edition || "");
    return {
        seed,
        art,
        archetype: art.arch,
        stock,
        wrap: art.wrap || "cloth",
        volumeNo: String(entry.catalogIndex + 1).padStart(2, "0"),
        title,
        korean: hasKorean(title),
        subtitle: entry.subtitle || "",
        editionLabel: roman ? `EDITION ${entry.edition}` : `ARCHIVE ${String(entry.catalogIndex + 1).padStart(2, "0")}`,
        date: formatDate(p.date),
        year: String(p.year || (p.date || "").slice(0, 4)),
        genre: (p.genre || "App").toUpperCase(),
        platform: platformLabel(p).toUpperCase(),
        catalogNo: entry.catalogNo || "",
    };
}

// ---------- Shared material tiles (cloth weave, paper tooth, riso grain) ----------

let tileCache = null;

function makeTile(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return [c, c.getContext("2d")];
}

function getTiles() {
    if (tileCache) return tileCache;
    const size = 96;
    const rand = mulberry32(984530);
    const [weaveA, wa] = makeTile(size);
    const [weaveB, wb] = makeTile(size);
    const [toothA, ta] = makeTile(size);
    const [toothB, tb] = makeTile(size);

    // Woven bookcloth: alternating warp/weft threads with small slubs
    wb.fillStyle = "#808080";
    wb.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
        const up = y % 6 === 0;
        wa.globalAlpha = 0.018 + rand() * 0.02;
        wa.fillStyle = up ? "#FFFFFF" : "#000000";
        wa.fillRect(0, y, size, 1);
        wb.globalAlpha = 1;
        wb.fillStyle = up ? "#8C8C8C" : "#767676";
        wb.fillRect(0, y, size, 1);
    }
    for (let x = 0; x < size; x += 3) {
        const up = x % 6 === 0;
        wa.globalAlpha = 0.015 + rand() * 0.02;
        wa.fillStyle = up ? "#FFFFFF" : "#000000";
        wa.fillRect(x, 0, 1, size);
        wb.globalAlpha = 0.5;
        wb.fillStyle = up ? "#8E8E8E" : "#747474";
        wb.fillRect(x, 0, 1, size);
    }
    for (let i = 0; i < 150; i += 1) {
        const horiz = rand() > 0.5;
        const len = 4 + Math.floor(rand() * 12);
        const x = Math.floor(rand() * size);
        const y = Math.floor(rand() * size);
        wa.globalAlpha = 0.05;
        wa.fillStyle = rand() > 0.5 ? "#FFFFFF" : "#000000";
        wa.fillRect(x, y, horiz ? len : 1, horiz ? 1 : len);
    }

    // Uncoated paper tooth: fine mottled speckle
    tb.fillStyle = "#808080";
    tb.fillRect(0, 0, size, size);
    for (let i = 0; i < 1500; i += 1) {
        const x = Math.floor(rand() * size);
        const y = Math.floor(rand() * size);
        const bright = rand() > 0.5;
        ta.globalAlpha = 0.03 + rand() * 0.035;
        ta.fillStyle = bright ? "#FFFFFF" : "#000000";
        ta.fillRect(x, y, 1, 1);
        tb.globalAlpha = 0.5;
        tb.fillStyle = bright ? "#8A8A8A" : "#787878";
        tb.fillRect(x, y, 1, 1);
    }

    tileCache = { weaveA, weaveB, toothA, toothB, riso: new Map() };
    return tileCache;
}

// Riso / screenprint ink: a solid colour tile with pinholes so overprints keep a printed grain
function risoInk(ctx, color) {
    const tiles = getTiles();
    let tile = tiles.riso.get(color);
    if (!tile) {
        const size = 128;
        const [c, t] = makeTile(size);
        const rand = mulberry32(hashString(color));
        t.fillStyle = color;
        t.fillRect(0, 0, size, size);
        t.globalCompositeOperation = "destination-out";
        for (let i = 0; i < 900; i += 1) {
            t.globalAlpha = 0.25 + rand() * 0.6;
            t.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 1, 1);
        }
        tile = c;
        tiles.riso.set(color, tile);
    }
    return ctx.createPattern(tile, "repeat");
}

// ---------- Multi-channel surface ----------

function makeSurface(w, h, albedoScale, mapScale, withMaps) {
    const make = (scale) => {
        const c = document.createElement("canvas");
        c.width = Math.round(w * scale);
        c.height = Math.round(h * scale);
        const ctx = c.getContext("2d");
        ctx.scale(scale, scale);
        return [c, ctx];
    };
    const [albedo, a] = make(albedoScale);
    const S = { w, h, albedo, a, b: null, r: null, bump: null, rough: null };
    if (withMaps) {
        [S.bump, S.b] = make(mapScale);
        [S.rough, S.r] = make(mapScale);
    }
    return S;
}

// Runs one drawing routine on every channel. `mat` describes how the layer behaves physically.
function paint(S, mat, draw) {
    const a = S.a;
    a.save();
    a.fillStyle = mat.color;
    a.strokeStyle = mat.color;
    if (mat.alpha != null) a.globalAlpha = mat.alpha;
    if (mat.blend) a.globalCompositeOperation = mat.blend;
    draw(a);
    a.restore();
    if (S.b && mat.bump != null) {
        const v = mat.bump;
        S.b.save();
        S.b.fillStyle = `rgb(${v},${v},${v})`;
        S.b.strokeStyle = S.b.fillStyle;
        draw(S.b);
        S.b.restore();
    }
    if (S.r && mat.rough != null) {
        S.r.save();
        S.r.fillStyle = `rgb(0,${Math.round(mat.rough * 255)},${Math.round((mat.metal || 0) * 255)})`;
        S.r.strokeStyle = S.r.fillStyle;
        draw(S.r);
        S.r.restore();
    }
}

const mInk = (color, alpha) => ({ color, alpha, rough: 0.82, metal: 0 });
const mGloss = (color) => ({ color, bump: 112, rough: 0.3, metal: 0 });
const mFoil = (color = SILVER) => ({ color, bump: 104, rough: 0.26, metal: 1 });
const mPaper = (color) => ({ color, bump: 150, rough: 0.72, metal: 0 });
const mShade = (alpha) => ({ color: "#000000", alpha });

function foilFor(spec, name) {
    if (name === "silver") return mFoil(SILVER);
    if (name === "ink") return mGloss(INK);
    if (name === "bone") return mGloss(BONE);
    return spec.stock.light ? mGloss(INK) : mFoil(SILVER);
}

function trackedWidth(ctx, text, tracking) {
    if (!tracking) return ctx.measureText(text).width;
    const chars = [...text];
    return chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0) + tracking * Math.max(0, chars.length - 1);
}

function drawTracked(ctx, text, x, y, tracking, align) {
    if (!tracking) {
        ctx.textAlign = align;
        ctx.fillText(text, x, y);
        return;
    }
    const chars = [...text];
    const total = trackedWidth(ctx, text, tracking);
    let cursor = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
    ctx.textAlign = "left";
    for (const ch of chars) {
        ctx.fillText(ch, cursor, y);
        cursor += ctx.measureText(ch).width + tracking;
    }
}

function text(S, mat, str, x, y, { font, align = "left", track = 0, base = "alphabetic" }) {
    if (!str) return;
    paint(S, mat, (c) => {
        c.font = font;
        c.textBaseline = base;
        drawTracked(c, str, x, y, track, align);
    });
}

function measure(S, str, font, track = 0) {
    S.a.save();
    S.a.font = font;
    const w = trackedWidth(S.a, str, track);
    S.a.restore();
    return w;
}

// Largest size (<= max) at which `str` fits `maxW`
function fitSize(S, str, weight, family, maxW, max, min, track = 0) {
    let size = max;
    while (size > min && measure(S, str, `${weight} ${size}px ${family}`, track) > maxW) size -= 2;
    return size;
}

function clipText(S, str, font, maxW, track = 0) {
    if (measure(S, str, font, track) <= maxW) return str;
    let out = str;
    while (out.length > 4 && measure(S, `${out}…`, font, track) > maxW) out = out.slice(0, -1);
    return `${out.trimEnd()}…`;
}

function wrapTwo(S, str, font, maxW) {
    if (measure(S, str, font) <= maxW) return [str];
    const words = str.split(/\s+/);
    if (words.length < 2) return [str];
    let best = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i += 1) {
        const diff = Math.abs(measure(S, words.slice(0, i).join(" "), font) - measure(S, words.slice(i).join(" "), font));
        if (diff < bestDiff) {
            bestDiff = diff;
            best = i;
        }
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

function titleFace(spec, type) {
    if (spec.korean) return { weight: "700", family: F_KO };
    if (type === "grot") return { weight: "600", family: F_GROT };
    if (type === "mono") return { weight: "500", family: F_MONO };
    if (type === "anton") return { weight: "400", family: F_POSTER };
    return { weight: "500", family: F_SERIF };
}

// Title block that shrinks, then wraps to two lines. Returns the y of the last baseline.
function titleBlock(S, mat, spec, type, x, y, maxW, max, min, { align = "left", up = false } = {}) {
    const face = titleFace(spec, type);
    const str = type === "anton" ? spec.title.toUpperCase() : spec.title;
    let size = fitSize(S, str, face.weight, face.family, maxW, max, Math.max(min, Math.round(max * 0.6)));
    let lines = [str];
    if (measure(S, str, `${face.weight} ${size}px ${face.family}`) > maxW) {
        lines = wrapTwo(S, str, `${face.weight} ${size}px ${face.family}`, maxW);
        size = max;
        while (size > min && lines.some((ln) => measure(S, ln, `${face.weight} ${size}px ${face.family}`) > maxW)) size -= 2;
    }
    const lead = size * (type === "serif" ? 0.94 : 1.04);
    let cursor = up ? y - lead * (lines.length - 1) : y;
    for (const line of lines) {
        text(S, mat, line, x, cursor, { font: `${face.weight} ${size}px ${face.family}`, align });
        cursor += lead;
    }
    return { size, bottom: cursor - lead, lines: lines.length };
}

const smallCaps = (size = 15, weight = 500) => `${weight} ${size}px ${F_GROT}`;

function headerRow(S, spec, mat, y = 78) {
    text(S, mat, "WON ARCHIVE", L, y, { font: smallCaps(15, 600), track: 3.4 });
    text(S, mat, `${spec.editionLabel}  ·  VOL. ${spec.volumeNo}`, R, y, { font: smallCaps(15, 500), track: 3, align: "right" });
}

function footerRow(S, spec, mat, y = 1000) {
    const font = smallCaps(14, 500);
    const left = clipText(S, `${spec.date}  ·  ${spec.genre}`, font, CW * 0.6, 2.4);
    text(S, mat, left, L, y, { font, track: 2.4 });
    text(S, mat, spec.platform, R, y, { font, track: 2.4, align: "right" });
}

function subtitleLine(S, spec, mat, x, y, maxW, { align = "left", size = 27 } = {}) {
    const font = `italic 400 ${size}px ${F_SERIF}`;
    text(S, mat, clipText(S, spec.subtitle, font, maxW), x, y, { font, align });
}

// ---------- Base board: cloth or paper wrap, hinge groove, edge wear ----------

function layBase(S, spec) {
    const tiles = getTiles();
    const paper = spec.wrap === "paper";
    S.a.fillStyle = spec.stock.cloth;
    S.a.fillRect(0, 0, S.w, S.h);
    S.a.fillStyle = S.a.createPattern(paper ? tiles.toothA : tiles.weaveA, "repeat");
    S.a.fillRect(0, 0, S.w, S.h);
    if (S.b) {
        S.b.fillStyle = S.b.createPattern(paper ? tiles.toothB : tiles.weaveB, "repeat");
        S.b.fillRect(0, 0, S.w, S.h);
        S.r.fillStyle = paper ? "rgb(0,186,0)" : "rgb(0,228,0)";
        S.r.fillRect(0, 0, S.w, S.h);
    }
}

function layHinge(S) {
    // French groove pressed into the board beside the spine
    paint(S, { color: "#000000", alpha: 0.34, bump: 34 }, (c) => c.fillRect(HINGE - 4, 0, 7, BH));
    paint(S, { color: "#000000", alpha: 0.14 }, (c) => c.fillRect(HINGE - 9, 0, 5, BH));
    paint(S, { color: "#FFFFFF", alpha: 0.1, bump: 168 }, (c) => c.fillRect(HINGE + 3, 0, 3, BH));
    paint(S, mShade(0.12), (c) => {
        c.fillRect(BW - 6, 0, 6, BH);
        c.fillRect(0, 0, BW, 4);
        c.fillRect(0, BH - 4, BW, 4);
    });
}

// A pasted paper onlay (label, obi band, plate) with a pressed edge
function onlay(S, color, x, y, w, h) {
    const tiles = getTiles();
    paint(S, mShade(0.3), (c) => c.fillRect(x - 1, y + 2, w + 3, h + 2));
    paint(S, mPaper(color), (c) => c.fillRect(x, y, w, h));
    S.a.save();
    S.a.fillStyle = S.a.createPattern(tiles.toothA, "repeat");
    S.a.fillRect(x, y, w, h);
    S.a.restore();
    if (S.b) {
        S.b.save();
        S.b.fillStyle = "#B4B4B4";
        S.b.fillRect(x, y, w, 2);
        S.b.fillRect(x, y, 2, h);
        S.b.fillStyle = "#6C6C6C";
        S.b.fillRect(x, y + h - 2, w, 2);
        S.b.fillRect(x + w - 2, y, 2, h);
        S.b.restore();
    }
}

// ---------- Archetype 1: full-bleed typographic poster ----------

function posterRows(title, korean) {
    const up = title.toUpperCase();
    const words = up.split(/\s+/).filter(Boolean);
    if (words.length === 1) {
        const chars = [...words[0]];
        if (korean && chars.length >= 4) {
            const mid = Math.ceil(chars.length / 2);
            return [chars.slice(0, mid).join(""), chars.slice(mid).join("")];
        }
        if (chars.length >= 4 && chars.length <= 5) {
            return [chars.slice(0, 2).join(""), chars.slice(2).join("")];
        }
        return [words[0]];
    }
    if (words.length <= 3) return words;
    const rows = [[], [], []];
    words.forEach((w, i) => rows[Math.min(2, Math.floor((i * 3) / words.length))].push(w));
    return rows.map((r) => r.join(" "));
}

function drawPoster(S, spec) {
    const { stock, art } = spec;
    const fg = mInk(stock.fg);
    const rule = (y, h = 2) => paint(S, fg, (c) => c.fillRect(L, y, CW, h));

    headerRow(S, spec, fg, 80);
    rule(98, 3);

    const family = spec.korean ? F_KO : F_POSTER;
    const weight = spec.korean ? "700" : "400";
    const rows = posterRows(spec.title, spec.korean);
    const top = 132;
    const areaH = art.shape === "bar" ? 640 : 690;
    const gap = 26;

    S.a.save();
    const metrics = rows.map((row) => {
        S.a.font = `${weight} 100px ${family}`;
        const m = S.a.measureText(row);
        const size = Math.min(520, (100 * CW) / Math.max(1, m.width));
        return { row, size, cap: (m.actualBoundingBoxAscent / 100) * size };
    });
    S.a.restore();
    const capSum = metrics.reduce((s, m) => s + m.cap, 0);
    const k = Math.min(1, (areaH - gap * (rows.length - 1)) / capSum);
    metrics.forEach((m) => {
        m.size *= k;
        m.cap *= k;
    });

    const rowW = Math.max(...metrics.map((m) => measure(S, m.row, `${weight} ${m.size}px ${family}`)));
    const discR = 196;
    const discX = Math.min(R - 70, L + rowW + discR * 0.42);
    const discY = top + metrics[0].cap + gap / 2 + (metrics.length > 1 ? 0 : 150);
    const drawShape = () => {
        if (art.shape === "disc") {
            const mat = stock.light
                ? { color: risoInk(S.a, stock.spot), blend: "multiply", rough: 0.62, metal: 0 }
                : { color: risoInk(S.a, stock.spot), rough: 0.7, metal: 0 };
            paint(S, mat, (c) => {
                c.beginPath();
                c.arc(discX, discY, discR, 0, Math.PI * 2);
                c.fill();
            });
        } else if (art.shape === "half") {
            paint(S, { color: risoInk(S.a, INK), rough: 0.7, metal: 0 }, (c) => {
                c.beginPath();
                c.arc(BW, 660, 300, 0, Math.PI * 2);
                c.fill();
            });
        }
    };

    if (!stock.light) drawShape();
    let y = top;
    for (const m of metrics) {
        y += m.cap;
        text(S, fg, m.row, L - m.size * 0.012, y, { font: `${weight} ${m.size}px ${family}` });
        y += gap;
    }
    if (stock.light) drawShape();
    if (art.shape === "bar") {
        paint(S, mGloss(stock.spot), (c) => c.fillRect(L, y + 6, 236, 22));
        y += 62;
    }
    if (art.shape !== "disc" && art.shape !== "half") {
        // Tone-on-tone echo of the title fills the remaining sheet, like a stacked type poster
        const echo = mInk(mixHex(stock.cloth, stock.fg, stock.light ? 0.1 : 0.13));
        for (let i = 0; i < 6; i += 1) {
            const m = metrics[i % metrics.length];
            if (y + m.cap > 856) break;
            y += m.cap;
            text(S, echo, m.row, L - m.size * 0.012, y, { font: `${weight} ${m.size}px ${family}` });
            y += gap;
        }
    }

    subtitleLine(S, spec, fg, L, 906, CW, { size: 30 });
    rule(930, 2);
    text(S, fg, spec.date, L, 966, { font: smallCaps(15, 600), track: 2.6 });
    text(S, fg, clipText(S, spec.genre, smallCaps(15, 600), 250, 2.6), CX, 966, { font: smallCaps(15, 600), track: 2.6, align: "center" });
    text(S, fg, spec.platform, R, 966, { font: smallCaps(15, 600), track: 2.6, align: "right" });
    text(S, mInk(stock.dim), "WON-SPACE.COM", L, 1002, { font: smallCaps(13, 500), track: 3 });
    text(S, mInk(stock.dim), `CATALOG ${spec.catalogNo}`, R, 1002, { font: smallCaps(13, 500), track: 3, align: "right" });
}

// ---------- Archetype 2: colour-field / Bauhaus composition ----------

function drawField(S, spec) {
    const { stock, art, seed } = spec;
    const rand = mulberry32(seed);
    const fg = mInk(stock.fg);
    const dim = mInk(stock.dim);
    const A = mInk(stock.a);
    const B = mInk(stock.b);
    const Cc = mInk(stock.c || stock.b);
    const spot = mInk(stock.spot);
    const circle = (mat, x, y, r) => paint(S, mat, (c) => {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
    });
    const poly = (mat, pts) => paint(S, mat, (c) => {
        c.beginPath();
        pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
        c.closePath();
        c.fill();
    });
    const rect = (mat, x, y, w, h) => paint(S, mat, (c) => c.fillRect(x, y, w, h));

    if (art.comp === "tower") {
        // Title up top, a stack of building blocks below
        text(S, dim, "WON ARCHIVE", L, 78, { font: smallCaps(15, 600), track: 3.4 });
        text(S, dim, `${spec.editionLabel}  ·  VOL. ${spec.volumeNo}`, R, 78, { font: smallCaps(15, 500), track: 3, align: "right" });
        const words = spec.title.split(/\s+/);
        const face = titleFace(spec, "grot");
        const longest = words.reduce((p, c) => (c.length > p.length ? c : p), "");
        const size = fitSize(S, longest, face.weight, face.family, CW, 108, 54);
        words.slice(0, 3).forEach((w, i) => {
            text(S, fg, w, L - 4, 196 + i * size * 0.98, { font: `${face.weight} ${size}px ${face.family}` });
        });
        const base = 900;
        rect(A, CX - 226, base - 46, 452, 46);
        rect(Cc, CX - 176, base - 206, 78, 160);
        rect(Cc, CX + 98, base - 206, 78, 160);
        rect(B, CX - 196, base - 262, 392, 56);
        rect(Cc, CX + 62, base - 362, 100, 100);
        circle(spot, CX + 112, base - 404, 42);
        // Dome with two ears: the resident of the tower
        paint(S, A, (c) => {
            c.beginPath();
            c.arc(CX - 78, base - 262, 112, Math.PI, 0);
            c.closePath();
            c.fill();
        });
        poly(A, [[CX - 176, base - 316], [CX - 160, base - 408], [CX - 108, base - 362]]);
        poly(A, [[CX + 20, base - 316], [CX + 4, base - 408], [CX - 48, base - 362]]);
        subtitleLine(S, spec, fg, L, 960, CW);
        footerRow(S, spec, dim, 1004);
        return;
    }

    headerRow(S, spec, dim, 78);

    if (art.comp === "duet") {
        const c1 = [CX + 78, 392, 236];
        const c2 = [CX - 128, 566, 158];
        circle(A, ...c1);
        circle(B, ...c2);
        S.a.save();
        S.a.beginPath();
        S.a.arc(...c1, 0, Math.PI * 2);
        S.a.clip();
        if (S.r) {
            S.r.save();
            S.r.beginPath();
            S.r.arc(...c1, 0, Math.PI * 2);
            S.r.clip();
        }
        circle(mGloss(stock.spot), ...c2);
        S.a.restore();
        if (S.r) S.r.restore();
    } else if (art.comp === "sun") {
        circle(spot, CX, 470, 196);
        rect(A, 0, 520, BW, 250);
        [0, 1, 2].forEach((i) => rect(mInk(stock.cloth), 0, 580 + i * 62, BW, 10 + i * 6));
    } else if (art.comp === "halo") {
        [300, 236, 172].forEach((r, i) => paint(S, mInk(i === 1 ? stock.b : stock.a, i === 0 ? 0.22 : i === 1 ? 1 : 1), (c) => {
            c.beginPath();
            c.arc(CX, 440, r, 0, Math.PI * 2);
            c.fill();
        }));
        circle(mInk(stock.cloth), CX + 54, 410, 150);
        circle(spot, CX - 196, 250, 14);
    } else if (art.comp === "rings") {
        const inks = [stock.a, stock.cloth, stock.spot, stock.cloth, stock.b, stock.cloth, stock.a];
        inks.forEach((color, i) => paint(S, mInk(color), (c) => {
            c.beginPath();
            c.arc(CX, 742, 318 - i * 44, Math.PI, 0);
            c.closePath();
            c.fill();
        }));
    } else if (art.comp === "quarters") {
        const cell = CW / 3;
        const palette = [stock.a, stock.b, stock.c || stock.a, stock.spot];
        for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
                const x = L + col * cell;
                const y = 122 + row * cell;
                const color = palette[Math.floor(rand() * palette.length)];
                const kind = Math.floor(rand() * 4);
                const corner = Math.floor(rand() * 4);
                paint(S, mInk(color), (c) => {
                    c.save();
                    c.beginPath();
                    c.rect(x, y, cell, cell);
                    c.clip();
                    c.beginPath();
                    if (kind === 0) {
                        c.arc(x + cell / 2, y + cell / 2, cell / 2, 0, Math.PI * 2);
                    } else if (kind === 3) {
                        c.arc(x + cell / 2, y + (corner % 2 ? 0 : cell), cell / 2, 0, Math.PI * 2);
                    } else {
                        c.arc(x + (corner % 2 ? cell : 0), y + (corner > 1 ? cell : 0), cell, 0, Math.PI * 2);
                    }
                    c.fill();
                    c.restore();
                });
            }
        }
    } else if (art.comp === "stairs") {
        const n = 5;
        const bw = 104;
        const gapX = (CW - n * bw) / (n - 1);
        for (let i = 0; i < n; i += 1) {
            const h = 130 + i * 112 + Math.round((rand() - 0.5) * 40);
            rect(i === n - 1 ? spot : i % 2 ? B : A, L + i * (bw + gapX), 760 - h, bw, h);
        }
        rect(fg, L, 772, CW, 3);
    } else if (art.comp === "peaks") {
        poly(B, [[L - 40, 760], [CX - 90, 250], [CX + 150, 760]]);
        poly(A, [[CX - 150, 760], [CX + 110, 150], [R + 60, 760]]);
        poly(mGloss(stock.spot), [[CX - 40, 760], [CX + 76, 470], [CX + 200, 760]]);
    } else if (art.comp === "star") {
        const cy = 452;
        const rays = 24;
        paint(S, mInk("#FFFFFF", 0.055), (c) => {
            for (let i = 0; i < rays; i += 2) {
                const a0 = (i / rays) * Math.PI * 2;
                const a1 = ((i + 1) / rays) * Math.PI * 2;
                c.beginPath();
                c.moveTo(CX, cy);
                c.lineTo(CX + Math.cos(a0) * 1400, cy + Math.sin(a0) * 1400);
                c.lineTo(CX + Math.cos(a1) * 1400, cy + Math.sin(a1) * 1400);
                c.closePath();
                c.fill();
            }
        });
        const pts = [];
        for (let i = 0; i < 16; i += 1) {
            const a = -Math.PI / 2 + (i / 16) * Math.PI * 2;
            const r = i % 2 === 0 ? (i % 4 === 0 ? 292 : 206) : 84;
            pts.push([CX + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        poly(mPaper(stock.a), pts);
        circle(mGloss(stock.spot), CX, cy, 30);
        const size = fitSize(S, spec.title.toUpperCase(), "400", F_POSTER, CW, 190, 60);
        text(S, fg, spec.title.toUpperCase(), L - 2, 916, { font: `400 ${size}px ${F_POSTER}` });
        text(S, dim, clipText(S, spec.subtitle.toUpperCase(), smallCaps(15, 500), CW, 2.6), L, 958, { font: smallCaps(15, 500), track: 2.6 });
        footerRow(S, spec, dim, 1004);
        return;
    }

    const block = titleBlock(S, fg, spec, art.type, L - 3, 900, CW, art.type === "serif" ? 128 : 96, 46, { up: true });
    subtitleLine(S, spec, fg, L, block.bottom + 46, CW);
    footerRow(S, spec, dim, 1004);
}

// ---------- Archetype 3: cloth board with a paper obi band ----------

function drawObi(S, spec) {
    const { stock, art, seed } = spec;
    const rand = mulberry32(seed);
    const fgCloth = stock.light ? mGloss(INK) : mFoil(SILVER);
    const A = mInk(stock.a);
    const bandTop = 664;
    const bandH = 280;

    text(S, fgCloth, "WON ARCHIVE", L, 78, { font: smallCaps(15, 600), track: 3.4 });
    text(S, fgCloth, spec.year, R, 78, { font: smallCaps(15, 500), track: 3, align: "right" });

    if (art.motif === "bars") {
        // Source listing as rhythm: indented runs of code
        let y = 132;
        let indent = 0;
        let row = 0;
        const hot = 4 + Math.floor(rand() * 5);
        while (y < bandTop - 54) {
            indent = Math.max(0, Math.min(4, indent + Math.floor(rand() * 3) - 1));
            let x = L + indent * 46;
            const tokens = 1 + Math.floor(rand() * 4);
            for (let t = 0; t < tokens && x < R - 60; t += 1) {
                const w = Math.min(R - x, 44 + Math.floor(rand() * 190));
                const mat = row === hot && t === 0 ? mGloss(stock.spot) : rand() > 0.72 ? mInk(stock.b) : A;
                paint(S, mat, (c) => c.fillRect(x, y, w, 16));
                x += w + 14;
            }
            y += 34;
            row += 1;
        }
    } else if (art.motif === "waves") {
        for (let i = 0; i < 9; i += 1) {
            const y0 = 150 + i * 54;
            paint(S, i === 5 ? mInk(stock.spot) : A, (c) => {
                c.lineWidth = 15;
                c.beginPath();
                for (let x = -20; x <= BW + 20; x += 8) {
                    const y = y0 + Math.sin(x / 62 + i * 0.7) * 17;
                    if (x === -20) c.moveTo(x, y);
                    else c.lineTo(x, y);
                }
                c.stroke();
            });
        }
    } else if (art.motif === "dots") {
        const cols = 11;
        const step = CW / (cols - 1);
        for (let row = 0; row < 9; row += 1) {
            for (let col = 0; col < cols; col += 1) {
                const d = Math.hypot(col - 7.2, row - 3.4);
                const r = Math.max(2.5, 26 - d * 4.3);
                const hot = col === 7 && row === 3;
                paint(S, hot ? mGloss(stock.spot) : A, (c) => {
                    c.beginPath();
                    c.arc(L + col * step, 138 + row * 58, r, 0, Math.PI * 2);
                    c.fill();
                });
            }
        }
    } else {
        const cell = CW / 8;
        for (let row = 0; row < 6; row += 1) {
            for (let col = 0; col < 8; col += 1) {
                const roll = rand();
                if (roll < 0.42) continue;
                const mat = roll > 0.965 ? mGloss(stock.spot) : roll > 0.8 ? mInk(stock.b) : A;
                paint(S, mat, (c) => c.fillRect(L + col * cell + 5, 128 + row * cell + 5, cell - 10, cell - 10));
            }
        }
    }

    onlay(S, stock.band, 0, bandTop, BW, bandH);
    const ink = mInk(INK);
    const face = titleFace(spec, art.type);
    const size = fitSize(S, spec.title, face.weight, face.family, CW - 76, art.type === "serif" ? 92 : 70, 34);
    text(S, ink, spec.title, L, bandTop + 112, { font: `${face.weight} ${size}px ${face.family}` });
    const subFont = art.type === "mono" ? `400 17px ${F_MONO}` : `italic 400 27px ${F_SERIF}`;
    text(S, ink, clipText(S, spec.subtitle, subFont, CW), L, bandTop + 160, { font: subFont });
    paint(S, ink, (c) => c.fillRect(L, bandTop + 198, CW, 2));
    const metaFont = art.type === "mono" ? `500 15px ${F_MONO}` : smallCaps(15, 600);
    text(S, ink, `${spec.editionLabel} · VOL. ${spec.volumeNo}`, L, bandTop + 238, { font: metaFont, track: art.type === "mono" ? 0.6 : 2.4 });
    text(S, ink, spec.date, R, bandTop + 238, { font: metaFont, track: art.type === "mono" ? 0.6 : 2.4, align: "right" });
    // Publisher's seal
    paint(S, mGloss(RED), (c) => c.fillRect(R - 46, bandTop + 34, 46, 46));
    text(S, mInk(CHALK), "W", R - 23, bandTop + 58, { font: `500 30px ${F_SERIF}`, align: "center", base: "middle" });

    text(S, fgCloth, clipText(S, `${spec.genre}  ·  ${spec.platform}`, smallCaps(14, 500), CW * 0.62, 2.6), L, 1004, { font: smallCaps(14, 500), track: 2.6 });
    text(S, fgCloth, "WON-SPACE.COM", R, 1004, { font: smallCaps(14, 500), track: 2.6, align: "right" });
}

// ---------- Archetype 4: clothbound all-over foil pattern with a pasted title label ----------

function drawPattern(S, spec) {
    const { stock, art, seed } = spec;
    const rand = mulberry32(seed);
    const stamp = foilFor(spec, art.foil);
    const hotMat = mGloss(stock.spot);
    const label = { x: CX - 206, y: 404, w: 412, h: 268 };
    const inLabel = (x, y, pad) => x > label.x - pad && x < label.x + label.w + pad && y > label.y - pad && y < label.y + label.h + pad;
    const motif = art.motif;

    if (motif === "scallop") {
        const r = 46;
        for (let row = 0; row * r * 0.5 < BH + r; row += 1) {
            const y = row * r * 0.5 + 10;
            for (let x = (row % 2 ? r : 0) - r; x < BW + r; x += r * 2) {
                paint(S, stamp, (c) => {
                    c.lineWidth = 2.6;
                    [r, r * 0.66, r * 0.33].forEach((rr) => {
                        c.beginPath();
                        c.arc(x, y, rr, Math.PI, 0);
                        c.stroke();
                    });
                });
            }
        }
    } else if (motif === "keys") {
        const kw = 26;
        let x = HINGE + 26;
        let i = 0;
        const hotKey = 9 + Math.floor(rand() * 6);
        while (x < BW - 20) {
            const group = i % 7;
            const black = group !== 2 && group !== 6;
            const h = black ? 300 + ((i * 53) % 5) * 84 : 0;
            if (black) paint(S, i === hotKey ? hotMat : stamp, (c) => c.fillRect(x, 0, kw, h));
            paint(S, mInk(INK, 0.5), (c) => c.fillRect(x + kw + 9, 0, 1.5, BH));
            x += kw + 20;
            i += 1;
        }
    } else {
        const step = motif === "chevron" ? 58 : 62;
        const cells = [];
        let rowI = 0;
        for (let y = 44; y < BH - 20; y += step * 0.86) {
            for (let x = HINGE + 34 + (rowI % 2 ? step / 2 : 0); x < BW - 14; x += step) {
                if (!inLabel(x, y, 22)) cells.push([x, y, rowI]);
            }
            rowI += 1;
        }
        const far = cells.filter(([x, y]) => y < 330 && x > CX);
        const hot = far[Math.floor(rand() * far.length)] || cells[0];
        for (const cell of cells) {
            const [x, y, row] = cell;
            const mat = cell === hot ? hotMat : stamp;
            paint(S, mat, (c) => {
                c.beginPath();
                if (motif === "star") {
                    const big = (row + Math.round(x / step)) % 3 === 0;
                    const ro = big ? 17 : 5;
                    if (big) {
                        for (let i = 0; i < 8; i += 1) {
                            const a = -Math.PI / 2 + (i / 8) * Math.PI * 2;
                            const rr = i % 2 === 0 ? ro : ro * 0.3;
                            const px = x + Math.cos(a) * rr;
                            const py = y + Math.sin(a) * rr;
                            if (i) c.lineTo(px, py);
                            else c.moveTo(px, py);
                        }
                        c.closePath();
                    } else {
                        c.arc(x, y, cell === hot ? 9 : 3.4, 0, Math.PI * 2);
                    }
                    c.fill();
                } else if (motif === "circle") {
                    c.arc(x, y, 17, 0, Math.PI * 2);
                    if ((row + Math.round(x / step)) % 4 === 0 || cell === hot) {
                        c.fill();
                    } else {
                        c.lineWidth = 3;
                        c.stroke();
                    }
                } else if (motif === "diamond") {
                    c.moveTo(x, y - 20);
                    c.lineTo(x + 13, y);
                    c.lineTo(x, y + 20);
                    c.lineTo(x - 13, y);
                    c.closePath();
                    c.fill();
                } else if (motif === "triangle") {
                    const flip = row % 2 ? -1 : 1;
                    c.moveTo(x, y - 17 * flip);
                    c.lineTo(x + 18, y + 14 * flip);
                    c.lineTo(x - 18, y + 14 * flip);
                    c.closePath();
                    c.fill();
                } else {
                    c.lineWidth = 5;
                    c.moveTo(x - 17, y + 9);
                    c.lineTo(x, y - 9);
                    c.lineTo(x + 17, y + 9);
                    c.stroke();
                }
            });
        }
    }

    onlay(S, stock.band, label.x, label.y, label.w, label.h);
    const ink = mInk(INK);
    paint(S, ink, (c) => {
        c.lineWidth = 2;
        c.strokeRect(label.x + 14, label.y + 14, label.w - 28, label.h - 28);
        c.lineWidth = 1;
        c.strokeRect(label.x + 20, label.y + 20, label.w - 40, label.h - 40);
    });
    text(S, ink, `WON ARCHIVE · ${spec.volumeNo}`, CX, label.y + 64, { font: smallCaps(13, 600), track: 3, align: "center" });
    const tb = titleBlock(S, ink, spec, "serif", CX, label.y + 138, label.w - 76, 66, 30, { align: "center" });
    const subY = tb.lines > 1 ? tb.bottom + 34 : label.y + 182;
    const subFont = `italic 400 ${tb.lines > 1 ? 20 : 23}px ${F_SERIF}`;
    text(S, ink, clipText(S, spec.subtitle, subFont, label.w - 84), CX, subY, { font: subFont, align: "center" });
    if (tb.lines === 1) {
        paint(S, mGloss(RED), (c) => {
            c.beginPath();
            c.arc(CX, label.y + 220, 5, 0, Math.PI * 2);
            c.fill();
        });
    }
}

// ---------- Archetype 5: blind-stamped giant numeral, minimal type ----------

function drawNumeral(S, spec) {
    const { stock, art } = spec;
    const fg = mInk(stock.fg);
    const dim = mInk(stock.dim);
    const num = spec.volumeNo;
    const serif = art.type !== "grot";
    const font = serif ? `400 860px ${F_SERIF}` : `400 700px ${F_POSTER}`;
    // Tonal gloss numeral pressed into the board: reads through reflection, not colour
    const tonal = stock.light
        ? { color: "#000000", alpha: 0.085, bump: 52, rough: 0.34, metal: 0 }
        : { color: "#FFFFFF", alpha: 0.075, bump: 52, rough: 0.3, metal: 0 };
    text(S, tonal, num, R + 26, serif ? 1010 : 1042, { font, align: "right", track: serif ? -30 : 0 });

    paint(S, mGloss(stock.spot), (c) => c.fillRect(L, 96, 58, 8));
    const tb = titleBlock(S, fg, spec, art.type, L - 2, serif ? 196 : 184, CW, serif ? 92 : 68, 38);
    subtitleLine(S, spec, fg, L, tb.bottom + 46, CW, { size: 26 });
    text(S, dim, `${spec.editionLabel}  ·  ${spec.date}`, L, tb.bottom + 92, { font: smallCaps(14, 500), track: 2.6 });
    text(S, dim, "WON ARCHIVE", L, 1004, { font: smallCaps(14, 600), track: 3.4 });
}

// ---------- Archetype 6: tipped-in riso plate ----------

function drawPlate(S, spec) {
    const { stock, art } = spec;
    const fg = stock.light ? mGloss(INK) : mFoil(SILVER);
    const plate = { x: CX - 214, y: 132, w: 428, h: 560 };
    headerRow(S, spec, mInk(stock.dim), 78);

    // Blind-pressed recess, then the pasted plate
    paint(S, { color: "#000000", alpha: 0.2, bump: 60 }, (c) => c.fillRect(plate.x - 12, plate.y - 12, plate.w + 24, plate.h + 24));
    const night = art.scene === "moon";
    onlay(S, night ? "#1B1B22" : CHALK, plate.x, plate.y, plate.w, plate.h);

    const clipAll = (fn) => {
        const ctxs = [S.a, S.r].filter(Boolean);
        ctxs.forEach((c) => {
            c.save();
            c.beginPath();
            c.rect(plate.x, plate.y, plate.w, plate.h);
            c.clip();
        });
        fn();
        ctxs.forEach((c) => c.restore());
    };
    const riso = (color, alpha = 1) => ({ color: risoInk(S.a, color), blend: night ? "source-over" : "multiply", alpha, rough: 0.6, metal: 0 });
    const disc = (mat, x, y, r) => paint(S, mat, (c) => {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
    });
    const px = plate.x;
    const py = plate.y;
    clipAll(() => {
        if (art.scene === "moon") {
            disc(riso(BONE), px + 232, py + 196, 112);
            disc({ color: "#1B1B22", rough: 0.72, metal: 0 }, px + 276, py + 170, 100);
            [0, 1, 2, 3].forEach((i) => paint(S, riso(i === 1 ? "#6E4B5E" : BONE, i === 1 ? 1 : 0.8), (c) => {
                c.lineWidth = 9;
                c.beginPath();
                for (let x = px - 10; x <= px + plate.w + 10; x += 8) {
                    const y = py + 386 + i * 40 + Math.sin(x / 44 + i) * 9;
                    if (x === px - 10) c.moveTo(x, y);
                    else c.lineTo(x, y);
                }
                c.stroke();
            }));
            disc(riso(RED), px + 92, py + 92, 9);
        } else if (art.scene === "discs") {
            disc(riso("#C9A29C"), px + 168, py + 204, 132);
            disc(riso("#93A08D"), px + 268, py + 268, 132);
            disc(riso(RED), px + 190, py + 362, 132);
        } else {
            disc(riso(RED), px + plate.w / 2, py + 250, 118);
            paint(S, riso("#93A08D"), (c) => c.fillRect(px, py + 300, plate.w, 260));
            paint(S, riso("#1E3A2F", 0.9), (c) => c.fillRect(px, py + 430, plate.w, 130));
        }
    });

    const tb = titleBlock(S, fg, spec, "serif", CX, 800, CW, 82, 40, { align: "center" });
    const subFont = `italic 400 26px ${F_SERIF}`;
    text(S, fg, clipText(S, spec.subtitle, subFont, CW), CX, tb.bottom + 46, { font: subFont, align: "center" });
    const meta = clipText(S, `${spec.date}  ·  ${spec.genre}`, smallCaps(14, 500), CW, 2.6);
    text(S, mInk(stock.dim), meta, CX, 1004, { font: smallCaps(14, 500), track: 2.6, align: "center" });
}

// ---------- Archetype 7: quarter / half binding colour split ----------

const SPLIT_V = 212;
const SPLIT_H = 620;

function drawSplit(S, spec) {
    const { stock, art } = spec;
    const ink = mInk(INK);
    const inkDim = mInk(mixHex(INK, stock.band, 0.4));
    const foil = stock.light ? mGloss(INK) : mFoil(SILVER);

    if (art.comp === "v") {
        // Quarter binding: cloth spine strip, paper-covered board
        onlay(S, stock.band, SPLIT_V, 0, BW - SPLIT_V, BH);
        const x = SPLIT_V + 44;
        const w = R - x;
        text(S, inkDim, `${spec.editionLabel}  ·  VOL. ${spec.volumeNo}`, x, 82, { font: smallCaps(14, 600), track: 2.8 });
        paint(S, mGloss(RED), (c) => c.fillRect(x, 108, 46, 7));
        const tb = titleBlock(S, ink, spec, art.type, x - 2, 208, w, art.type === "serif" ? 96 : 76, 36);
        const subFont = `italic 400 25px ${F_SERIF}`;
        const subLines = wrapTwo(S, spec.subtitle, subFont, w);
        subLines.forEach((line, i) => text(S, ink, clipText(S, line, subFont, w), x, tb.bottom + 48 + i * 30, { font: subFont }));
        text(S, mInk(stock.cloth), spec.volumeNo, R + 8, 950, { font: `400 430px ${F_SERIF}`, align: "right", track: -12 });
        text(S, inkDim, clipText(S, `${spec.date} · ${spec.genre}`, smallCaps(13, 500), w, 2.2), x, 1004, { font: smallCaps(13, 500), track: 2.2 });
        // Running foil line down the cloth strip
        paint(S, foil, (c) => {
            c.save();
            c.translate(HINGE + 86, BH - 84);
            c.rotate(-Math.PI / 2);
            c.font = smallCaps(15, 600);
            c.textBaseline = "middle";
            drawTracked(c, "WON ARCHIVE  —  WON-SPACE.COM", 0, 0, 4, "left");
            c.restore();
        });
        return;
    }

    // Half binding: cloth above, paper below, one foil ring
    onlay(S, stock.band, 0, SPLIT_H, BW, BH - SPLIT_H);
    text(S, foil, "WON ARCHIVE", L, 78, { font: smallCaps(15, 600), track: 3.4 });
    text(S, foil, `VOL. ${spec.volumeNo}`, R, 78, { font: smallCaps(15, 500), track: 3, align: "right" });
    paint(S, foil, (c) => {
        c.lineWidth = 26;
        c.beginPath();
        c.arc(CX, 352, 168, 0, Math.PI * 2);
        c.stroke();
    });
    paint(S, mGloss(stock.spot), (c) => {
        c.beginPath();
        c.arc(CX + 119, 233, 21, 0, Math.PI * 2);
        c.fill();
    });
    const tb = titleBlock(S, ink, spec, art.type, L - 2, SPLIT_H + 128, CW, art.type === "serif" ? 104 : 80, 38);
    subtitleLine(S, spec, ink, L, tb.bottom + 46, CW);
    paint(S, ink, (c) => c.fillRect(L, 948, CW, 2));
    text(S, ink, clipText(S, `${spec.date}  ·  ${spec.genre}`, smallCaps(14, 600), CW * 0.62, 2.4), L, 1000, { font: smallCaps(14, 600), track: 2.4 });
    text(S, ink, spec.editionLabel, R, 1000, { font: smallCaps(14, 600), track: 2.4, align: "right" });
}

const ARCHETYPES = {
    poster: drawPoster,
    field: drawField,
    obi: drawObi,
    pattern: drawPattern,
    numeral: drawNumeral,
    plate: drawPlate,
    split: drawSplit,
};

function drawCover(S, spec) {
    layBase(S, spec);
    (ARCHETYPES[spec.archetype] || drawField)(S, spec);
    layHinge(S);
}

// ---------- Public renderers ----------

export function renderCoverMaps(entry, { highRes = true } = {}) {
    const spec = getCoverSpec(entry);
    const S = makeSurface(BW, BH, highRes ? 4 / 3 : 1, highRes ? 1 : 2 / 3, true);
    drawCover(S, spec);
    return {
        spec,
        albedoUrl: S.albedo.toDataURL("image/png"),
        bumpUrl: S.bump.toDataURL("image/png"),
        roughMetalUrl: S.rough.toDataURL("image/png"),
    };
}

// Flat cover artwork for the no-WebGL fallback cards (albedo only)
export function renderCoverPreview(entry, scale = 0.6) {
    const spec = getCoverSpec(entry);
    const S = makeSurface(BW, BH, scale, scale, false);
    drawCover(S, spec);
    return S.albedo;
}

export function renderSpineMaps(entry, { highRes = true } = {}) {
    const spec = getCoverSpec(entry);
    const { stock, art } = spec;
    const scale = highRes ? 1 : 0.75;
    const S = makeSurface(SPINE_W, SPINE_H, scale, scale, true);
    const k = SPINE_H / BH;
    const mid = SPINE_W / 2;

    layBase(S, spec);

    // Zones where a paper onlay wraps round from the front board
    let paperFrom = Infinity;
    let paperTo = -Infinity;
    if (spec.archetype === "obi") {
        paperFrom = 664 * k;
        paperTo = 944 * k;
    } else if (spec.archetype === "split" && art.comp === "h") {
        paperFrom = SPLIT_H * k;
        paperTo = SPINE_H;
    }
    if (paperFrom < SPINE_H) onlay(S, stock.band, 0, paperFrom, SPINE_W, paperTo - paperFrom);

    const clothMark = spec.wrap === "paper" || stock.light ? mInk(stock.fg) : spec.archetype === "poster" || spec.archetype === "field" ? mInk(stock.fg) : mFoil(SILVER);
    const paperMark = mInk(INK);
    const markAt = (y) => (y >= paperFrom && y <= paperTo ? paperMark : clothMark);

    // Head: imprint + red register bar
    text(S, markAt(120), "WON", mid, 120, { font: smallCaps(19, 600), track: 4.5, align: "center", base: "middle" });
    paint(S, mGloss(stock.spot === INK || stock.spot === BONE ? RED : stock.spot), (c) => c.fillRect(mid - 26, 152, 52, 7));

    // Title runs head-to-tail
    const type = spec.archetype === "poster" ? "anton" : art.type || "serif";
    const face = titleFace(spec, type);
    const str = type === "anton" && !spec.korean ? spec.title.toUpperCase() : spec.title;
    const track = type === "anton" ? 3 : 0;
    const zoneTop = 230;
    const zoneBottom = Math.min(paperFrom - 60, 1250);
    const maxLen = zoneBottom - zoneTop;
    const size = fitSize(S, str, face.weight, face.family, maxLen, type === "serif" ? 62 : 52, 24, track);
    paint(S, clothMark, (c) => {
        c.save();
        c.translate(mid + (type === "serif" ? 2 : 0), zoneTop);
        c.rotate(Math.PI / 2);
        c.font = `${face.weight} ${size}px ${face.family}`;
        c.textBaseline = "middle";
        drawTracked(c, str, 0, 0, track, "left");
        c.restore();
    });

    // Tail: volume number and year
    const volY = 1404;
    text(S, markAt(volY), spec.volumeNo, mid, volY, { font: `500 46px ${F_SERIF}`, align: "center", base: "middle" });
    paint(S, markAt(volY), (c) => c.fillRect(mid - 26, volY - 44, 52, 2));
    text(S, markAt(1462), spec.year, mid, 1462, { font: smallCaps(16, 500), track: 3, align: "center", base: "middle" });
    if (spec.archetype === "obi") {
        paint(S, mGloss(RED), (c) => c.fillRect(mid - 23, paperFrom + 48, 46, 46));
        text(S, mInk(CHALK), "W", mid, paperFrom + 73, { font: `500 30px ${F_SERIF}`, align: "center", base: "middle" });
    }

    // Rounded-back shading
    paint(S, mShade(0.2), (c) => {
        c.fillRect(0, 0, 10, SPINE_H);
        c.fillRect(SPINE_W - 10, 0, 10, SPINE_H);
    });
    paint(S, mShade(0.1), (c) => {
        c.fillRect(10, 0, 12, SPINE_H);
        c.fillRect(SPINE_W - 22, 0, 12, SPINE_H);
    });

    return {
        albedoUrl: S.albedo.toDataURL("image/png"),
        bumpUrl: S.bump.toDataURL("image/png"),
        roughMetalUrl: S.rough.toDataURL("image/png"),
    };
}
