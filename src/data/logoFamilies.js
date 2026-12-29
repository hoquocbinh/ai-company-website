// Source artwork for the chosen logo families. {a} = accent colour, {k} = ink colour.
// box = [x, y, width, height] of the visible artwork, stroke width included.

// "AI" set next to an f symbol so the lockup reads fAI once. x = left foot of the A.
const solidAI = (x, baseline, capHeight) => {
    const scale = capHeight / 111;
    const move = `translate(${(x - 281 * scale).toFixed(2)} ${(baseline - 183 * scale).toFixed(2)}) scale(${scale.toFixed(4)})`;
    return `<g fill="{k}" transform="${move}"><path fill-rule="evenodd" d="M281 183L326 72H356L401 183H372L364 162H317L309 183ZM325 140H356L340.500 99Z"/><path d="M412 72H439V183H412Z"/></g>`;
};

const line = (width, body) =>
    `<g fill="none" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;

const F = 'M96 6H80C50 6 30 28 30 60V140';
const flowWord =
    `<path stroke="{k}" d="M118 64L146 6L211 140M101 100L82 140M130 94H188M240 6V140"/>` +
    `<path stroke="{a}" d="${F}M4 98C5 87 11 82 22 82H90C105 82 111 78 118 64"/>`;
const flowIcon = `<path stroke="{k}" d="${F}"/><path stroke="{a}" d="M4 98C5 87 11 82 22 82H74C90 82 98 76 104 62"/>`;

export const logoFamilies = [
    {
        id: 'wayfinder',
        name: 'Wayfinder',
        intro: 'Chữ f có mũi tên chỉ hướng đi tới.',
        variants: [
            {
                id: 'wayfinder-1',
                name: 'Wayfinder',
                idea: 'Bản gốc đã chỉnh: chân chữ f được cắt phẳng cho vững hơn.',
                symbol: {
                    box: [40, 39, 153, 157],
                    art: '<path fill="{a}" d="M64 196L75 136H40L46 104H81L83 93C89 58 111 39 147 39H182L164 73H146C131 73 124 80 121 94L119 104H143L147 81L193 120L133 159L137 136H113L102 196Z"/>',
                },
                word: {
                    box: [40, 39, 328, 157],
                    art: '<path fill="{a}" d="M64 196L75 136H40L46 104H81L83 93C89 58 111 39 147 39H182L164 73H146C131 73 124 80 121 94L119 104H143L147 81L193 120L133 159L137 136H113L102 196Z"/>' + solidAI(178, 196, 133.2),
                },
            },
            {
                id: 'wayfinder-2',
                name: 'Upright',
                idea: 'Chữ f đứng thẳng, chắc chắn và trang trọng hơn bản nghiêng.',
                symbol: {
                    box: [14, 40, 126, 160],
                    art: '<path fill="{a}" d="M38 200V136H14V106H38V84C38 55 55 40 84 40H112V70H86C74 70 68 76 68 88V106H98V84L140 121L98 158V136H68V200Z"/>',
                },
                word: {
                    box: [14, 40, 304, 160],
                    art: '<path fill="{a}" d="M38 200V136H14V106H38V84C38 55 55 40 84 40H112V70H86C74 70 68 76 68 88V106H98V84L140 121L98 158V136H68V200Z"/>' + solidAI(124, 200, 136),
                },
            },
            {
                id: 'wayfinder-3',
                name: 'Crosswind',
                idea: 'Mũi tên đỏ tách riêng và lao xuyên qua thân chữ f.',
                symbol: {
                    box: [40, 39, 153, 157],
                    art: '<path fill="{k}" d="M82.300 97L83 93C89 58 111 39 147 39H182L164 73H146C131 73 124 80 121 94L120.500 97ZM73.700 143H111.700L102 196H64Z"/><path fill="{a}" d="M40 136L46 104H143L147 81L193 120L133 159L137 136Z"/>',
                },
                word: {
                    box: [40, 39, 328, 157],
                    art: '<path fill="{k}" d="M82.300 97L83 93C89 58 111 39 147 39H182L164 73H146C131 73 124 80 121 94L120.500 97ZM73.700 143H111.700L102 196H64Z"/><path fill="{a}" d="M40 136L46 104H143L147 81L193 120L133 159L137 136Z"/>' + solidAI(178, 196, 133.2),
                },
            },
            {
                id: 'wayfinder-4',
                name: 'Lead',
                idea: 'Mũi tên nằm ở đỉnh chữ f, như người đi đầu mở đường.',
                symbol: {
                    box: [16, 20, 134, 180],
                    art: '<path fill="{k}" d="M36 200V96C36 62 58 40 92 40H102V70H92C75 70 66 79 66 96V200Z"/><path fill="{k}" d="M16 108H104V138H16Z"/><path fill="{a}" d="M110 20L150 55L110 90Z"/>',
                },
                word: {
                    box: [16, 20, 290, 180],
                    art: '<path fill="{k}" d="M36 200V96C36 62 58 40 92 40H102V70H92C75 70 66 79 66 96V200Z"/><path fill="{k}" d="M16 108H104V138H16Z"/><path fill="{a}" d="M110 20L150 55L110 90Z"/>' + solidAI(112, 200, 136),
                },
            },
            {
                id: 'wayfinder-5',
                name: 'Pathline',
                idea: 'Mũi tên vẽ bằng nét mảnh, kết hợp Wayfinder với Monoline.',
                symbol: {
                    box: [11, 37, 138, 170],
                    art: line(14, '<path stroke="{k}" d="M52 200V86A42 42 0 0 1 94 44H112"/><path stroke="{a}" d="M18 122H142M112 92L142 122L112 152"/>'),
                },
                word: {
                    box: [11, 37, 292, 170],
                    art: line(14, '<path stroke="{k}" d="M52 200V86A42 42 0 0 1 94 44H112"/><path stroke="{a}" d="M18 122H142M112 92L142 122L112 152"/>') + line(14, '<path stroke="{k}" d="M140 200L202 58L264 200M160 154H244M296 58V200"/>'),
                },
            },
        ],
    },
    {
        id: 'monoline',
        name: 'Monoline',
        intro: 'Chữ vẽ bằng một độ dày nét, các chữ nối liền nhau.',
        variants: [
            {
                id: 'monoline-1',
                name: 'Monoline',
                idea: 'Bản gốc vẽ lại cho nét đều và sạch, nét ngang chữ f chảy lên chữ A.',
                symbol: { box: [-2, 0, 112, 146], art: line(12, flowIcon) },
                word: { box: [-2, 0, 248, 146], art: line(12, flowWord) },
            },
            {
                id: 'monoline-2',
                name: 'Continuous',
                idea: 'Một đường đỏ chạy liền từ chữ f, qua chữ A, đến hết chữ I.',
                symbol: {
                    box: [-2, 0, 218, 146],
                    art: line(12, `<path stroke="{k}" d="${F}"/><path stroke="{a}" d="M4 82H88C104 82 110 76 116 64L140 13C143 5 151 5 154 13L210 140"/>`),
                },
                word: {
                    box: [-2, 0, 256, 146],
                    art: line(12, `<path stroke="{k}" d="${F}"/><path stroke="{a}" d="M4 82H88C104 82 110 76 116 64L140 13C143 5 151 5 154 13L200 118C212 146 248 144 248 112V6"/>`),
                },
            },
            {
                id: 'monoline-3',
                name: 'Arch',
                idea: 'Chữ A là một mái vòm, chung nét ngang với chữ f. Icon là chữ f trong vòng tròn.',
                symbol: {
                    box: [-6, -6, 172, 172],
                    art: line(12, '<path stroke="{k}" d="M104 38H98C80 38 70 48 70 66V126"/><circle stroke="{k}" cx="80" cy="80" r="80"/><path stroke="{a}" d="M46 80H160"/>'),
                },
                word: {
                    box: [-2, 0, 224, 146],
                    art: line(12, `<path stroke="{k}" d="M80 6H72C46 6 30 24 30 50V140M102 140V44A38 38 0 0 1 178 44V140M216 6V140"/><path stroke="{a}" d="M4 82H178"/>`),
                },
            },
            {
                id: 'monoline-4',
                name: 'Signal',
                idea: 'Chấm đỏ trên chữ I là điểm đến phía trước. Icon dùng lại chấm đỏ đó.',
                symbol: {
                    box: [-2, 0, 118, 146],
                    art: line(12, `<path stroke="{k}" d="${F}M4 82H72"/>`) + '<circle fill="{a}" cx="104" cy="82" r="12"/>',
                },
                word: {
                    box: [-2, 0, 256, 146],
                    art: line(12, `<path stroke="{k}" d="${F}M4 82H78M89 140L148 6L207 140M110 94H186M242 50V140"/>`) + '<circle fill="{a}" cx="242" cy="14" r="12"/>',
                },
            },
            {
                id: 'monoline-5',
                name: 'Slant',
                idea: 'Bản nghiêng, nét dày hơn, giữ độ rõ khi dùng ở cỡ nhỏ.',
                symbol: { box: [-7, -3, 144, 152], art: `<g transform="translate(29 0) skewX(-12)">${line(18, flowIcon)}</g>` },
                word: { box: [-7, -3, 283, 152], art: `<g transform="translate(29 0) skewX(-12)">${line(18, flowWord)}</g>` },
            },
        ],
    },
];
