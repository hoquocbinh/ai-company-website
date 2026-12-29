import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import Hero from '../components/Hero';
import './AIProducts.css';

const AIProducts = () => {
    const { t } = useTranslation();

    // Text for each product lives in the locales under data.ai_products.<id>
    const products = [
        { id: 'chatbot', image: '/assets/products/chatbot.svg' },
        { id: 'retail', image: '/assets/products/retail.svg' },
        { id: 'insurance', image: '/assets/products/insurance.svg' },
        { id: 'support', image: '/assets/products/support.svg' },
        { id: 'securities', image: '/assets/products/securities.svg' },
        { id: 'education', image: '/assets/products/education.svg' },
        { id: 'robot', image: '/assets/products/robot.svg' },
        { id: 'government', image: '/assets/products/government.svg' }
    ];

    return (
        <div className="resources-page">
            <Hero
                title={t('ai_products.heroTitle')}
                subtitle={t('ai_products.heroSubtitle')}
                primaryButtonText={t('header.contact')}
                primaryButtonLink="/contact"
            />

            <section className="projects-section section-padding" style={{ padding: '80px 0' }}>
                <Container>
                    <Row>
                        {products.map((product) => {
                            // Retrieve translated data for the product
                            const productData = t(`data.ai_products.${product.id}`, { returnObjects: true });
                            const tags = Array.isArray(productData.tags) ? productData.tags : [];

                            return (
                                <Col lg={6} md={6} key={product.id} className="mb-4">
                                    <div className="project-card h-100" data-aos="fade-up" data-aos-duration="600">
                                        <div className="project-image-wrapper">
                                            <img
                                                src={product.image}
                                                alt={productData.title}
                                                className="project-image"
                                            />
                                            <div className="project-overlay">
                                                <span className="project-category">
                                                    {productData.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="project-content">
                                            <h3 className="project-title">{productData.title}</h3>
                                            <p className="project-desc">{productData.desc}</p>

                                            <div className="project-tags">
                                                {tags.map((tag, idx) => (
                                                    <span key={idx} className="tech-tag">{tag}</span>
                                                ))}
                                            </div>

                                            {/* results = measured figures, benefits = qualitative until figures exist */}
                                            {(productData.results || productData.benefits) && (
                                                <div className="project-results">
                                                    <strong>{t(productData.results ? 'ai_products.results' : 'ai_products.benefits')}: </strong>
                                                    {productData.results || productData.benefits}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default AIProducts;
