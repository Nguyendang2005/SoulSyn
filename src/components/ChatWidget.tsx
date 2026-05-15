import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Share2, Shield, Heart } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Chào bạn, mình là người bạn đồng hành của SoulSync. Hôm nay bạn cảm thấy thế nào?' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setChat(prev => [...prev, { role: 'user', text: message }]);
    const userMsg = message;
    setMessage('');

    // Mock bot response
    setTimeout(() => {
      setChat(prev => [...prev, { 
        role: 'bot', 
        text: 'Cảm ơn bạn đã chia sẻ. Mình ở đây để lắng nghe và hỗ trợ bạn. Bạn có muốn tìm hiểu thêm về các bài tập thở hay tài nguyên học tập không?' 
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 20, stiffness: 150 }}
            className="w-[90vw] sm:w-[400px] h-[550px] bg-surface-white rounded-[32px] shadow-2xl flex flex-col overflow-hidden border border-on-surface/5"
          >
            {/* Header */}
            <div className="bg-primary p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Heart size={20} fill="white" />
                </div>
                <div>
                  <h3 className="font-bold">SoulSync Chat</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] opacity-80 font-medium">Bảo mật & Riêng tư</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Chia sẻ riêng tư">
                  <Share2 size={18} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 bg-surface/30 scrollbar-hide"
            >
              <div className="flex items-center gap-2 justify-center mb-6">
                <div className="px-3 py-1 bg-primary/5 rounded-full flex items-center gap-2 border border-primary/10">
                  <Shield size={12} className="text-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Cuộc trò chuyện được mã hóa</span>
                </div>
              </div>

              {chat.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-on-surface rounded-tl-none border border-on-surface/5'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-on-surface/5 flex gap-2">
              <input 
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Chia sẻ trăn trở của bạn..."
                className="flex-1 px-4 py-3 bg-surface rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
              />
              <button 
                type="submit"
                disabled={!message.trim()}
                className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors disabled:opacity-50 shadow-lg shadow-primary/20 active:scale-90"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center relative group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileHover={{ opacity: 1, x: -10 }}
            className="absolute right-full mr-4 px-4 py-2 bg-white rounded-xl shadow-xl text-primary font-bold text-sm whitespace-nowrap pointer-events-none"
          >
            Nhắn tin với SoulSync
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}
