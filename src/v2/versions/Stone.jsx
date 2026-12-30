import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { MARK } from '../shared/mark';
import { Bar, Foot, Reach } from '../shared/Parts';
import { shader, useCanvas } from '../shared/useCanvas';
import { useContent } from '../shared/useContent';
import './Stone.css';

// Stone surface with the mark cut into it. The height map gives normals and cast shadows.
const STONE = `
precision highp float;
uniform vec2 uSize; uniform float uTime; uniform vec2 uMouse; uniform sampler2D uMap;
float hash(vec2 p){ vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1; a *= 0.5; } return v; }
vec2 mid; float scale;
float height(vec2 p){
    vec2 q = (p - mid) / scale + 0.5;
    float inside = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
    return -0.075 * scale * texture2D(uMap, clamp(q, 0.0, 1.0)).r * inside;
}
void main(){
    vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uSize.y;
    float ratio = uSize.x / uSize.y;
    if (ratio > 1.0) { mid = vec2(ratio * 0.735, 0.51); scale = min(1.02, ratio * 0.62); }
    else { mid = vec2(ratio * 0.5, 0.28); scale = min(ratio * 0.9, 0.42); }
    float e = 1.5 / uSize.y, h = height(p);
    float grain = fbm(p * 150.0) * 0.0005;
    vec2 g = vec2(height(p + vec2(e, 0.0)) - height(p - vec2(e, 0.0)), height(p + vec2(0.0, e)) - height(p - vec2(0.0, e))) / (2.0 * e);
    g += vec2(fbm((p + vec2(e, 0.0)) * 150.0) * 0.0005 - grain, fbm((p + vec2(0.0, e)) * 150.0) * 0.0005 - grain) / e;
    vec3 n = normalize(vec3(-g, 1.0));
    float a = -2.35 + 0.18 * sin(uTime * 0.25) + uMouse.x * 0.9;
    vec3 l = normalize(vec3(cos(a), sin(a), 0.62 - uMouse.y * 0.16));
    float lit = 1.0;
    for (int i = 1; i <= 40; i++) {
        float d = float(i) / 40.0 * 0.13 * scale;
        float over = height(p + l.xy * d) - (h + l.z * d);
        lit = min(lit, 1.0 - smoothstep(-0.002, 0.012, over));
    }
    float light = 0.44 + 1.08 * max(dot(n, l), 0.0) * mix(0.25, 1.0, lit);
    float tone = 0.84 + 0.09 * (fbm(p * 3.0) - 0.5) + 0.07 * (fbm(p * 90.0) - 0.5);
    vec3 c = vec3(0.985, 0.99, 1.0) * tone * min(light, 1.2);
    gl_FragColor = vec4(c, 1.0);
}`;

const heightMap = () => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.scale(size / 190, size / 190);
    ctx.translate(-21.5, -22.5);
    ctx.fill(new Path2D(MARK));
    const pixels = ctx.getImageData(0, 0, size, size).data;
    let map = new Float32Array(size * size).map((_, i) => pixels[i * 4 + 3]);
    // Box blur in both directions, twice, turns the hard edge into a bevel.
    for (const step of [1, size, 1, size]) {
        const next = new Float32Array(map.length);
        for (let i = 0; i < map.length; i++) {
            let sum = 0;
            for (let k = -2; k <= 2; k++) sum += map[i + k * step] || 0;
            next[i] = sum / 5;
        }
        map = next;
    }
    return { size, data: Uint8Array.from(map) };
};
const drawStone = (canvas) => shader(canvas, STONE, heightMap());

const Stone = () => {
    const { t, products, own, steps, team } = useContent();
    const canvas = useCanvas(drawStone);

    return (
        <div className="mv m2" id="top">
            <Bar />
            <main>
                <div className="m2-hero">
                    <canvas ref={canvas} aria-hidden="true" />
                    <h1>{t('v2.title')}</h1>
                    <p>{t('v2.intro')}</p>
                    <a href="#contact" className="mv-button">{t('v2.cta')} <Arrow /></a>
                </div>

                <section id="products" className="m2-products">
                    <h2>{t('v2.nav.products')}</h2>
                    <ul>
                        {products.map(({ id, title, desc, image }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{title}</h3><p>{desc}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="data" className="m2-data">
                    <div><h2>{t('v2.own.title')}</h2><p>{t('v2.own.intro')}</p></div>
                    <ul>
                        {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ul>
                </section>

                <section className="m2-steps">
                    <h2>{t('v2.steps.title')}</h2>
                    <ol>
                        {steps.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ol>
                </section>

                <section id="team" className="m2-team">
                    <h2>{t('v2.teamTitle')}</h2>
                    <ul>
                        {team.map(({ id, name, image, role, bio }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{name}</h3><p>{role}</p><p>{bio}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="contact" className="m2-contact">
                    <div><h2>{t('v2.contact.title')}</h2><p>{t('v2.contact.intro')}</p><Reach /></div>
                    <Form />
                </section>
            </main>
            <Foot on="light" />
        </div>
    );
};

export default Stone;
