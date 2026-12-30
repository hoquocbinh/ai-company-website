import { Suspense, lazy, useEffect } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import en from './locales/en.json';
import vn from './locales/vn.json';
import { Languages } from './shared/Parts';
import './shared/shared.css';
import preview1 from './previews/1.jpg';
import preview2 from './previews/2.jpg';
import preview3 from './previews/3.jpg';
import preview4 from './previews/4.jpg';
import preview5 from './previews/5.jpg';
import preview6 from './previews/6.jpg';

i18n.addResourceBundle('en', 'translation', en, true);
i18n.addResourceBundle('vn', 'translation', vn, true);

const previews = [preview1, preview2, preview3, preview4, preview5, preview6];
const versions = [
    lazy(() => import('./versions/Obelisk')),
    lazy(() => import('./versions/Stone')),
    lazy(() => import('./versions/Red')),
    lazy(() => import('./versions/Interface')),
    lazy(() => import('./versions/Columns')),
    lazy(() => import('./versions/Current')),
];

const Chooser = () => {
    const { t } = useTranslation();
    const notes = t('v2.choose.notes', { returnObjects: true });
    return (
        <main className="mv mv-choose">
            <div className="mv-choose-head">
                <div>
                    <h1>{t('v2.choose.title')}</h1>
                    <p>{t('v2.choose.intro')}</p>
                </div>
                <Languages />
            </div>
            <ol>
                {t('v2.choose.names', { returnObjects: true }).map((name, i) => (
                    <li key={name}>
                        <Link to={`/v2/${i + 1}`}>
                            <img src={previews[i]} alt="" />
                            <h2>{i + 1}. {name}</h2>
                            <p>{notes[i]}</p>
                        </Link>
                    </li>
                ))}
            </ol>
        </main>
    );
};

const V2App = () => {
    const { t } = useTranslation();
    const language = i18n.language === 'vn' ? 'vi' : 'en';

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    return (
        <>
            {/* Drafts: keep them out of search results. */}
            <meta name="robots" content="noindex" />
            <Suspense fallback={null}>
                <Routes>
                    <Route index element={<Chooser />} />
                    {versions.map((Version, i) => (
                        <Route
                            key={i}
                            path={`${i + 1}/*`}
                            element={(
                                <>
                                    <Version />
                                    <nav className="mv-switch" aria-label={t('v2.choose.bar')}>
                                        <NavLink to="/v2" end>{t('v2.choose.all')}</NavLink>
                                        {versions.map((_, n) => <NavLink key={n} to={`/v2/${n + 1}`}>{n + 1}</NavLink>)}
                                    </nav>
                                </>
                            )}
                        />
                    ))}
                    <Route path="*" element={<Navigate to="/v2" replace />} />
                </Routes>
            </Suspense>
        </>
    );
};

export default V2App;
