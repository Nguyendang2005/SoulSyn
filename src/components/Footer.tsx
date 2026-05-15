import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA section before actual footer content */}
         <section className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">Bắt đầu hành trình tìm kiếm sự rõ ràng ngay hôm nay.</h2>
            <p className="text-black mb-10 leading-relaxed">
              Chi mất 3 phút để bắt đầu lượt đánh giá đầu tiên.
            </p>
            <button className="pill-button bg-primary text-white shadow-xl shadow-primary/30 hover:shadow-primary/50 mb-6">
              Bắt đầu đánh giá ngay
            </button>
            <p className="text-xs text-black">Miễn phí cho tất cả sinh viên sử dụng email .edu</p>
          </motion.div>
        </section>

        <div className="border-t border-on-surface/5 pt-12 grid md:grid-cols-4 gap-12 text-sm">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 text-primary mb-6">
              <h3 className="font-sans font-bold text-xl uppercase tracking-tighter">SoulSync</h3>
            </div>
            <p className="text-black leading-relaxed">
              &copy; 2024 SoulSync. Không gian an toàn cho sinh viên học tập và phát triển.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-xs">Pháp lý</h4>
            <ul className="space-y-2 text-black">
              <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Điều khoản dịch vụ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-xs">Liên hệ</h4>
            <ul className="space-y-2 text-black">
              <li><a href="#" className="hover:text-primary transition-colors">Hỗ trợ sinh viên</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Liên hệ khẩn cấp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-xs">Tài nguyên</h4>
            <ul className="space-y-2 text-black">
              <li><a href="#" className="hover:text-primary transition-colors">Blog tâm lý</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tải ứng dụng</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
