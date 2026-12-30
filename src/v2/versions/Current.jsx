import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import logo from '../../assets/brand/logo.svg';
import logoOnDark from '../../assets/brand/logo-on-dark.svg';
import photo from '../../assets/images/home/home-about.jpg';
import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { Languages, Reach } from '../shared/Parts';
import { useContent } from '../shared/useContent';
import './Current.css';

const BASE = '/v2/6';

const Team = ({ team, bio = false }) => (
    <ul className="m6-team">
        {team.map((person) => (
            <li key={person.id}>
                <img src={person.image} alt="" loading="lazy" />
                <h3>{person.name}</h3>
                <p className="m6-role">{person.role}</p>
                {bio && <p>{person.bio}</p>}
            </li>
        ))}
    </ul>
);

const Home = ({ content: { t, products, own, steps, team } }) => (
    <>
        <div className="m6-hero">
            <div>
                <h1>{t('hero.title')}</h1>
                <p>{t('v2.intro')}</p>
                <Link to={`${BASE}/contact`} className="mv-button">{t('v2.cta')} <Arrow /></Link>
            </div>
            <img src={photo} alt="" />
        </div>

        <section className="m6-wrap m6-section">
            <div className="m6-head">
                <h2>{t('v2.six.products')}</h2>
                <Link to={`${BASE}/products`} className="m6-link">{t('v2.six.allProducts')}</Link>
            </div>
            <ul className="m6-jobs">
                {products.map(({ id, title, job, image }) => (
                    <li key={id}>
                        <Link to={`${BASE}/products#${id}`}>
                            <img src={image} alt="" loading="lazy" />
                            <h3>{title}</h3>
                            <p>{job}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>

        <section className="m6-pink">
            <div className="m6-wrap m6-split">
                <div>
                    <h2>{t('v2.own.title')}</h2>
                    <p>{t('v2.own.intro')}</p>
                </div>
                <ul className="m6-rows">
                    {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                </ul>
            </div>
        </section>

        <section className="m6-wrap m6-section m6-split">
            <div className="m6-stay">
                <h2>{t('v2.six.services')}</h2>
                <p>{t('home.services.subtitle')}</p>
            </div>
            <ul className="m6-rows">
                {[1, 2, 3, 4].map((id) => (
                    <li key={id}>
                        <h3>{t(`data.services.${id}.title`)}</h3>
                        <p>{t(`data.services.${id}.desc`)}</p>
                    </li>
                ))}
            </ul>
        </section>

        <section className="m6-wrap m6-section">
            <h2>{t('v2.steps.title')}</h2>
            <ol className="m6-steps">
                {steps.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
            </ol>
        </section>

        <section className="m6-wrap m6-section">
            <div className="m6-head">
                <h2>{t('v2.teamTitle')}</h2>
                <Link to={`${BASE}/about`} className="m6-link">{t('v2.six.teamMore')}</Link>
            </div>
            <Team team={team} />
        </section>
    </>
);

const Products = ({ content: { t, products } }) => {
    const { hash } = useLocation();

    // The page may load after the app-level hash scroll has already run.
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash]);

    return (
        <div className="m6-wrap m6-page">
            <h1>{t('v2.nav.products')}</h1>
            <p className="m6-lead">{t('v2.six.productsIntro')}</p>
            <ul className="m6-products">
                {products.map(({ id, title, desc, tags, benefit, image }) => (
                    <li key={id} id={id}>
                        <img src={image} alt="" />
                        <div>
                            <h2>{title}</h2>
                            <p>{desc}</p>
                            <p className="m6-tags">{tags.join(', ')}</p>
                            {benefit && <p><strong>{t('v2.six.goodFor')}:</strong> {benefit}</p>}
                            <Link to={`${BASE}/contact?product=${id}`} className="m6-link">{t('v2.six.ask')}</Link>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const About = ({ content: { t, team } }) => (
    <>
        <div className="m6-wrap m6-page">
            <h1>{t('about.heroTitle').replace(/<\/?1>/g, '')}</h1>
            <p className="m6-lead">{t('about.storyText1')}</p>
            <Team team={team} bio />
        </div>
        <section className="m6-pink">
            <ul className="m6-wrap m6-three">
                {['mission', 'vision', 'values'].map((key) => (
                    <li key={key}><h2>{t(`about.${key}`)}</h2><p>{t(`about.${key}Desc`)}</p></li>
                ))}
            </ul>
        </section>
    </>
);

const Contact = ({ content: { t, products } }) => {
    const [params] = useSearchParams();
    const asked = products.find(({ id }) => id === params.get('product'));
    return (
        <div className="m6-wrap m6-page m6-contact">
            <div>
                <h1>{t('v2.contact.title')}</h1>
                <p className="m6-lead">{t('v2.contact.intro')}</p>
                <Reach />
            </div>
            <Form subject={asked && t('v2.six.subject', { product: asked.title })} />
        </div>
    );
};

const Current = () => {
    const content = useContent();
    const { t } = content;
    const { pathname } = useLocation();
    // The menu belongs to the page it was opened on, so navigating closes it.
    const [menuPath, setMenuPath] = useState(null);
    const open = menuPath === pathname;
    const onContact = pathname.endsWith('/contact');
    const links = [['', 'v2.six.home'], ['/products', 'v2.nav.products'], ['/about', 'v2.six.about']];

    return (
        <div className="mv m6">
            <header className="m6-bar">
                <div className="m6-wrap">
                    <Link to={BASE}><img src={logo} alt="fAI" /></Link>
                    <button type="button" className="m6-menu" aria-expanded={open} aria-controls="m6-nav" onClick={() => setMenuPath(open ? null : pathname)}>
                        {t(open ? 'v2.six.close' : 'v2.six.menu')}
                    </button>
                    <nav id="m6-nav" className={open ? 'is-open' : ''}>
                        {links.map(([path, key]) => <NavLink key={key} to={BASE + path} end>{t(key)}</NavLink>)}
                        <Languages />
                        <Link to={`${BASE}/contact`} className="mv-button">{t('v2.six.contact')}</Link>
                    </nav>
                </div>
            </header>

            <main>
                <Routes>
                    <Route index element={<Home content={content} />} />
                    <Route path="products" element={<Products content={content} />} />
                    <Route path="about" element={<About content={content} />} />
                    <Route path="contact" element={<Contact content={content} />} />
                    <Route path="*" element={<Navigate to={BASE} replace />} />
                </Routes>
            </main>

            <footer className="m6-foot">
                {!onContact && (
                    <div className="m6-wrap m6-call">
                        <div><h2>{t('home.cta.title')}</h2><p>{t('home.cta.desc')}</p></div>
                        <Link to={`${BASE}/contact`} className="mv-button">{t('v2.six.contact')} <Arrow /></Link>
                    </div>
                )}
                <div className="m6-wrap m6-end">
                    <img src={logoOnDark} alt="fAI" />
                    {!onContact && <Reach />}
                    <nav aria-label="Footer">
                        {links.map(([path, key]) => <Link key={key} to={BASE + path}>{t(key)}</Link>)}
                        <Link to="/">{t('v2.current')}</Link>
                    </nav>
                    <small>{t('footer.rights', { year: new Date().getFullYear() })}</small>
                </div>
            </footer>
        </div>
    );
};

export default Current;
