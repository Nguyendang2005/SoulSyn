import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Tôi đã không nhận ra văn hóa 'luôn sẵn sàng' ảnh hưởng đến mình thế nào cho đến khi dùng SoulSync. Nó cho tôi sự cho phép để hít thở mà không cảm thấy tội lỗi về bài vở.",
    author: "Alex M.",
    role: "Sinh viên năm cuối Tâm lý học",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  },
  {
    quote: "Các tài nguyên cá nhân hóa thực sự hữu ích. Không chỉ là những lời khuyên chung chung; cảm giác như có ai đó thực sự hiểu việc làm sinh viên vào năm 2024 là thế nào.",
    author: "Jordan T.",
    role: "Sinh viên năm hai Kỹ thuật",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-surface-container">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16">Tiếng nói từ cộng đồng sinh viên.</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-white p-10 rounded-3xl relative"
            >
              <Quote className="text-primary/10 absolute top-8 left-8" size={64} />
              <div className="relative z-10">
                <p className="text-lg italic text-on-surface mb-8 leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full border-2 border-primary/5" />
                  <div>
                    <h4 className="font-bold">{t.author}</h4>
                    <p className="text-sm text-on-surface-variant font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
