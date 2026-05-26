import { motion } from 'motion/react';
import { ActiveView } from '../types';
import { 
  Building2, 
  MapPin, 
  ShieldAlert, 
  Award, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Stethoscope, 
  UtensilsCrossed, 
  CheckCircle2,
  Lock
} from 'lucide-react';

interface HomeViewProps {
  setActiveView: (view: ActiveView) => void;
}

export default function HomeView({ setActiveView }: HomeViewProps) {
  return (
    <div className="grid-pattern min-h-screen relative text-right">
      
      {/* 1. Hero Section */}
      <section 
        id="home-section"
        className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 py-24 md:px-12"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/95 z-0"></div>
        
        {/* Neon Ambient Flares */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-secondary-container/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-tertiary/5 blur-[110px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto py-12 px-2">
          {/* Main Large Golden-Orange Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-4xl sm:text-5xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight text-tertiary"
          >
            نرفع تقييماتك <span className="text-white">·</span> نحسن ظهورك <span className="text-white">·</span> نبني سمعتك
          </motion.h1>

          {/* White Sub-text */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-on-surface-variant mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            شريكك الفني والتقني لتصدر نتائج البحث المحلية، وإدارة السمعة الرقمية، وبناء علامة تجارية ذات حضور مرموق لا ينافس على خرائط Google ومحركات البحث.
          </motion.p>

          {/* Subtle scroll indicator / Discover how we work */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center gap-2 text-on-surface-variant/70 text-xs font-semibold select-none cursor-pointer"
            onClick={() => {
              const el = document.getElementById('about-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            <span>اكتشف كيف نعمل</span>
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-6 bg-tertiary rounded-full"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. About Section ("من نحن") */}
      <section 
        id="about-section"
        className="py-24 px-6 md:px-12 bg-surface-container-lowest/45 border-t border-outline-variant/10 relative"
      >
        {/* Soft edge fade decoration */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-secondary-container/5 blur-[90px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center md:text-right mb-12">
            <span className="text-xs text-tertiary font-bold tracking-widest uppercase block mb-3 font-mono">الهوية والرؤية</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">من نحن</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Mission statement */}
            <div className="md:col-span-7 space-y-6">
              <p className="text-lg md:text-xl text-white font-medium leading-relaxed">
                نحن في <span className="text-tertiary font-bold">فيرتكس ميديا (Vertex Media)</span> عقول فنية وهندسية متخصصة في هندسة الحضور الرقمي وصناعة السمعة المهنية الموثوقة.
              </p>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                نؤمن بأن مراجعتك وتقييمك على صفحات الويب هي واجهاتك الاستثمارية الأولى. نعمل بأساليب تحسين محركات البحث المحلية (Local SEO) المتقدمة لنضع مشروعك التجاري كخيار أول وتلقائي لمن تبحث عنه فئتك المستهدفة في نطاقها الجغرافي.
              </p>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                بعيداً عن الأساليب التقليدية المكررة، نجمع بين ذكاء البرمجيات، وحزم السيو والتحليل الجغرافي الدقيق لنوفر لعملائنا صدارة مستدامة ودفاعاً صلباً ضد الشائعات والتقييمات الكيدية.
              </p>
            </div>

            {/* Quick Core values cards */}
            <div className="md:col-span-5 grid grid-cols-1 gap-4">
              <div className="glass-card p-5 rounded-xl border border-outline-variant/30 flex gap-4 flex-row-reverse items-start">
                <div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">الاحترافية الفنية</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">تطبيقات برمجية وحقن بيانات حقيقية للتفاعل المتفوق مع خوارزميات خرائط جوجل.</p>
                </div>
              </div>

              <div className="glass-card p-5 rounded-xl border border-outline-variant/30 flex gap-4 flex-row-reverse items-start">
                <div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">صدارة مستدامة</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">نركز على بناء بنية تحتية رقمية تضمن بقاء اسمك في القمة وتدفق عملائك الدائم.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section ("خدماتنا") */}
      <section 
        id="services-section"
        className="py-24 px-6 md:px-12 bg-surface/80 border-t border-outline-variant/10 relative"
      >
        <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-tertiary/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center md:text-right mb-16">
            <span className="text-xs text-tertiary font-bold tracking-widest uppercase block mb-3 font-mono">ماذا نقدم؟</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">خدماتنا الفنية لتوسيع حضورك</h2>
            <p className="text-on-surface-variant text-sm mt-3 max-w-xl md:mr-0 md:ml-auto">
              حلول استراتيجية متكاملة مصممة خصيصًا لبناء وحماية هالة علامتك التجارية محلياً عبر محركات البحث.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            
            {/* Service 1 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
              }}
              whileHover="hover"
              className="glass-card p-8 rounded-2xl border-t-4 border-t-tertiary shadow-lg flex flex-col justify-between transition-all hover:translate-y-[-4px] duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 overflow-hidden">
                  <motion.div
                    variants={{
                      hover: {
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        transition: { duration: 0.5, ease: "easeInOut" }
                      }
                    }}
                  >
                    <MapPin className="w-6 h-6" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">سيو الخرائط (Local SEO)</h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  تهيئة شاملة لنقاط البيع وحساب Google Business لضمان ظهورك في المربع الذهبي (Local 3-Pack) وتصدر أولى النتائج عند بحث العملاء القريبين جغرافياً في مصر والشرق الأوسط.
                </p>
              </div>
              <div className="border-t border-outline-variant/25 pt-4 text-xs font-bold text-tertiary flex items-center gap-1.5 flex-row-reverse">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                <span>تحسين فني مستمر بدون إعلانات مدفوعة</span>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
              }}
              whileHover="hover"
              className="glass-card p-8 rounded-2xl border-t-4 border-t-tertiary shadow-lg flex flex-col justify-between transition-all hover:translate-y-[-4px] duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 overflow-hidden">
                  <motion.div
                    variants={{
                      hover: {
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        transition: { duration: 0.5, ease: "easeInOut" }
                      }
                    }}
                  >
                    <MessageSquare className="w-6 h-6" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">حراسة السمعة والمراجعات</h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  تطوير آليات تفاعل ذكية وحلول تقنية تشجع عملائك الحقيقيين على إضافة تقييماتهم الإيجابية، بالإضافة لبرمجيات الرد الفوري وصياغة الردود الاحترافية لتحويل النقد السلبي لفرصة حقيقية.
                </p>
              </div>
              <div className="border-t border-outline-variant/25 pt-4 text-xs font-bold text-tertiary flex items-center gap-1.5 flex-row-reverse">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                <span>تعزيز التقييم وبناء الثقة غير المهزوزة</span>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
              }}
              whileHover="hover"
              className="glass-card p-8 rounded-2xl border-t-4 border-t-tertiary shadow-lg flex flex-col justify-between transition-all hover:translate-y-[-4px] duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 overflow-hidden">
                  <motion.div
                    variants={{
                      hover: {
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        transition: { duration: 0.5, ease: "easeInOut" }
                      }
                    }}
                  >
                    <ShieldAlert className="w-6 h-6" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">إدارة أزمات السمعة الرقمية</h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  التصدي الفوري للشائعات ومراجعات المنافسين غير العادلة. نستخدم تقنيات وحزم بحث متقدمة لمعالجة وإزاحة الروابط المسيئة كلياً، وحجب الأخبار المغرضة لحماية جهودك وقيمتك التجارية.
                </p>
              </div>
              <div className="border-t border-outline-variant/25 pt-4 text-xs font-bold text-tertiary flex items-center gap-1.5 flex-row-reverse">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                <span>تعقب رقمي وتأمين السمعة 24/7</span>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 4. Who We Are For Section ("لمن هذه الخدمات") */}
      <section 
        id="who-section"
        className="py-24 px-6 md:px-12 bg-surface-container-low/60 border-t border-b border-outline-variant/10 relative"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary-container/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center md:text-right mb-16">
            <span className="text-xs text-tertiary font-bold tracking-widest uppercase block mb-3 font-mono">الفئات المستهدفة</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">لمن هذه الخدمات</h2>
            <p className="text-on-surface-variant text-sm mt-3 max-w-xl md:mr-0 md:ml-auto">
              نركز طاقاتنا وخلوص أدواتنا التقنية ومواردنا لخدمة المشاريع التي ترتبط جديتها ارتباطاً وثيقاً بثقة جمهورها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Target 1: Clinics */}
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/25 cursor-default group transition-all hover:bg-surface-container">
              <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 border border-tertiary/20 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-white mb-3">المنشآت الطبية وعيادات الأسنان</h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                المرضى يبحثون عن الجودة المطلقة ويبحثون عن عيادة موثوقة بجوارهم أولاً. نساعد الأطباء والعيادات الكبرى على تصدر نتائج جوجل مابس المحلية لتوجيه المرضى لخدمتهم بكل طمأنينة.
              </p>
            </div>

            {/* Target 2: Restaurants */}
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/25 cursor-default group transition-all hover:bg-surface-container">
              <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 border border-tertiary/20 group-hover:scale-105 transition-transform">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-white mb-3">سلاسل المطاعم والمقاهي</h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                تقييمات النجوم هي المحرك الأول لاختيار زوار المطاعم الجدد. نقوم بتهيئة وتثبيت نقاط تواجدك الجغرافي وبناء دروع تضمن بقاء تقييماتك في الحد الأعلى لجذب الذواقة ورواد المطاعم يومياً.
              </p>
            </div>

            {/* Target 3: Brands */}
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/25 cursor-default group transition-all hover:bg-surface-container">
              <div className="w-12 h-12 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-6 border border-tertiary/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-white mb-3">الشركات الكبرى والعلامات الرائدة</h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                المنشآت المرموقة التي تتطلب حماية صارمة لهويتها وعلامتها ومكافحة حملات النقد الزائفة أو المزيفة والمقالات الإشاعية السلبية وتعمير محركات البحث بمحتوى سلطوي موثق يعكس ريادتها.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
