import { useState } from 'react';
import { buildKit, composeLogo, layouts, renderPng, saveBlob, toDataUri } from '../utils/logoKit';
import './LogoKit.css';

const uri = (variant, layout, theme) => toDataUri(composeLogo(variant, layout, theme).svg);

const LogoKit = ({ variant }) => {
    const [layout, setLayout] = useState('horizontal');
    const [theme, setTheme] = useState('color');
    const [size, setSize] = useState(960);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const { sizes, themes } = layouts[layout];
    const filename = `fai-${variant.id}-${layout}-${theme}`;
    const icon = uri(variant, 'icon', 'color');

    const changeLayout = (next) => {
        setLayout(next);
        setTheme(Object.keys(layouts[next].themes)[0]);
        setSize(next === 'horizontal' ? 960 : 512);
    };

    const run = async (task) => {
        setBusy(true);
        setError('');
        try {
            await task();
        } catch (err) {
            console.error(err);
            setError('Không tạo được file. Hãy thử lại hoặc chọn cỡ nhỏ hơn.');
        } finally {
            setBusy(false);
        }
    };

    const downloadSvg = () =>
        run(async () => saveBlob(new Blob([composeLogo(variant, layout, theme).svg], { type: 'image/svg+xml' }), `${filename}.svg`));
    const downloadPng = () =>
        run(async () => saveBlob(await renderPng(composeLogo(variant, layout, theme), size), `${filename}-${size}.png`));
    const downloadKit = () => run(async () => saveBlob(await buildKit(variant), `fai-${variant.id}.zip`));

    return (
        <article className="kit" aria-labelledby={`${variant.id}-name`}>
            <h3 id={`${variant.id}-name`}>{variant.name}</h3>
            <p>{variant.idea}</p>

            <div className="kit-board">
                <div className="kit-cell kit-main">
                    <img src={uri(variant, 'horizontal', 'color')} alt={`Logo ngang ${variant.name}`} />
                </div>
                <div className="kit-cell kit-dark">
                    <img src={uri(variant, 'horizontal', 'dark')} alt={`Logo ngang ${variant.name} trên nền tối`} />
                </div>
                <div className="kit-cell">
                    <img src={uri(variant, 'horizontal', 'black')} alt={`Logo đen ${variant.name}`} />
                </div>
                <div className="kit-cell kit-apps">
                    {Object.keys(layouts.app.themes).map((id) => (
                        <img key={id} src={uri(variant, 'app', id)} alt={`App icon ${variant.name}, ${layouts.app.themes[id].label}`} />
                    ))}
                </div>
                <div className="kit-cell kit-sizes">
                    {[64, 48, 32, 16].map((px) => (
                        <figure key={px}>
                            <img src={icon} width={px} height={px} alt={`Icon ${variant.name} cỡ ${px}px`} />
                            <figcaption>{px}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <div className="kit-controls">
                <label>
                    Kiểu
                    <select value={layout} onChange={(e) => changeLayout(e.target.value)}>
                        {Object.entries(layouts).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
                    </select>
                </label>
                <label>
                    Màu
                    <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                        {Object.entries(themes).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
                    </select>
                </label>
                <label>
                    Chiều rộng PNG
                    <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
                        {sizes.map((px) => <option key={px} value={px}>{px} px</option>)}
                    </select>
                </label>
                <button type="button" onClick={downloadPng} disabled={busy}>Tải PNG</button>
                <button type="button" onClick={downloadSvg} disabled={busy}>Tải SVG</button>
                <button type="button" className="kit-all" onClick={downloadKit} disabled={busy}>
                    {busy ? 'Đang tạo file…' : 'Tải trọn bộ (ZIP)'}
                </button>
            </div>
            {error && <p role="alert" className="kit-error">{error}</p>}
        </article>
    );
};

export default LogoKit;
