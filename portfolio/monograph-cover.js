// won-space.com Collector's Edition Monograph Cover & Spine Generator
// Renders synchronized PBR texture maps (albedo, bump, packed roughness+metalness)
// in a Taschen / Penguin Black Classics / Criterion Collection editorial aesthetic:
// matte woven buckram bookcloth, blind-debossed plates, silver-platinum hairline foil,
// and a single restrained won-space crimson registration dot.

const BASE_W = 768;
const BASE_H = 1080;
const HINGE_X = 48;
const OPTICAL_CX = BASE_W / 2 + 12; // Optically centered to the right of the French hinge groove

const CRIMSON = "#E52834";

// 8 subtle collector dark mineral bookcloth stocks (zero gold, zero neon, zero blue cast)
const MINERAL_STOCKS = {
    obsidianPlum: {
        name: "obsidianPlum",
        top: "#1E1C21",
        mid: "#131215",
        deep: "#09080A",
        plate: "#0D0C0F",
        spineMid: "#18161B",
        foilLight: "#F5F4F0",
        foilMid: "#D8DCE2",
        foilDim: "rgba(222, 224, 230, 0.46)",
        hairline: "rgba(222, 224, 230, 0.14)",
    },
    warmGraphite: {
        name: "warmGraphite",
        top: "#24211E",
        mid: "#161412",
        deep: "#0B0A09",
        plate: "#0F0E0C",
        spineMid: "#1C1A17",
        foilLight: "#F4F0E9",
        foilMid: "#DBD7CE",
        foilDim: "rgba(226, 221, 212, 0.46)",
        hairline: "rgba(226, 221, 212, 0.14)",
    },
    mineralSlate: {
        name: "mineralSlate",
        top: "#1C2123",
        mid: "#111517",
        deep: "#080A0B",
        plate: "#0C0F11",
        spineMid: "#161B1D",
        foilLight: "#EEF1F3",
        foilMid: "#D2D7DC",
        foilDim: "rgba(214, 220, 224, 0.46)",
        hairline: "rgba(214, 220, 224, 0.14)",
    },
    midnightBasalt: {
        name: "midnightBasalt",
        top: "#1C1E23",
        mid: "#111316",
        deep: "#08090B",
        plate: "#0C0D10",
        spineMid: "#16181D",
        foilLight: "#EFF0F4",
        foilMid: "#D4D7DF",
        foilDim: "rgba(216, 219, 228, 0.46)",
        hairline: "rgba(216, 219, 228, 0.14)",
    },
    smokedPeat: {
        name: "smokedPeat",
        top: "#23201B",
        mid: "#151410",
        deep: "#0A0A08",
        plate: "#0F0E0B",
        spineMid: "#1B1914",
        foilLight: "#F3EFE7",
        foilMid: "#DAD5CA",
        foilDim: "rgba(224, 218, 208, 0.46)",
        hairline: "rgba(224, 218, 208, 0.14)",
    },
    carbonViolet: {
        name: "carbonViolet",
        top: "#1F1D22",
        mid: "#131216",
        deep: "#09080B",
        plate: "#0E0D11",
        spineMid: "#18171C",
        foilLight: "#F2F1F5",
        foilMid: "#D7D6DE",
        foilDim: "rgba(220, 218, 228, 0.46)",
        hairline: "rgba(220, 218, 228, 0.14)",
    },
    deepPewter: {
        name: "deepPewter",
        top: "#1E2221",
        mid: "#131615",
        deep: "#090B0A",
        plate: "#0D100F",
        spineMid: "#171B1A",
        foilLight: "#F0F2F1",
        foilMid: "#D4D9D7",
        foilDim: "rgba(216, 222, 220, 0.46)",
        hairline: "rgba(216, 222, 220, 0.14)",
    },
    archivalCarbon: {
        name: "archivalCarbon",
        top: "#212124",
        mid: "#141417",
        deep: "#0A0A0C",
        plate: "#0E0E10",
        spineMid: "#19191C",
        foilLight: "#F2F2F3",
        foilMid: "#D8D8DC",
        foilDim: "rgba(220, 220, 226, 0.46)",
        hairline: "rgba(220, 220, 226, 0.14)",
    },
};

const STOCK_LIST = Object.values(MINERAL_STOCKS);

const PROJECT_OVERRIDES = {
    AnyPick: { archetype: "resonance_vessel", stock: "warmGraphite", plate: "arch" },
    Kova: { archetype: "optical_aperture", stock: "obsidianPlum", plate: "rect" },
    MobileCode: { archetype: "isometric_terminal", stock: "mineralSlate", plate: "blueprint" },
    StarDiary: { archetype: "celestial_astrolabe", stock: "midnightBasalt", plate: "medallion" },
    CatsThoughts: { archetype: "architectural_tower", stock: "smokedPeat", plate: "monolith" },
    Starlight: { archetype: "tactical_bastion", stock: "carbonViolet", plate: "octagonal" },
    Wealtha: { archetype: "precision_waveform", stock: "deepPewter", plate: "blueprint" },
    ChartingSkill: { archetype: "precision_waveform", stock: "mineralSlate", plate: "blueprint" },
    CryptoSkills: { archetype: "precision_waveform", stock: "archivalCarbon", plate: "rect" },
    CryptoAI: { archetype: "precision_waveform", stock: "midnightBasalt", plate: "blueprint" },
    CryptoInsight: { archetype: "precision_waveform", stock: "deepPewter", plate: "rect" },
    AppHub: { archetype: "isometric_terminal", stock: "deepPewter", plate: "blueprint" },
    GhostLens: { archetype: "optical_aperture", stock: "archivalCarbon", plate: "rect" },
    Lookey: { archetype: "optical_aperture", stock: "warmGraphite", plate: "arch" },
    PianoShower: { archetype: "harmonic_bars", stock: "obsidianPlum", plate: "monolith" },
    SweetSleep: { archetype: "celestial_astrolabe", stock: "midnightBasalt", plate: "arch" },
    FaceMatch: { archetype: "celestial_astrolabe", stock: "obsidianPlum", plate: "medallion" },
    Selah: { archetype: "celestial_astrolabe", stock: "warmGraphite", plate: "arch" },
    SecretMinds: { archetype: "celestial_astrolabe", stock: "carbonViolet", plate: "medallion" },
    Growvi: { archetype: "architectural_tower", stock: "smokedPeat", plate: "arch" },
    CatsDiary: { archetype: "architectural_tower", stock: "warmGraphite", plate: "monolith" },
    DogsThoughts: { archetype: "architectural_tower", stock: "deepPewter", plate: "monolith" },
    MODEE: { archetype: "editorial_drape", stock: "obsidianPlum", plate: "arch" },
    Anythoughts: { archetype: "editorial_drape", stock: "carbonViolet", plate: "rect" },
    MyIdol: { archetype: "editorial_drape", stock: "obsidianPlum", plate: "arch" },
    TheArtOfSeduction: { archetype: "editorial_drape", stock: "warmGraphite", plate: "arch" },
    GeniePlanner: { archetype: "nodal_blueprint", stock: "deepPewter", plate: "blueprint" },
    VibePlanning: { archetype: "nodal_blueprint", stock: "mineralSlate", plate: "blueprint" },
    MindMapAI: { archetype: "nodal_blueprint", stock: "midnightBasalt", plate: "rect" },
    LifeGame: { archetype: "nodal_blueprint", stock: "archivalCarbon", plate: "octagonal" },
    StatUP: { archetype: "nodal_blueprint", stock: "deepPewter", plate: "blueprint" },
};

const GENRE_ARCHETYPE = {
    "Photo & Video": "optical_aperture",
    "Developer Tools": "isometric_terminal",
    Finance: "precision_waveform",
    Productivity: "nodal_blueprint",
    Games: "tactical_bastion",
    "Health & Fitness": "celestial_astrolabe",
    "Social Networking": "resonance_vessel",
    Entertainment: "editorial_drape",
    Lifestyle: "resonance_vessel",
};

const PLATE_STYLES = ["rect", "arch", "blueprint", "medallion", "monolith", "octagonal"];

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
    const seed = hashString(`${p.name}:${entry.catalogIndex}:${p.genre || ""}`);
    const rand = mulberry32(seed);
    const override = PROJECT_OVERRIDES[p.name] || null;
    const archetype = override?.archetype || GENRE_ARCHETYPE[p.genre] || "resonance_vessel";
    const stock = override?.stock
        ? MINERAL_STOCKS[override.stock]
        : STOCK_LIST[(entry.catalogIndex + (seed % 5)) % STOCK_LIST.length];
    const plate = override?.plate || PLATE_STYLES[seed % PLATE_STYLES.length];
    const volumeNo = String(entry.catalogIndex + 1).padStart(2, "0");

    return {
        seed,
        archetype,
        stock,
        plate,
        volumeNo,
        variant: seed % 4,
        angleOffset: (rand() - 0.5) * 0.48,
        facetCount: [6, 8, 10, 12][seed % 4],
        tierCount: 4 + (seed % 3),
        wavePhase: rand() * Math.PI * 2,
        ringDensity: 24 + (seed % 3) * 12,
    };
}

// ---------- Cached Procedural Buckram / Linen Weave Tiles ----------

let cachedWeaveTiles = null;

function getWeaveTiles() {
    if (cachedWeaveTiles) return cachedWeaveTiles;

    const size = 96;
    const albedoTile = document.createElement("canvas");
    albedoTile.width = size;
    albedoTile.height = size;
    const actx = albedoTile.getContext("2d");

    const bumpTile = document.createElement("canvas");
    bumpTile.width = size;
    bumpTile.height = size;
    const bctx = bumpTile.getContext("2d");

    const roughTile = document.createElement("canvas");
    roughTile.width = size;
    roughTile.height = size;
    const rctx = roughTile.getContext("2d");

    const rand = mulberry32(984530);

    // Base neutral cloth values
    bctx.fillStyle = "#808080";
    bctx.fillRect(0, 0, size, size);
    rctx.fillStyle = "rgb(0, 226, 11)"; // G=0.89 matte cloth, B=0.04 dielectric
    rctx.fillRect(0, 0, size, size);

    // Subtle organic woven buckram grain (staggered micro-threads prevent screen-door moiré)
    for (let y = 0; y < size; y += 3) {
        const shade = ((y % 6 === 0 ? 1 : -1) * (0.009 + rand() * 0.008));
        actx.fillStyle = shade > 0
            ? `rgba(255,255,255,${shade.toFixed(4)})`
            : `rgba(0,0,0,${Math.abs(shade * 1.3).toFixed(4)})`;
        actx.fillRect(0, y, size, 1);

        const bv = y % 6 === 0 ? 133 : 123;
        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.fillRect(0, y, size, 1);

        const rv = y % 6 === 0 ? 221 : 231;
        rctx.fillStyle = `rgb(0,${rv},11)`;
        rctx.fillRect(0, y, size, 1);
    }

    for (let x = 0; x < size; x += 3) {
        const shade = ((x % 6 === 0 ? 1 : -1) * (0.008 + rand() * 0.007));
        actx.fillStyle = shade > 0
            ? `rgba(255,255,255,${shade.toFixed(4)})`
            : `rgba(0,0,0,${Math.abs(shade * 1.2).toFixed(4)})`;
        actx.fillRect(x, 0, 1, size);

        const bv = x % 6 === 0 ? 134 : 122;
        bctx.fillStyle = `rgba(${bv},${bv},${bv},0.45)`;
        bctx.fillRect(x, 0, 1, size);

        const rv = x % 6 === 0 ? 222 : 230;
        rctx.fillStyle = `rgba(0,${rv},11,0.45)`;
        rctx.fillRect(x, 0, 1, size);
    }

    // Organic fine linen fiber slubs & micro-grain
    for (let i = 0; i < 160; i += 1) {
        const fx = Math.floor(rand() * size);
        const fy = Math.floor(rand() * size);
        const len = 4 + Math.floor(rand() * 14);
        const horiz = rand() > 0.48;
        const bright = rand() > 0.48;
        actx.fillStyle = bright ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.022)";
        bctx.fillStyle = bright ? "rgba(142,142,142,0.34)" : "rgba(112,112,112,0.34)";
        if (horiz) {
            actx.fillRect(fx, fy, len, 1);
            bctx.fillRect(fx, fy, len, 1);
        } else {
            actx.fillRect(fx, fy, 1, len);
            bctx.fillRect(fx, fy, 1, len);
        }
    }

    cachedWeaveTiles = { albedoTile, bumpTile, roughTile };
    return cachedWeaveTiles;
}

// ---------- Typography & Precision Drawing Helpers ----------

function drawTrackedText(ctx, text, cx, y, tracking) {
    const chars = [...text];
    if (!chars.length) return;
    if (tracking <= 0) {
        ctx.fillText(text, cx, y);
        return;
    }
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
    let cursor = cx - totalW / 2;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = "left";
    for (let i = 0; i < chars.length; i += 1) {
        ctx.fillText(chars[i], cursor, y);
        cursor += widths[i] + tracking;
    }
    ctx.textAlign = prevAlign;
}

function wrapTitleLines(ctx, title, maxW) {
    if (ctx.measureText(title).width <= maxW) return [title];
    const words = title.split(/\s+/);
    if (words.length <= 1) return [title];
    let bestSplit = -1;
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i += 1) {
        const line1 = words.slice(0, i).join(" ");
        const line2 = words.slice(i).join(" ");
        const w1 = ctx.measureText(line1).width;
        const w2 = ctx.measureText(line2).width;
        if (w1 <= maxW && w2 <= maxW) {
            const diff = Math.abs(w1 - w2);
            if (diff < bestDiff) {
                bestDiff = diff;
                bestSplit = i;
            }
        }
    }
    if (bestSplit > 0) {
        return [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")];
    }
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

function fitTrackedOrPlain(ctx, text, maxW, baseTracking) {
    let tracking = baseTracking;
    const measureTracked = (t, tr) => {
        const chars = [...t];
        if (!chars.length) return 0;
        return chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0) + tr * (chars.length - 1);
    };
    while (tracking > 0.5 && measureTracked(text, tracking) > maxW) {
        tracking -= 0.5;
    }
    if (measureTracked(text, tracking) <= maxW) {
        return { text, tracking };
    }
    let clipped = text;
    while (clipped.length > 6 && measureTracked(`${clipped}…`, 0) > maxW) {
        clipped = clipped.slice(0, -1);
    }
    return { text: `${clipped}…`, tracking: 0 };
}

function makeFoilGradient(ctx, x0, y0, x1, y1, stock, alpha = 1) {
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    if (alpha >= 0.99) {
        grad.addColorStop(0, stock.foilMid);
        grad.addColorStop(0.38, stock.foilLight);
        grad.addColorStop(0.68, "#FFFFFF");
        grad.addColorStop(1, stock.foilMid);
    } else {
        grad.addColorStop(0, `rgba(218, 222, 230, ${(alpha * 0.85).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(248, 249, 252, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(208, 214, 224, ${(alpha * 0.8).toFixed(3)})`);
    }
    return grad;
}

// Helper to run an identical geometric path across albedo, bump, and roughMetal contexts
function createMultiChannelPen(albedoCtx, bumpCtx, roughCtx, stock) {
    const foilPrimary = makeFoilGradient(albedoCtx, 120, 320, 660, 860, stock, 1);
    const foilSoft = makeFoilGradient(albedoCtx, 120, 320, 660, 860, stock, 0.54);
    const foilFine = makeFoilGradient(albedoCtx, 120, 320, 660, 860, stock, 0.28);

    function stroke(pathFn, tier = "primary", lineWidth = 1.6, dash = null) {
        const contexts = [
            {
                ctx: albedoCtx,
                style: tier === "primary" ? foilPrimary : tier === "secondary" ? foilSoft : tier === "deboss" ? "rgba(0, 0, 0, 0.56)" : foilFine,
                width: lineWidth,
            },
            {
                ctx: bumpCtx,
                style: tier === "deboss" ? "#343434" : tier === "primary" ? "#C8C8C8" : tier === "secondary" ? "#ACACAC" : "#969696",
                width: tier === "primary" ? lineWidth + 0.6 : lineWidth,
            },
            {
                ctx: roughCtx,
                style: tier === "deboss" ? "rgb(0, 178, 26)" : tier === "primary" ? "rgb(0, 48, 238)" : tier === "secondary" ? "rgb(0, 74, 210)" : "rgb(0, 118, 152)",
                width: tier === "primary" ? lineWidth + 0.8 : lineWidth + 0.3,
            },
        ];

        // For primary foil, add subtle stamped-into-cloth deboss rim under the metallic stroke
        if (tier === "primary") {
            bumpCtx.save();
            if (dash) bumpCtx.setLineDash(dash);
            bumpCtx.strokeStyle = "#484848";
            bumpCtx.lineWidth = lineWidth + 2.6;
            bumpCtx.beginPath();
            pathFn(bumpCtx);
            bumpCtx.stroke();
            bumpCtx.restore();
        }

        // For deboss lines, add delicate bottom-right catchlight on albedo
        if (tier === "deboss") {
            albedoCtx.save();
            albedoCtx.translate(0.9, 1.1);
            if (dash) albedoCtx.setLineDash(dash);
            albedoCtx.strokeStyle = "rgba(255, 255, 255, 0.085)";
            albedoCtx.lineWidth = lineWidth;
            albedoCtx.beginPath();
            pathFn(albedoCtx);
            albedoCtx.stroke();
            albedoCtx.restore();
        }

        for (const item of contexts) {
            item.ctx.save();
            if (dash) item.ctx.setLineDash(dash);
            item.ctx.strokeStyle = item.style;
            item.ctx.lineWidth = item.width;
            item.ctx.lineCap = "round";
            item.ctx.lineJoin = "round";
            item.ctx.beginPath();
            pathFn(item.ctx);
            item.ctx.stroke();
            item.ctx.restore();
        }
    }

    function fill(pathFn, tier = "primary") {
        albedoCtx.save();
        albedoCtx.fillStyle =
            tier === "crimson" ? CRIMSON
            : tier === "primary" ? foilPrimary
            : tier === "secondary" ? foilSoft
            : tier === "deboss" ? "rgba(0, 0, 0, 0.30)"
            : "rgba(230, 234, 242, 0.10)";
        albedoCtx.beginPath();
        pathFn(albedoCtx);
        albedoCtx.fill();
        albedoCtx.restore();

        bumpCtx.save();
        bumpCtx.fillStyle =
            tier === "crimson" ? "#B8B8B8"
            : tier === "primary" ? "#C6C6C6"
            : tier === "secondary" ? "#A6A6A6"
            : tier === "deboss" ? "#5A5A5A"
            : "#929292";
        bumpCtx.beginPath();
        pathFn(bumpCtx);
        bumpCtx.fill();
        bumpCtx.restore();

        roughCtx.save();
        roughCtx.fillStyle =
            tier === "crimson" ? "rgb(0, 86, 38)"
            : tier === "primary" ? "rgb(0, 50, 236)"
            : tier === "secondary" ? "rgb(0, 78, 206)"
            : tier === "deboss" ? "rgb(0, 182, 22)"
            : "rgb(0, 148, 108)";
        roughCtx.beginPath();
        pathFn(roughCtx);
        roughCtx.fill();
        roughCtx.restore();
    }

    function dot(x, y, r, tier = "primary") {
        fill((c) => c.arc(x, y, r, 0, Math.PI * 2), tier);
    }

    function openNode(x, y, r, tier = "primary", lineWidth = 1.5) {
        // Mask out interior with stock plate tone on albedo so lines don't cross through node center
        albedoCtx.save();
        albedoCtx.fillStyle = stock.plate;
        albedoCtx.beginPath();
        albedoCtx.arc(x, y, r, 0, Math.PI * 2);
        albedoCtx.fill();
        albedoCtx.restore();

        stroke((c) => c.arc(x, y, r, 0, Math.PI * 2), tier, lineWidth);
    }

    return { stroke, fill, dot, openNode };
}

// ---------- Recessed Blind-Debossed Emblem Plate ----------

function tracePlatePath(ctx, plateStyle, cx, cy) {
    if (plateStyle === "arch") {
        const w = 368;
        const h = 446;
        const r = w / 2;
        const left = cx - r;
        const right = cx + r;
        const topY = cy - h / 2 + r;
        const botY = cy + h / 2;
        ctx.moveTo(left, botY);
        ctx.lineTo(left, topY);
        ctx.arc(cx, topY, r, Math.PI, 0, false);
        ctx.lineTo(right, botY);
        ctx.closePath();
    } else if (plateStyle === "medallion") {
        ctx.arc(cx, cy, 218, 0, Math.PI * 2);
    } else if (plateStyle === "octagonal") {
        const halfW = 204;
        const halfH = 224;
        const cut = 52;
        ctx.moveTo(cx - halfW + cut, cy - halfH);
        ctx.lineTo(cx + halfW - cut, cy - halfH);
        ctx.lineTo(cx + halfW, cy - halfH + cut);
        ctx.lineTo(cx + halfW, cy + halfH - cut);
        ctx.lineTo(cx + halfW - cut, cy + halfH);
        ctx.lineTo(cx - halfW + cut, cy + halfH);
        ctx.lineTo(cx - halfW, cy + halfH - cut);
        ctx.lineTo(cx - halfW, cy - halfH + cut);
        ctx.closePath();
    } else if (plateStyle === "monolith") {
        const halfW = 176;
        const halfH = 232;
        ctx.rect(cx - halfW, cy - halfH, halfW * 2, halfH * 2);
    } else if (plateStyle === "blueprint") {
        const halfW = 216;
        const halfH = 216;
        ctx.rect(cx - halfW, cy - halfH, halfW * 2, halfH * 2);
    } else {
        // Classic editorial vertical folio plate
        const halfW = 206;
        const halfH = 228;
        ctx.rect(cx - halfW, cy - halfH, halfW * 2, halfH * 2);
    }
}

function drawDebossedPlate(albedoCtx, bumpCtx, roughCtx, spec, cx, cy) {
    // Deep recessed plate interior (slightly darker + burnished roughness from hot press)
    albedoCtx.save();
    albedoCtx.beginPath();
    tracePlatePath(albedoCtx, spec.plate, cx, cy);
    const plateGrad = albedoCtx.createLinearGradient(cx - 180, cy - 220, cx + 180, cy + 220);
    plateGrad.addColorStop(0, "rgba(0, 0, 0, 0.34)");
    plateGrad.addColorStop(0.55, "rgba(0, 0, 0, 0.16)");
    plateGrad.addColorStop(1, "rgba(255, 255, 255, 0.03)");
    albedoCtx.fillStyle = plateGrad;
    albedoCtx.fill();

    // Inner top-left shadow lip (blind deboss cavity depth)
    albedoCtx.clip();
    albedoCtx.strokeStyle = "rgba(0, 0, 0, 0.65)";
    albedoCtx.lineWidth = 6;
    albedoCtx.beginPath();
    tracePlatePath(albedoCtx, spec.plate, cx + 2, cy + 2.5);
    albedoCtx.stroke();
    albedoCtx.restore();

    // Crisp bottom-right highlight shoulder + recessed rim
    albedoCtx.save();
    albedoCtx.translate(1.2, 1.4);
    albedoCtx.strokeStyle = "rgba(255, 255, 255, 0.11)";
    albedoCtx.lineWidth = 1.2;
    albedoCtx.beginPath();
    tracePlatePath(albedoCtx, spec.plate, cx, cy);
    albedoCtx.stroke();
    albedoCtx.restore();

    albedoCtx.save();
    albedoCtx.strokeStyle = spec.stock.hairline;
    albedoCtx.lineWidth = 1.1;
    albedoCtx.beginPath();
    tracePlatePath(albedoCtx, spec.plate, cx, cy);
    albedoCtx.stroke();
    albedoCtx.restore();

    // Bump map: genuinely recessed plate floor with crisp beveled perimeter groove
    bumpCtx.save();
    bumpCtx.fillStyle = "#626262";
    bumpCtx.beginPath();
    tracePlatePath(bumpCtx, spec.plate, cx, cy);
    bumpCtx.fill();
    bumpCtx.strokeStyle = "#363636";
    bumpCtx.lineWidth = 4;
    bumpCtx.stroke();
    bumpCtx.restore();

    // Roughness map: subtly burnished debossed cloth (smoother than raw cloth, still matte)
    roughCtx.save();
    roughCtx.fillStyle = "rgb(0, 186, 22)";
    roughCtx.beginPath();
    tracePlatePath(roughCtx, spec.plate, cx, cy);
    roughCtx.fill();
    roughCtx.strokeStyle = "rgb(0, 110, 140)";
    roughCtx.lineWidth = 1.4;
    roughCtx.stroke();
    roughCtx.restore();
}

// ---------- 10 Architectural / Optical / Geometric Foil Emblems ----------

function drawOpticalAperture(pen, cx, cy, spec) {
    // Leica / Hasselblad precision optical iris & nested golden viewfinder plate
    const outerR = 172;
    const midR = 132;
    const innerR = 66 + (spec.variant % 2) * 8;
    const blades = 8;
    const rot = spec.angleOffset * 0.35;

    // Viewfinder 3:2 & 4:5 crop brackets
    const vfW = 166;
    const vfH = 118;
    const arm = 24;
    pen.stroke((c) => {
        // Outer subtle aspect rectangle
        c.rect(cx - vfW, cy - vfH, vfW * 2, vfH * 2);
    }, "fine", 0.9);
    pen.stroke((c) => {
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            const bx = cx + sx * vfW;
            const by = cy + sy * vfH;
            c.moveTo(bx, by - sy * arm);
            c.lineTo(bx, by);
            c.lineTo(bx - sx * arm, by);
        }
    }, "primary", 1.8);

    // Fine optical cross-axis hairlines
    pen.stroke((c) => {
        c.moveTo(cx - 196, cy);
        c.lineTo(cx - outerR - 8, cy);
        c.moveTo(cx + outerR + 8, cy);
        c.lineTo(cx + 196, cy);
        c.moveTo(cx, cy - 208);
        c.lineTo(cx, cy - outerR - 8);
        c.moveTo(cx, cy + outerR + 8);
        c.lineTo(cx, cy + 208);
    }, "secondary", 1.1);

    // Lens barrel rings
    pen.stroke((c) => c.arc(cx, cy, outerR, 0, Math.PI * 2), "secondary", 1.4);
    pen.stroke((c) => c.arc(cx, cy, outerR - 12, 0, Math.PI * 2), "fine", 0.8);
    pen.stroke((c) => c.arc(cx, cy, midR, 0, Math.PI * 2), "primary", 1.7);

    // Precision aperture vernier dial ticks (upper & lower optical arcs)
    pen.stroke((c) => {
        for (let i = 0; i < 48; i += 1) {
            const a = (i / 48) * Math.PI * 2;
            const major = i % 6 === 0;
            const r0 = major ? outerR - 14 : outerR - 7;
            const r1 = outerR;
            c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        }
    }, "secondary", 1.0);

    // 8-blade mathematical tangent iris construction
    pen.stroke((c) => {
        for (let i = 0; i < blades; i += 1) {
            const a1 = rot + (i / blades) * Math.PI * 2;
            const a2 = rot + ((i + 2.35) / blades) * Math.PI * 2;
            const x1 = cx + Math.cos(a1) * midR;
            const y1 = cy + Math.sin(a1) * midR;
            const x2 = cx + Math.cos(a2) * midR;
            const y2 = cy + Math.sin(a2) * midR;
            c.moveTo(x1, y1);
            c.lineTo(x2, y2);
        }
    }, "primary", 1.55);

    // Inner aperture polygon & optical focus ring
    pen.stroke((c) => {
        for (let i = 0; i <= blades; i += 1) {
            const a = rot + (i / blades) * Math.PI * 2 + Math.PI / blades;
            const px = cx + Math.cos(a) * innerR;
            const py = cy + Math.sin(a) * innerR;
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
        }
    }, "secondary", 1.2);

    // Delicate inner focal reticle
    pen.stroke((c) => {
        c.arc(cx, cy, 26, 0, Math.PI * 2);
        c.moveTo(cx - 38, cy);
        c.lineTo(cx - 14, cy);
        c.moveTo(cx + 14, cy);
        c.lineTo(cx + 38, cy);
        c.moveTo(cx, cy - 38);
        c.lineTo(cx, cy - 14);
        c.moveTo(cx, cy + 14);
        c.lineTo(cx, cy + 38);
    }, "secondary", 1.15);

    // Single crimson optical axis focal point
    pen.dot(cx, cy, 4.2, "crimson");
}

function drawIsometricTerminal(pen, cx, cy, spec) {
    // Swiss architectural isometric nested workstation cube + coordinate matrix
    const R = 148;
    const rInner = 82;
    const cos30 = Math.cos(Math.PI / 6);
    const sin30 = 0.5;

    // Fine blueprint grid behind cube
    pen.stroke((c) => {
        const span = 186;
        const step = 31;
        for (let d = -span; d <= span; d += step) {
            c.moveTo(cx + d, cy - span);
            c.lineTo(cx + d, cy + span);
            c.moveTo(cx - span, cy + d);
            c.lineTo(cx + span, cy + d);
        }
    }, "fine", 0.65);

    // Architectural framing brackets [ ]
    pen.stroke((c) => {
        const bw = 188;
        const bh = 166;
        const lip = 22;
        c.moveTo(cx - bw + lip, cy - bh);
        c.lineTo(cx - bw, cy - bh);
        c.lineTo(cx - bw, cy + bh);
        c.lineTo(cx - bw + lip, cy + bh);

        c.moveTo(cx + bw - lip, cy - bh);
        c.lineTo(cx + bw, cy - bh);
        c.lineTo(cx + bw, cy + bh);
        c.lineTo(cx + bw - lip, cy + bh);
    }, "secondary", 1.5);

    // Helper for isometric hex vertices (top, top-right, bottom-right, bottom, bottom-left, top-left)
    const hexVerts = (rad, oy = 0) => [
        [cx, cy + oy - rad],
        [cx + rad * cos30, cy + oy - rad * sin30],
        [cx + rad * cos30, cy + oy + rad * sin30],
        [cx, cy + oy + rad],
        [cx - rad * cos30, cy + oy + rad * sin30],
        [cx - rad * cos30, cy + oy - rad * sin30],
    ];

    const outer = hexVerts(R);
    const inner = hexVerts(rInner);

    // Outer isometric cube shell
    pen.stroke((c) => {
        outer.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
        c.closePath();
    }, "primary", 2.0);

    // Internal tri-axis edges (front vertical + two upper ridges)
    pen.stroke((c) => {
        c.moveTo(cx, cy);
        c.lineTo(outer[1][0], outer[1][1]);
        c.moveTo(cx, cy);
        c.lineTo(outer[3][0], outer[3][1]);
        c.moveTo(cx, cy);
        c.lineTo(outer[5][0], outer[5][1]);
    }, "primary", 1.6);

    // Back hidden isometric diagonals (dashed fine wireframe)
    pen.stroke((c) => {
        c.moveTo(cx, cy);
        c.lineTo(outer[0][0], outer[0][1]);
        c.moveTo(cx, cy);
        c.lineTo(outer[2][0], outer[2][1]);
        c.moveTo(cx, cy);
        c.lineTo(outer[4][0], outer[4][1]);
    }, "fine", 1.0, [4, 5]);

    // Inner nested terminal cube (representing mobile client paired with desktop host)
    pen.stroke((c) => {
        inner.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
        c.closePath();
        c.moveTo(cx, cy);
        c.lineTo(inner[1][0], inner[1][1]);
        c.moveTo(cx, cy);
        c.lineTo(inner[3][0], inner[3][1]);
        c.moveTo(cx, cy);
        c.lineTo(inner[5][0], inner[5][1]);
    }, "secondary", 1.35);

    // Diagonal structural struts linking outer host & inner mobile frame
    pen.stroke((c) => {
        for (let i = 0; i < 6; i += 2) {
            c.moveTo(outer[i][0], outer[i][1]);
            c.lineTo(inner[i][0], inner[i][1]);
        }
    }, "secondary", 1.0);

    // Precision ruler ticks on left datum edge
    pen.stroke((c) => {
        for (let i = -5; i <= 5; i += 1) {
            const y = cy + i * 24;
            const len = i % 5 === 0 ? 12 : 6;
            c.moveTo(cx - 178, y);
            c.lineTo(cx - 178 + len, y);
        }
    }, "secondary", 1.0);

    // Vertex nodes + single crimson active node at top-right link
    [0, 2, 4].forEach((idx) => pen.openNode(outer[idx][0], outer[idx][1], 4.5, "primary", 1.4));
    pen.dot(cx, cy, 3.8, "primary");
    pen.dot(inner[1][0], inner[1][1], 4.5, "crimson");
    if (spec.variant % 2 === 1) {
        pen.openNode(outer[3][0], outer[3][1], 4.5, "secondary", 1.2);
    }
}

function drawResonanceVessel(pen, cx, cy, spec) {
    // Harmonic Vesica Piscis / Dual Orbital Resonance Diagram (exchange between two voices)
    const r = 114;
    const offset = 56 + (spec.variant % 2) * 8;
    const verticalMode = spec.variant >= 2;
    const x1 = verticalMode ? cx : cx - offset;
    const y1 = verticalMode ? cy - offset : cy;
    const x2 = verticalMode ? cx : cx + offset;
    const y2 = verticalMode ? cy + offset : cy;

    // Subtle vertical & horizontal harmonic axis rules
    pen.stroke((c) => {
        c.moveTo(cx, cy - 202);
        c.lineTo(cx, cy + 202);
        c.moveTo(cx - 168, cy);
        c.lineTo(cx + 168, cy);
    }, "fine", 0.9);

    // Outer enclosing orbital resonance ellipse / ring
    pen.stroke((c) => {
        c.arc(cx, cy, 168, 0, Math.PI * 2);
    }, "fine", 0.9);

    // Twin intersecting harmonic circles (Vesica Piscis)
    pen.stroke((c) => c.arc(x1, y1, r, 0, Math.PI * 2), "primary", 1.85);
    pen.stroke((c) => c.arc(x2, y2, r, 0, Math.PI * 2), "primary", 1.85);

    // Secondary echo rings around each center
    pen.stroke((c) => c.arc(x1, y1, r * 0.72, 0, Math.PI * 2), "secondary", 1.05);
    pen.stroke((c) => c.arc(x2, y2, r * 0.72, 0, Math.PI * 2), "secondary", 1.05);
    pen.stroke((c) => c.arc(x1, y1, r * 0.42, 0, Math.PI * 2), "fine", 0.85);
    pen.stroke((c) => c.arc(x2, y2, r * 0.42, 0, Math.PI * 2), "fine", 0.85);

    // Harmonic chord lines spanning the vesica intersection
    const chordHalf = Math.sqrt(Math.max(100, r * r - offset * offset));
    pen.stroke((c) => {
        const steps = 7;
        for (let i = -steps; i <= steps; i += 1) {
            const frac = i / (steps + 1);
            const h = frac * chordHalf;
            const span = Math.sqrt(Math.max(0, r * r - h * h)) - offset;
            if (span <= 2) continue;
            if (verticalMode) {
                c.moveTo(cx - h, cy - span);
                c.lineTo(cx - h, cy + span);
            } else {
                c.moveTo(cx - span, cy + h);
                c.lineTo(cx + span, cy + h);
            }
        }
    }, "secondary", 0.95);

    // Diamond framing the vesica focal intersection
    pen.stroke((c) => {
        const dx = verticalMode ? chordHalf * 0.62 : offset * 0.92;
        const dy = verticalMode ? offset * 0.92 : chordHalf * 0.62;
        c.moveTo(cx, cy - dy);
        c.lineTo(cx + dx, cy);
        c.lineTo(cx, cy + dy);
        c.lineTo(cx - dx, cy);
        c.closePath();
    }, "primary", 1.35);

    // Precision meridian ticks along the top & bottom of the outer ring
    pen.stroke((c) => {
        for (let i = -6; i <= 6; i += 1) {
            const aTop = -Math.PI / 2 + i * 0.085;
            const aBot = Math.PI / 2 + i * 0.085;
            const len = i % 3 === 0 ? 11 : 6;
            c.moveTo(cx + Math.cos(aTop) * 168, cy + Math.sin(aTop) * 168);
            c.lineTo(cx + Math.cos(aTop) * (168 - len), cy + Math.sin(aTop) * (168 - len));
            c.moveTo(cx + Math.cos(aBot) * 168, cy + Math.sin(aBot) * 168);
            c.lineTo(cx + Math.cos(aBot) * (168 - len), cy + Math.sin(aBot) * (168 - len));
        }
    }, "secondary", 1.0);

    pen.openNode(x1, y1, 5, "primary", 1.4);
    pen.openNode(x2, y2, 5, "primary", 1.4);
    pen.dot(cx, cy, 4.4, "crimson");
}

function drawCelestialAstrolabe(pen, cx, cy, spec) {
    // Precision celestial astrolabe, ecliptic ring, lunar crescent & navigational star
    const R = 174;
    const tilt = -0.34 + spec.angleOffset * 0.4;

    // Equatorial degree ring
    pen.stroke((c) => c.arc(cx, cy, R, 0, Math.PI * 2), "primary", 1.8);
    pen.stroke((c) => c.arc(cx, cy, R - 14, 0, Math.PI * 2), "secondary", 1.0);
    pen.stroke((c) => c.arc(cx, cy, 118, 0, Math.PI * 2), "fine", 0.9);

    // 36 celestial degree ticks
    pen.stroke((c) => {
        for (let i = 0; i < 36; i += 1) {
            const a = (i / 36) * Math.PI * 2;
            const r0 = i % 3 === 0 ? R - 14 : R - 8;
            c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        }
    }, "secondary", 1.0);

    // Off-center ecliptic orbit ring
    const ex = cx + Math.cos(tilt) * 28;
    const ey = cy + Math.sin(tilt) * 28;
    pen.stroke((c) => c.arc(ex, ey, 128, 0, Math.PI * 2), "primary", 1.45);

    // Meridian arcs (ellipses)
    pen.stroke((c) => {
        c.ellipse(cx, cy, 62, R - 14, 0, 0, Math.PI * 2);
        c.ellipse(cx, cy, R - 14, 52, tilt, 0, Math.PI * 2);
    }, "fine", 0.9);

    // Slender tapered 8-point navigational star
    const drawStar = (outerLen, innerLen, rot) => {
        pen.stroke((c) => {
            for (let i = 0; i < 8; i += 1) {
                const a = rot + (i / 8) * Math.PI * 2;
                const rad = i % 2 === 0 ? outerLen : innerLen;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (i === 0) c.moveTo(px, py);
                else c.lineTo(px, py);
            }
            c.closePath();
        }, "primary", 1.5);
    };
    drawStar(96, 18, 0);
    drawStar(58, 12, Math.PI / 4);

    // Subtle lunar crescent arc at upper-right quadrant
    const lx = cx + 68;
    const ly = cy - 66;
    pen.stroke((c) => {
        c.arc(lx, ly, 24, 0.4, Math.PI * 1.65);
        c.arc(lx + 9, ly - 5, 20, Math.PI * 1.5, 0.55, true);
    }, "secondary", 1.35);

    // Star coordinate nodes
    const rand = mulberry32(spec.seed ^ 0x51a7);
    for (let i = 0; i < 7; i += 1) {
        const a = rand() * Math.PI * 2;
        const d = 54 + rand() * 98;
        pen.dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.2, "secondary");
    }

    // Zenith crimson registration star
    pen.dot(cx, cy - R, 4.4, "crimson");
    pen.dot(cx, cy, 3.6, "primary");
}

function drawArchitecturalTower(pen, cx, cy, spec) {
    // Bauhaus / Swiss vertical elevation monolith — 5 stepped cantilevered tiers
    const tiers = 5;
    const totalH = 340;
    const baseY = cy + totalH / 2 - 8;
    const tierH = totalH / tiers;

    // Vertical structural plumb lines & elevation datum rule
    pen.stroke((c) => {
        c.moveTo(cx, cy - 196);
        c.lineTo(cx, cy + 196);
        c.moveTo(cx - 124, baseY);
        c.lineTo(cx + 124, baseY);
        // Right elevation scale rail
        c.moveTo(cx + 138, cy - 178);
        c.lineTo(cx + 138, baseY);
    }, "fine", 0.95);

    // Stepped cantilevered modular floors (ascending from wide base to slender crown)
    const widths = [116, 98, 84, 68, 46];
    const shifts = [0, -14, 16, -10, 0];

    for (let i = 0; i < tiers; i += 1) {
        const yBot = baseY - i * tierH;
        const yTop = yBot - tierH + 10;
        const halfW = widths[i];
        const sx = shifts[i] * (spec.variant % 2 === 0 ? 1 : -1);
        const left = cx + sx - halfW;
        const right = cx + sx + halfW;

        // Elevation tick on right rail
        pen.stroke((c) => {
            c.moveTo(cx + 132, yTop);
            c.lineTo(cx + 144, yTop);
        }, "secondary", 1.1);

        // Tier architectural slab & columns
        pen.stroke((c) => {
            c.rect(left, yTop, halfW * 2, yBot - yTop);
        }, i === 0 || i === tiers - 1 ? "primary" : "secondary", i === tiers - 1 ? 1.8 : 1.45);

        // Internal architectural bay mullions & diagonal truss bracing
        pen.stroke((c) => {
            const bays = 3;
            for (let b = 1; b < bays; b += 1) {
                const mx = left + (halfW * 2 * b) / bays;
                c.moveTo(mx, yTop);
                c.lineTo(mx, yBot);
            }
            if (i % 2 === 0) {
                c.moveTo(left, yBot);
                c.lineTo(right, yTop);
            } else {
                c.moveTo(left, yTop);
                c.lineTo(right, yBot);
            }
        }, "fine", 0.85);

        // Cantilevered deck overhang line
        pen.stroke((c) => {
            c.moveTo(left - 14, yTop);
            c.lineTo(right + 14, yTop);
        }, "primary", 1.65);

        pen.dot(left, yTop, 2.5, "primary");
        pen.dot(right, yTop, 2.5, "primary");
    }

    // Crown spire & apex keystone crimson dot
    const apexY = baseY - tiers * tierH - 18;
    pen.stroke((c) => {
        c.moveTo(cx, baseY - tiers * tierH + 10);
        c.lineTo(cx, apexY);
        c.moveTo(cx - 26, apexY + 18);
        c.lineTo(cx, apexY);
        c.lineTo(cx + 26, apexY + 18);
    }, "primary", 1.6);

    pen.dot(cx, apexY, 4.5, "crimson");
}

function drawTacticalBastion(pen, cx, cy, spec) {
    // Geometric star-fortress / faceted radial prism bastion & topographic contours
    const points = spec.facetCount >= 8 ? 8 : 6;
    const outerR = 172;
    const midR = 114;
    const innerR = 56;
    const rot = -Math.PI / 2 + (spec.variant % 2) * (Math.PI / points);

    // Faint topographic perimeter rings
    pen.stroke((c) => {
        c.arc(cx, cy, outerR + 14, 0, Math.PI * 2);
        c.arc(cx, cy, midR + 18, 0, Math.PI * 2);
    }, "fine", 0.85);

    // Outer bastion star-polygon (alternating salient bastions & recessed curtains)
    pen.stroke((c) => {
        for (let i = 0; i < points * 2; i += 1) {
            const a = rot + (i / (points * 2)) * Math.PI * 2;
            const r = i % 2 === 0 ? outerR : midR;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
        }
        c.closePath();
    }, "primary", 1.9);

    // Inscribed counter-rotated polygonal citadel
    pen.stroke((c) => {
        for (let i = 0; i < points; i += 1) {
            const a = rot + ((i + 0.5) / points) * Math.PI * 2;
            const px = cx + Math.cos(a) * (midR * 0.94);
            const py = cy + Math.sin(a) * (midR * 0.94);
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
        }
        c.closePath();
    }, "secondary", 1.35);

    // Radial sightlines from core to salient vertices
    pen.stroke((c) => {
        for (let i = 0; i < points; i += 1) {
            const a = rot + (i / points) * Math.PI * 2;
            c.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
            c.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
        }
    }, "secondary", 1.1);

    // Inner core octagon/polygon
    pen.stroke((c) => {
        for (let i = 0; i < points; i += 1) {
            const a = rot + (i / points) * Math.PI * 2;
            const px = cx + Math.cos(a) * innerR;
            const py = cy + Math.sin(a) * innerR;
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
        }
        c.closePath();
    }, "primary", 1.5);

    // Salient nodes & central crimson core reticle
    for (let i = 0; i < points; i += 1) {
        const a = rot + (i / points) * Math.PI * 2;
        pen.openNode(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR, 4, "primary", 1.3);
    }
    pen.stroke((c) => c.arc(cx, cy, 18, 0, Math.PI * 2), "secondary", 1.1);
    pen.dot(cx, cy, 4.4, "crimson");
}

function drawPrecisionWaveform(pen, cx, cy, spec) {
    // Swiss financial atlas: logarithmic grid + twin equilibrium harmonic curves + datum drops
    const w = 360;
    const h = 320;
    const left = cx - w / 2;
    const right = cx + w / 2;
    const top = cy - h / 2;
    const bot = cy + h / 2;

    // Fine logarithmic / Fibonacci grid
    pen.stroke((c) => {
        const cols = 8;
        for (let i = 0; i <= cols; i += 1) {
            const x = left + (w * i) / cols;
            c.moveTo(x, top);
            c.lineTo(x, bot);
        }
        const fibRatios = [0, 0.146, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
        for (const r of fibRatios) {
            const y = top + h * r;
            c.moveTo(left, y);
            c.lineTo(right, y);
        }
    }, "fine", 0.75);

    // Equilibrium baseline
    pen.stroke((c) => {
        c.moveTo(left - 12, cy);
        c.lineTo(right + 12, cy);
    }, "secondary", 1.1, [5, 5]);

    const phase = spec.wavePhase;
    const sampleY1 = (t) => cy - Math.sin(t * Math.PI * 2 + phase * 0.4) * 78 - Math.cos(t * Math.PI * 3.5) * 32 - (t - 0.5) * 58;
    const sampleY2 = (t) => cy + Math.cos(t * Math.PI * 2.2 + phase * 0.3) * 62 - (t - 0.5) * 36;

    // Secondary equilibrium curve
    pen.stroke((c) => {
        for (let i = 0; i <= 60; i += 1) {
            const t = i / 60;
            const x = left + w * t;
            const y = sampleY2(t);
            if (i === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
        }
    }, "secondary", 1.3);

    // Primary precision harmonic curve
    let peakX = cx;
    let peakY = Infinity;
    pen.stroke((c) => {
        for (let i = 0; i <= 72; i += 1) {
            const t = i / 72;
            const x = left + w * t;
            const y = sampleY1(t);
            if (y < peakY) {
                peakY = y;
                peakX = x;
            }
            if (i === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
        }
    }, "primary", 2.0);

    // Vertical datum drop-lines & open inflection nodes
    const markers = [0.18, 0.42, 0.68, 0.86];
    pen.stroke((c) => {
        for (const t of markers) {
            const x = left + w * t;
            c.moveTo(x, sampleY1(t));
            c.lineTo(x, bot);
        }
    }, "secondary", 0.9);

    for (const t of markers) {
        pen.openNode(left + w * t, sampleY1(t), 4.8, "primary", 1.45);
    }

    // Crimson apex highlight
    pen.stroke((c) => {
        c.arc(peakX, peakY, 13, 0, Math.PI * 2);
    }, "secondary", 1.0);
    pen.dot(peakX, peakY, 4.4, "crimson");
}

function drawNodalBlueprint(pen, cx, cy, spec) {
    // Golden-ratio architectural grid + 45°/90° routed node constellation
    const half = 166;
    const golden = half * 0.236;

    // Golden-ratio subdivided orthogonal structure
    pen.stroke((c) => {
        c.rect(cx - half, cy - half, half * 2, half * 2);
        c.moveTo(cx - golden, cy - half);
        c.lineTo(cx - golden, cy + half);
        c.moveTo(cx - half, cy + golden);
        c.lineTo(cx + half, cy + golden);
        c.moveTo(cx - golden, cy - golden);
        c.lineTo(cx + half, cy - golden);
    }, "fine", 0.95);

    const flip = spec.variant % 2 === 0 ? 1 : -1;
    const nodes = [
        [cx - 98 * flip, cy - 92],
        [cx + 12 * flip, cy - 92],
        [cx + 104 * flip, cy - 22],
        [cx - 32 * flip, cy + 6],
        [cx - 114 * flip, cy + 88],
        [cx + 58 * flip, cy + 96],
        [cx + 114 * flip, cy + 96],
    ];

    // Routed architectural conduits
    pen.stroke((c) => {
        c.moveTo(nodes[0][0], nodes[0][1]);
        c.lineTo(nodes[1][0], nodes[1][1]);
        c.lineTo(nodes[2][0], nodes[2][1]);
        c.moveTo(nodes[1][0], nodes[1][1]);
        c.lineTo(nodes[3][0], nodes[3][1]);
        c.lineTo(nodes[4][0], nodes[4][1]);
        c.moveTo(nodes[3][0], nodes[3][1]);
        c.lineTo(nodes[5][0], nodes[5][1]);
        c.lineTo(nodes[6][0], nodes[6][1]);
        c.moveTo(nodes[2][0], nodes[2][1]);
        c.lineTo(nodes[5][0], nodes[5][1]);
    }, "primary", 1.75);

    // Concentric focus halo around central hub
    pen.stroke((c) => {
        c.arc(nodes[3][0], nodes[3][1], 44, 0, Math.PI * 2);
        c.arc(nodes[3][0], nodes[3][1], 74, 0, Math.PI * 2);
    }, "secondary", 1.0);

    // Crisp node circles
    nodes.forEach(([x, y], idx) => {
        if (idx === 3) return;
        pen.openNode(x, y, idx % 2 === 0 ? 7.5 : 5.5, "primary", 1.55);
    });
    pen.openNode(nodes[3][0], nodes[3][1], 10, "primary", 1.8);
    pen.dot(nodes[3][0], nodes[3][1], 4.4, "crimson");
}

function drawEditorialDrape(pen, cx, cy, spec) {
    // High-fashion Swiss diptych proportion frame + sweeping parametric curve + lozenge
    const flip = spec.variant % 2 === 0 ? 1 : -1;
    const h = 186;
    const w = 136;

    // Asymmetric golden vertical rule & horizontal datum
    const splitX = cx - 28 * flip;
    pen.stroke((c) => {
        c.moveTo(splitX, cy - h);
        c.lineTo(splitX, cy + h);
        c.moveTo(cx - w, cy - 32);
        c.lineTo(cx + w, cy - 32);
        c.moveTo(cx - w, cy + 84);
        c.lineTo(cx + w, cy + 84);
    }, "fine", 0.9);

    // Sweeping parabolic family (sculptural drapery / silhouette lines)
    pen.stroke((c) => {
        for (let i = 0; i < 7; i += 1) {
            const t = i / 6;
            const x0 = cx - w * flip;
            const y0 = cy - h + t * 150;
            const x2 = cx + w * flip;
            const y2 = cy + h - (1 - t) * 140;
            const cpx = cx + (48 - t * 92) * flip;
            const cpy = cy - 44 + t * 72;
            c.moveTo(x0, y0);
            c.quadraticCurveTo(cpx, cpy, x2, y2);
        }
    }, "secondary", 1.15);

    // Primary elongated diamond lozenge
    pen.stroke((c) => {
        c.moveTo(cx, cy - 164);
        c.lineTo(cx + 104, cy);
        c.lineTo(cx, cy + 164);
        c.lineTo(cx - 104, cy);
        c.closePath();
    }, "primary", 1.9);

    // Inscribed subtle ellipse
    pen.stroke((c) => {
        c.ellipse(cx, cy, 56, 118, 0, 0, Math.PI * 2);
    }, "secondary", 1.2);

    // Tailor's registration crosshairs at top & bottom tips
    pen.stroke((c) => {
        for (const py of [cy - 164, cy + 164]) {
            c.moveTo(cx - 14, py);
            c.lineTo(cx + 14, py);
        }
    }, "primary", 1.3);

    pen.dot(splitX, cy - 32, 4.4, "crimson");
}

function drawHarmonicBars(pen, cx, cy, spec) {
    // Acoustic / Piano vertical cascading stave monolith
    const barCount = 9;
    const spacing = 30;
    const startX = cx - ((barCount - 1) * spacing) / 2;
    const heights = [92, 168, 128, 224, 286, 198, 250, 144, 108];

    // Five horizontal musical staff hairlines
    pen.stroke((c) => {
        for (let i = -2; i <= 2; i += 1) {
            const y = cy + i * 26;
            c.moveTo(cx - 156, y);
            c.lineTo(cx + 156, y);
        }
    }, "fine", 0.85);

    for (let i = 0; i < barCount; i += 1) {
        const x = startX + i * spacing;
        const h = heights[(i + spec.variant) % heights.length];
        const yTop = cy - h / 2;
        const bw = i % 2 === 0 ? 14 : 8;
        pen.stroke((c) => c.rect(x - bw / 2, yTop, bw, h), i === 4 ? "primary" : "secondary", i === 4 ? 1.85 : 1.3);
        if (i % 2 === 1) {
            pen.dot(x, yTop - 12, 3, "primary");
        }
    }

    pen.dot(cx, cy - 164, 4.4, "crimson");
}

const ARCHETYPE_DRAWERS = {
    optical_aperture: drawOpticalAperture,
    isometric_terminal: drawIsometricTerminal,
    resonance_vessel: drawResonanceVessel,
    celestial_astrolabe: drawCelestialAstrolabe,
    architectural_tower: drawArchitecturalTower,
    tactical_bastion: drawTacticalBastion,
    precision_waveform: drawPrecisionWaveform,
    nodal_blueprint: drawNodalBlueprint,
    editorial_drape: drawEditorialDrape,
    harmonic_bars: drawHarmonicBars,
};

// ---------- Main Cover PBR Map Generator (Albedo + Bump + Roughness/Metalness) ----------

export function renderCoverMaps(entry, { highRes = true } = {}) {
    const spec = getCoverSpec(entry);
    const { stock } = spec;
    const albedoScale = highRes ? 4 / 3 : 1; // 1024x1440 desktop, 768x1080 lowPower
    const mapScale = highRes ? 1 : 2 / 3;    // 768x1080 desktop, 512x720 lowPower

    const albedoCanvas = document.createElement("canvas");
    albedoCanvas.width = Math.round(BASE_W * albedoScale);
    albedoCanvas.height = Math.round(BASE_H * albedoScale);
    const actx = albedoCanvas.getContext("2d");
    actx.scale(albedoScale, albedoScale);

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = Math.round(BASE_W * mapScale);
    bumpCanvas.height = Math.round(BASE_H * mapScale);
    const bctx = bumpCanvas.getContext("2d");
    bctx.scale(mapScale, mapScale);

    const roughCanvas = document.createElement("canvas");
    roughCanvas.width = Math.round(BASE_W * mapScale);
    roughCanvas.height = Math.round(BASE_H * mapScale);
    const rctx = roughCanvas.getContext("2d");
    rctx.scale(mapScale, mapScale);

    const tiles = getWeaveTiles();

    // 1. Base matte mineral buckram bookcloth
    const bgGrad = actx.createLinearGradient(0, 0, BASE_W * 0.78, BASE_H);
    bgGrad.addColorStop(0, stock.top);
    bgGrad.addColorStop(0.46, stock.mid);
    bgGrad.addColorStop(1, stock.deep);
    actx.fillStyle = bgGrad;
    actx.fillRect(0, 0, BASE_W, BASE_H);

    // Subtle gallery top-center falloff
    const softSpot = actx.createRadialGradient(OPTICAL_CX, 460, 40, OPTICAL_CX, 560, 560);
    softSpot.addColorStop(0, "rgba(255, 255, 255, 0.055)");
    softSpot.addColorStop(0.65, "rgba(255, 255, 255, 0.012)");
    softSpot.addColorStop(1, "rgba(0, 0, 0, 0.24)");
    actx.fillStyle = softSpot;
    actx.fillRect(0, 0, BASE_W, BASE_H);

    // Tile fine woven buckram grain across albedo, bump, and roughness/metalness
    actx.fillStyle = actx.createPattern(tiles.albedoTile, "repeat");
    actx.fillRect(0, 0, BASE_W, BASE_H);

    bctx.fillStyle = bctx.createPattern(tiles.bumpTile, "repeat");
    bctx.fillRect(0, 0, BASE_W, BASE_H);

    rctx.fillStyle = rctx.createPattern(tiles.roughTile, "repeat");
    rctx.fillRect(0, 0, BASE_W, BASE_H);

    // 2. Hardcover French Hinge Groove (left binding crease)
    const hingeGrad = actx.createLinearGradient(HINGE_X - 10, 0, HINGE_X + 12, 0);
    hingeGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
    hingeGrad.addColorStop(0.32, "rgba(0, 0, 0, 0.62)");
    hingeGrad.addColorStop(0.55, "rgba(0, 0, 0, 0.78)");
    hingeGrad.addColorStop(0.76, "rgba(255, 255, 255, 0.10)");
    hingeGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    actx.fillStyle = hingeGrad;
    actx.fillRect(HINGE_X - 10, 0, 22, BASE_H);

    const hingeBump = bctx.createLinearGradient(HINGE_X - 9, 0, HINGE_X + 10, 0);
    hingeBump.addColorStop(0, "#808080");
    hingeBump.addColorStop(0.42, "#1A1A1A");
    hingeBump.addColorStop(0.62, "#242424");
    hingeBump.addColorStop(0.82, "#A6A6A6");
    hingeBump.addColorStop(1, "#808080");
    bctx.fillStyle = hingeBump;
    bctx.fillRect(HINGE_X - 9, 0, 19, BASE_H);

    rctx.fillStyle = "rgb(0, 168, 28)";
    rctx.fillRect(HINGE_X - 4, 0, 9, BASE_H);

    // Subtle edge bevel shading along perimeter of board
    const edgeShade = actx.createLinearGradient(BASE_W - 22, 0, BASE_W, 0);
    edgeShade.addColorStop(0, "rgba(0, 0, 0, 0)");
    edgeShade.addColorStop(1, "rgba(0, 0, 0, 0.36)");
    actx.fillStyle = edgeShade;
    actx.fillRect(BASE_W - 22, 0, 22, BASE_H);

    // 3. Architectural Foil Border & Blind-Debossed Outer Frame
    const pen = createMultiChannelPen(actx, bctx, rctx, stock);
    const frameL = 72;
    const frameR = BASE_W - 44;
    const frameT = 40;
    const frameB = BASE_H - 40;
    const frameW = frameR - frameL;
    const frameH = frameB - frameT;

    // Outer blind-debossed framing channel
    pen.stroke((c) => c.rect(frameL - 8, frameT - 8, frameW + 16, frameH + 16), "deboss", 2.2);
    // Primary silver hairline rule
    pen.stroke((c) => c.rect(frameL, frameT, frameW, frameH), "secondary", 1.35);
    // Fine inner archival rule
    pen.stroke((c) => c.rect(frameL + 10, frameT + 10, frameW - 20, frameH - 20), "fine", 0.8);

    // Precision Swiss mitered foil corner L-brackets
    const bracketLen = 20;
    pen.stroke((c) => {
        const corners = [
            [frameL, frameT, 1, 1],
            [frameR, frameT, -1, 1],
            [frameL, frameB, 1, -1],
            [frameR, frameB, -1, -1],
        ];
        for (const [x, y, dx, dy] of corners) {
            c.moveTo(x, y + dy * bracketLen);
            c.lineTo(x, y);
            c.lineTo(x + dx * bracketLen, y);
        }
    }, "primary", 2.2);

    // 4. Top Archival Header (Edition / Volume + single micro crimson dot)
    pen.dot(OPTICAL_CX, 84, 4.5, "crimson");

    const isRomanEdition = /^[IVX]+$/.test(entry.edition);
    const headerLabel = isRomanEdition
        ? `WON ARCHIVE  ·  EDITION ${entry.edition}  ·  VOL. ${spec.volumeNo}`
        : `WON ARCHIVE  ·  VOL. ${spec.volumeNo}  ·  ${entry.project.year}`;

    const drawFoilText = (text, x, y, font, tracking, tier = "primary") => {
        const foilFill = tier === "primary"
            ? makeFoilGradient(actx, x - 220, y - 40, x + 220, y + 40, stock, 1)
            : tier === "secondary"
                ? stock.foilDim
                : "rgba(226, 230, 238, 0.72)";

        actx.save();
        actx.font = font;
        actx.textAlign = "center";
        actx.textBaseline = "middle";
        // Subtle blind-deboss drop edge under title foil
        if (tier === "primary") {
            actx.fillStyle = "rgba(0, 0, 0, 0.52)";
            drawTrackedText(actx, text, x, y + 1.6, tracking);
        }
        actx.fillStyle = foilFill;
        drawTrackedText(actx, text, x, y, tracking);
        actx.restore();

        bctx.save();
        bctx.font = font;
        bctx.textAlign = "center";
        bctx.textBaseline = "middle";
        bctx.fillStyle = tier === "primary" ? "#C8C8C8" : "#A2A2A2";
        drawTrackedText(bctx, text, x, y, tracking);
        bctx.restore();

        rctx.save();
        rctx.font = font;
        rctx.textAlign = "center";
        rctx.textBaseline = "middle";
        rctx.fillStyle = tier === "primary" ? "rgb(0, 48, 238)" : "rgb(0, 74, 204)";
        drawTrackedText(rctx, text, x, y, tracking);
        rctx.restore();
    };

    const maxHeaderW = frameW - 64;
    actx.font = '500 15px "Jost", "IBM Plex Sans KR", sans-serif';
    const fittedHeader = fitTrackedOrPlain(actx, headerLabel.toUpperCase(), maxHeaderW, 3.2);
    drawFoilText(fittedHeader.text, OPTICAL_CX, 118, '500 15px "Jost", "IBM Plex Sans KR", sans-serif', fittedHeader.tracking, "secondary");

    pen.stroke((c) => {
        c.moveTo(OPTICAL_CX - 96, 144);
        c.lineTo(OPTICAL_CX + 96, 144);
    }, "fine", 1.0);

    // 5. Editorial Cormorant Garamond / IBM Plex Sans KR Title & Italic Subtitle
    const title = entry.project.title || entry.project.name;
    const isKo = hasKorean(title);
    const maxTitleW = frameW - 88;
    const titleFamily = isKo
        ? '"IBM Plex Sans KR", "Jost", sans-serif'
        : '"Cormorant Garamond", Georgia, serif';
    let fontSize = isKo ? 64 : 82;
    actx.font = `${isKo ? "500" : "400"} ${fontSize}px ${titleFamily}`;
    let lines = [title];
    if (actx.measureText(title).width > maxTitleW) {
        while (actx.measureText(title).width > maxTitleW && fontSize > 52) {
            fontSize -= 4;
            actx.font = `${isKo ? "500" : "400"} ${fontSize}px ${titleFamily}`;
        }
        if (actx.measureText(title).width > maxTitleW) {
            fontSize = isKo ? 50 : 58;
            actx.font = `${isKo ? "500" : "400"} ${fontSize}px ${titleFamily}`;
            lines = wrapTitleLines(actx, title, maxTitleW);
            while (lines.some((ln) => actx.measureText(ln).width > maxTitleW) && fontSize > 36) {
                fontSize -= 3;
                actx.font = `${isKo ? "500" : "400"} ${fontSize}px ${titleFamily}`;
            }
        }
    }

    const titleFont = `${isKo ? "500" : "400"} ${fontSize}px ${titleFamily}`;
    if (lines.length === 1) {
        drawFoilText(lines[0], OPTICAL_CX, 214, titleFont, 0, "primary");
    } else {
        drawFoilText(lines[0], OPTICAL_CX, 194, titleFont, 0, "primary");
        drawFoilText(lines[1], OPTICAL_CX, 194 + fontSize * 0.96, titleFont, 0, "primary");
    }

    const subY = lines.length === 1 ? 276 : 296;
    const subFont = 'italic 400 26px "Cormorant Garamond", "IBM Plex Sans KR", Georgia, serif';
    actx.font = subFont;
    let sub = entry.subtitle || "";
    while (sub.length > 10 && actx.measureText(sub).width > frameW - 96) {
        sub = `${sub.slice(0, -2)}…`;
    }
    drawFoilText(sub, OPTICAL_CX, subY, subFont, 0, "subtitle");

    // 6. Centerpiece Blind-Debossed Plate + Bespoke Architectural / Optical Foil Emblem
    const emblemY = 594;
    drawDebossedPlate(actx, bctx, rctx, spec, OPTICAL_CX, emblemY);
    const drawArchetype = ARCHETYPE_DRAWERS[spec.archetype] || drawResonanceVessel;
    drawArchetype(pen, OPTICAL_CX, emblemY, spec);

    // 7. Bottom Archival Colophon Plate
    pen.stroke((c) => {
        c.moveTo(frameL + 44, 886);
        c.lineTo(frameR - 44, 886);
    }, "secondary", 1.15);
    pen.stroke((c) => {
        c.moveTo(frameL + 44, 892);
        c.lineTo(frameR - 44, 892);
    }, "deboss", 1.0);

    const metaFont = '500 15px "Jost", "IBM Plex Sans KR", sans-serif';
    const metaRaw = `${formatDate(entry.project.date)}  ·  ${(entry.project.genre || "APP").toUpperCase()}  ·  ${platformLabel(entry.project).toUpperCase()}`;
    actx.font = metaFont;
    const fittedMeta = fitTrackedOrPlain(actx, metaRaw, frameW - 76, 2.2);
    drawFoilText(fittedMeta.text, OPTICAL_CX, 934, metaFont, fittedMeta.tracking, "subtitle");

    const colophonFont = '500 13px "Jost", sans-serif';
    const colophonRaw = `WON-SPACE.COM  ·  CATALOG ${entry.catalogNo}`;
    actx.font = colophonFont;
    const fittedColophon = fitTrackedOrPlain(actx, colophonRaw, frameW - 76, 2.6);
    drawFoilText(fittedColophon.text, OPTICAL_CX, 974, colophonFont, fittedColophon.tracking, "secondary");

    return {
        spec,
        albedoUrl: albedoCanvas.toDataURL("image/png"),
        bumpUrl: bumpCanvas.toDataURL("image/png"),
        roughMetalUrl: roughCanvas.toDataURL("image/png"),
    };
}

// ---------- Collector's Edition Spine PBR Map Generator ----------

export function renderSpineMaps(entry, { highRes = true } = {}) {
    const spec = getCoverSpec(entry);
    const { stock } = spec;
    const sw = 160;
    const sh = 1536;
    const scale = highRes ? 1 : 0.75;

    const albedoCanvas = document.createElement("canvas");
    albedoCanvas.width = Math.round(sw * scale);
    albedoCanvas.height = Math.round(sh * scale);
    const actx = albedoCanvas.getContext("2d");
    actx.scale(scale, scale);

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = Math.round(sw * scale);
    bumpCanvas.height = Math.round(sh * scale);
    const bctx = bumpCanvas.getContext("2d");
    bctx.scale(scale, scale);

    const roughCanvas = document.createElement("canvas");
    roughCanvas.width = Math.round(sw * scale);
    roughCanvas.height = Math.round(sh * scale);
    const rctx = roughCanvas.getContext("2d");
    rctx.scale(scale, scale);

    const tiles = getWeaveTiles();

    // Gently rounded spine cloth shading matching volume stock
    const grad = actx.createLinearGradient(0, 0, sw, 0);
    grad.addColorStop(0, stock.deep);
    grad.addColorStop(0.24, stock.mid);
    grad.addColorStop(0.5, stock.spineMid);
    grad.addColorStop(0.76, stock.mid);
    grad.addColorStop(1, stock.deep);
    actx.fillStyle = grad;
    actx.fillRect(0, 0, sw, sh);

    actx.fillStyle = actx.createPattern(tiles.albedoTile, "repeat");
    actx.fillRect(0, 0, sw, sh);

    bctx.fillStyle = bctx.createPattern(tiles.bumpTile, "repeat");
    bctx.fillRect(0, 0, sw, sh);

    rctx.fillStyle = rctx.createPattern(tiles.roughTile, "repeat");
    rctx.fillRect(0, 0, sw, sh);

    const foilBar = (y, h, color, bumpVal, roughVal) => {
        actx.fillStyle = color;
        actx.fillRect(20, y, sw - 40, h);
        bctx.fillStyle = bumpVal;
        bctx.fillRect(20, y, sw - 40, h);
        rctx.fillStyle = roughVal;
        rctx.fillRect(20, y, sw - 40, h);
    };

    // Headband silver rules & crimson archival marker
    foilBar(62, 2.5, stock.foilLight, "#C4C4C4", "rgb(0, 50, 236)");
    foilBar(72, 1.2, stock.foilDim, "#A2A2A2", "rgb(0, 74, 206)");
    foilBar(92, 6, CRIMSON, "#B4B4B4", "rgb(0, 86, 38)");

    // Top imprint "WON"
    const drawSpineLabel = (text, x, y, font, tracking, color, isFoil = true) => {
        actx.save();
        actx.font = font;
        actx.textAlign = "center";
        actx.textBaseline = "middle";
        actx.fillStyle = color;
        drawTrackedText(actx, text, x, y, tracking);
        actx.restore();

        bctx.save();
        bctx.font = font;
        bctx.textAlign = "center";
        bctx.textBaseline = "middle";
        bctx.fillStyle = isFoil ? "#C6C6C6" : "#A2A2A2";
        drawTrackedText(bctx, text, x, y, tracking);
        bctx.restore();

        rctx.save();
        rctx.font = font;
        rctx.textAlign = "center";
        rctx.textBaseline = "middle";
        rctx.fillStyle = isFoil ? "rgb(0, 48, 238)" : "rgb(0, 82, 196)";
        drawTrackedText(rctx, text, x, y, tracking);
        rctx.restore();
    };

    drawSpineLabel("WON", sw / 2, 134, '500 18px "Jost", sans-serif', 4, stock.foilLight, true);
    foilBar(166, 1.2, stock.foilDim, "#9E9E9E", "rgb(0, 86, 196)");

    // Vertical centered editorial spine title (reads top-to-bottom like Taschen / Criterion monographs)
    const title = entry.project.title || entry.project.name;
    const isKo = hasKorean(title);
    const titleFamily = isKo
        ? '"IBM Plex Sans KR", "Jost", sans-serif'
        : '"Cormorant Garamond", Georgia, serif';
    let titleSize = isKo ? 36 : 44;
    const maxSpineTextW = 920;
    actx.font = `${isKo ? "500" : "400"} ${titleSize}px ${titleFamily}`;
    while (actx.measureText(title).width > maxSpineTextW && titleSize > 26) {
        titleSize -= 2;
        actx.font = `${isKo ? "500" : "400"} ${titleSize}px ${titleFamily}`;
    }
    const spineTitleFont = `${isKo ? "500" : "400"} ${titleSize}px ${titleFamily}`;

    const drawVerticalTitle = (ctx, fillStyle) => {
        ctx.save();
        ctx.translate(sw / 2, 710);
        ctx.rotate(Math.PI / 2);
        ctx.font = spineTitleFont;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = fillStyle;
        ctx.fillText(title, 0, 0);
        ctx.restore();
    };

    drawVerticalTitle(actx, stock.foilLight);
    drawVerticalTitle(bctx, "#C8C8C8");
    drawVerticalTitle(rctx, "rgb(0, 48, 238)");

    // Bottom collector's volume numbering colophon box & year
    foilBar(1254, 1.2, stock.foilDim, "#9E9E9E", "rgb(0, 86, 196)");

    const drawColophonBox = (ctx, style, lw) => {
        ctx.save();
        ctx.strokeStyle = style;
        ctx.lineWidth = lw;
        ctx.strokeRect(34, 1292, sw - 68, 76);
        ctx.restore();
    };
    drawColophonBox(actx, stock.foilDim, 1.6);
    drawColophonBox(bctx, "#B6B6B6", 1.8);
    drawColophonBox(rctx, "rgb(0, 56, 224)", 2.0);

    drawSpineLabel("VOL.", sw / 2, 1314, '500 13px "Jost", sans-serif', 3, stock.foilDim, false);
    drawSpineLabel(spec.volumeNo, sw / 2, 1346, '400 30px "Cormorant Garamond", Georgia, serif', 1, stock.foilLight, true);
    drawSpineLabel(String(entry.project.year), sw / 2, 1406, '500 16px "Jost", sans-serif', 3, stock.foilDim, false);

    foilBar(1454, 1.2, stock.foilDim, "#A2A2A2", "rgb(0, 74, 206)");
    foilBar(1464, 2.5, stock.foilLight, "#C4C4C4", "rgb(0, 50, 236)");

    return {
        albedoUrl: albedoCanvas.toDataURL("image/png"),
        bumpUrl: bumpCanvas.toDataURL("image/png"),
        roughMetalUrl: roughCanvas.toDataURL("image/png"),
    };
}

// ---------- Monochrome Editorial SVG Emblem for No-WebGL Fallback Cards ----------

export function createFallbackEmblemSvg(entry) {
    const spec = getCoverSpec(entry);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("width", "104");
    svg.setAttribute("height", "104");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "fallback-emblem-svg");

    const add = (tag, attrs) => {
        const el = document.createElementNS(ns, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
        svg.appendChild(el);
    };

    const foil = spec.stock.foilLight;
    const dim = "rgba(232, 235, 242, 0.36)";
    const fine = "rgba(232, 235, 242, 0.16)";

    if (spec.archetype === "optical_aperture") {
        add("rect", { x: 14, y: 24, width: 92, height: 72, fill: "none", stroke: fine, "stroke-width": 0.9 });
        add("circle", { cx: 60, cy: 60, r: 42, fill: "none", stroke: dim, "stroke-width": 1 });
        add("circle", { cx: 60, cy: 60, r: 30, fill: "none", stroke: foil, "stroke-width": 1.1 });
        for (let i = 0; i < 8; i += 1) {
            const a1 = (i / 8) * Math.PI * 2;
            const a2 = ((i + 2.35) / 8) * Math.PI * 2;
            add("line", {
                x1: (60 + Math.cos(a1) * 30).toFixed(1),
                y1: (60 + Math.sin(a1) * 30).toFixed(1),
                x2: (60 + Math.cos(a2) * 30).toFixed(1),
                y2: (60 + Math.sin(a2) * 30).toFixed(1),
                stroke: foil,
                "stroke-width": 0.95,
            });
        }
        add("circle", { cx: 60, cy: 60, r: 2.3, fill: CRIMSON });
    } else if (spec.archetype === "isometric_terminal") {
        add("rect", { x: 14, y: 14, width: 92, height: 92, fill: "none", stroke: fine, "stroke-width": 0.8 });
        add("polygon", { points: "60,18 96,39 96,81 60,102 24,81 24,39", fill: "none", stroke: foil, "stroke-width": 1.2 });
        add("polygon", { points: "60,36 81,48 81,72 60,84 39,72 39,48", fill: "none", stroke: dim, "stroke-width": 0.95 });
        add("line", { x1: 60, y1: 60, x2: 96, y2: 39, stroke: foil, "stroke-width": 1 });
        add("line", { x1: 60, y1: 60, x2: 24, y2: 39, stroke: foil, "stroke-width": 1 });
        add("line", { x1: 60, y1: 60, x2: 60, y2: 102, stroke: foil, "stroke-width": 1 });
        add("circle", { cx: 81, cy: 48, r: 2.3, fill: CRIMSON });
    } else if (spec.archetype === "celestial_astrolabe") {
        add("circle", { cx: 60, cy: 60, r: 44, fill: "none", stroke: foil, "stroke-width": 1.1 });
        add("circle", { cx: 67, cy: 56, r: 32, fill: "none", stroke: dim, "stroke-width": 0.95 });
        add("polygon", { points: "60,26 65,55 94,60 65,65 60,94 55,65 26,60 55,55", fill: "none", stroke: foil, "stroke-width": 1.05 });
        add("circle", { cx: 60, cy: 16, r: 2.3, fill: CRIMSON });
    } else if (spec.archetype === "architectural_tower") {
        add("line", { x1: 60, y1: 14, x2: 60, y2: 106, stroke: fine, "stroke-width": 0.9 });
        const rects = [[24, 86, 72, 16], [28, 68, 60, 16], [34, 50, 52, 16], [40, 32, 40, 16], [48, 20, 24, 12]];
        rects.forEach(([x, y, w, h], idx) => {
            add("rect", { x, y, width: w, height: h, fill: "none", stroke: idx === 0 || idx === 4 ? foil : dim, "stroke-width": 1 });
        });
        add("circle", { cx: 60, cy: 14, r: 2.3, fill: CRIMSON });
    } else if (spec.archetype === "tactical_bastion") {
        const pts = [];
        for (let i = 0; i < 16; i += 1) {
            const a = -Math.PI / 2 + (i / 16) * Math.PI * 2;
            const r = i % 2 === 0 ? 44 : 28;
            pts.push(`${(60 + Math.cos(a) * r).toFixed(1)},${(60 + Math.sin(a) * r).toFixed(1)}`);
        }
        add("polygon", { points: pts.join(" "), fill: "none", stroke: foil, "stroke-width": 1.1 });
        add("circle", { cx: 60, cy: 60, r: 16, fill: "none", stroke: dim, "stroke-width": 0.9 });
        add("circle", { cx: 60, cy: 60, r: 2.3, fill: CRIMSON });
    } else if (spec.archetype === "precision_waveform") {
        add("rect", { x: 14, y: 20, width: 92, height: 80, fill: "none", stroke: fine, "stroke-width": 0.8 });
        add("path", { d: "M16 78 C34 42, 52 88, 72 48 C84 26, 94 42, 104 34", fill: "none", stroke: foil, "stroke-width": 1.25 });
        add("path", { d: "M16 66 C38 80, 66 54, 104 52", fill: "none", stroke: dim, "stroke-width": 0.9 });
        add("circle", { cx: 78, cy: 36, r: 2.3, fill: CRIMSON });
    } else {
        // Default: Resonance Vessel (Vesica Piscis)
        add("circle", { cx: 60, cy: 60, r: 44, fill: "none", stroke: fine, "stroke-width": 0.85 });
        add("circle", { cx: 46, cy: 60, r: 30, fill: "none", stroke: foil, "stroke-width": 1.15 });
        add("circle", { cx: 74, cy: 60, r: 30, fill: "none", stroke: foil, "stroke-width": 1.15 });
        add("polygon", { points: "60,36 74,60 60,84 46,60", fill: "none", stroke: dim, "stroke-width": 0.95 });
        add("circle", { cx: 60, cy: 60, r: 2.3, fill: CRIMSON });
    }

    return svg;
}
