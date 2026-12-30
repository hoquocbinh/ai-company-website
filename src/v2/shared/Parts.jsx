import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';
import logo from '../../assets/brand/logo.svg';
import logoOnDark from '../../assets/brand/logo-on-dark.svg';

export const Languages = () => {
    const { t } = useTranslation();
    const current = i18n.language === 'vn' ? 'vn' : 'en';
    return (
        <div className="mv-lang" role="group" aria-label={t('v2.lang')}>
            {[['en', 'EN', 'English'], ['vn', 'VN', 'Tiếng Việt']].map(([code, label, name]) => (
                <button key={code} type="button" aria-label={name} aria-pressed={current === code} onClick={() => i18n.changeLanguage(code)}>
                    {label}
                </button>
            ))}
        </div>
    );
};

// "on" is the background the logo sits on.
const Logo = ({ on }) => (
    <img className={on === 'red' ? 'mv-logo-white' : undefined} src={on === 'light' ? logo : logoOnDark} alt="fAI" />
);

export const Bar = ({ on = 'light' }) => {
    const { t } = useTranslation();
    return (
        <header className="mv-bar">
            <a href="#top" className="mv-logo"><Logo on={on} /></a>
            <nav>
                {['products', 'data', 'team', 'contact'].map((id) => <a key={id} href={`#${id}`}>{t(`v2.nav.${id}`)}</a>)}
            </nav>
            <Languages />
        </header>
    );
};

export const Foot = ({ on = 'dark' }) => {
    const { t } = useTranslation();
    return (
        <footer className="mv-foot">
            <Logo on={on} />
            <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
            <Link to="/">{t('v2.current')}</Link>
        </footer>
    );
};

export const Reach = () => {
    const { t } = useTranslation();
    return (
        <address className="mv-reach">
            <a href={`tel:${t('footer.phone').replace(/[^+\d]/g, '')}`}>{t('footer.phone')}</a>
            <a href={`mailto:${t('footer.email')}`}>{t('footer.email')}</a>
            <span>{t('footer.address')}</span>
            <span>{t('v2.contact.weekdays')}<br />{t('v2.contact.saturday')}</span>
        </address>
    );
};
