import { useState } from 'react';
import Arrow from '../shared/Arrow';
import Form from '../shared/Form';
import { Bar, Foot, Reach } from '../shared/Parts';
import { useContent } from '../shared/useContent';
import './Interface.css';

const Interface = () => {
    const { t, products, own, steps, team } = useContent();
    const [selected, setSelected] = useState('insurance');
    const product = products.find(({ id }) => id === selected);

    return (
        <div className="mv m4" id="top">
            <Bar />
            <main>
                <div className="m4-hero">
                    <h1>{t('v2.title')}</h1>
                    <div>
                        <p>{t('v2.intro')}</p>
                        <a href="#contact" className="mv-button">{t('v2.cta')} <Arrow /></a>
                    </div>
                </div>

                <section id="products" className="m4-app" aria-label={t('v2.nav.products')}>
                    <div className="m4-tabs" role="group" aria-label={t('v2.pick')}>
                        {products.map(({ id, title }) => (
                            <button key={id} type="button" aria-pressed={id === selected} aria-controls="m4-screen" onClick={() => setSelected(id)}>{title}</button>
                        ))}
                    </div>
                    <div id="m4-screen" className="m4-screen" aria-live="polite">
                        <div className="m4-chat" key={selected}>
                            <p className="m4-ask">{product.question}</p>
                            <p className="m4-answer">{product.answer}</p>
                        </div>
                        <small>{t('v2.exampleNote')}</small>
                    </div>
                    <div className="m4-about">
                        <img key={selected} src={product.image} alt="" />
                        <h2>{product.title}</h2>
                        <p>{product.desc}</p>
                    </div>
                </section>

                <section id="data" className="m4-data">
                    <h2>{t('v2.own.title')}</h2>
                    <ul>
                        {own.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ul>
                </section>

                <section className="m4-steps">
                    <h2>{t('v2.steps.title')}</h2>
                    <ol>
                        {steps.map(({ name, desc }) => <li key={name}><h3>{name}</h3><p>{desc}</p></li>)}
                    </ol>
                </section>

                <section id="team" className="m4-team">
                    <h2>{t('v2.teamTitle')}</h2>
                    <ul>
                        {team.map(({ id, name, image, role, bio }) => (
                            <li key={id}><img src={image} alt="" loading="lazy" /><h3>{name}</h3><p>{role}</p><p>{bio}</p></li>
                        ))}
                    </ul>
                </section>

                <section id="contact" className="m4-contact">
                    <div><h2>{t('v2.contact.title')}</h2><p>{t('v2.contact.intro')}</p><Reach /></div>
                    <Form />
                </section>
            </main>
            <Foot on="light" />
        </div>
    );
};

export default Interface;
