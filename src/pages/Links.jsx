import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Logos.css';

// Add a route here whenever a page is not linked from the menu.
const groups = [
    {
        name: 'Phiên bản 2 (bản nháp)',
        links: [
            { path: '/v2', name: 'Chọn phiên bản', desc: 'Xem sáu thiết kế cạnh nhau.' },
            { path: '/v2/1', name: '1. Obelisk', desc: 'Khối kính đen trong ánh đỏ.' },
            { path: '/v2/2', name: '2. Đá', desc: 'Logo khắc vào khối đá.' },
            { path: '/v2/3', name: '3. Đỏ', desc: 'Một màu, chữ rất lớn.' },
            { path: '/v2/4', name: '4. Giao diện', desc: 'Hội thoại mẫu của từng sản phẩm.' },
            { path: '/v2/5', name: '5. Cột', desc: 'Rừng cột trắng, một cột đỏ.' },
            { path: '/v2/6', name: '6. Trang hiện tại, chỉnh lại', desc: 'Giữ phong cách hiện nay, bố cục mới, bốn trang.' },
        ],
    },
    {
        name: 'Trang nội bộ',
        links: [
            { path: '/logos', name: 'Logo', desc: 'Các mẫu logo, tải SVG, PNG và ZIP.' },
            { path: '/image-styles', name: 'Style hình sản phẩm', desc: 'So sánh hai style hình của ba AI.' },
        ],
    },
    {
        name: 'Trang không có trên menu',
        links: [
            { path: '/services', name: 'Services', desc: 'Tám dịch vụ và quy trình làm việc.' },
            { path: '/solutions', name: 'Solutions', desc: 'Giải pháp theo từng ngành.' },
            { path: '/portfolio', name: 'Portfolio', desc: 'Các dự án mẫu.' },
            { path: '/courses', name: 'Courses', desc: 'Khóa học AI, đã bỏ khỏi menu.' },
        ],
    },
];

// Unlisted page: reachable only by typing /links. Do not link to it.
const Links = () => (
    <div className="logos-page" lang="vi">
        <meta name="robots" content="noindex, nofollow" />
        <Container>
            <h1>Các trang ẩn</h1>
            {groups.map((group) => (
                <section key={group.name}>
                    <h2>{group.name}</h2>
                    <ul className="hidden-links">
                        {group.links.map((link) => (
                            <li key={link.path}>
                                <Link to={link.path}>{link.name}</Link>
                                <code>{link.path}</code>
                                <span>{link.desc}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </Container>
    </div>
);

export default Links;
