import { useTranslation } from 'react-i18next';
import { productsData } from '../../data/productsData';
import { teamData } from '../../data/teamData';

// Everything the five versions show, so they differ only in design.
export const useContent = () => {
    const { t } = useTranslation();
    const pairs = (key) => t(key, { returnObjects: true }).map(([name, desc]) => ({ name, desc }));
    return {
        t,
        products: productsData.map(({ id }) => {
            const [question, answer] = t(`v2.qa.${id}`, { returnObjects: true });
            return {
                id,
                question,
                answer,
                title: t(`data.ai_products.${id}.title`),
                desc: t(`data.ai_products.${id}.desc`),
                tags: t(`data.ai_products.${id}.tags`, { returnObjects: true }),
                benefit: t(`data.ai_products.${id}.benefits`, { defaultValue: '' }),
                job: t(`v2.jobs.${id}`),
                image: `/assets/products/clear/${id}.svg`,
            };
        }),
        own: pairs('v2.own.items'),
        steps: pairs('v2.steps.items'),
        team: teamData.map(({ id, name, image }) => ({
            id, name, image, role: t(`data.team.${id}.pos`), bio: t(`data.team.${id}.bio`),
        })),
    };
};
