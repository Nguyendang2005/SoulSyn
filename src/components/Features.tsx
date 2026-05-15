import { motion } from 'motion/react';
import { Zap, Target, Clock } from 'lucide-react';

const challenges = [
  {
    icon: Zap,
    title: 'Phát hiện sớm vấn đề tâm lý',
    desc: 'Nhận biết dấu hiệu stress, lo âu và burnout trước khi chúng trở nên nghiêm trọng.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Target,
    title: 'Hiểu rõ bản thân hơn',
    desc: 'Không chỉ biết có hay không, bạn còn hiểu mức độ và nguyên nhân ảnh hưởng đến tinh thần.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Clock,
    title: 'Luôn kề cạnh lúc bạn cần',
    desc: 'Nhận lời khuyên và tài nguyên phù hợp giúp bạn cải thiện tình trạng của mình.',
    color: 'bg-primary/10 text-primary',
  },
];

const steps = [
  { id: 1, title: 'Làm bài kiểm tra', desc: 'Một bài kiểm tra sức khỏe tinh thần nhẹ nhàng để xem bạn đang ở đâu.' },
  { id: 2, title: 'Phân tích', desc: 'Chúng tôi xử lý nhu cầu của bạn với sự thấu cảm và chiều sâu.' },
  { id: 3, title: 'Lời khuyên', desc: 'Nhận lộ trình cá nhân hóa để giải tỏa căng thẳng ngay lập tức.' },
  { id: 4, title: 'Tài nguyên', desc: 'Truy cập kho công cụ sức khỏe tinh thần dành riêng cho sinh viên.' },
];

export default function Features() {
  return (
    <div className="space-y-32 py-20">
      {/* Challenges Section */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Chúng tôi thấu hiểu những áp lực bạn đang gánh vác.</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="soul-card flex flex-col items-center text-center group"
            >
              <div className={`p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110 ${item.color}`}>
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-black text-sm leading-relaxed font-sans">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <h2 className="text-3xl font-bold mb-4">Bốn bước khoanh vùng tâm lý</h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-12 relative px-4">
          {/* Connector lines for desktop */}
          <div className="hidden lg:block absolute top-[20px] left-[12.5%] w-[75%] h-[2px] bg-primary/10 -z-10" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold mb-6 group-hover:scale-110 transition-transform relative shadow-sm">
                {step.id}
              </div>
              <h3 className="font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-sm text-black/70 font-sans leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Privacy / Trust Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-lavender rounded-[48px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl font-bold mb-6">Một nơi để bạn được lắng nghe.</h2>
            <p className="text-black mb-8 leading-relaxed font-sans text-justify">
              Đôi khi chúng ta chỉ cần một ai đó để nói ra những suy nghĩ trong lòng. Chatbot của SoulSync được tạo ra để đồng hành cùng bạn qua những ngày áp lực, mệt mỏi hay mất phương hướng.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 font-medium text-sm">
                <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                  <Zap size={12} fill="white" />
                </div>
                Trò chuyện bất cứ lúc nào
              </li>
              <li className="flex items-center gap-3 font-medium text-sm">
                <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                  <Zap size={12} fill="white" />
                </div>
                Không phán xét cảm xúc của bạn
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full max-w-sm aspect-square bg-surface-white/50 backdrop-blur-xl rounded-full border border-surface-white flex items-center justify-center relative overflow-hidden"
          >
            <div className="w-48 h-48 rounded-full border-2 border-primary/20 flex items-center justify-center">
               <div className="w-4 h-4 bg-primary rounded-full animate-pulse" />
            </div>
            {/* Animated floating circles for visuals */}
            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary/40 rounded-full" />
            <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-primary/20 rounded-full" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
