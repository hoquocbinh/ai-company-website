import { useState } from 'react';
import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { Bar, Foot, Reach } from '../shared/Parts';
import { shader, useCanvas } from '../shared/useCanvas';
import { useContent } from '../shared/useContent';
import './Obelisk.css';

// A black glass slab on a wet floor, lit red from behind and white from the front.
const SLAB = `
precision highp float;
uniform vec2 uSize; uniform float uTime; uniform vec2 uMouse;
const vec3 H = vec3(1.12, 2.3, 0.3);
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 env(vec3 d){
    float up = d.y;
    float back = max(dot(d, normalize(vec3(0.0, 0.16, 1.0))), 0.0);
    vec3 c = vec3(0.004, 0.004, 0.005);
    c += vec3(1.0, 0.026, 0.014) * (pow(back, 26.0) * 0.62 + pow(back, 7.0) * 0.07);
    c += vec3(1.0, 0.2, 0.12) * pow(back, 160.0) * 0.5;
    float az = atan(d.x, -d.z);
    float strip = exp(-pow((abs(az) - 1.15) / 0.2, 2.0)) + 0.22 * exp(-pow((abs(az) - 0.6) / 0.5, 2.0));
    c += vec3(0.92, 0.94, 1.0) * strip * smoothstep(-0.2, 0.5, up) * 1.5;
    return c;
}
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
float slab(vec3 ro, vec3 rd, float a, out vec3 n){
    ro.y -= H.y; ro.xz = rot(a) * ro.xz; rd.xz = rot(a) * rd.xz;
    vec3 m = 1.0 / rd, k = abs(m) * H, t1 = -m * ro - k, t2 = -m * ro + k;
    float tn = max(max(t1.x, t1.y), t1.z), tf = min(min(t2.x, t2.y), t2.z);
    if (tn > tf || tn < 0.0) return -1.0;
    n = -sign(rd) * step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz);
    vec3 q = ro + rd * tn;
    vec3 e = smoothstep(H - 0.035, H, abs(q)) * sign(q);
    n = normalize(n + e * 0.6);
    n.xz = rot(-a) * n.xz;
    return tn;
}
vec3 glass(vec3 rd, vec3 n, float y){
    vec3 r = reflect(rd, n);
    float f = 0.16 + 0.84 * pow(1.0 - max(dot(-rd, n), 0.0), 4.0);
    float rise = smoothstep(-0.4, 4.8, y);
    vec3 c = env(r) * f + vec3(0.002);
    c += vec3(0.62, 0.66, 0.74) * pow(max(dot(n, normalize(vec3(-0.9, 0.2, -0.45))), 0.0), 3.0) * rise * rise * 0.5;
    c += vec3(0.5, 0.54, 0.62) * pow(max(dot(n, normalize(vec3(0.8, 0.1, -0.6))), 0.0), 4.0) * pow(rise, 3.0) * 0.13;
    return c;
}
void main(){
    vec2 uv = (gl_FragCoord.xy * 2.0 - uSize) / uSize.y;
    float wide = step(1.0, uSize.x / uSize.y);
    uv.x -= mix(0.0, uSize.x / uSize.y * 0.46, wide);
    uv.y -= mix(0.34, 0.06, wide);
    float zoom = mix(1.35, 1.75, wide);
    float a = 0.62 + 0.2 * sin(uTime * 0.22) + uMouse.x * 0.35;
    vec3 ro = vec3(0.0, 1.5, -7.6), rd = normalize(vec3(uv.x, uv.y + 0.08, zoom));
    vec3 n, c = env(rd);
    float t = slab(ro, rd, a, n);
    if (t > 0.0) c = glass(rd, n, ro.y + rd.y * t);
    else if (rd.y < -0.002) {
        float d = -ro.y / rd.y;
        vec3 p = ro + rd * d;
        float j = hash(gl_FragCoord.xy) - 0.5, k = hash(gl_FragCoord.yx + 7.0) - 0.5;
        vec3 r = reflect(rd, normalize(vec3(j * 0.05, 1.0, k * 0.05)));
        vec3 m; float s = slab(p, r, a, m);
        vec3 refl = s > 0.0 ? glass(r, m, p.y + r.y * s) : env(r);
        float f = 0.12 + 0.88 * pow(1.0 + rd.y, 5.0);
        c = mix(vec3(0.002) + refl * f, c, smoothstep(12.0, 50.0, d));
    }
    c = c / (1.0 + c * 0.35);
    c = pow(c, vec3(0.4545)) + (hash(gl_FragCoord.xy + 3.0) - 0.5) / 90.0;
    vec2 v = gl_FragCoord.xy / uSize;
    c = mix(vec3(0.0314, 0.0314, 0.0392), c, smoothstep(0.0, 0.16, v.y));
    gl_FragColor = vec4(c, 1.0);
}`;
const drawSlab = (canvas) => shader(canvas, SLAB);

const Obelisk = () => {
    const { t, products, own, steps, team } = useContent();
    const canvas = useCanvas(drawSlab);
    const [open, setOpen] = useState('insurance');

    return (
        <div className="mv m1" id="top">
            <Bar on="dark" />
            <main>
                <div className="m1-hero">
                    <canvas ref={canvas} aria-hidden="true" />
                    <h1>{t('v2.title')}</h1>
                    <div>
                        <p>{t('v2.intro')}</p>
                        <a href="#contact" className="mv-button">{t('v2.cta')} <Arrow /></a>
                    </div>
                </div>

                <section id="products" className="m1-products">
                    <h2>{t('v2.pick')}</h2>
                    <ul>
                        {products.map(({ id, title, desc, job }) => (
                            <li key={id} className={id === open ? 'is-open' : ''}>
                                <button type="button" aria-expanded={id === open} aria-controls={`m1-${id}`} onClick={() => setOpen(id)}>
                                    <span>{job}</span>
                                </button>
                                <div id={`m1-${id}`} hidden={id !== open}>
                                    <h3>{title}</h3>
                                    <p>{desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="data" className="m1-data">
                    <h2>{t('v2.own.title')}</h2>
                    <ul>
                        {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ul>
                </section>

                <section className="m1-steps">
                    <h2>{t('v2.steps.title')}</h2>
                    <ol>
                        {steps.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ol>
                </section>

                <section id="team" className="m1-team">
                    <h2>{t('v2.teamTitle')}</h2>
                    <ul>
                        {team.map(({ id, name, image, role, bio }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{name}</h3><p>{role}</p><p>{bio}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="contact" className="m1-contact">
                    <div><h2>{t('v2.contact.title')}</h2><p>{t('v2.contact.intro')}</p><Reach /></div>
                    <Form />
                </section>
            </main>
            <Foot />
        </div>
    );
};

export default Obelisk;
