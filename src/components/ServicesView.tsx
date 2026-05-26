import { ActiveView, FAQ, PricingPlan } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, HelpCircle, ChevronDown, ChevronUp, Landmark, 
  MapPin, Globe, Sparkles, Sliders, ShieldCheck, Mail, Phone, Clock, FileText 
} from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ServicesViewProps {
  setActiveView: (view: ActiveView) => void;
  onOpenConsultation: () => void;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'الأساسية (البداية المحلية)',
    price: 199,
    period: 'شهرياً',
    features: [
      'تهيئة وتحسين الملف التجاري بالكامل لـ Google Business Profile',
      'إدارة وتصنيف الردود على أول 30 مراجعة شهرياً',
      'تحسين الكلمات البحثية المحلية في المحافظة لحصد ثقة غوغل',
      'بناء 15 سيتاتينز (Local Citations) محلي وموثوق',
      'تقرير أداء شهري بسيط وواضح للنتائج والمحركات'
    ],
    isFeatured: false
  },
  {
    id: 'pro',
    name: 'الاحترافية (الهيمنة السوقية)',
    price: 399,
    period: 'شهرياً',
    features: [
      'كل ما في الباقة الأساسية بالكامل بفاعلية مضاعفة',
      'إدارة والرد الاحترافي اللا نهائي لكافة المراجعات الواردة',
      'إستراتيجية ذكية ونشطة لتحفيز عملائك الفعليين للتقييم',
      'حل المشاكل الفنية، وإجلاء الروابط السلبية الكاذبة فور تتبع مسببها',
      'بناء وتوزيع 45 سيتاتينز محلي قوي لرفع المعامل السلبي',
      'لوحة تحكم إحصائية خاصة وتقرير أداء نصف شهري مفصل'
    ],
    isFeatured: true
  },
  {
    id: 'advanced',
    name: 'المتقدمة (حماية وسمعة المؤسسات)',
    price: 799,
    period: 'شهرياً',
    features: [
      'إدارة شاملة لسمعة المؤسسة في خرائط غوغل، فيسبوك والمنصات التخصصية',
      'فريق دعم فني وسيرفر مخصص على مدار الساعة لإدارة الأزمات الطارئة',
      'إنشاء وتوزيع مدونات ومقالات العلاقات العامة المحسنة الـ SEO',
      'سيتاتينز محلي وعالمي لا محدود مع بناء أقوى الروابط الخلفية Backlinks',
      'لوحة تحكم ذكية حرة وإشراف مخصص مع مستشاري فيرتكس لتطوير علامتك',
      'دعم قانوني وفني متكامل لإسقاط والتبليغ عن المراجعات الفاسدة والمنظمة الكاذبة'
    ],
    isFeatured: false
  }
];

const faqs: FAQ[] = [
  {
    id: 1,
    question: 'كم من الوقت يستغرق ظهور النتائج على الخرائط وبحث Google؟',
    answer: 'عادة ما تظهر التحسينات الأولية وزيادة التفاعل والظهور خلال 15 إلى 30 يوماً من بدء العمل المستمر. بالنسبة للتصدر الكامل والنهائي للكلمات الكبيرة شديدة المنافسة في قطاعك، يستغرق الأمر من شهرين إلى 3 أشهر لتمكين الخوارزمية من معالجة قوتك.'
  },
  {
    id: 2,
    question: 'هل آلية تحفيز التقييمات الآمنة لحسابي التجاري؟',
    answer: 'نعم، نعتمد على استراتيجية تحفيز عملاءك الفعليين السعداء عبر تحويل بسيط ذكي وحصري، مع فلترة وتلقي الشكاوى مبدئياً للرد عليها وحلها برأس المال البشري قبل تسجيلها على غوغل. هذا يحميك بنسبة 100% ويحافظ على أمان تصنيفك.'
  },
  {
    id: 3,
    question: 'كيف يتم التعامل مع التقييمات السلبية الكاذبة أو المفتعلة من المنافسين؟',
    answer: 'نقوم بدراسة مصدر المراجعات الفاسدة، ثم نرفع طلباً قانونياً وفنياً مدعوماً ببينة خوارزمية السلوك لشركة Google لإثبات بطلانها وحذفها. بموازاة ذلك، نطلق حملة توجيه مكثفة لتحصيل تقييمات إيجابية قوية تدمر الأثر اللحظي للتخريب.'
  },
  {
    id: 4,
    question: 'ما الذي يجعل فيرتكس ميديا مختلفة عن باقي وكالات السيو التقليدية؟',
    answer: 'نحن لا نكتفي بمجرد تحسين ترتيبك، بل نكثف جهودنا لبناء (معامل ثقة رقمي حقيقي) يقود العميل للثقة بك والاتصال الفوري بفضل التقييمات المنتقاه. نربط السيو التقني بتحسين معدل التحويل والمظهر الخارجي لعلامتك التجارية.'
  }
];

export default function ServicesView({ setActiveView, onOpenConsultation }: ServicesViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [reputationLevel, setReputationLevel] = useState<number>(65); // Vulnerability slider simulation
  const [selectedPlanForModal, setSelectedPlanForModal] = useState<PricingPlan | null>(null);
  const [monthsCount, setMonthsCount] = useState<number>(6);
  const [modalFormData, setModalFormData] = useState({ company: '', phone: '' });
  const [isBuying, setIsBuying] = useState(false);
  const [buySuccess, setBuySuccess] = useState(false);

  const getReputationStatusStr = (level: number) => {
    if (level < 40) return { label: 'هشة / مهددة بالانهيار', color: 'text-error bg-error/10 border-error/20' };
    if (level < 75) return { label: 'متوسطة / تفقد الكثير من العملاء لصالح المنافسين', color: 'text-tertiary bg-tertiary/10 border-tertiary/20' };
    return { label: 'فوق الممتازة / حصانة رقمية كاملة', color: 'text-secondary bg-secondary/10 border-secondary/20' };
  };

  const getCalculatedPrice = (base: number) => {
    const totalRaw = base * monthsCount;
    // Over 6 months discount 15%, 12 months 25%
    if (monthsCount >= 12) return { original: totalRaw, final: Math.round(totalRaw * 0.75), discount: 'خصم 25% للتعاقد السنوي' };
    if (monthsCount >= 6) return { original: totalRaw, final: Math.round(totalRaw * 0.85), discount: 'خصم 15% للتعاقد نصف السنوي' };
    return { original: totalRaw, final: totalRaw, discount: null };
  };

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!modalFormData.phone || !modalFormData.company) {
      alert('الرجاء تعبئة بيانات الهاتف واسم مشروعك');
      return;
    }
    setIsBuying(true);
    setTimeout(() => {
      setIsBuying(false);
      setBuySuccess(true);
      setTimeout(() => {
        setBuySuccess(false);
        setSelectedPlanForModal(null);
        setModalFormData({ company: '', phone: '' });
      }, 4000);
    }, 1500);
  };

  return (
    <div className="grid-pattern min-h-screen py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Introduction */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-xs text-tertiary font-bold tracking-widest block mb-2 uppercase">أسلحتنا الرقمية</span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4">خدمات متكاملة لرفع ظهورك وحماية سمعتك</h1>
          <p className="text-on-surface-variant text-base">باقات وحلول ممتازة نهدف من خلالها لمنح منشأتك المكانة اللائقة والمظهر المشرق الذي يكتسح السوق ويجلب التدفق المستمر ومعدلات الشراء الضخمة.</p>
        </div>

        {/* Detailed Services Bento Grid & Interactive Reputation level indicator */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          
          {/* Card 1: Local SEO items */}
          <div className="glass-card p-8 rounded-2xl border-t-2 border-t-secondary col-span-1 lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 flex-row-reverse">
              <span className="w-8 h-8 rounded bg-secondary-container/10 text-secondary flex items-center justify-center font-bold text-sm">GBP</span>
              <span>محرك تحسين الاستهداف المحلي (Local SEO Engine)</span>
            </h3>
            <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
              تحسين وتهيئة محركات السيو الجغرافي ليس مجرد إدخال كلمات، بل تهيئة وبصمة فنية صارمة تدمر فرص المنافس وتنزلك أولاً في خريطة غوغل لكل باحث بجوارك.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container-high/40 p-4 rounded-xl border border-outline-variant/10 text-right">
                <h5 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5 flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  الملف التجاري المتكامل (GBP Optimizing)
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">شحن الكلمات الذكية، تحديث الصور وتأكيد الساعات والعنوان لمنح غوغل إرشادات ثقة نهائية.</p>
              </div>

              <div className="bg-surface-container-high/40 p-4 rounded-xl border border-outline-variant/10 text-right">
                <h5 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5 flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  برمجة الروابط وعناوين السايتيشنز
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">بناء شبكة تواجد موحدة لعنوانك الفعلي في أكثر من 55 موقعاً للخرائط والخدمات لرفع الموثوقية الجغرافية.</p>
              </div>

              <div className="bg-surface-container-high/40 p-4 rounded-xl border border-outline-variant/10 text-right">
                <h5 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5 flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  تحسين ترتيب المراجعات (Review Rank)
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">جعل التقييمات الإيجابية المتضمنة كلماتك الرئيسية المستهدفة تتربع في أوائل الظهور ليراها العميل كأول دليل.</p>
              </div>

              <div className="bg-surface-container-high/40 p-4 rounded-xl border border-outline-variant/10 text-right">
                <h5 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5 flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  التتبع المباشر وتتبع الصدارة
                </h5>
                <p className="text-xs text-on-surface-variant leading-relaxed">نظام تقني يراقب مكانك الجغرافي يومياً في الكلمات البحثية المختلفة لمد نطاق تأثيرك.</p>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Reputation Indicator Simulation */}
          <div className="glass-card p-8 rounded-2xl border-t-2 border-t-tertiary flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-3">مستشار قياس السمعة التفاعلي</h3>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">اسحب المؤشر لأسفل لمحاكاة وضع سمعتك الرقمية الحالية ومعرفة توصية خبراء "فيرتكس ميديا" لك:</p>
              
              <div className="my-6">
                <div className="flex justify-between text-xs text-on-surface-variant mb-2">
                  <span>خطرة (أقل من 3.2 نجمة)</span>
                  <span>مثالية (4.8 نجمة)</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="100" 
                  value={reputationLevel}
                  onChange={(e) => setReputationLevel(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container border border-outline-variant rounded-lg appearance-none cursor-pointer accent-tertiary"
                />
              </div>

              <div className={`p-4 rounded-xl border text-xs font-semibold mt-4 transition-all duration-300 ${getReputationStatusStr(reputationLevel).color}`}>
                <p className="mb-2">حالة السمعة المتوقعة:</p>
                <p className="text-sm font-bold">{getReputationStatusStr(reputationLevel).label}</p>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/10 mt-6 text-center">
              <p className="text-[11px] text-on-surface-variant mb-3 leading-relaxed">مستوى الحماية الموصى به: <span className="text-white font-bold">{reputationLevel < 60 ? 'باقة الاحترافية الشاملة فوراً' : 'الباقة الأساسية مع الحفاظ الفني'}</span></p>
              <button 
                onClick={onOpenConsultation}
                className="w-full bg-surface-container-high/60 hover:bg-surface-bright/40 text-xs py-2 px-4 rounded-lg border border-outline-variant/20 hover:border-tertiary hover:text-tertiary transition-all cursor-pointer font-bold"
              >
                تواصل لمناقشة التقرير الخاص بك
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Table Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <span className="text-xs text-tertiary font-bold tracking-widest block mb-2 uppercase">باقات الشراكة</span>
            <h2 className="text-3xl font-extrabold text-white">استثمر لضمان تصدرك وسحق المنافسين</h2>
            <p className="text-on-surface-variant text-sm mt-3">اختر الباقة المناسبة لمستوى وحجم أعمالك وابدأ رحلة الصدارة الرقمية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {pricingPlans.map((plan) => (
              <motion.div 
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`glass-card p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden ${
                  plan.isFeatured ? 'border-2 border-secondary shadow-lg shadow-secondary/15' : ''
                }`}
              >
                {plan.isFeatured && (
                  <div className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    الأكثر مبيعاً
                  </div>
                )}

                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{plan.name}</h4>
                  <div className="flex items-baseline gap-2 flex-row-reverse mb-6">
                    <span className="text-4xl font-extrabold text-white font-mono">${plan.price}</span>
                    <span className="text-on-surface-variant text-xs">/ {plan.period}</span>
                  </div>

                  <ul className="space-y-4 text-xs text-on-surface-variant border-t border-outline-variant/10 pt-6">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 flex-row-reverse text-right leading-relaxed">
                        <Check className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-8 border-t border-outline-variant/10">
                  <button 
                    onClick={() => setSelectedPlanForModal(plan)}
                    className={`w-full py-3 px-6 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                      plan.isFeatured 
                        ? 'bg-secondary-container text-white hover:brightness-110 shadow-lg shadow-secondary/20' 
                        : 'bg-surface-container-high hover:bg-surface-bright/20 text-on-surface border border-outline-variant/30'
                    }`}
                  >
                    اشترك في الباقة الآن
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <span className="text-xs text-tertiary font-bold tracking-widest block mb-2 uppercase">الأسئلة الشائعة</span>
            <h2 className="text-2xl font-extrabold text-white">إجابات شافية ومبنية على الشفافية والحقائق</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="glass-card rounded-xl overflow-hidden border border-outline-variant/10">
                  <button 
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full flex justify-between items-center p-5 text-right font-bold text-sm text-white hover:bg-surface-container-high/40 transition-colors flex-row-reverse cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-tertiary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-on-surface-variant" />
                    )}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden bg-surface-container/30 border-t border-outline-variant/10"
                      >
                        <p className="p-5 text-xs text-on-surface-variant leading-relaxed text-right">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Subscription/Order Creator Modal Flow */}
      <AnimatePresence>
        {selectedPlanForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface-container-high max-w-lg w-full rounded-2xl border border-outline-variant/40 shadow-2xl p-6 md:p-8 text-right relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedPlanForModal(null)}
                className="absolute top-4 left-4 p-2 rounded-full hover:bg-surface-bright/20 font-bold text-white transition-all cursor-pointer"
              >
                ✕
              </button>

              <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2 flex-row-reverse">
                <Landmark className="w-5 h-5 text-tertiary" />
                <span>إعداد طلب الاشتراك</span>
              </h4>
              <p className="text-xs text-on-surface-variant mb-6">لقد اخترت باقة: <strong className="text-white">{selectedPlanForModal.name}</strong> (${selectedPlanForModal.price}/شهرياً)</p>

              <form onSubmit={handleOrderSubmit} className="space-y-4">
                
                {/* Contract months duration with reactive discounts calculations */}
                <div className="flex flex-col gap-2">
                  <label className="text-on-surface text-xs font-bold">مدة التعاقد والاشتراك المطلوب:</label>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {[
                      { l: '3 أشهر', v: 3 },
                      { l: '6 أشهر (خصم 15%)', v: 6 },
                      { l: '12 شهر (خصم 25%)', v: 12 }
                    ].map(item => (
                      <button
                        type="button"
                        key={item.v}
                        onClick={() => setMonthsCount(item.v)}
                        className={`py-3 px-1 rounded-lg border font-bold transition-all cursor-pointer ${
                          monthsCount === item.v 
                            ? 'bg-secondary-container text-white border-secondary' 
                            : 'bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-bright/20'
                        }`}
                      >
                        {item.l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live total output panel */}
                <div className="bg-surface p-4 rounded-xl border border-outline-variant/15 text-xs">
                  <div className="flex justify-between flex-row-reverse mb-1.5 text-on-surface-variant">
                    <span>التكلفة الإجمالية الأساسية:</span>
                    <span className="font-mono text-white">${selectedPlanForModal.price * monthsCount}</span>
                  </div>
                  {getCalculatedPrice(selectedPlanForModal.price).discount && (
                    <div className="flex justify-between flex-row-reverse mb-2 text-tertiary">
                      <span>عرض الخصم المطول:</span>
                      <span className="font-bold">{getCalculatedPrice(selectedPlanForModal.price).discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between flex-row-reverse border-t border-outline-variant/10 pt-2 font-bold text-sm text-white">
                    <span>القيمة الإجمالية للتعاقد:</span>
                    <span className="font-mono text-tertiary text-lg">${getCalculatedPrice(selectedPlanForModal.price).final}</span>
                  </div>
                </div>

                {/* Project Inputs */}
                <div className="flex flex-col gap-2">
                  <label className="text-on-surface text-xs font-semibold">اسم الشركة / النشاط التجاري:</label>
                  <input 
                    type="text" 
                    value={modalFormData.company}
                    onChange={(e) => setModalFormData({...modalFormData, company: e.target.value})}
                    placeholder="مثل: عيادة النيل للأسنان"
                    required
                    className="bg-surface text-white border border-outline-variant focus:border-secondary-container focus:ring-1 focus:ring-secondary-container rounded-lg px-4 py-2.5 outline-none text-sm text-right"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-on-surface text-xs font-semibold">رقم هاتف مسؤول التعاقد (واتساب):</label>
                  <input 
                    type="tel" 
                    value={modalFormData.phone}
                    onChange={(e) => setModalFormData({...modalFormData, phone: e.target.value})}
                    placeholder="01001234567"
                    required
                    dir="ltr"
                    className="bg-surface text-white border border-outline-variant focus:border-secondary-container focus:ring-1 focus:ring-secondary-container rounded-lg px-4 py-2.5 outline-none font-mono text-sm text-left"
                  />
                </div>

                {buySuccess && (
                  <div className="p-3 bg-secondary-container/10 border border-secondary/20 text-secondary rounded-lg text-xs font-bold text-center">
                    تم إنشاء وتأكيد كود الحجز الرقمي بنجاح! سيتصل بك فريق الدعم لإنهاء الفاتورة وبدء العمل الفني فورياً.
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlanForModal(null)}
                    className="w-1/3 bg-transparent border border-outline-variant/30 text-on-surface-variant hover:bg-surface-bright/10 rounded-lg text-xs font-semibold py-2.5 cursor-pointer"
                  >
                    إلغاء الأمر
                  </button>

                  <button
                    type="submit"
                    disabled={isBuying}
                    className="w-2/3 bg-secondary-container hover:brightness-110 text-white rounded-lg text-xs font-bold py-2.5 cursor-pointer disabled:opacity-50"
                  >
                    {isBuying ? 'جاري الحجز وتوثيق الخطة...' : 'إرسال وثيقة التعاقد والتفعيل كـ PDF'}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
