import { ActiveView, CaseStudy } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Filter, ArrowLeft, Trophy, Calendar, Calculator, TrendingUp, DollarSign, Sparkles, CheckSquare 
} from 'lucide-react';
import { useState } from 'react';

const caseStudiesData: CaseStudy[] = [
  {
    id: 'c1',
    category: 'restaurants',
    title: 'سلسلة مطاعم كوك دور - فرع المهندسين',
    achievement: 'إنجاز ذهبي',
    beforeRating: 2.3,
    afterRating: 4.8,
    afterTime: 'خلال 4 أشهر',
    description: 'تمت تهيئة وتحديث السيو المحلي لفرع المهندسين وحل الثغرات، مع بناء آليات دفع ذكية للعملاء الفعليين للتقليص الإيجابي وطمس التقييمات السلبية الكاذبة المصطنعة من بعض الأطراف المنافسة.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYlpclddZSUwAuDPF29Q867yfVQnGM2gbRUe8eYQ3GgJoM2lZSyowMISrgA368rC0_9po3jvj9dut-z03aWRgbs5paLo4VAcIvekYv-yP4z-QXqOjtOiyHNStD_I3C9t2B-LjkCfFGaMZNX8TfXgtJQMgohoAXVH1gqXwGoWNkzTBL6BS-gpTucj4mi0OKTlTQM1ESMizvAtJPlnP2P5CVnt-axZaWaYUkvK9El5fXclyqcbwIX1jJGKXYAOrAEtFCv85zie9397Bq',
    metricLabel: 'زيادة الزيارات المباشرة والاتصالات',
    metricValue: '+240%',
    iconName: 'chef',
    isGold: true
  },
  {
    id: 'c2',
    category: 'clinics',
    title: 'عيادات كليوباترا لطب الأسنان وزراعة الفم',
    achievement: 'تصنيف بلاتيني',
    beforeRating: 3.1,
    afterRating: 4.9,
    afterTime: 'خلال 5 أشهر',
    description: 'تحسين السيو المحلي لاستهداف الباحثين عن "زراعة الأسنان في جاردن سيتي" مع تدشين نظام الرد الآلي وتتبع الاستفسارات، مما وضع العيادة في صدارة المربع الرقمي الجغرافي لخرائط جوجل ومضاعفة الفواتير.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGeHBeLmUjL1sAylXPdyOOnKlJT1aApHQQqUT6ng2pLGevJUwKNiwb4gNxkc8osZS7-6EcaTv_In45TO-Gm3hyi34uAfU6uQOohpAmWSP3FYa-ZezsYI9GFYldDPjdRUOV273mGgloxKqwCJrIF30F4J45dmyzWDWD_Zetg3G_8m1RfwVSohOclKOuGI1jHUpJtk20hMpkCgD_SrG5ZfgoL33wl91nEjCFy7mpX3oo2yRtsiTHFO8pFrfowkX-rAGEZr9Kp-zabAB5',
    metricLabel: 'حجوزات الكترونية حقيقية مؤكدة',
    metricValue: '+180',
    iconName: 'clinic',
    isGold: true
  },
  {
    id: 'c3',
    category: 'shops',
    title: 'متاجر هيرماس للملابس الفاخرة والأحذية',
    achievement: 'نمو قياسي',
    beforeRating: 2.8,
    afterRating: 4.7,
    afterTime: 'خلال 3 أشهر',
    description: 'تطبيق التحديث الخرائطي لفرعي التجمع الخامس ومصر الجديدة مع دمج آراء انستغرام وتأكيد تواجد المنتجات في صور محرك خرائط غوغل، مما جذب آلاف المشترين الفعليين مباشرة للمعرض.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYlpclddZSUwAuDPF29Q867yfVQnGM2gbRUe8eYQ3GgJoM2lZSyowMISrgA368rC0_9po3jvj9dut-z03aWRgbs5paLo4VAcIvekYv-yP4z-QXqOjtOiyHNStD_I3C9t2B-LjkCfFGaMZNX8TfXgtJQMgohoAXVH1gqXwGoWNkzTBL6BS-gpTucj4mi0OKTlTQM1ESMizvAtJPlnP2P5CVnt-axZaWaYUkvK9El5fXclyqcbwIX1jJGKXYAOrAEtFCv85zie9397Bq',
    metricLabel: 'زيادة المبيعات المباشرة بالمعارض',
    metricValue: '+150%',
    iconName: 'shop',
    isGold: false
  }
];

export default function ResultsView({ setActiveView, onOpenConsultation }: { setActiveView: (view: ActiveView) => void; onOpenConsultation: () => void }) {
  const [filter, setFilter] = useState<'all' | 'restaurants' | 'clinics' | 'shops'>('all');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // ROI Calculator states
  const [calcCustomers, setCalcCustomers] = useState<number>(300);
  const [calcTicket, setCalcTicket] = useState<number>(400); // Currency in LE or USD
  const [currentStars, setCurrentStars] = useState<number>(3.2);

  const calculateROI = () => {
    // Going from 3.2 stars to 4.8 stars statistically raises conversion by roughly 35%. Let's calculate:
    const baseRevenue = calcCustomers * calcTicket;
    const ratingMultiplier = ((4.8 - currentStars) / 5) * 0.45; // percentage bump
    const extraCustomers = Math.round(calcCustomers * Math.max(0.1, ratingMultiplier));
    const extraRevenue = extraCustomers * calcTicket;
    return {
      extraCustomers,
      extraRevenue,
      percentageIncrease: Math.round(Math.max(0.1, ratingMultiplier) * 100)
    };
  };

  const filteredCaseStudies = caseStudiesData.filter(cs => {
    if (filter === 'all') return true;
    return cs.category === filter;
  });

  return (
    <div className="grid-pattern min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Introduction */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-xs text-tertiary font-bold tracking-widest block mb-2 uppercase">ملاحم التفوق والترتيب</span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4">قصص نجاح تعكس قوة التخطيط والريادة</h1>
          <p className="text-on-surface-variant text-sm">شاهد من خلال الأرقام المباشرة والتصنيف الموثق كيف قمنا بتحويل الملفات المهملة والتقييمات الضعيفة إلى حصانة صلبة ونفوذ لا يقهر للعديد من العلامات الكبرى بالقاهرة.</p>
        </div>

        {/* Dynamic Filters panel */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'restaurants', label: 'مطاعم أغذية' },
            { id: 'clinics', label: 'عيادات طبية ومراكز' },
            { id: 'shops', label: 'متاجر ومعارض ترفيهية' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`py-2 px-5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 flex-row-reverse cursor-pointer ${
                filter === item.id 
                  ? 'bg-secondary-container text-white shadow-md shadow-secondary/15'
                  : 'bg-surface-container hover:bg-surface-bright/20 text-on-surface-variant border border-outline-variant/10'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Filtered Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredCaseStudies.map((cs) => {
              const isCardExpanded = expandedCard === cs.id;
              return (
                <motion.div 
                  key={cs.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between text-right relative overflow-hidden flex-1 ${
                    cs.isGold ? 'achievement-gold' : 'border-t-2 border-t-outline-variant/40'
                  }`}
                >
                  {/* Category ribbons banner */}
                  <div className="flex justify-between items-center flex-row-reverse mb-6">
                    <span className="text-[10px] bg-secondary-container/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded uppercase font-bold">
                      {cs.category === 'restaurants' ? 'قطاع الأغذية والضيافة' : cs.category === 'clinics' ? 'قطاع كير الطبي' : 'المعرض والبراند'}
                    </span>
                    <span className="text-xs text-tertiary font-bold flex items-center gap-1 flex-row-reverse">
                      <Trophy className="w-4 h-4 fill-tertiary" />
                      <span>{cs.achievement}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-white mb-2">{cs.title}</h3>
                    <p className="text-[11px] text-on-surface-variant font-medium flex items-center gap-1 flex-row-reverse mb-4">
                      <Calendar className="w-4 h-4 text-secondary" />
                      <span>{cs.afterTime}</span>
                    </p>

                    {/* Before / After Ratings layouts to contrast matching visual mock */}
                    <div className="bg-surface/50 p-4 rounded-xl border border-outline-variant/5 mb-6 space-y-3.5">
                      <div className="flex justify-between items-center flex-row-reverse text-xs">
                        <span className="text-on-surface-variant">قبل العمل والتقييم:</span>
                        <div className="flex items-center gap-1.5 flex-row-reverse text-error bg-error/5 px-2 py-0.5 rounded border border-error/10 font-mono font-bold">
                          <span>{cs.beforeRating} / 5</span>
                          <span className="flex text-error/40 text-xs">★</span>
                        </div>
                      </div>

                      {/* Spark line comparison visual */}
                      <div className="h-1 bg-surface-container rounded-full overflow-hidden flex flex-row-reverse">
                        <div className="bg-error h-full" style={{ width: `${(cs.beforeRating/5)*100}%` }}></div>
                        <div className="bg-secondary h-full" style={{ width: `${((cs.afterRating - cs.beforeRating)/5)*100}%` }}></div>
                      </div>

                      <div className="flex justify-between items-center flex-row-reverse text-xs">
                        <span className="text-white font-bold">بعد ترقية الصدارة:</span>
                        <div className="flex items-center gap-1.5 flex-row-reverse text-tertiary bg-tertiary/10 px-2.5 py-0.5 rounded border border-tertiary/20 font-mono font-bold animate-pulse">
                          <span>{cs.afterRating} / 5</span>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-tertiary text-tertiary" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-6">
                      {cs.description}
                    </p>

                    {/* Metric highlighted bento inside */}
                    <div className="p-4 bg-secondary-container/5 rounded-xl border border-secondary/15 flex items-center justify-between flex-row-reverse mb-6">
                      <div className="text-right">
                        <p className="text-[10px] text-on-surface-variant">{cs.metricLabel}</p>
                        <p className="text-base font-black text-white mt-1">نمو حقيقي متفاعل</p>
                      </div>
                      <span className="text-2xl font-black font-mono text-secondary-fixed">{cs.metricValue}</span>
                    </div>
                  </div>

                  {/* interactive expand detail option click */}
                  <div className="pt-4 border-t border-outline-variant/20">
                    <button 
                      onClick={() => setExpandedCard(isCardExpanded ? null : cs.id)}
                      className="w-full text-center text-xs text-tertiary font-bold hover:underline py-1 cursor-pointer flex justify-center items-center gap-1"
                    >
                      <span>{isCardExpanded ? 'إخفاء التفاصيل الفنية' : 'تفاصيل الخطة المتبعة'}</span>
                    </button>

                    <AnimatePresence>
                      {isCardExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-outline-variant/10 leading-relaxed text-right"
                        >
                          <h6 className="text-[11px] text-white font-bold mb-2">إجراءات فريق السيو والتقييمات:</h6>
                          <div className="space-y-2 text-[10px] text-on-surface-variant flex flex-col gap-1 text-right">
                            <span className="flex items-center gap-1.5 flex-row-reverse"><CheckSquare className="w-3.5 h-3.5 text-secondary shrink-0" /> تتبع المسببين للتعليقات المسيئة والتبليغ الممنهج</span>
                            <span className="flex items-center gap-1.5 flex-row-reverse"><CheckSquare className="w-3.5 h-3.5 text-secondary shrink-0" /> تفعيل كود QR ذكي متاح بفاتورة الشراء يحفز الرأي الإيجابي</span>
                            <span className="flex items-center gap-1.5 flex-row-reverse"><CheckSquare className="w-3.5 h-3.5 text-secondary shrink-0" /> بناء روابط السنايد والمدونات بكلمة البحث الرئيسية</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bento statistical highlights */}
        <section className="mb-24 py-16 px-8 rounded-3xl bg-surface-container-low/70 border border-outline-variant/10">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-extrabold text-white">إحصائيات مجمعة وتأثير ممتد</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <div className="p-4 flex flex-col items-center">
              <span className="text-tertiary text-4xl font-extrabold font-mono mb-2">+15,000</span>
              <p className="text-xs text-on-surface-variant">تقييم إيجابي محمس وفعلي للمشاريع</p>
            </div>
            <div className="p-4 flex flex-col items-center">
              <span className="text-tertiary text-4xl font-extrabold font-mono mb-2">-420</span>
              <p className="text-xs text-on-surface-variant">تقييم عشوائي/كاذب تمت تصفيته وحذفه بالكامل</p>
            </div>
            <div className="p-4 flex flex-col items-center">
              <span className="text-tertiary text-4xl font-extrabold font-mono mb-2">96%</span>
              <p className="text-xs text-on-surface-variant">نسبة تمدد وصدارة للكلمات المستهدفة</p>
            </div>
          </div>
        </section>

        {/* ROI Profit Calculator interactive mockup */}
        <div className="max-w-4xl mx-auto glass-card p-8 rounded-3xl border border-outline-variant/30 text-right">
          <div className="flex items-center gap-2.5 flex-row-reverse mb-4">
            <div className="w-10 h-10 bg-tertiary/10 text-tertiary rounded-lg flex items-center justify-center">
              <Calculator className="w-5 h-5 text-tertiary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">حاسبة العائد الاستثماري (Estimation Calculator)</h3>
              <p className="text-xs text-on-surface-variant">احسب الأرباح الإضافية المحتملة فور ترقية سمعتك وصدارتك مع فيرتكس ميديا</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-on-surface-variant font-semibold">متوسط عدد العملاء حالياً (شهرياً)</label>
              <input 
                type="number" 
                value={calcCustomers}
                onChange={(e) => setCalcCustomers(Number(e.target.value))}
                className="bg-surface text-white border border-outline-variant rounded-lg p-3 outline-none text-left font-mono text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-on-surface-variant font-semibold">متوسط الفاتورة / سعر الخدمة (جنيه/دولار)</label>
              <input 
                type="number" 
                value={calcTicket}
                onChange={(e) => setCalcTicket(Number(e.target.value))}
                className="bg-surface text-white border border-outline-variant rounded-lg p-3 outline-none text-left font-mono text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-on-surface-variant font-semibold">التقييم الحالي لمشروعك (نجوم)</label>
              <input 
                type="number" 
                step="0.1" 
                min="1.0" 
                max="4.5" 
                value={currentStars}
                onChange={(e) => setCurrentStars(Number(e.target.value))}
                className="bg-surface text-white border border-outline-variant rounded-lg p-3 outline-none text-left font-mono text-sm"
              />
            </div>
          </div>

          {/* Interactive Calculation output panel */}
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant/20 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="text-center font-bold">
              <span className="block text-[10px] text-on-surface-variant uppercase mb-1">الزيادة في المبيعات والعملاء</span>
              <span className="text-tertiary text-2xl font-mono">+{calculateROI().percentageIncrease}%</span>
            </div>

            <div className="text-center font-bold border-y md:border-y-0 md:border-x border-outline-variant/10 py-4 md:py-0">
              <span className="block text-[10px] text-on-surface-variant uppercase mb-1">عملاء جدد شهرياً متوقعين</span>
              <span className="text-secondary text-2xl font-mono">+{calculateROI().extraCustomers} عميل</span>
            </div>

            <div className="text-center font-bold">
              <span className="block text-[10px] text-on-surface-variant uppercase mb-1">العائد والربح الإضافي الشهري المتوقع</span>
              <span className="text-emerald text-2xl font-mono">${calculateROI().extraRevenue}</span>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button 
              onClick={onOpenConsultation}
              className="bg-secondary-container hover:brightness-110 text-white text-xs px-6 py-3 rounded-lg font-bold flex items-center gap-2 flex-row-reverse cursor-pointer transition-all"
            >
              <span>ناقش هذه الحسابات معنا الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
