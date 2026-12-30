import { Container } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import './Legal.css';

// Shared by /privacy and /terms. The text lives in the locales under legal.<page>
const Legal = ({ page }) => {
    const { t } = useTranslation();
    const email = t('footer.email');

    return (
        <div className="legal-page">
            <Container>
                <h1>{t(`footer.${page}`)}</h1>
                {t(`legal.${page}`, { returnObjects: true }).map(({ title, text }) => (
                    <section key={title}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </section>
                ))}
                <section>
                    <h2>{t('legal.contactTitle')}</h2>
                    <p>{t('legal.contactText')} <a href={`mailto:${email}`}>{email}</a>.</p>
                </section>
            </Container>
        </div>
    );
};

export default Legal;
