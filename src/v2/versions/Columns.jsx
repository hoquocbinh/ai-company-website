import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { Bar, Foot, Reach } from '../shared/Parts';
import { useCanvas } from '../shared/useCanvas';
import { useContent } from '../shared/useContent';
import './Columns.css';

const COUNT = 26;
const RED = [13, 14];

// Square columns in isometric view, drawn back to front.
const drawColumns = (canvas) => {
    const ctx = canvas.getContext('2d');
    const face = (points, fill) => {
        ctx.beginPath();
        points.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
    };
    const shade = (top, bottom, from, to) => {
        const fill = ctx.createLinearGradient(0, top, 0, bottom);
        fill.addColorStop(0, from);
        fill.addColorStop(1, to);
        return fill;
    };

    return (time, pointer) => {
        const { width, height } = canvas;
        const wide = width > height;
        const w = wide ? Math.max(width / 21, height / 13) : width / 9;
        const left = width * (wide ? 0.7 : 0.55);
        const top = wide ? height * 0.62 - COUNT * w * 0.5 : height * 0.9 - COUNT * w * 0.5;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < COUNT; i++) {
            for (let j = 0; j < COUNT; j++) {
                const red = i === RED[0] && j === RED[1];
                const x = left + (i - j) * w;
                const y = top + (i + j) * w * 0.5;
                if (x < -w || x > width + w || y > height + w * 9) continue;
                const away = Math.hypot(i - RED[0], j - RED[1]);
                const wave = Math.sin(i * 0.55 + time * 0.55) + Math.cos(j * 0.48 - time * 0.42) + Math.sin((i + j) * 0.31 + time * 0.3);
                const near = Math.exp(-(((x / width) * 2 - 1 - pointer.x) ** 2 + ((y / height) * 2 - 1 - pointer.y) ** 2) * 7);
                const h = red ? w * 5.4 : w * (1.6 + wave * 0.95 + near * 1.4 - 2.2 * Math.exp(-away * 0.45));
                const s = w * 0.965;
                const roof = y - h;
                const base = y + w * 4;
                face([[x - s, roof], [x, roof + s / 2], [x, base], [x - s, base]], red ? shade(roof, roof + w * 8, '#E02B2B', '#A81515') : shade(roof, roof + w * 3.6, '#DDE0E6', '#A3A9B6'));
                face([[x + s, roof], [x, roof + s / 2], [x, base], [x + s, base]], red ? shade(roof, roof + w * 8, '#A31515', '#6E0D0D') : shade(roof, roof + w * 3.6, '#B2B8C3', '#6F7787'));
                face([[x, roof - s / 2], [x + s, roof], [x, roof + s / 2], [x - s, roof]], red ? '#F4483F' : `hsl(220 14% ${Math.min(100, 91 + (h / w) * 2.6)}%)`);
            }
        }
    };
};

const Columns = () => {
    const { t, products, own, steps, team } = useContent();
    const canvas = useCanvas(drawColumns);

    return (
        <div className="mv m5" id="top">
            <Bar />
            <main>
                <div className="m5-hero">
                    <canvas ref={canvas} aria-hidden="true" />
                    <h1>{t('v2.title')}</h1>
                    <p>{t('v2.intro')}</p>
                    <a href="#contact" className="mv-button">{t('v2.cta')} <Arrow /></a>
                </div>

                <section id="products" className="m5-products">
                    <h2>{t('v2.nav.products')}</h2>
                    <ul>
                        {products.map(({ id, title, desc, image }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{title}</h3><p>{desc}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="data" className="m5-data">
                    <h2>{t('v2.own.title')}</h2>
                    <ul>
                        {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ul>
                </section>

                <section className="m5-steps">
                    <h2>{t('v2.steps.title')}</h2>
                    <ol>
                        {steps.map(({ name, desc }) => <li key={name}><div><h3>{name}</h3><p>{desc}</p></div></li>)}
                    </ol>
                </section>

                <section id="team" className="m5-team">
                    <h2>{t('v2.teamTitle')}</h2>
                    <ul>
                        {team.map(({ id, name, image, role, bio }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{name}</h3><p>{role}</p><p>{bio}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="contact" className="m5-contact">
                    <div><h2>{t('v2.contact.title')}</h2><p>{t('v2.contact.intro')}</p><Reach /></div>
                    <Form />
                </section>
            </main>
            <Foot on="light" />
        </div>
    );
};

export default Columns;
