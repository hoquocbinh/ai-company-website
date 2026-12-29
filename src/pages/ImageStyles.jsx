import { Container } from 'react-bootstrap';
import './Logos.css';

const files = import.meta.glob('../assets/image-samples/*.{svg,webp}', { eager: true, query: '?url', import: 'default' });

const styles = [
    { id: 'a', name: 'Style A: Phẳng', desc: 'Mảng màu đơn giản, không viền, không đổ bóng.' },
    { id: 'b', name: 'Style B: Khối isometric', desc: 'Vật thể có chiều sâu, đứng trên bệ.' },
];
const makers = [
    { id: 'claude', name: 'Claude' },
    { id: 'codex', name: 'Codex' },
    { id: 'fal', name: 'fal.ai' },
];

const findImage = (maker, style) =>
    files[`../assets/image-samples/${maker}-${style}.svg`] ?? files[`../assets/image-samples/${maker}-${style}.webp`];

// Unlisted page: reachable only by typing /image-styles. Do not link to it.
const ImageStyles = () => (
    <div className="logos-page" lang="vi">
        <meta name="robots" content="noindex, nofollow" />
        <Container>
            <h1>Chọn style hình sản phẩm</h1>
            <p className="logos-intro">Cùng một chủ đề, thẩm định hồ sơ bảo hiểm, vẽ theo hai style bởi ba AI.</p>
            {styles.map((style) => (
                <section key={style.id} aria-labelledby={`style-${style.id}`}>
                    <h2 id={`style-${style.id}`}>{style.name}</h2>
                    <p>{style.desc}</p>
                    <ul className="logos-grid">
                        {makers.filter((maker) => findImage(maker.id, style.id)).map((maker) => (
                            <li key={maker.id}>
                                <div className="logo-stage sample-stage">
                                    <img src={findImage(maker.id, style.id)} alt={`${style.name}, ${maker.name} vẽ`} />
                                </div>
                                <div className="logo-info">
                                    <h3>{maker.name}</h3>
                                    <code>{maker.id}-{style.id}</code>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </Container>
    </div>
);

export default ImageStyles;
