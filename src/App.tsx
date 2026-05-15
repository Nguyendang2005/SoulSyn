import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, LogIn, User, Bell } from 'lucide-react';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import ChatWidget from './components/ChatWidget';

export default function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleLogin = (email: string) => {
    setUser(email.split('@')[0]);
  };

  const navLinks = [
    { name: 'Trang chủ', href: '#' },
    { name: 'Đánh giá', href: '#' },
    { name: 'Tài nguyên', href: '#' },
    { name: 'Hỗ trợ', href: '#' },
  ];

  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left" style={{ scaleX }} />

      {/* Navbar */}
      <nav className="glass-nav px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="flex items-center gap-3 text-2xl font-bold tracking-tight text-primary">
              SoulSync
            </a>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-black hover:text-primary transition-colors relative group font-sans"
                >
                  {link.name}
                  {link.name === 'Trang chủ' && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full border-solid border" />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <button className="p-2 text-on-surface-variant hover:bg-on-surface/5 rounded-full transition-colors relative">
                   <Bell size={20} />
                   <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-surface" />
                </button>
                <div className="flex items-center gap-2 pl-2 border-l border-on-surface/10">
                  <span className="text-sm font-bold text-on-surface">{user}</span>
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User size={18} />
                  </div>
                </div>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden md:block text-base font-bold text-black hover:text-primary transition-colors font-sans"
                >
                  Đăng nhập
                </button>
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="pill-button bg-primary text-white text-base font-bold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 font-sans"
                >
                  Tham gia ngay
                </button>
              </>
            )}
            
            <button 
              className="md:hidden p-2 text-on-surface"
              onClick={() => setIsNavOpen(!isNavOpen)}
            >
              {isNavOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <motion.div
           initial={false}
           animate={isNavOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
           className="md:hidden overflow-hidden bg-surface-white"
        >
          <div className="flex flex-col gap-4 py-8 px-2 font-medium">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-lg hover:text-primary px-4 py-2 rounded-xl hover:bg-primary/5 transition-all">
                {link.name}
              </a>
            ))}
            {!user && (
               <button 
                onClick={() => { setIsLoginModalOpen(true); setIsNavOpen(false); }}
                className="mx-4 mt-4 px-6 py-3 bg-primary text-white rounded-2xl font-bold"
              >
                Bắt đầu ngay
              </button>
            )}
          </div>
        </motion.div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Features />
      </main>

      <Footer />

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
      />

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
