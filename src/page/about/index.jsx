import React from 'react';

// Import icons từ thư viện react-icons
import { FaBullseye, FaHeart, FaLightbulb } from 'react-icons/fa';

const AboutPage = () => {
    // Dữ liệu mẫu cho đội ngũ - bạn có thể thay đổi
    const teamMembers = [
        {
            name: 'Nguyễn Văn An',
            role: 'CEO & Founder',
            imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop', // Thay bằng ảnh thật
            bio: 'Với 10 năm kinh nghiệm, An dẫn dắt công ty với tầm nhìn chiến lược và đam mê công nghệ.',
        },
        {
            name: 'Trần Thị Bích',
            role: 'Chief Technology Officer',
            imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop', // Thay bằng ảnh thật
            bio: 'Bích là kiến trúc sư trưởng đằng sau các sản phẩm công nghệ đột phá của chúng tôi.',
        },
        {
            name: 'Lê Minh Cường',
            role: 'Lead Designer',
            imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop', // Thay bằng ảnh thật
            bio: 'Cường biến những ý tưởng phức tạp thành giao diện đẹp mắt và thân thiện với người dùng.',
        },
    ];

    // URL ảnh nền cho Hero Section
    const heroBackgroundImage = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop';

    return (
        <div className="font-sans text-gray-800 bg-white mt-7">
            {/* ===== HERO SECTION ===== */}
            <header
                className="relative h-[60vh] bg-cover bg-center text-white flex items-center justify-center"
                style={{ backgroundImage: `url(${heroBackgroundImage})` }}
            >
                {/* Lớp phủ tối */}
                <div className="absolute inset-0 bg-slate-800 opacity-60"></div>
                <div className="relative z-10 px-4 text-center">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
                        Về Chúng Tôi
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl">
                        Chúng tôi là đội ngũ những người đam mê, sáng tạo và tận tâm, cùng nhau xây dựng những giải pháp thay đổi tương lai.
                    </p>
                </div>
            </header>

            <main>
                {/* ===== OUR MISSION SECTION ===== */}
                <section className="py-16 md:py-24">
                    <div className="container max-w-4xl px-6 mx-auto text-center">
                        <h2 className="mb-6 text-3xl font-bold md:text-4xl text-slate-900">
                            Sứ Mệnh Của Chúng Tôi
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-600">
                            Sứ mệnh của chúng tôi là trao quyền cho các doanh nghiệp và cá nhân thông qua các giải pháp công nghệ tiên tiến và dễ tiếp cận. Chúng tôi tin rằng bằng cách đơn giản hóa sự phức tạp, chúng tôi có thể mở ra những tiềm năng vô hạn và thúc đẩy sự phát triển bền vững cho khách hàng của mình.
                        </p>
                    </div>
                </section>

                {/* ===== CORE VALUES SECTION ===== */}
                <section className="py-16 bg-slate-50 md:py-24">
                    <div className="container max-w-6xl px-6 mx-auto">
                        <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl text-slate-900">
                            Giá Trị Cốt Lõi
                        </h2>
                        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
                            <div className="p-8">
                                <FaLightbulb size={48} className="mx-auto mb-4 text-blue-600" />
                                <h3 className="mb-2 text-xl font-semibold text-slate-800">Đổi Mới Sáng Tạo</h3>
                                <p className="text-gray-600">
                                    Chúng tôi không ngừng tìm kiếm những cách thức mới và tốt hơn để giải quyết vấn đề và tạo ra giá trị.
                                </p>
                            </div>
                            <div className="p-8">
                                <FaHeart size={48} className="mx-auto mb-4 text-blue-600" />
                                <h3 className="mb-2 text-xl font-semibold text-slate-800">Khách Hàng Là Trung Tâm</h3>
                                <p className="text-gray-600">
                                    Thành công của bạn là động lực của chúng tôi. Chúng tôi lắng nghe, thấu hiểu và hành động vì bạn.
                                </p>
                            </div>
                            <div className="p-8">
                                <FaBullseye size={48} className="mx-auto mb-4 text-blue-600" />
                                <h3 className="mb-2 text-xl font-semibold text-slate-800">Chính Trực & Minh Bạch</h3>
                                <p className="text-gray-600">
                                    Chúng tôi cam kết hành động với sự trung thực, minh bạch và có trách nhiệm trong mọi việc làm.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== MEET THE TEAM SECTION ===== */}
                <section className="py-16 md:py-24">
                    <div className="container max-w-6xl px-6 mx-auto">
                        <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl text-slate-900">
                            Gặp Gỡ Đội Ngũ Của Chúng Tôi
                        </h2>
                        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
                            {teamMembers.map((member, index) => (
                                <div
                                    key={index}
                                    className="overflow-hidden transition-transform duration-300 transform bg-white rounded-lg shadow-lg hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    <img
                                        src={member.imageUrl}
                                        alt={member.name}
                                        className="object-cover w-full h-64"
                                    />
                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                                        <p className="mb-3 font-semibold text-blue-600">{member.role}</p>
                                        <p className="text-sm text-gray-600">{member.bio}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AboutPage;