import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Bạn không cần phải đối mặt với <span className="text-primary">mọi thứ một mình.</span>
          </h1>
          <p className="text-lg text-black mb-10 max-w-lg leading-relaxed font-sans text-justify border-solid border border-transparent">
            SoulSync đồng hành cùng bạn để lắng nghe và thấu hiểu những cảm xúc chưa gọi được tên. Đây là nơi giúp bạn nhìn lại bản thân, nhận diện những dấu hiệu mệt mỏi và tìm thấy điểm tựa để vững vàng hơn trước những áp lực trong cuộc sống.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="pill-button bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 flex items-center gap-2 group font-['Verdana']">
              Bắt đầu Đánh giá
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="pill-button border-2 border-primary/20 text-primary hover:bg-primary/5 font-sans">
              Tìm hiểu thêm
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="rounded-[40px] overflow-hidden shadow-2xl relative aspect-[4/5] md:aspect-auto">
            <img 
              src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000" 
              alt="Peaceful study space" 
              className="w-full h-full object-cover"
            />
            
            {/* Badge overlay from design */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-8 left-[-20px] bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-[280px]"
            >
              <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center text-on-tertiary">
                <Star size={24} fill="currentColor" />
              </div>
              <div>
                <p className="font-bold text-sm">Tâm thế mỗi ngày</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Tập trung vào hiện tại hôm nay.</p>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-lavender rounded-full blur-3xl opacity-60" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-60" />
        </motion.div>
      </div>
    </section>
  );
}
