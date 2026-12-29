import { Container } from 'react-bootstrap';
import LogoKit from '../components/LogoKit';
import { logoFamilies } from '../data/logoFamilies';
import { logoGroups } from '../data/logosData';
import './Logos.css';

// Unlisted page: reachable only by typing /logos. Do not link to it.
const Logos = () => (
    <div className="logos-page" lang="vi">
        <meta name="robots" content="noindex, nofollow" />
        <Container>
            <h1>Các mẫu logo fAI</h1>
            <p className="logos-intro">
                Chữ f là futurist. Hai dòng đang được chọn nằm ở đầu trang, 15 mẫu ban đầu nằm ở cuối.
            </p>

            {logoFamilies.map((family) => (
                <section key={family.id} aria-labelledby={`family-${family.id}`}>
                    <h2 id={`family-${family.id}`}>{family.name}</h2>
                    <p>{family.intro}</p>
                    {family.variants.map((variant) => <LogoKit key={variant.id} variant={variant} />)}
                </section>
            ))}

            {logoGroups.map((group) => (
                <section key={group.id} aria-labelledby={`logos-${group.id}`}>
                    <h2 id={`logos-${group.id}`}>Mẫu ban đầu: {group.name}</h2>
                    <ul className="logos-grid">
                        {group.logos.map((logo) => (
                            <li key={logo.id} className="logo-item">
                                <div className="logo-stage">
                                    <img src={logo.src} alt={`Logo fAI, mẫu ${logo.name}`} />
                                </div>
                                <div className="logo-info">
                                    <div>
                                        <h3>{logo.name}</h3>
                                        <code>{logo.id}</code>
                                    </div>
                                    <img className="logo-small" src={logo.src} alt="" />
                                </div>
                                <p>{logo.idea}</p>
                                <a href={logo.src} download={`fai-${logo.id}.svg`} aria-label={`Tải SVG mẫu ${logo.name}`}>
                                    Tải SVG
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </Container>
    </div>
);

export default Logos;
