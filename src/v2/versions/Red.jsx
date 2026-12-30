import { useState } from 'react';
import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { MARK } from '../shared/mark';
import { Bar, Foot, Reach } from '../shared/Parts';
import { useContent } from '../shared/useContent';
import './Red.css';

const Red = () => {
    const { t, products, own, steps, team } = useContent();
    const [open, setOpen] = useState(null);

    return (
        <div className="mv m3" id="top">
            <Bar on="red" />
            <main>
                <div className="m3-hero">
                    <svg viewBox="40 39 153 157" aria-hidden="true"><path d={MARK} /></svg>
                    <h1>{t('v2.title')}</h1>
                    <div>
                        <p>{t('v2.intro')}</p>
                        <a href="#contact" className="mv-button">{t('v2.cta')} <Arrow /></a>
                    </div>
                </div>

                <section id="products" className="m3-products">
                    <h2>{t('v2.pick')}</h2>
                    <ul>
                        {products.map(({ id, title, desc, job }) => (
                            <li key={id} className={id === open ? 'is-open' : ''}>
                                <h3>
                                    <button type="button" aria-expanded={id === open} aria-controls={`m3-${id}`} onClick={() => setOpen(id === open ? null : id)}>
                                        {title}
                                    </button>
                                </h3>
                                <div id={`m3-${id}`} className="m3-more" inert={id !== open}>
                                    <div><p>{job}</p><p>{desc}</p></div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="data" className="m3-data">
                    <h2>{t('v2.own.title')}</h2>
                    <ul>
                        {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ul>
                </section>

                <section className="m3-steps">
                    <h2>{t('v2.steps.title')}</h2>
                    <ol>
                        {steps.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ol>
                </section>

                <section id="team" className="m3-team">
                    <h2>{t('v2.nav.team')}</h2>
                    <ul>
                        {team.map(({ id, name, role, bio }) => <li key={id}><h3>{name}</h3><p>{role}</p><p>{bio}</p></li>)}
                    </ul>
                </section>

                <section id="contact" className="m3-contact">
                    <h2>{t('v2.contact.title')}</h2>
                    <div><p>{t('v2.contact.intro')}</p><Reach /></div>
                    <Form />
                </section>
            </main>
            <Foot on="red" />
        </div>
    );
};

export default Red;
