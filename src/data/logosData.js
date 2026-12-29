// Files live in src/assets/logos/<id>.svg. A concept without a file is not shown.
const files = import.meta.glob('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' });

const groups = [
    {
        id: 'claude',
        name: 'Claude',
        logos: [
            { id: 'claude-1', name: 'Horizon', idea: 'Nét ngang của chữ f là đường chân trời, mặt trời đang mọc: tương lai bắt đầu từ đây.' },
            { id: 'claude-2', name: 'Forward', idea: 'Chữ F nghiêng, hai nét ngang là hai mũi tên cùng hướng về phía trước.' },
            { id: 'claude-3', name: 'Open Door', idea: 'Chữ f là khoảng trắng cắt qua khối đặc, như lối đi mở ra trong một hệ thống có sẵn.' },
            { id: 'claude-4', name: 'Crossline', idea: 'Một đường đỏ nối nét ngang của f sang A: đưa tầm nhìn tương lai vào AI.' },
            { id: 'claude-5', name: 'Next Word', idea: 'Chữ I là con trỏ soạn thảo, đang chờ viết điều tiếp theo.' },
        ],
    },
    {
        id: 'codex',
        name: 'Codex',
        logos: [
            { id: 'codex-1', name: 'Wayfinder', idea: 'Nét ngang của chữ f tạo thành mũi tên hướng về phía trước, gợi cách AI giúp doanh nghiệp xác định bước đi tiếp theo.' },
            { id: 'codex-2', name: 'Dialogue', idea: 'Khoảng trống giữa hai mảng đỏ tạo thành chữ f trong khung hội thoại, gợi cách AI hỗ trợ doanh nghiệp trò chuyện với khách hàng.' },
            { id: 'codex-3', name: 'Throughline', idea: 'Chữ f và chữ A chung một nét ngang màu đỏ, thể hiện sự gắn kết giữa tầm nhìn tương lai và trí tuệ nhân tạo.' },
            { id: 'codex-4', name: 'Assembly', idea: 'Năm khối ghép thành chữ f như cách doanh nghiệp kết hợp các mô hình AI chuyên biệt thành một hệ thống.' },
            { id: 'codex-5', name: 'Beyond the Frame', idea: 'Chữ f vươn ra ngoài khung, gợi tầm nhìn vượt qua những giới hạn hiện tại để đón đầu tương lai.' },
        ],
    },
    {
        id: 'fal',
        name: 'fal.ai',
        logos: [
            { id: 'fal-1', name: 'Rising Fold', idea: 'Dải ruy băng đỏ gấp lại và vươn lên, tượng trưng cho tăng trưởng.' },
            { id: 'fal-2', name: 'Lens', idea: 'Chữ f nằm trong vòng tròn như ống kính nhìn về tương lai.' },
            { id: 'fal-3', name: 'Building Blocks', idea: 'Các khối vuông xếp dần lên cao, như giải pháp ghép theo từng doanh nghiệp.' },
            { id: 'fal-4', name: 'Monoline', idea: 'Nét mảnh đều, nét ngang của chữ f chảy liền sang chữ A.' },
            { id: 'fal-5', name: 'Shield', idea: 'Chữ f trong hình khiên: AI đáng tin cậy cho doanh nghiệp.' },
        ],
    },
];

export const logoGroups = groups
    .map((group) => ({
        ...group,
        logos: group.logos
            .map((logo) => ({ ...logo, src: files[`../assets/logos/${logo.id}.svg`] }))
            .filter((logo) => logo.src),
    }))
    .filter((group) => group.logos.length > 0);
