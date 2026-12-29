// Draws the isometric product illustrations into public/assets/products.
// Usage: node scripts/generate-product-images.mjs
// Axes: x runs right-down, y runs left-down, z runs up. Draw objects from back to front.
import { mkdirSync, writeFileSync } from 'node:fs';

const RED = '#DC2626', DARK = '#991B1B', LIGHT = '#EF4444', PALE = '#FEE2E2';
const INK = '#111827', INK2 = '#1F2937', INK3 = '#374151';
const WHITE = '#FFFFFF', G1 = '#F3F4F6', G2 = '#E5E7EB', G3 = '#CBD0D8';
const white = [WHITE, G1, G3], red = [LIGHT, RED, DARK], ink = [INK3, INK2, INK], grey = [G1, G2, G3];

const C = Math.cos(Math.PI / 6);
const n = (v) => Number(v.toFixed(2));
const pt = (x, y, z) => [n(505 + (x - y) * C), n(430 + (x + y) / 2 - z)];
const poly = (points, fill, extra = '') => `<path fill="${fill}" ${extra}d="M${points.map((p) => pt(...p).join(' ')).join('L')}Z"/>`;
const box = (x, y, z, w, d, h, [top, left, right]) =>
    poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top) +
    poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left) +
    poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right);
// 2D art on the left-front plane; origin is its top-left corner.
const face = (x, y, z, art) => { const [e, f] = pt(x, y, z); return `<g transform="matrix(${n(C)} .5 0 1 ${e} ${f})">${art}</g>`; };
const extrude = (x, y, z, depth, shape, side, front) => {
    let out = '';
    for (let i = 0; i < depth; i += 1) out += face(x, y + i, z, shape(side));
    return out + face(x, y + depth, z, shape(front));
};
const cylinder = (x, y, z, r, h, top, side) => {
    const [cx, cy] = pt(x, y, z);
    const rx = n(r * 1.2247), ry = n(r * 0.7071);
    return `<path fill="${side}" d="M${n(cx - rx)} ${n(cy - h)}V${cy}A${rx} ${ry} 0 0 0 ${n(cx + rx)} ${cy}V${n(cy - h)}Z"/><ellipse fill="${top}" cx="${cx}" cy="${n(cy - h)}" rx="${rx}" ry="${ry}"/>`;
};
const ball = (x, y, z, r, fill) => { const [cx, cy] = pt(x, y, z); return `<circle fill="${fill}" cx="${cx}" cy="${cy}" r="${r}"/>`; };
const shadow = (x, y, w, d) => poly([[x, y, 0], [x + w + 16, y, 0], [x + w + 16, y + d + 12, 0], [x, y + d + 12, 0]], INK, 'opacity=".13" ');
const line = (d, stroke, width) => `<path fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const bubble = (fill) => `<path fill="${fill}" d="M22 0H168A22 22 0 0 1 190 22V98A22 22 0 0 1 168 120H84L46 156V120H22A22 22 0 0 1 0 98V22A22 22 0 0 1 22 0Z"/>`;
const shield = (fill) => `<path fill="${fill}" d="M100 0L200 36V120C200 180 158 222 100 244C42 222 0 180 0 120V36Z"/>`;

const scenes = {
    chatbot: () =>
        shadow(50, 80, 180, 24) + box(50, 80, 0, 180, 24, 340, ink) +
        face(50, 104, 340, rect(12, 14, 156, 312, WHITE, 10) + rect(28, 44, 92, 34, G2, 12) + rect(62, 92, 92, 34, RED, 12) + rect(28, 140, 110, 34, G2, 12) + rect(62, 188, 92, 34, RED, 12) + rect(28, 280, 126, 28, G1, 14)) +
        extrude(290, 70, 330, 24, bubble, DARK, RED) + face(290, 94, 330, line('M95 32V88M67 60H123', WHITE, 22)) +
        extrude(280, 215, 216, 24, bubble, INK, INK2) + face(280, 239, 216, `<path fill="${WHITE}" d="M95 24L158 50 95 76 32 50Z"/><path fill="${WHITE}" d="M62 70V92Q95 108 128 92V70L95 84Z"/>` + line('M148 54V84', RED, 6)),

    retail: () => {
        const stripes = Array.from({ length: 6 }, (_, i) => {
            const a = 40 + i * 45, b = a + 45, c = i % 2 ? WHITE : RED;
            return poly([[a, 190, 210], [b, 190, 210], [b, 250, 160], [a, 250, 160]], c) + poly([[a, 250, 160], [b, 250, 160], [b, 250, 138], [a, 250, 138]], i % 2 ? G2 : DARK);
        }).join('');
        return shadow(40, 40, 270, 150) + box(40, 40, 0, 270, 150, 230, white) + box(32, 32, 230, 286, 166, 24, red) +
            face(40, 190, 230, rect(24, 84, 70, 146, INK2, 4) + rect(120, 84, 126, 90, PALE, 4) + line('M142 150L176 108M172 154L206 112', WHITE, 8) + `<circle cx="82" cy="160" r="5" fill="${WHITE}"/>`) +
            stripes + poly([[310, 190, 210], [310, 250, 160], [310, 250, 138], [310, 190, 138]], G3) +
            shadow(385, 170, 100, 60) + box(385, 170, 0, 100, 60, 130, red) + face(385, 230, 130, line('M26 18V-14A24 24 0 0 1 74 -14V18', INK, 7) + line('M28 74L45 92L74 56', WHITE, 13));
    },

    insurance: () =>
        shadow(40, 70, 240, 24) + box(40, 70, 0, 240, 24, 340, white) +
        face(40, 94, 340, rect(0, 0, 240, 44, RED) + line('M28 84H150M28 118H212M28 152H212M28 186H130', G2, 13) + rect(22, 222, 196, 88, PALE, 8) + line('M42 280C58 236 78 236 78 266S102 292 116 258 138 248 142 272 170 282 196 256', INK, 7)) +
        shadow(345, 150, 110, 50) + box(345, 150, 0, 110, 50, 14, ink) + extrude(300, 158, 262, 32, shield, DARK, RED) + face(300, 190, 262, line('M56 122L90 156L148 90', WHITE, 24)) +
        shadow(70, 222, 72, 40) + box(70, 222, 0, 72, 40, 12, ink) +
        extrude(40, 234, 226, 16, (s) => `<circle cx="66" cy="66" r="66" fill="none" stroke="${s}" stroke-width="20"/><path stroke="${s}" stroke-width="24" d="M66 138V214"/>`, INK, INK3) +
        face(40, 250, 226, `<circle cx="66" cy="66" r="56" fill="${WHITE}" fill-opacity=".85"/>` + line('M34 76C44 46 60 46 62 66S80 84 98 56', RED, 9)),

    support: () => {
        const cells = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => rect(24 + c * 52, 84 + r * 52, 38, 36, r === 1 && c === 2 ? RED : G2, 6))).join('');
        const headset = (s) => `<path fill="none" stroke="${s}" stroke-width="18" d="M20 110V84A70 70 0 0 1 160 84V110"/>`;
        const cups = (s) => rect(0, 92, 42, 78, s, 16) + rect(138, 92, 42, 78, s, 16);
        return shadow(40, 70, 246, 24) + box(40, 70, 0, 246, 24, 260, white) + face(40, 94, 260, rect(0, 0, 246, 58, RED) + line('M62 -14V24M184 -14V24', INK, 12) + cells + line('M138 155L146 163L160 145', WHITE, 6)) +
            extrude(320, 60, 356, 24, bubble, INK, INK2) + face(320, 84, 356, line('M34 52V68M58 36V84M82 46V74M106 28V92M130 44V76M154 52V68', WHITE, 11)) +
            shadow(290, 205, 180, 40) + extrude(290, 212, 172, 16, headset, INK, INK3) + extrude(290, 204, 172, 34, cups, DARK, RED) + face(290, 238, 172, line('M160 170C160 196 130 200 104 196', INK, 8) + `<circle cx="100" cy="195" r="11" fill="${INK}"/>`);
    },

    securities: () => {
        const candle = (x, top, h, wick, fill) => line(`M${x} ${top - wick}V${top + h + wick}`, fill, 4) + rect(x - 10, top, 20, h, fill, 2);
        return shadow(110, 60, 150, 80) + box(110, 60, 0, 150, 80, 12, grey) + box(160, 86, 12, 50, 22, 60, grey) + box(30, 86, 66, 320, 24, 240, ink) +
            face(30, 110, 306, rect(12, 12, 296, 216, WHITE, 4) + line('M30 66H290M30 118H290M30 170H290', G2, 3) +
                candle(46, 150, 40, 16, INK3) + candle(80, 134, 44, 14, RED) + candle(114, 142, 34, 16, INK3) + candle(148, 104, 50, 14, RED) + candle(182, 88, 42, 16, RED) +
                `<path fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 14" d="M200 96L276 44"/>` + line('M254 40L282 40L278 66', RED, 7)) +
            [[392, 70, 210, red], [392, 140, 145, grey], [392, 210, 85, grey]].map(([x, y, h, c]) => shadow(x, y, 48, 48) + box(x, y, 0, 48, 48, h, c)).join('');
    },

    education: () =>
        shadow(40, 60, 230, 24) + box(40, 60, 0, 230, 24, 300, ink) +
        face(40, 84, 300, rect(12, 12, 206, 276, WHITE, 6) + [60, 122, 184].map((y, i) => rect(32, y - 15, 30, 30, i === 1 ? G2 : RED, 7) + (i === 1 ? '' : line(`M39 ${y}L45 ${y + 7}L55 ${y - 6}`, WHITE, 5)) + line(`M80 ${y - 7}H194M80 ${y + 9}H158`, G2, 9)).join('') + rect(32, 232, 90, 32, RED, 8)) +
        shadow(300, 120, 190, 130) + box(300, 120, 0, 190, 130, 34, red) + box(306, 126, 34, 176, 122, 28, white) + box(300, 130, 62, 180, 120, 32, ink) +
        cylinder(390, 190, 94, 48, 34, INK3, INK) + box(310, 110, 128, 160, 160, 10, ink) + ball(390, 190, 140, 7, RED) +
        (() => { const [ax, ay] = pt(390, 190, 140), [bx, by] = pt(330, 270, 138); return line(`M${ax} ${ay}L${bx} ${by}V${by + 44}`, RED, 6) + `<circle cx="${bx}" cy="${by + 50}" r="10" fill="${RED}"/>`; })(),

    robot: () =>
        shadow(110, 170, 340, 80) + box(215, 80, 0, 130, 70, 212, white) + face(215, 150, 212, `<path fill="${RED}" d="M65 40L34 24V56ZM65 40L96 24V56Z"/>`) +
        box(188, 90, 256, 14, 40, 50, red) + box(200, 65, 226, 160, 95, 116, white) + box(360, 90, 256, 14, 40, 50, red) + cylinder(280, 112, 342, 5, 32, INK3, INK) + ball(280, 112, 382, 14, RED) +
        face(200, 160, 342, rect(16, 18, 128, 80, INK, 24) + line('M42 60Q53 44 64 60M96 60Q107 44 118 60', WHITE, 8) + line('M66 76Q80 86 94 76', RED, 6)) +
        box(110, 180, 0, 340, 70, 112, red) + box(100, 170, 112, 360, 90, 14, white) + face(110, 250, 112, rect(122, 36, 96, 46, WHITE, 8) + line('M142 59H198', RED, 8)) +
        cylinder(410, 215, 126, 26, 6, INK3, INK) + (() => { const [cx, cy] = pt(410, 215, 132); return `<path fill="${G3}" d="M${cx - 26} ${cy}A26 26 0 0 1 ${cx + 26} ${cy}A26 12 0 0 1 ${cx - 26} ${cy}Z"/>`; })() + ball(410, 215, 162, 6, RED),

    government: () => {
        const column = (x) => cylinder(x, 200, 32, 13, 128, WHITE, G2);
        return shadow(30, 40, 330, 200) + box(30, 40, 0, 330, 200, 16, grey) + box(46, 56, 16, 298, 168, 16, white) + box(74, 80, 32, 242, 90, 128, [G3, '#9CA3AF', '#6B7280']) +
            face(74, 170, 160, rect(92, 34, 58, 94, INK2, 3)) + [76, 154, 236, 314].map(column).join('') + box(50, 60, 160, 290, 160, 22, white) +
            poly([[50, 60, 182], [195, 60, 262], [195, 220, 262], [50, 220, 182]], LIGHT) + poly([[340, 60, 182], [195, 60, 262], [195, 220, 262], [340, 220, 182]], DARK) + poly([[50, 220, 182], [340, 220, 182], [195, 220, 262]], RED) +
            face(195, 220, 222, `<circle cx="0" cy="6" r="14" fill="${WHITE}"/>`) +
            shadow(395, 175, 112, 18) + box(395, 175, 0, 112, 18, 214, ink) + face(395, 193, 214, rect(9, 11, 94, 192, WHITE, 6) + `<path fill="${RED}" d="M56 116C32 86 26 76 26 62A30 30 0 0 1 86 62C86 76 80 86 56 116Z"/><circle cx="56" cy="62" r="11" fill="${WHITE}"/>` + line('M28 146H84M28 168H66', G2, 9));
    },
};

const out = new URL('../public/assets/products/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const [name, draw] of Object.entries(scenes)) {
    const platform = box(-30, -30, -40, 580, 360, 18, grey) + box(0, 0, -22, 520, 300, 22, white);
    writeFileSync(new URL(`${name}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750"><rect width="1200" height="750" fill="${PALE}"/><g transform="translate(96 -68) scale(.84)">${platform}${draw()}</g></svg>\n`);
}
