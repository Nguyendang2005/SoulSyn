import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LogIn, Mail, Lock, User } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string) => void;
}

export default function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onLogin(email || 'User');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-md h-fit bg-surface p-8 rounded-3xl shadow-2xl z-[101] overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-on-surface/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <LogIn size={32} />
              </div>
              <h2 className="text-2xl font-bold text-on-surface">
                {isRegister ? 'Tạo tài khoản mới' : 'Chào mừng bạn trở lại'}
              </h2>
              <p className="text-on-surface-variant mt-2 text-sm">
                Cùng SoulSync chăm sóc sức khỏe tinh thần của bạn.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                  <input
                    type="text"
                    placeholder="Họ và tên"
                    className="w-full pl-12 pr-4 py-3 bg-surface-white rounded-xl focus:ring-2 focus:ring-primary/20 outline-none border border-transparent focus:border-primary/30 transition-all"
                    required
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email sinh viên (@fpt.edu.vn...)"
                  className="w-full pl-12 pr-4 py-3 bg-surface-white rounded-xl focus:ring-2 focus:ring-primary/20 outline-none border border-transparent focus:border-primary/30 transition-all"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu"
                  className="w-full pl-12 pr-4 py-3 bg-surface-white rounded-xl focus:ring-2 focus:ring-primary/20 outline-none border border-transparent focus:border-primary/30 transition-all"
                  required
                />
              </div>

              {!isRegister && (
                <div className="text-right">
                  <button type="button" className="text-xs text-primary font-medium hover:underline">
                    Quên mật khẩu?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
              >
                {isRegister ? 'Đăng ký' : 'Đăng nhập'}
              </button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span className="text-on-surface-variant">
                {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}
              </span>{' '}
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-primary font-bold hover:underline"
              >
                {isRegister ? 'Đăng nhập ngay' : 'Tham gia ngay'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
