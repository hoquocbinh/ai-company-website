// Generates the 5 fal.ai logo concepts into src/assets/logos (about $0.40 per full run).
// Usage: FAL_KEY=... node scripts/generate-fal-logos.mjs [1 3 ...]
import { writeFile } from 'node:fs/promises';

const MODEL = 'fal-ai/recraft/v4/text-to-vector';
const key = process.env.FAL_KEY;
if (!key) {
    console.error('FAL_KEY is not set.');
    process.exit(1);
}

const base =
    'Professional flat vector logo, centred with generous margin on a plain white background. ' +
    'Brand name spelled exactly "fAI": lowercase f, capital A, capital I. The f stands for futurist; ' +
    'the company builds AI solutions for enterprises. Simple geometric shapes, legible at small size, ' +
    'solid red #DC2626 and near-black #111827 only. No other text, no mockup, no gradient, no shadow. Concept: ';

const concepts = [
    'a symbol of the letter f folded from one flat ribbon rising upward like growth, with the wordmark "fAI" to its right.',
    'a lowercase f inside a bold open circle like a lens looking ahead, with the wordmark "fAI" to its right.',
    'a lowercase f assembled from a few square building blocks, one block red, with the wordmark "fAI" to its right.',
    'a pure wordmark "fAI" drawn as one continuous even-weight line connecting all three letters.',
    'a minimal shield with a lowercase f cut out in negative space, with the wordmark "fAI" to its right.',
];

const picked = process.argv.slice(2).map(Number);
const wanted = picked.length ? picked : concepts.map((_, i) => i + 1);

async function generate(n) {
    const response = await fetch(`https://fal.run/${MODEL}`, {
        method: 'POST',
        headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            prompt: base + concepts[n - 1],
            image_size: { width: 1536, height: 768 },
            colors: [{ r: 220, g: 38, b: 38 }, { r: 17, g: 24, b: 39 }],
            background_color: { r: 255, g: 255, b: 255 },
        }),
    });
    if (!response.ok) throw new Error(`fal-${n}: HTTP ${response.status} ${await response.text()}`);

    const { images } = await response.json();
    const image = await fetch(images[0].url);
    if (!image.ok) throw new Error(`fal-${n}: download failed, HTTP ${image.status}`);
    const svg = await image.text();
    if (!svg.includes('<svg')) throw new Error(`fal-${n}: result is not an SVG`);

    await writeFile(new URL(`../src/assets/logos/fal-${n}.svg`, import.meta.url), svg);
    console.log(`Saved fal-${n}.svg`);
}

const results = await Promise.allSettled(wanted.map(generate));
for (const result of results) {
    if (result.status === 'rejected') {
        console.error(result.reason.message);
        process.exitCode = 1;
    }
}
