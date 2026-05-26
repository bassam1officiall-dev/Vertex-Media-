import { ActiveView } from '../types';
import { Diamond, MessageCircle, Facebook, Instagram, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
}

export default function Footer({ setActiveView }: FooterProps) {
  const handleNavClick = (id: string) => {
    setActiveView(id as ActiveView);
    const element = document.getElementById(`${id}-section`);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const socialLinks = [
    {
      id: 'whatsapp',
      icon: <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />,
      url: 'https://wa.me/201277626979',
      label: 'واتساب',
      bgColor: 'hover:bg-[#25D366]/10 hover:border-[#25D366]/30 hover:text-[#25D366]'
    },
    {
      id: 'facebook',
      icon: <Facebook className="w-5 h-5 md:w-6 md:h-6" />,
      url: 'https://www.facebook.com/share/p/1E2ov1RjdU/',
      label: 'فيسبوك',
      bgColor: 'hover:bg-[#1877F2]/10 hover:border-[#1877F2]/30 hover:text-[#1877F2]'
    },
    {
      id: 'instagram',
      icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />,
      url: 'https://www.instagram.com/vertex_mediaofficial?igsh=a2JhM2J2aGJjd3Aw',
      label: 'إنستغرام',
      bgColor: 'hover:bg-[#E4405F]/10 hover:border-[#E4405F]/30 hover:text-[#E4405F]'
    },
    {
      id: 'email',
      icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />,
      url: 'mailto:r2040987@gmail.com',
      label: 'البريد الإلكتروني',
      bgColor: 'hover:bg-tertiary/10 hover:border-tertiary/30 hover:text-tertiary'
    }
  ];

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10 py-12 md:py-16 relative overflow-hidden">
      {/* Background radial accent to tie into the premium look */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-80 h-40 bg-tertiary/5 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 flex flex-col items-center gap-10">
        
        {/* Row 1: Brand & Description */}
        <div className="flex flex-col items-center text-center gap-3">
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 flex-row-reverse cursor-pointer group"
          >
            <div className="w-9 h-9 bg-secondary-container/20 rounded-lg flex items-center justify-center border border-secondary-container/30 transition-transform group-hover:scale-105 duration-300">
              <Diamond className="w-4.5 h-4.5 text-tertiary" />
            </div>
            <span className="font-sans text-lg md:text-xl font-black text-white tracking-wide">فيرتكس ميديا</span>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md leading-relaxed mt-1">
            شريكك الرقمي الرائد والهندسي الموثوق لتصميم الحضور، وتحسين السيو المحلي، وإدارة وحراسة السمعة الرقمية للشركات والمنشآت التجارية.
          </p>
        </div>

        {/* Row 2: Centered Social Media Handles with premium cards */}
        <div className="flex flex-col items-center gap-4 w-full">
          <span className="text-[10px] text-on-surface-variant/70 font-bold uppercase tracking-wider font-mono">تواصل معنا عبر مجتمعاتنا الرقمية</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl bg-surface-bright/20 border border-outline-variant/20 flex items-center justify-center text-on-surface-variant transition-all duration-300 shadow-md ${social.bgColor}`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider line */}
        <div className="w-full max-w-sm h-[1px] bg-outline-variant/10"></div>

        {/* Row 3: Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm text-on-surface-variant font-medium">
          <button onClick={() => handleNavClick('home')} className="hover:text-tertiary transition-colors cursor-pointer">الرئيسية</button>
          <button onClick={() => handleNavClick('about')} className="hover:text-tertiary transition-colors cursor-pointer">من نحن</button>
          <button onClick={() => handleNavClick('services')} className="hover:text-tertiary transition-colors cursor-pointer">خدماتنا</button>
        </div>

        {/* Row 4: Copyright and Credentials */}
        <div className="text-center space-y-2">
          <p className="text-[11px] sm:text-xs text-on-surface-variant/80">
            © {new Date().getFullYear()} فيرتكس ميديا. جميع الحقوق محفوظة.
          </p>
          <p className="text-[9px] text-on-surface-variant/50 tracking-wider">
            تم التطوير بجودة متفوقة وبمعايير السلو كالأولى في القاهرة والشرق الأوسط
          </p>
        </div>

      </div>
    </footer>
  );
}
