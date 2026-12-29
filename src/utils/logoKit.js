const RED = '#DC2626';
const INK = '#111827';
const WHITE = '#FFFFFF';

const ICON_SIZES = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024];
const LOGO_SIZES = [240, 480, 960, 1920, 4096];

const logoThemes = {
    color: { label: 'Màu, nền sáng', a: RED, k: INK },
    dark: { label: 'Màu, nền tối', a: RED, k: WHITE, onDark: true },
    black: { label: 'Đen', a: INK, k: INK },
    white: { label: 'Trắng', a: WHITE, k: WHITE, onDark: true },
};

const appThemes = {
    red: { label: 'Nền đỏ', a: WHITE, k: WHITE, bg: RED },
    dark: { label: 'Nền tối', a: RED, k: WHITE, bg: INK },
    light: { label: 'Nền trắng', a: RED, k: INK, bg: WHITE },
};

export const layouts = {
    horizontal: { label: 'Logo', sizes: LOGO_SIZES, themes: logoThemes },
    icon: { label: 'Icon', sizes: ICON_SIZES, themes: logoThemes },
    app: { label: 'App icon', sizes: ICON_SIZES, themes: appThemes },
};

const round = (n) => Math.round(n * 1000) / 1000;

const place = ({ box, art }, x, y, scale) =>
    `<g transform="translate(${round(x - box[0] * scale)} ${round(y - box[1] * scale)}) scale(${round(scale)})">${art}</g>`;

// Returns { svg, width, height } for one variant, layout and theme.
export function composeLogo(variant, layout, themeId) {
    const { symbol, word } = variant;
    const theme = layouts[layout].themes[themeId];
    let width;
    let height;
    let body;

    if (layout === 'icon' || layout === 'app') {
        width = height = 512;
        const area = layout === 'app' ? 320 : 480;
        const scale = area / Math.max(symbol.box[2], symbol.box[3]);
        body = place(symbol, (512 - symbol.box[2] * scale) / 2, (512 - symbol.box[3] * scale) / 2, scale);
        if (layout === 'app') body = `<rect width="512" height="512" rx="112" fill="${theme.bg}"/>${body}`;
    } else {
        const pad = 20;
        const scale = 120 / word.box[3];
        height = 160;
        width = word.box[2] * scale + pad * 2;
        body = place(word, pad, pad, scale);
    }

    width = round(width);
    const colored = body.replaceAll('{a}', theme.a).replaceAll('{k}', theme.k);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><title>fAI</title>${colored}</svg>`;
    return { svg, width, height };
}

export const toDataUri = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

// Rasterises at the requested pixel width, keeping the aspect ratio.
export async function renderPng({ svg, width, height }, pixelWidth) {
    const pixelHeight = Math.round((pixelWidth * height) / width);
    const sized = svg.replace(/width="[\d.]+" height="[\d.]+"/, `width="${pixelWidth}" height="${pixelHeight}"`);
    const image = new Image();
    image.src = toDataUri(sized);
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    canvas.getContext('2d').drawImage(image, 0, 0, pixelWidth, pixelHeight);
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('PNG export failed'))), 'image/png');
    });
}

export function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// Every layout, theme and size of one variant in a single zip.
export async function buildKit(variant) {
    const { zipSync, strToU8 } = await import('fflate');
    const entries = {};
    for (const [layout, { sizes, themes }] of Object.entries(layouts)) {
        for (const theme of Object.keys(themes)) {
            const logo = composeLogo(variant, layout, theme);
            const base = `${layout}/fai-${variant.id}-${layout}-${theme}`;
            entries[`${base}.svg`] = strToU8(logo.svg);
            for (const size of sizes) {
                const png = await renderPng(logo, size);
                entries[`${base}-${size}.png`] = new Uint8Array(await png.arrayBuffer());
            }
        }
    }
    return new Blob([zipSync(entries, { level: 0 })], { type: 'application/zip' });
}
