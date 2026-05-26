import { ActiveView, Inquiry, Activity } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Bell, Filter, CheckCircle2, Clock, PlaySquare, 
  Trash2, Send, Sparkles, MessageSquare, ShieldAlert, LineChart, 
  Calendar, Star, ChevronDown, CheckSquare, PlusCircle, Volume2
} from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function DashboardView() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([
    { id: '1', clientName: 'أحمد الشناوي', clientInitials: 'أش', service: 'سيو محلي لعيادات الأسنان', status: 'pending', statusLabel: 'قيد المراجعة', date: 'منذ ساعتين' },
    { id: '2', clientName: 'نايل ماركتينج', clientInitials: 'نم', service: 'إزالة روابط سلبية كاذبة', status: 'active', statusLabel: 'جاري التنفيذ', date: 'منذ 5 ساعات' },
    { id: '3', clientName: 'فود كورت للأغذية', clientInitials: 'فك', service: 'باقة الهيمنة المتكاملة', status: 'completed', statusLabel: 'مكتمل بنجاح', date: 'أمس' }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    { id: 'a1', title: 'تمت إزالة مراجعة كاذبة رديئة لـ "فود كورت"', subtitle: 'بسبب خرق سياسة السلوك والمنافسة غير الشريفة', type: 'delivery' },
    { id: 'a2', title: 'مراجعة إيجابية جديدة (٥ نجوم) قادمة لـ "الشناوي"', subtitle: 'مكتوبة بواسطة مراجع حقيقي مستقل', type: 'join' },
    { id: 'a3', title: 'تحديث خريطة غوغل لمركز كليوباترا', subtitle: 'ضبط الكلمات المفتاحية في العنوان الفرعي بنجاح', type: 'edit' }
  ]);

  // Review Simulator states
  const [sim评论Author, setSim评论Author] = useState('شريف فوزي');
  const [sim评论Content, setSim评论Content] = useState('مطعم سيئ جداً والخدمة بطيئة، لم يعجبني التعامل أبداً!');
  const [sim评论Rating, setSim评论Rating] = useState(2);
  const [aiResponseText, setAiResponseText] = useState('');
  const [isGeneratingResponse, setIsGeneratingResponse] = useState(false);

  // Negative link tracker states
  const [negLink, setNegLink] = useState('');
  const [trackedLinks, setTrackedLinks] = useState<{ url: string; status: 'tracking' | 'done'; id: string }[]>([]);

  // Add inquiry draft
  const [newClientName, setNewClientName] = useState('');
  const [newService, setNewService] = useState('سيو محلي لعيادات الأسنان');

  const addInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!newClientName) return;
    const newInq: Inquiry = {
      id: Date.now().toString(),
      clientName: newClientName,
      clientInitials: newClientName.slice(0, 2),
      service: newService,
      status: 'pending',
      statusLabel: 'معلق',
      date: 'الآن'
    };
    setInquiries([newInq, ...inquiries]);
    setNewClientName('');
  };

  const changeInquiryStatus = (id: string, newStatus: 'pending' | 'active' | 'completed') => {
    setInquiries(inquiries.map(inq => {
      if (inq.id === id) {
        let label = 'معلق';
        if (newStatus === 'active') label = 'جاري التنفيذ';
        if (newStatus === 'completed') label = 'مكتمل بنجاح';
        return { ...inq, status: newStatus, statusLabel: label };
      }
      return inq;
    }));
  };

  const deleteInquiry = (id: string) => {
    setInquiries(inquiries.filter(inq => inq.id !== id));
  };

  // Generate AI Response matching backend proxy or fallback local
  const handleGenerateAIResponse = async () => {
    if (!sim评论Content) return;
    setIsGeneratingResponse(true);
    setAiResponseText('');

    try {
      // Call endpoint `/api/gemini/respond` which we will code inside server.ts!
      const res = await fetch('/api/gemini/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating: sim评论Rating,
          comment: sim评论Content,
          author: sim评论Author
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAiResponseText(data.response);
      } else {
        throw new Error('API request failed, fallback to local model');
      }
    } catch (err) {
      // Flawless elegant Arab local generator fallback
      setTimeout(() => {
        let response = '';
        if (sim评论Rating <= 2) {
          response = `أهلاً بك أستاذ ${sim评论Author}، نأسف جداً لسماع أن تجربتك لم تكن بالمستوى المطلوب. نحن في فيرتكس نأخذ الشكاوى بجدية تامة. هل يمكنك تزويدنا برقم هاتفك وتفاصيل أكثر عبر الرسائل الخاصة لنتمكن من حل المشكلة وتعويضك فوراً؟ رضاكم هو هدفنا الأساسي.`;
        } else {
          response = `شكراً جزيلاً أستاذ ${sim评论Author} على تقييمك الرائع وتجربتك الإيجابية! يسعدنا جداً فخرك بخدماتنا، ونتطلع دوماً لتقديم الأفضل لخدمتكم وضمان صدارتكم دوماً.`;
        }
        setAiResponseText(response);
      }, 1000);
    } finally {
      setIsGeneratingResponse(false);
    }
  };

  // Negative link tracker simulation
  const handleTrackLink = (e: FormEvent) => {
    e.preventDefault();
    if (!negLink) return;
    const item = { url: negLink, status: 'tracking' as const, id: Date.now().toString() };
    setTrackedLinks([item, ...trackedLinks]);
    setNegLink('');

    // Simulate completion
    setTimeout(() => {
      setTrackedLinks(prev => prev.map(l => l.id === item.id ? { ...l, status: 'done' as const } : l));
    }, 4000);
  };

  return (
    <div className="grid-pattern min-h-screen py-10 px-6 md:px-12 text-right">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Dashboard Title Hero */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/10 pb-6 flex-row-reverse">
          <div className="text-right">
            <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2 flex-row-reverse">
              <Sparkles className="w-6 h-6 text-tertiary animate-pulse" />
              <span>لوحة الإشراف والمراقبة الذكية</span>
            </h1>
            <p className="text-xs text-on-surface-variant font-medium mt-1">بوابة فيرتكس لاختبار المراجعات وادارة الطلبات والروابط السلبية لتأكيد الصدارة</p>
          </div>
          <div className="flex gap-2 font-mono text-xs bg-surface-container p-2.5 rounded-lg border border-outline-variant/15 text-on-surface-variant flex-row-reverse">
            <span>تاريخ اليوم: {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Dashboard Stat Totals Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-surface-container-low/60 p-5 rounded-xl border border-outline-variant/15 flex items-center justify-between flex-row-reverse">
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant uppercase font-bold block mb-1">الاستفسارات النشطة</span>
              <span className="text-2xl font-black text-white">{inquiries.length}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">✓</div>
          </div>

          <div className="bg-surface-container-low/60 p-5 rounded-xl border border-outline-variant/15 flex items-center justify-between flex-row-reverse">
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant uppercase font-bold block mb-1">متوسط تقييم المحافظ السحابية</span>
              <span className="text-2xl font-black text-tertiary">4.84 / 5</span>
            </div>
            <div className="flex text-tertiary">★</div>
          </div>

          <div className="bg-surface-container-low/60 p-5 rounded-xl border border-outline-variant/15 flex items-center justify-between flex-row-reverse">
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant uppercase font-bold block mb-1">الروابط السلبية تحت الملاحظة</span>
              <span className="text-2xl font-black text-white">{trackedLinks.filter(l => l.status === 'tracking').length}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-error/10 text-error flex items-center justify-center">⚠</div>
          </div>

          <div className="bg-surface-container-low/60 p-5 rounded-xl border border-outline-variant/15 flex items-center justify-between flex-row-reverse">
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant uppercase font-bold block mb-1">حالة الحماية الرقمية للأصول</span>
              <span className="text-2xl font-black text-emerald-fixed">آمنة بنسبة %99</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald/10 text-emerald flex items-center justify-center">🔒</div>
          </div>
        </div>

        {/* Column grid for core components */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left/Middle Column (Review Simulator and negative link locator) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Google Maps Review Simulator Widget with AI responder */}
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/15 text-right space-y-6">
              <div className="flex items-center gap-2.5 flex-row-reverse">
                <div className="w-9 h-9 rounded bg-tertiary/10 text-tertiary flex items-center justify-center">
                  <Star className="w-5 h-5 fill-tertiary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">محاكاة وتحليل مراجعات Google Maps</h3>
                  <p className="text-[11px] text-on-surface-variant">اختبر الذكاء الاصطناعي لفيرتكس في صياغة الردود الودية واحتواء المراجعات الصعبة</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-on-surface font-semibold">اسم صاحب المراجعة:</label>
                  <input 
                    type="text" 
                    value={sim评论Author}
                    onChange={(e) => setSim评论Author(e.target.value)}
                    className="bg-surface text-white border border-outline-variant rounded-lg p-2.5 outline-none text-sm text-right font-semibold"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-on-surface font-semibold">مستوى النجوم في المراجعة:</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(starValue => (
                      <button
                        key={starValue}
                        onClick={() => setSim评论Rating(starValue)}
                        type="button"
                        className={`p-2 rounded border flex-1 text-center font-bold font-mono transition-colors text-xs cursor-pointer ${
                          sim评论Rating === starValue 
                            ? 'bg-tertiary text-on-tertiary border-tertiary' 
                            : 'bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-bright/20'
                        }`}
                      >
                        {starValue} ★
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-on-surface font-semibold">مضمون المراجعة / المشكلة أو الثناء كما كتب العميل:</label>
                <textarea 
                  value={sim评论Content}
                  onChange={(e) => setSim评论Content(e.target.value)}
                  rows={3}
                  className="bg-surface text-white border border-outline-variant rounded-lg p-3 outline-none text-right text-xs"
                />
              </div>

              <div className="flex justify-end gap-3 flex-row-reverse pt-2">
                <button
                  onClick={handleGenerateAIResponse}
                  disabled={isGeneratingResponse}
                  className="bg-secondary-container hover:brightness-110 text-white rounded-lg text-xs font-bold px-6 py-2.5 flex items-center gap-2 flex-row-reverse cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-tertiary" />
                  <span>{isGeneratingResponse ? 'جاري الصياغة الفلسفية للرد...' : 'توليد رد ذكي بالذكاء الاصطناعي'}</span>
                </button>

                {/* Clear / Preset toggle */}
                <button
                  onClick={() => {
                    setSim评论Author('رنا السويدي');
                    setSim评论Content('الموقع نظيف والتقييمات ممتازة، ممتنة جداً للتعامل الراقي معكم وسأزوركم مجدداً!');
                    setSim评论Rating(5);
                  }}
                  className="bg-transparent hover:bg-surface-bright/20 text-on-surface-variant border border-outline-variant/30 text-xs px-4 py-2 rounded-lg cursor-pointer"
                >
                  تعيين تقييم نموذج إيجابي
                </button>
              </div>

              {/* Response output display */}
              <AnimatePresence>
                {aiResponseText && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="p-5 bg-secondary-container/5 rounded-2xl border border-secondary/15 space-y-3"
                  >
                    <div className="flex justify-between items-center flex-row-reverse text-xs">
                      <span className="font-bold text-secondary">الرد الذكي الذاتي المقترح (Gemini AI Response):</span>
                      <span className="text-[10px] text-on-surface-variant bg-surface px-2 py-0.5 rounded border border-outline-variant/10">جاهز للنسخ والنشر</span>
                    </div>
                    <p className="text-xs text-white leading-relaxed">{aiResponseText}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Negative link tracker widget and legal filter simulation */}
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/15 text-right space-y-6">
              <div className="flex items-center gap-2.5 flex-row-reverse">
                <div className="w-9 h-9 rounded bg-error/10 text-error flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5 text-error" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">متعقب وحاجب الإساءات والروابط السلبية</h3>
                  <p className="text-[11px] text-on-surface-variant">قم بمدنا برابط كاذب أو مراجعة مسيئة مشبوهة لبدء التبليغ والتصفية الفنية الفورية</p>
                </div>
              </div>

              <form onSubmit={handleTrackLink} className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="url" 
                  value={negLink}
                  onChange={(e) => setNegLink(e.target.value)}
                  placeholder="أدخل رابط المراجعة أو المقال السلبي المزيف هنا (http://...)"
                  required
                  dir="ltr"
                  className="bg-surface text-white border border-outline-variant rounded-lg p-2.5 outline-none text-left flex-1 font-mono text-xs"
                />
                <button
                  type="submit"
                  className="bg-error hover:bg-error-fixed text-white font-bold text-xs py-2.5 px-6 rounded-lg cursor-pointer"
                >
                  بدء التتبع والاعتراض الفني
                </button>
              </form>

              {/* Track list queue view */}
              {trackedLinks.length > 0 && (
                <div className="border border-outline-variant/10 rounded-xl overflow-hidden divide-y divide-outline-variant/10 text-xs">
                  {trackedLinks.map(link => (
                    <div key={link.id} className="p-3 bg-surface/40 flex justify-between items-center flex-row-reverse">
                      <span className="font-mono text-[10px] truncate max-w-sm text-left">{link.url}</span>
                      <div className="flex items-center gap-2 flex-row-reverse">
                        {link.status === 'tracking' ? (
                          <span className="inline-flex items-center gap-1 flex-row-reverse text-tertiary animate-pulse font-bold text-[10px]">
                            <span>جاري معالجة الشكوى والمراجع..</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 flex-row-reverse text-emerald font-bold text-[10px]">
                            <span>✓ تم التبليغ وبانتظار الإزالة</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Spline chart visualization for rating trends */}
            <div className="glass-card p-6 rounded-2xl border border-outline-variant/15 text-right space-y-4">
              <h3 className="text-base font-bold text-white">ارتفاع مؤشر السمعة الرقمي لشركات فيرتكس (تتبع الأشهر)</h3>
              
              {/* Responsive custom rendered SVG spline line chart */}
              <div className="relative pt-6">
                <svg viewBox="0 0 500 150" className="w-full h-32 text-secondary shrink-0">
                  <path 
                    d="M0,120 Q80,110 160,80 T320,40 T480,10" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5"
                    className="text-secondary"
                  />
                  <path 
                    d="M0,120 Q80,110 160,80 T320,40 T480,10 L500,150 L0,150 Z" 
                    fill="url(#chartGradient)" 
                    opacity="0.12"
                  />
                  
                  {/* Anchors point */}
                  <circle cx="160" cy="80" r="5" className="fill-tertiary animate-bounce" />
                  <circle cx="320" cy="40" r="5" className="fill-secondary" />
                  <circle cx="480" cy="10" r="6" className="fill-emerald animate-pulse" />

                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0053db" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* X labels mapping scale */}
                <div className="flex justify-between text-[10px] text-on-surface-variant font-mono mt-3">
                  <span>الوضع الأولي (٢.١)</span>
                  <span>الربع الأول (٣.٤)</span>
                  <span>نصف السنوي (٤.٢)</span>
                  <span>التصدر الكامل (٤.٨)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Manage inquiries list and add client draft) */}
          <div className="space-y-8">
            
            {/* 1. Add instant inquiry form */}
            <div className="glass-card p-6 rounded-2xl border border-outline-variant/15 text-right space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5 flex-row-reverse">
                <PlusCircle className="w-4 h-4 text-secondary" />
                <span>إدراج استفسار أو براند جديد يدوياً</span>
              </h4>

              <form onSubmit={addInquiry} className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-on-surface font-semibold">اسم العميل المقترح:</label>
                  <input 
                    type="text" 
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    required
                    placeholder="مثال: هايبر وان - التجمع"
                    className="bg-surface text-white border border-outline-variant rounded-lg p-2 outline-none text-xs text-right"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-on-surface font-semibold">الباقة الخدمية المطلوبة:</label>
                  <select
                    value={newService}
                    onChange={(e) => setNewService(e.target.value)}
                    className="bg-surface text-white border border-outline-variant rounded-lg p-2 outline-none text-xs text-right"
                  >
                    <option value="سيو محلي لعيادات الأسنان">سيو محلي لعيادات الأسنان</option>
                    <option value="باقة الهيمنة المتكاملة">باقة الهيمنة المتكاملة</option>
                    <option value="إجلاء الروابط السلبية الكاذبة">إجلاء الروابط السلبية الكاذبة</option>
                    <option value="العلاقات العامة وبناء البراند">العلاقات العامة وبناء البراند</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary-container hover:brightness-110 text-white font-bold text-xs py-2 rounded-lg cursor-pointer"
                >
                  إدراج الاستفسار فورياً للتواصل
                </button>
              </form>
            </div>

            {/* 2. List in flight inquiries under management */}
            <div className="glass-card p-6 rounded-2xl border border-outline-variant/15 text-right space-y-4">
              <h4 className="text-sm font-bold text-white">الاستفسارات المحجوزة بالسيستم</h4>

              <div className="space-y-3.5">
                {inquiries.map(inq => (
                  <div key={inq.id} className="p-3 bg-surface/60 rounded-xl border border-outline-variant/10 text-xs flex justify-between items-center flex-row-reverse gap-3">
                    <div className="flex items-center gap-2.5 flex-row-reverse text-right">
                      <div className="w-8 h-8 rounded-full bg-secondary-container/10 text-secondary flex items-center justify-center font-bold text-[10px] shrink-0">
                        {inq.clientInitials}
                      </div>
                      <div>
                        <h5 className="font-bold text-white">{inq.clientName}</h5>
                        <p className="text-[10px] text-on-surface-variant leading-none mt-1">{inq.service}</p>
                      </div>
                    </div>

                    <div className="text-left shrink-0">
                      {/* Active toggler configuration buttons */}
                      <div className="flex gap-1.5 justify-end">
                        <button 
                          onClick={() => changeInquiryStatus(inq.id, 'active')}
                          className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${inq.status === 'active' ? 'bg-secondary text-white' : 'bg-surface border border-outline-variant/30 text-on-surface-variant'}`}
                        >
                          تفعيل
                        </button>
                        <button 
                          onClick={() => changeInquiryStatus(inq.id, 'completed')}
                          className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${inq.status === 'completed' ? 'bg-emerald text-white' : 'bg-surface border border-outline-variant/30 text-on-surface-variant'}`}
                        >
                          أكمل
                        </button>
                        <button 
                          onClick={() => deleteInquiry(inq.id)}
                          className="p-1 text-on-surface-variant hover:text-error hover:bg-surface-bright/20 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="block text-[8px] text-on-surface-variant mt-1.5 text-left">{inq.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Live Platform Activities feed */}
            <div className="glass-card p-6 rounded-2xl border border-outline-variant/15 text-right space-y-4">
              <h4 className="text-sm font-bold text-white">سجل العمليات الآلية والأحداث الحية</h4>
              
              <div className="space-y-4">
                {activities.map(act => (
                  <div key={act.id} className="text-right border-r-2 border-r-secondary/40 pr-4 py-1 flex flex-col gap-0.5">
                    <h6 className="text-[11px] font-bold text-white">{act.title}</h6>
                    <span className="text-[9px] text-on-surface-variant leading-tight">{act.subtitle}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
