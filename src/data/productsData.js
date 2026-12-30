// Text for each product lives in the locales under data.ai_products.<id>
export const productsData = [
    'chatbot', 'retail', 'insurance', 'support', 'securities', 'education', 'robot', 'government',
].map((id) => ({ id, image: `/assets/products/${id}.svg` }));
