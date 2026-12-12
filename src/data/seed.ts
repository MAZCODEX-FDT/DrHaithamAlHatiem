import type { DB, Faq, Review, Service, Settings, Tip } from './types.ts'

/* ───────────────────────── Services ───────────────────────── */

export const services: Service[] = [
  {
    id: 'svc-varicose',
    slug: 'varicose-veins',
    icon: 'varicose',
    order: 1,
    featured: true,
    active: true,
    title: { en: 'Varicose veins', ar: 'دوالي الساقين' },
    short: {
      en: 'Swollen, twisted veins treated without open surgery — most patients walk out the same day.',
      ar: 'علاج الأوردة المتضخمة والمتعرجة دون جراحة مفتوحة — ومعظم المرضى يعودون للمنزل في نفس اليوم.',
    },
    body: {
      en: 'Varicose veins are swollen, twisted veins caused by weak valves that let blood pool in the legs. They can cause heaviness, aching, night cramps and, over time, skin changes around the ankle. A duplex Doppler scan maps exactly which veins are failing, so treatment targets the cause — not just what you can see.',
      ar: 'الدوالي أوردة متضخمة ومتعرجة سببها ضعف الصمامات الذي يسمح للدم بالتجمع في الساقين. قد تسبب ثقلاً وألماً وتقلصات ليلية، ومع الوقت تغيرات في الجلد حول الكاحل. يحدد فحص الدوبلر بدقة الأوردة المصابة، ليستهدف العلاج السبب الحقيقي لا الظاهر فقط.',
    },
    symptoms: [
      { en: 'Heavy, aching legs by the end of the day', ar: 'ثقل وألم في الساقين في آخر اليوم' },
      { en: 'Visible bulging or twisted veins', ar: 'أوردة بارزة أو متعرجة واضحة' },
      { en: 'Ankle swelling and night cramps', ar: 'تورم الكاحل وتقلصات ليلية' },
      { en: 'Itching or darkening of the skin', ar: 'حكة أو اسمرار في الجلد' },
    ],
    treatments: [
      { en: 'Endovenous laser / radiofrequency ablation', ar: 'الكي الحراري بالليزر أو الترددات الراديوية' },
      { en: 'Foam sclerotherapy', ar: 'الحقن بالرغوة' },
      { en: 'Ambulatory phlebectomy', ar: 'استئصال الأوردة الدقيقة' },
      { en: 'Medical compression plan', ar: 'خطة الجوارب الضاغطة الطبية' },
    ],
    duration: { en: '45–60 min · day case', ar: '٤٥–٦٠ دقيقة · بدون مبيت' },
  },
  {
    id: 'svc-arterial',
    slug: 'arterial-disease',
    icon: 'arterial',
    order: 2,
    featured: true,
    active: true,
    title: { en: 'Arterial blockage', ar: 'انسداد الشرايين' },
    short: {
      en: 'Leg pain on walking can come from narrowed arteries. A 15-minute Doppler scan tells us for sure.',
      ar: 'ألم الساق أثناء المشي قد يكون سببه ضيق الشرايين. فحص دوبلر لمدة ١٥ دقيقة يحسم الأمر.',
    },
    body: {
      en: 'Peripheral arterial disease narrows the arteries that carry blood to the legs. The classic sign is calf pain on walking that eases with rest. We measure your ankle–brachial index (ABI), scan the arteries and agree a plan — from supervised walking and medication to balloon angioplasty and stenting through a pinhole.',
      ar: 'مرض الشرايين الطرفية يضيّق الشرايين التي تغذي الساقين. العلامة المعتادة ألم في السمانة أثناء المشي يزول مع الراحة. نقيس مؤشر الكاحل والعضد، ونفحص الشرايين، ثم نتفق على خطة — من المشي المنتظم والأدوية إلى التوسيع بالبالون والدعامات عبر ثقب صغير.',
    },
    symptoms: [
      { en: 'Calf pain on walking that eases with rest', ar: 'ألم السمانة أثناء المشي يزول بالراحة' },
      { en: 'Cold or pale feet', ar: 'برودة أو شحوب القدمين' },
      { en: 'Slow-healing wounds on the toes', ar: 'جروح بطيئة الالتئام في الأصابع' },
      { en: 'Weak pulses in the feet', ar: 'ضعف النبض في القدمين' },
    ],
    treatments: [
      { en: 'Balloon angioplasty', ar: 'التوسيع بالبالون' },
      { en: 'Stenting', ar: 'تركيب الدعامات' },
      { en: 'Bypass surgery', ar: 'جراحة التحويل الشرياني' },
      { en: 'Risk-factor & walking programme', ar: 'برنامج المشي وضبط عوامل الخطورة' },
    ],
    duration: { en: '60–120 min · short stay', ar: '٦٠–١٢٠ دقيقة · إقامة قصيرة' },
  },
  {
    id: 'svc-diabetic',
    slug: 'diabetic-foot',
    icon: 'diabetic',
    order: 3,
    featured: true,
    active: true,
    title: { en: 'Diabetic foot', ar: 'القدم السكري' },
    short: {
      en: 'Restoring blood flow and healing wounds early — the most important step in saving a limb.',
      ar: 'استعادة تدفق الدم وعلاج الجروح مبكراً — أهم خطوة للحفاظ على الطرف.',
    },
    body: {
      en: 'Diabetes affects both the nerves and the arteries of the feet. A small wound that will not heal is a warning sign. We assess circulation, clean and protect the wound, and where blood flow is reduced, open the arteries so the foot can heal — working closely with your diabetes doctor.',
      ar: 'يؤثر السكري على أعصاب القدم وشرايينها معاً. الجرح الصغير الذي لا يلتئم علامة تحذيرية. نقيّم الدورة الدموية، وننظف الجرح ونحميه، وعند ضعف التدفق نفتح الشرايين حتى تلتئم القدم — بالتنسيق مع طبيب السكري المعالج.',
    },
    symptoms: [
      { en: 'A wound or ulcer that will not heal', ar: 'جرح أو قرحة لا تلتئم' },
      { en: 'Colour change in the toes', ar: 'تغير لون أصابع القدم' },
      { en: 'Numbness or burning', ar: 'تنميل أو حرقان' },
      { en: 'Swelling, redness or infection', ar: 'تورم أو احمرار أو التهاب' },
    ],
    treatments: [
      { en: 'Limb-salvage revascularisation', ar: 'إعادة التروية للحفاظ على الطرف' },
      { en: 'Specialist wound care', ar: 'رعاية متخصصة للجروح' },
      { en: 'Offloading & footwear advice', ar: 'تخفيف الضغط وإرشادات الأحذية' },
      { en: 'Shared care with your diabetologist', ar: 'متابعة مشتركة مع طبيب السكري' },
    ],
    duration: { en: 'Programme of care', ar: 'برنامج رعاية متكامل' },
  },
  {
    id: 'svc-endovascular',
    slug: 'endovascular-repair',
    icon: 'endovascular',
    order: 4,
    featured: true,
    active: true,
    title: { en: 'Endovascular repair', ar: 'القسطرة الطرفية' },
    short: {
      en: 'Treating arteries from the inside through a pinhole — less pain, faster recovery.',
      ar: 'علاج الشرايين من الداخل عبر ثقب صغير — ألم أقل وتعافٍ أسرع.',
    },
    body: {
      en: 'Endovascular surgery uses fine wires, balloons and stents guided by live X-ray imaging to repair vessels from the inside. For many patients it replaces a long open operation with a procedure through a needle puncture in the groin or arm, and a much shorter recovery.',
      ar: 'تعتمد الجراحة داخل الأوعية على أسلاك دقيقة وبالونات ودعامات توجَّه بالأشعة الحية لإصلاح الأوعية من الداخل. ولكثير من المرضى تحل محل العملية المفتوحة الطويلة، عبر ثقب إبرة في أعلى الفخذ أو الذراع، مع فترة تعافٍ أقصر بكثير.',
    },
    symptoms: [
      { en: 'Narrowed or blocked arteries', ar: 'شرايين متضيقة أو مسدودة' },
      { en: 'Aneurysm suitable for stent-graft', ar: 'تمدد مناسب للدعامة المغطاة' },
      { en: 'Failing dialysis access', ar: 'ضعف وصلة الغسيل الكلوي' },
      { en: 'Patients at high risk for open surgery', ar: 'مرضى بخطورة عالية للجراحة المفتوحة' },
    ],
    treatments: [
      { en: 'Angioplasty & stenting', ar: 'التوسيع والدعامات' },
      { en: 'EVAR stent-graft', ar: 'الدعامة المغطاة للأورطي' },
      { en: 'Thrombectomy', ar: 'إزالة الجلطات بالقسطرة' },
      { en: 'Embolisation', ar: 'الانصمام العلاجي' },
    ],
    duration: { en: '1–3 hours · 0–2 nights', ar: '١–٣ ساعات · ٠–٢ ليلة' },
  },
  {
    id: 'svc-dialysis',
    slug: 'dialysis-access',
    icon: 'dialysis',
    order: 5,
    featured: false,
    active: true,
    title: { en: 'Dialysis access', ar: 'وصلات الغسيل الكلوي' },
    short: {
      en: 'Creating and maintaining fistulas that last — planned around your arm and your life.',
      ar: 'إنشاء وصلات شريانية وريدية تدوم والحفاظ عليها — بتخطيط يناسب ذراعك وحياتك.',
    },
    body: {
      en: 'A well-planned arteriovenous fistula is the lifeline for patients on haemodialysis. We map the arm veins with ultrasound, create the fistula under local anaesthesia, follow it until it matures, and treat narrowing early with balloon angioplasty so it keeps working.',
      ar: 'الوصلة الشريانية الوريدية المخطط لها جيداً هي شريان الحياة لمرضى الغسيل الدموي. نرسم خريطة أوردة الذراع بالموجات الصوتية، وننشئ الوصلة بتخدير موضعي، ونتابعها حتى تنضج، ونعالج أي ضيق مبكراً بالبالون لتستمر في العمل.',
    },
    symptoms: [
      { en: 'Starting haemodialysis soon', ar: 'بدء الغسيل الكلوي قريباً' },
      { en: 'Weak thrill or poor flow in fistula', ar: 'ضعف الرعشة أو التدفق في الوصلة' },
      { en: 'Arm swelling', ar: 'تورم الذراع' },
      { en: 'Prolonged bleeding after dialysis', ar: 'نزيف مطول بعد الغسيل' },
    ],
    treatments: [
      { en: 'AV fistula creation', ar: 'إنشاء وصلة شريانية وريدية' },
      { en: 'AV graft', ar: 'وصلة صناعية' },
      { en: 'Fistuloplasty', ar: 'توسيع الوصلة بالبالون' },
      { en: 'Vein mapping', ar: 'رسم خريطة الأوردة' },
    ],
    duration: { en: '60–90 min · local anaesthesia', ar: '٦٠–٩٠ دقيقة · تخدير موضعي' },
  },
  {
    id: 'svc-dvt',
    slug: 'venous-thrombosis',
    icon: 'dvt',
    order: 6,
    featured: false,
    active: true,
    title: { en: 'Venous thrombosis (DVT)', ar: 'جلطات الأوردة العميقة' },
    short: {
      en: 'Fast assessment of a swollen, painful leg — and a plan to protect the veins long-term.',
      ar: 'تقييم سريع للساق المتورمة والمؤلمة — وخطة لحماية الأوردة على المدى الطويل.',
    },
    body: {
      en: 'A deep vein thrombosis is a clot in a deep vein, usually in the leg. It needs prompt diagnosis to prevent the clot travelling to the lungs and to reduce long-term leg swelling. A duplex scan confirms the diagnosis the same visit, and selected patients benefit from catheter-directed clot removal.',
      ar: 'جلطة الأوردة العميقة تخثر في وريد عميق، غالباً في الساق. تحتاج تشخيصاً سريعاً لمنع انتقال الجلطة إلى الرئة وتقليل التورم المزمن. يؤكد فحص الدوبلر التشخيص في نفس الزيارة، وبعض المرضى يستفيدون من إذابة الجلطة أو إزالتها بالقسطرة.',
    },
    symptoms: [
      { en: 'Sudden swelling of one leg', ar: 'تورم مفاجئ في ساق واحدة' },
      { en: 'Calf pain or tenderness', ar: 'ألم أو إيلام في السمانة' },
      { en: 'Warm, reddish skin', ar: 'سخونة واحمرار الجلد' },
      { en: 'Recent travel, surgery or immobility', ar: 'سفر أو جراحة أو قلة حركة مؤخراً' },
    ],
    treatments: [
      { en: 'Same-day duplex diagnosis', ar: 'تشخيص بالدوبلر في نفس اليوم' },
      { en: 'Anticoagulation plan', ar: 'خطة السيولة' },
      { en: 'Catheter-directed thrombolysis', ar: 'إذابة الجلطة بالقسطرة' },
      { en: 'Post-thrombotic care', ar: 'رعاية ما بعد الجلطة' },
    ],
    duration: { en: 'Same-day assessment', ar: 'تقييم في نفس اليوم' },
  },
  {
    id: 'svc-aneurysm',
    slug: 'aortic-aneurysm',
    icon: 'aneurysm',
    order: 7,
    featured: false,
    active: true,
    title: { en: 'Aortic aneurysm', ar: 'تمدد الشريان الأورطي' },
    short: {
      en: 'Careful surveillance and, when needed, stent-graft repair through the groin.',
      ar: 'متابعة دقيقة، وعند الحاجة إصلاح بالدعامة المغطاة عبر أعلى الفخذ.',
    },
    body: {
      en: 'An abdominal aortic aneurysm is a weakened, widened section of the main artery in the abdomen. Most cause no symptoms and are found on a scan. Small aneurysms are watched with regular ultrasound; larger ones are repaired — often with an endovascular stent-graft (EVAR) rather than open surgery.',
      ar: 'تمدد الأورطي البطني منطقة ضعيفة ومتسعة في الشريان الرئيسي بالبطن. غالباً لا يسبب أعراضاً ويُكتشف بالأشعة. التمددات الصغيرة تُتابع بالموجات الصوتية بانتظام، والكبيرة تُصلح — غالباً بالدعامة المغطاة بدلاً من الجراحة المفتوحة.',
    },
    symptoms: [
      { en: 'Often no symptoms', ar: 'غالباً بدون أعراض' },
      { en: 'Pulsating feeling in the abdomen', ar: 'إحساس بنبض في البطن' },
      { en: 'Deep back or abdominal pain', ar: 'ألم عميق في الظهر أو البطن' },
      { en: 'Family history or long-term smoking', ar: 'تاريخ عائلي أو تدخين لفترة طويلة' },
    ],
    treatments: [
      { en: 'Ultrasound surveillance', ar: 'متابعة بالموجات الصوتية' },
      { en: 'EVAR stent-graft', ar: 'الدعامة المغطاة' },
      { en: 'Open repair', ar: 'الإصلاح الجراحي المفتوح' },
      { en: 'Blood-pressure optimisation', ar: 'ضبط ضغط الدم' },
    ],
    duration: { en: 'Planned procedure', ar: 'إجراء مخطط' },
  },
  {
    id: 'svc-doppler',
    slug: 'doppler-scan',
    icon: 'doppler',
    order: 8,
    featured: false,
    active: true,
    title: { en: 'Duplex Doppler scan', ar: 'فحص الدوبلر' },
    short: {
      en: 'A painless ultrasound that shows how blood flows through your veins and arteries.',
      ar: 'موجات صوتية بلا ألم تُظهر كيف يتدفق الدم في الأوردة والشرايين.',
    },
    body: {
      en: 'Duplex ultrasound combines a picture of the vessel with a measurement of blood flow. It is painless, uses no radiation and is done in the clinic. Most vascular decisions start here, and you see the images with the doctor as they are explained.',
      ar: 'يجمع فحص الدوبلر بين صورة الوعاء وقياس تدفق الدم فيه. لا ألم ولا إشعاع، ويُجرى داخل العيادة. معظم القرارات في جراحة الأوعية تبدأ من هنا، وتشاهد الصور مع الطبيب أثناء شرحها.',
    },
    symptoms: [
      { en: 'Leg pain, swelling or heaviness', ar: 'ألم أو تورم أو ثقل في الساق' },
      { en: 'Before and after vascular procedures', ar: 'قبل وبعد إجراءات الأوعية' },
      { en: 'Diabetes with foot symptoms', ar: 'سكري مع أعراض بالقدم' },
      { en: 'Suspected clot', ar: 'اشتباه في جلطة' },
    ],
    treatments: [
      { en: 'Venous reflux study', ar: 'دراسة ارتجاع الأوردة' },
      { en: 'Arterial duplex & ABI', ar: 'دوبلر الشرايين ومؤشر الكاحل' },
      { en: 'Carotid duplex', ar: 'دوبلر الشرايين السباتية' },
      { en: 'Fistula assessment', ar: 'تقييم الوصلة' },
    ],
    duration: { en: '15–30 min · in clinic', ar: '١٥–٣٠ دقيقة · بالعيادة' },
  },
]

/* ───────────────────────── Health tips ───────────────────────── */

export const tips: Tip[] = [
  {
    id: 'tip-1',
    slug: 'heavy-legs-end-of-day',
    category: { en: 'Veins', ar: 'الأوردة' },
    title: { en: 'Why do my legs feel heavy at the end of the day?', ar: 'لماذا أشعر بثقل في ساقيّ آخر اليوم؟' },
    excerpt: {
      en: 'Heaviness that improves when you raise your legs is often a sign of weak vein valves — and it is very treatable.',
      ar: 'الثقل الذي يتحسن عند رفع الساقين غالباً علامة على ضعف صمامات الأوردة — وعلاجه متاح وسهل.',
    },
    body: {
      en: 'Your leg veins carry blood upwards against gravity using one-way valves. When those valves weaken, blood pools in the lower leg after hours of standing or sitting, causing heaviness, aching and ankle swelling.\n\nSimple steps help: walk often, raise your legs for 15 minutes in the evening and avoid standing still for long periods. If the symptoms persist, a 15-minute Doppler scan shows exactly which veins are affected.\n\nToday most varicose veins are treated from the inside through a needle, under local anaesthesia, and you walk out the same day.',
      ar: 'تحمل أوردة الساق الدم إلى أعلى عكس الجاذبية بفضل صمامات تعمل في اتجاه واحد. وعندما تضعف هذه الصمامات يتجمع الدم أسفل الساق بعد ساعات من الوقوف أو الجلوس، فيسبب ثقلاً وألماً وتورماً في الكاحل.\n\nخطوات بسيطة تساعد: امشِ كثيراً، وارفع ساقيك ١٥ دقيقة مساءً، وتجنب الوقوف الثابت لفترات طويلة. وإذا استمرت الأعراض، يُظهر فحص دوبلر لمدة ١٥ دقيقة الأوردة المصابة بدقة.\n\nاليوم تُعالج معظم الدوالي من الداخل عبر إبرة وتحت تخدير موضعي، وتعود إلى منزلك في نفس اليوم.',
    },
    readMins: 3,
    published: true,
    date: '2026-09-28',
  },
  {
    id: 'tip-2',
    slug: 'calf-pain-when-walking',
    category: { en: 'Arteries', ar: 'الشرايين' },
    title: { en: 'Calf pain when walking: when to get it checked', ar: 'ألم السمانة أثناء المشي: متى يجب الفحص؟' },
    excerpt: {
      en: 'Pain that starts after a set distance and eases with rest can come from narrowed arteries.',
      ar: 'الألم الذي يبدأ بعد مسافة معينة ويزول بالراحة قد يكون سببه ضيق الشرايين.',
    },
    body: {
      en: 'Claudication is cramping pain in the calf, thigh or buttock that comes on with walking and settles within minutes of rest. It is the most common sign of peripheral arterial disease.\n\nThe check is simple: we compare the blood pressure at your ankle and arm (the ankle–brachial index) and scan the arteries. A result below 0.9 suggests narrowing.\n\nMany patients improve with a structured walking programme, stopping smoking and the right medication. When needed, narrowed arteries can be opened with a balloon or stent through a pinhole.',
      ar: 'العرج المتقطع ألم يشبه التقلص في السمانة أو الفخذ أو الأرداف يظهر مع المشي ويهدأ خلال دقائق من الراحة، وهو أشهر علامات مرض الشرايين الطرفية.\n\nالفحص بسيط: نقارن ضغط الدم عند الكاحل والذراع (مؤشر الكاحل والعضد) ونفحص الشرايين بالدوبلر. النتيجة الأقل من ٠٫٩ تشير إلى وجود ضيق.\n\nيتحسن كثير من المرضى ببرنامج مشي منتظم والتوقف عن التدخين والعلاج المناسب. وعند الحاجة يمكن فتح الشريان بالبالون أو الدعامة عبر ثقب صغير.',
    },
    readMins: 4,
    published: true,
    date: '2026-09-12',
  },
  {
    id: 'tip-3',
    slug: 'daily-foot-check-diabetes',
    category: { en: 'Diabetic foot', ar: 'القدم السكري' },
    title: { en: 'The 2-minute daily foot check for people with diabetes', ar: 'فحص القدم اليومي في دقيقتين لمرضى السكري' },
    excerpt: {
      en: 'Most serious foot problems start as a small wound nobody noticed. Here is what to look for.',
      ar: 'معظم مشكلات القدم الخطيرة تبدأ بجرح صغير لم يلاحظه أحد. إليك ما يجب البحث عنه.',
    },
    body: {
      en: 'Check both feet every evening in good light — use a mirror or ask a family member for the soles. Look for cuts, blisters, cracks between the toes, colour changes or swelling.\n\nWash and dry carefully between the toes, moisturise the skin but not between the toes, and never walk barefoot, even at home.\n\nIf a wound has not started to heal within a few days, or the foot becomes red, swollen or painful, contact the clinic the same day. Early care is the single most effective way to protect the foot.',
      ar: 'افحص القدمين كل مساء في إضاءة جيدة — استخدم مرآة أو اطلب من أحد أفراد الأسرة فحص باطن القدم. ابحث عن جروح أو فقاعات أو تشققات بين الأصابع أو تغير في اللون أو تورم.\n\nاغسل القدمين وجففهما جيداً بين الأصابع، وضع كريماً مرطباً على الجلد دون ما بين الأصابع، ولا تمشِ حافياً أبداً حتى في المنزل.\n\nإذا لم يبدأ الجرح في الالتئام خلال أيام قليلة، أو احمرت القدم أو تورمت أو آلمتك، تواصل مع العيادة في نفس اليوم. الرعاية المبكرة هي الطريقة الأكثر فاعلية لحماية القدم.',
    },
    readMins: 3,
    published: true,
    date: '2026-08-30',
  },
  {
    id: 'tip-4',
    slug: 'long-flights-and-clots',
    category: { en: 'Prevention', ar: 'الوقاية' },
    title: { en: 'Long flights and leg clots: simple prevention', ar: 'السفر الطويل وجلطات الساق: وقاية بسيطة' },
    excerpt: {
      en: 'Move, hydrate and know the warning signs — practical advice before your next trip.',
      ar: 'تحرك واشرب الماء واعرف العلامات التحذيرية — نصائح عملية قبل رحلتك القادمة.',
    },
    body: {
      en: 'Sitting still for more than four hours slows blood flow in the leg veins. For most travellers the risk is small, and a few habits reduce it further: walk the aisle every hour, flex your ankles while seated, drink water and limit alcohol.\n\nIf you have had a clot before, recent surgery, or are pregnant, ask about compression stockings or medication before you travel.\n\nSeek care promptly if one leg becomes swollen, warm and painful, or if you feel sudden breathlessness or chest pain.',
      ar: 'الجلوس دون حركة لأكثر من أربع ساعات يبطئ تدفق الدم في أوردة الساق. الخطر بسيط لمعظم المسافرين، وبعض العادات تقلله أكثر: امشِ في الممر كل ساعة، وحرك كاحليك أثناء الجلوس، واشرب الماء وقلل الكافيين.\n\nإذا أُصبت بجلطة من قبل، أو أجريت جراحة مؤخراً، أو كنتِ حاملاً، اسأل عن الجوارب الضاغطة أو العلاج الوقائي قبل السفر.\n\nاطلب الرعاية فوراً إذا تورمت ساق واحدة وأصبحت دافئة ومؤلمة، أو شعرت بضيق مفاجئ في التنفس أو ألم في الصدر.',
    },
    readMins: 3,
    published: true,
    date: '2026-08-14',
  },
  {
    id: 'tip-5',
    slug: 'swollen-leg-when-urgent',
    category: { en: 'Clots', ar: 'الجلطات' },
    title: { en: 'One swollen leg: when is it urgent?', ar: 'تورم ساق واحدة: متى يكون الأمر عاجلاً؟' },
    excerpt: {
      en: 'Swelling in both ankles is common. Swelling, warmth and pain in one leg needs a same-day check.',
      ar: 'تورم الكاحلين معاً أمر شائع، أما التورم مع السخونة والألم في ساق واحدة فيحتاج فحصاً في نفس اليوم.',
    },
    body: {
      en: 'Mild swelling in both ankles at the end of a hot day or a long flight usually settles overnight. Swelling in one leg is different, especially when the calf is also warm, tender or a different colour. These can be signs of a deep vein thrombosis (DVT), a clot in a deep leg vein.\n\nA DVT is diagnosed with a painless Doppler ultrasound. When it is found early, blood-thinning treatment works well and lowers the risk of the clot moving or causing long-term leg problems.\n\nCall the clinic the same day if one leg suddenly becomes swollen and painful. Go to emergency care straight away if you also feel short of breath, have chest pain or cough up blood.',
      ar: 'التورم الخفيف في الكاحلين معاً بعد يوم حار أو رحلة طويلة يزول عادة بعد ليلة من الراحة. أما تورم ساق واحدة فأمر مختلف، خاصة إذا كانت السمانة دافئة أو مؤلمة عند اللمس أو تغير لونها. فقد تكون هذه علامات جلطة الأوردة العميقة، وهي جلطة في أحد أوردة الساق العميقة.\n\nتُشخص الجلطة بفحص دوبلر بالموجات الصوتية دون أي ألم. وعند اكتشافها مبكراً يكون علاج سيولة الدم فعالاً، ويقلل خطر انتقال الجلطة أو حدوث مشكلات مزمنة في الساق.\n\nاتصل بالعيادة في نفس اليوم إذا تورمت ساق واحدة فجأة مع ألم. وتوجه إلى الطوارئ فوراً إذا شعرت أيضاً بضيق في التنفس أو ألم في الصدر أو سعال مصحوب بدم.',
    },
    readMins: 3,
    published: true,
    date: '2026-10-14',
  },
  {
    id: 'tip-6',
    slug: 'spider-veins-or-varicose-veins',
    category: { en: 'Veins', ar: 'الأوردة' },
    title: { en: 'Spider veins or varicose veins: what is the difference?', ar: 'الشعيرات الدموية أم الدوالي: ما الفرق؟' },
    excerpt: {
      en: 'Both are veins you can see, but they differ in size, symptoms and treatment.',
      ar: 'كلاهما أوردة ظاهرة على الجلد، لكنهما يختلفان في الحجم والأعراض وطريقة العلاج.',
    },
    body: {
      en: 'Spider veins are fine red, blue or purple lines just under the skin, often on the thighs and around the ankles. They are usually harmless and treated mainly for appearance.\n\nVaricose veins are larger, bulging and twisted veins, 3 mm or more across. They come from weak valves in the vein and can cause heaviness, aching, itching, night cramps and ankle swelling. Over years, untreated varicose veins can lead to skin changes and, in some people, ulcers near the ankle.\n\nA Doppler scan shows whether the visible veins are fed by a leaking vein deeper down. Spider veins usually respond to sclerotherapy, small injections that close them. Varicose veins are now mostly treated from the inside with heat or medical glue through a needle, and you walk out the same day.',
      ar: 'الشعيرات الدموية خطوط رفيعة حمراء أو زرقاء أو بنفسجية تحت الجلد مباشرة، تظهر غالباً على الفخذين وحول الكاحلين. وهي في الغالب غير ضارة، ويكون علاجها لأسباب جمالية أساساً.\n\nأما الدوالي فأوردة أكبر بارزة وملتوية، قطرها ٣ ملم أو أكثر، وسببها ضعف الصمامات داخل الوريد. وقد تسبب ثقلاً وألماً وحكة وتقلصات ليلية وتورماً في الكاحل. ومع مرور السنوات قد تؤدي الدوالي غير المعالجة إلى تغيرات في الجلد، وعند بعض المرضى إلى قرح قرب الكاحل.\n\nيوضح فحص الدوبلر ما إذا كانت الأوردة الظاهرة تتغذى من وريد أعمق به ارتجاع. وتستجيب الشعيرات عادة للحقن التصليبي، وهو حقن صغيرة تغلقها. أما الدوالي فتُعالج اليوم غالباً من الداخل بالحرارة أو باللاصق الطبي عبر إبرة، وتعود إلى منزلك في نفس اليوم.',
    },
    readMins: 4,
    published: true,
    date: '2026-10-07',
  },
  {
    id: 'tip-7',
    slug: 'after-varicose-vein-treatment',
    category: { en: 'Recovery', ar: 'التعافي' },
    title: { en: 'After varicose vein treatment: your first two weeks', ar: 'بعد علاج الدوالي: أول أسبوعين' },
    excerpt: {
      en: 'Walking is part of the treatment. Here is what is normal, what helps and when to call.',
      ar: 'المشي جزء من العلاج. إليك ما هو طبيعي، وما يساعد، ومتى تتصل بنا.',
    },
    body: {
      en: 'Walk on the same day: a short walk every hour while awake keeps blood moving in the deep veins. Wear the compression stocking for as long as you were advised, and return to desk work within a day or two.\n\nBruising, a pulling feeling along the treated vein and a firm, tender cord under the skin are all normal. They fade over two to three weeks. Simple painkillers help.\n\nFor about two weeks, avoid heavy lifting, intense exercise, long hot baths and saunas. Call the clinic if the pain gets worse instead of better, if your calf becomes swollen, or if you develop a fever. You will be seen again for a follow-up scan to confirm the vein has closed.',
      ar: 'امشِ في نفس اليوم: نزهة قصيرة كل ساعة أثناء اليقظة تحافظ على حركة الدم في الأوردة العميقة. ارتدِ الجورب الضاغط للمدة التي حددها الطبيب، ويمكنك العودة إلى العمل المكتبي خلال يوم أو يومين.\n\nالكدمات، والإحساس بشد على امتداد الوريد المعالج، ووجود حبل صلب ومؤلم قليلاً تحت الجلد، كلها أمور طبيعية تختفي خلال أسبوعين إلى ثلاثة. وتساعد المسكنات البسيطة.\n\nتجنب لمدة أسبوعين تقريباً حمل الأشياء الثقيلة، والرياضة العنيفة، والحمام الساخن الطويل، والساونا. واتصل بالعيادة إذا زاد الألم بدلاً من أن يتحسن، أو تورمت السمانة، أو ارتفعت حرارتك. وستعود لفحص متابعة بالدوبلر للتأكد من انغلاق الوريد.',
    },
    readMins: 3,
    published: true,
    date: '2026-09-21',
  },
  {
    id: 'tip-8',
    slug: 'compression-stockings-guide',
    category: { en: 'Veins', ar: 'الأوردة' },
    title: { en: 'Compression stockings: how to choose and wear them', ar: 'الجوارب الضاغطة: كيف تختارها وترتديها' },
    excerpt: {
      en: 'They only work if they fit and you can get them on. A few practical tips make all the difference.',
      ar: 'لا تفيد إلا إذا كانت بالمقاس الصحيح واستطعت ارتداءها. بعض النصائح العملية تصنع الفرق.',
    },
    body: {
      en: 'Compression stockings squeeze the leg most firmly at the ankle and less towards the knee, helping the veins push blood upwards. The strength and length should be prescribed for you. Measure the ankle and calf in the morning, before the leg swells.\n\nPut them on first thing in the morning. Turn the stocking inside out down to the heel, slip your foot in, then roll it up gradually without bunching. Rubber gloves make gripping much easier. Take them off at night.\n\nWash them by hand and replace them every three to six months, as they lose pressure over time. If you have diabetes, numbness in the feet or known artery disease, check with the doctor first: compression is not safe for everyone.',
      ar: 'تضغط الجوارب الضاغطة على الساق بأكبر قوة عند الكاحل وتقل تدريجياً نحو الركبة، فتساعد الأوردة على دفع الدم إلى أعلى. ويجب أن يحدد الطبيب درجة الضغط والطول المناسبين لك. قِس محيط الكاحل والسمانة صباحاً قبل أن تتورم الساق.\n\nارتدِها أول شيء في الصباح: اقلب الجورب للداخل حتى الكعب، وأدخل قدمك، ثم اسحبه لأعلى تدريجياً دون تجاعيد. القفازات المطاطية تسهل الإمساك به كثيراً. واخلعها ليلاً.\n\nاغسلها باليد، واستبدلها كل ثلاثة إلى ستة أشهر لأنها تفقد ضغطها مع الوقت. وإذا كنت مريض سكري، أو تعاني تنميلاً في القدمين، أو لديك مرض معروف في الشرايين، فاستشر الطبيب أولاً: فالضغط ليس آمناً للجميع.',
    },
    readMins: 4,
    published: true,
    date: '2026-07-30',
  },
  {
    id: 'tip-9',
    slug: 'aortic-aneurysm-screening',
    category: { en: 'Arteries', ar: 'الشرايين' },
    title: { en: 'Aortic aneurysm: who should have a screening scan?', ar: 'تمدد الشريان الأورطي: من يحتاج إلى فحص؟' },
    excerpt: {
      en: 'Most aneurysms cause no symptoms until they are large. A 10-minute ultrasound finds them early.',
      ar: 'معظم حالات التمدد لا تسبب أعراضاً حتى تكبر. وفحص بالموجات الصوتية لمدة ١٠ دقائق يكشفها مبكراً.',
    },
    body: {
      en: 'The aorta is the main artery running through the abdomen. In some people its wall weakens and slowly balloons outwards. This is an abdominal aortic aneurysm. It rarely causes symptoms, which is why it is worth looking for.\n\nA screening scan is especially worth considering for men aged 65 or over, anyone who smokes or used to smoke, people with high blood pressure, and anyone with a parent or sibling who had an aneurysm. The check is a painless ultrasound of the abdomen, and the result is clear on the same visit.\n\nSmall aneurysms are usually watched with regular scans, alongside stopping smoking and controlling blood pressure. Larger ones can be repaired, often with a stent graft placed through small cuts in the groin. Sudden severe pain in the abdomen or back is an emergency.',
      ar: 'الأورطي هو الشريان الرئيسي الذي يمر عبر البطن. وعند بعض الأشخاص يضعف جداره ويتمدد للخارج ببطء، وهذا هو تمدد الشريان الأورطي البطني. ونادراً ما يسبب أعراضاً، ولهذا يستحق البحث عنه.\n\nيُنصح بالفحص بشكل خاص للرجال في سن ٦٥ عاماً أو أكثر، والمدخنين حالياً أو سابقاً، ومرضى ضغط الدم المرتفع، ومن أُصيب أحد والديه أو إخوته بالتمدد. والفحص موجات صوتية على البطن دون أي ألم، والنتيجة واضحة في نفس الزيارة.\n\nتُتابع حالات التمدد الصغيرة عادة بفحوصات دورية، مع التوقف عن التدخين وضبط ضغط الدم. أما الكبيرة فيمكن إصلاحها، غالباً بدعامة مغطاة تُركب عبر فتحات صغيرة في أعلى الفخذ. والألم الشديد المفاجئ في البطن أو الظهر حالة طوارئ.',
    },
    readMins: 4,
    published: true,
    date: '2026-07-16',
  },
  {
    id: 'tip-10',
    slug: 'caring-for-dialysis-fistula',
    category: { en: 'Dialysis access', ar: 'وصلات الغسيل' },
    title: { en: 'Caring for your dialysis fistula every day', ar: 'العناية اليومية بوصلة الغسيل الكلوي' },
    excerpt: {
      en: 'Your fistula is your lifeline. A daily check and a few simple rules help it last for years.',
      ar: 'الوصلة هي شريان حياتك. فحص يومي وبعض القواعد البسيطة تساعدها على الاستمرار لسنوات.',
    },
    body: {
      en: 'Check your fistula every morning and evening. Rest your fingers lightly on it and you should feel a buzz, called the thrill. Hold it near your ear and you will hear a whooshing sound.\n\nProtect the arm: no blood pressure readings, blood tests or drips on the fistula arm. Avoid tight sleeves, watches and bracelets, do not carry heavy bags on that arm and try not to sleep on it. Keep the skin clean, and wash the arm before every dialysis session.\n\nCall the clinic the same day if the buzz becomes weak or stops, if the arm becomes red, hot, swollen or painful, or if your hand turns cold or numb. A fistula that has just stopped can often be saved if it is treated quickly.',
      ar: 'افحص الوصلة كل صباح ومساء: ضع أصابعك عليها برفق ويجب أن تشعر برعشة أو اهتزاز. وإذا قربتها من أذنك ستسمع صوت تدفق مستمر.\n\nاحمِ الذراع: لا قياس ضغط ولا سحب دم ولا محاليل في ذراع الوصلة. وتجنب الأكمام الضيقة والساعة والأساور، ولا تحمل حقائب ثقيلة بتلك الذراع، وحاول ألا تنام عليها. وحافظ على نظافة الجلد، واغسل الذراع قبل كل جلسة غسيل.\n\nاتصل بالعيادة في نفس اليوم إذا ضعفت الرعشة أو توقفت، أو احمرت الذراع أو سخنت أو تورمت أو آلمتك، أو أصبحت يدك باردة أو منملة. فالوصلة التي توقفت حديثاً يمكن إنقاذها غالباً إذا عولجت بسرعة.',
    },
    readMins: 3,
    published: true,
    date: '2026-07-02',
  },
  {
    id: 'tip-11',
    slug: 'smoking-and-your-arteries',
    category: { en: 'Prevention', ar: 'الوقاية' },
    title: { en: 'Smoking and your arteries: it is never too late to stop', ar: 'التدخين وشرايينك: لم يفت الأوان أبداً للإقلاع' },
    excerpt: {
      en: 'Smoking is the strongest risk factor for blocked leg arteries. Stopping helps at any age.',
      ar: 'التدخين أقوى عوامل خطر انسداد شرايين الساقين، والإقلاع عنه مفيد في أي عمر.',
    },
    body: {
      en: 'Tobacco damages the lining of the arteries, makes the blood more likely to clot and speeds up the build-up of plaque. That is why most people with blocked leg arteries are current or former smokers, and why smoking raises the risk of aneurysm and amputation.\n\nThe benefits of stopping start quickly. Within weeks, circulation and walking distance often improve. After treatment such as a balloon or bypass, the opened artery stays open longer in people who have stopped. This applies to cigarettes, shisha and chewed tobacco alike.\n\nYou do not have to do it alone. Ask at your next visit about a quitting plan. Nicotine replacement and medication can double your chances of success.',
      ar: 'يتلف التبغ البطانة الداخلية للشرايين، ويزيد قابلية الدم للتجلط، ويسرع تراكم الترسبات. ولهذا فإن معظم مرضى انسداد شرايين الساقين مدخنون حاليون أو سابقون، ولهذا أيضاً يرفع التدخين خطر تمدد الشريان والبتر.\n\nتبدأ فوائد الإقلاع بسرعة: فخلال أسابيع تتحسن الدورة الدموية ومسافة المشي غالباً. وبعد علاج مثل البالون أو التحويلة، يبقى الشريان مفتوحاً لفترة أطول عند من أقلعوا. وينطبق هذا على السجائر والشيشة والتبغ الممضوغ على حد سواء.\n\nلست مضطراً لفعلها وحدك: اسأل في زيارتك القادمة عن خطة للإقلاع. فبدائل النيكوتين والأدوية قد تضاعف فرص نجاحك.',
    },
    readMins: 3,
    published: true,
    date: '2026-06-18',
  },
  {
    id: 'tip-12',
    slug: 'preparing-for-doppler-scan',
    category: { en: 'Your visit', ar: 'زيارتك' },
    title: { en: 'Preparing for your Doppler scan', ar: 'الاستعداد لفحص الدوبلر' },
    excerpt: {
      en: 'Painless, no needles and about 15 minutes. Here is how to get the most from it.',
      ar: 'بلا ألم ولا إبر، ويستغرق نحو ١٥ دقيقة. إليك كيف تستفيد منه أكبر استفادة.',
    },
    body: {
      en: 'A Doppler scan uses ultrasound to show blood flowing through your veins and arteries, live on screen. It is painless, uses no radiation and needs no injection.\n\nFor leg scans, wear loose clothing or shorts so the legs are easy to reach. There is no need to fast. For scans of the abdominal aorta, we may ask you not to eat for a few hours beforehand, and the clinic will tell you when you book.\n\nBring any previous scans, reports and your list of medicines. The doctor explains the images as the scan happens, so you leave knowing what was found and what the next step is.',
      ar: 'يستخدم فحص الدوبلر الموجات الصوتية لإظهار تدفق الدم في الأوردة والشرايين مباشرة على الشاشة. وهو بلا ألم، وبلا إشعاع، ولا يحتاج إلى أي حقن.\n\nلفحص الساقين، ارتدِ ملابس واسعة أو قصيرة حتى يسهل الوصول إلى الساقين، ولا داعي للصيام. أما فحص الأورطي البطني فقد نطلب منك الامتناع عن الأكل لبضع ساعات قبله، وستخبرك العيادة بذلك عند الحجز.\n\nأحضر معك أي أشعة أو تقارير سابقة وقائمة أدويتك. ويشرح الطبيب الصور أثناء الفحص، فتغادر وأنت تعرف ما الذي وُجد وما الخطوة التالية.',
    },
    readMins: 2,
    published: true,
    date: '2026-06-04',
  },
  // ── Scheduled articles: two a month, 10 Dec 2026 to 25 Dec 2027. Each appears on its date (Cairo time). ──
  {
    id: 'tip-13',
    slug: 'cold-feet-winter-circulation',
    category: { en: "Arteries", ar: "الشرايين" },
    title: { en: "Cold feet in winter: normal, or a circulation problem?", ar: "برودة القدمين في الشتاء: أمر طبيعي أم مشكلة في الدورة الدموية؟" },
    excerpt: {
      en: "Most cold feet are harmless, but colour changes, pain or slow-healing sores can point to narrowed arteries.",
      ar: "معظم حالات برودة القدمين بسيطة، لكن تغير اللون أو الألم أو الجروح بطيئة الالتئام قد تشير إلى ضيق الشرايين.",
    },
    body: {
      en: "In cold weather the body narrows the small vessels in the skin to keep the core warm, so cool hands and feet are usually normal.\n\nIt is worth a check when only one foot is cold, when the skin turns pale, blue or dusky, when the toes hurt at rest or at night, or when a small cut takes weeks to heal. These can be signs of peripheral arterial disease, especially in smokers and people with diabetes.\n\nFingers that turn white then blue in the cold and red on rewarming suggest Raynaud's phenomenon, which is usually benign but should be assessed once.\n\nKeep warm with wool socks and well-fitting shoes, move regularly, and never warm numb feet with a heater or hot water bottle. A Doppler scan and ankle pressure test give a clear answer in minutes.",
      ar: "في الجو البارد يضيّق الجسم الأوعية الصغيرة في الجلد ليحافظ على حرارة الأعضاء الداخلية، لذلك برودة اليدين والقدمين غالباً أمر طبيعي.\n\nيستحق الأمر الفحص إذا كانت قدم واحدة فقط باردة، أو تغير لون الجلد إلى الشحوب أو الزرقة، أو ظهر ألم في الأصابع أثناء الراحة أو ليلاً، أو احتاج جرح صغير أسابيع ليلتئم. هذه قد تكون علامات مرض الشرايين الطرفية، خاصة عند المدخنين ومرضى السكري.\n\nأما الأصابع التي تبيض ثم تزرق مع البرد وتحمر عند الدفء فتشير إلى ظاهرة رينو، وهي غالباً حميدة لكن يجب تقييمها مرة.\n\nحافظ على الدفء بجوارب صوفية وحذاء مريح، وتحرك بانتظام، ولا تدفئ قدماً فاقدة الإحساس بالدفاية أو قربة الماء الساخن. فحص الدوبلر وقياس ضغط الكاحل يعطيان إجابة واضحة في دقائق.",
    },
    readMins: 3,
    published: true,
    date: '2026-12-10',
  },
  {
    id: 'tip-14',
    slug: 'diabetic-foot-winter-burns',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "Diabetic feet in winter: the heater and hot water burns you do not feel", ar: "القدم السكري في الشتاء: حروق الدفاية والماء الساخن التي لا تشعر بها" },
    excerpt: {
      en: "Nerve damage can hide a burn until it becomes a serious wound. Simple rules keep your feet safe this winter.",
      ar: "تلف الأعصاب قد يخفي الحرق حتى يتحول إلى جرح خطير. قواعد بسيطة تحمي قدميك هذا الشتاء.",
    },
    body: {
      en: "Many people with diabetes have reduced feeling in their feet. In winter this leads to a familiar story: feet warmed next to a heater, on a hot water bottle or in very hot water, and a blister found days later.\n\nBecause blood flow may also be reduced, such a burn heals slowly and can become infected.\n\n• Test bath water with your elbow or a thermometer, not your foot.\n• Keep at least a metre from heaters and never sleep with a hot water bottle on your feet.\n• Wear warm socks without tight elastic, even at home.\n• Moisturise dry, cracked heels, but not between the toes.\n• Look at your feet every evening, using a mirror or a family member's help.\n\nAny blister, colour change or wound on a diabetic foot should be seen within 24 to 48 hours. Early treatment is the best way to protect the foot.",
      ar: "كثير من مرضى السكري لديهم ضعف في الإحساس بالقدمين. وفي الشتاء تتكرر قصة معروفة: تدفئة القدمين بجوار الدفاية أو على قربة ماء ساخن أو في ماء شديد السخونة، ثم اكتشاف فقاعة بعد أيام.\n\nولأن الدورة الدموية قد تكون ضعيفة أيضاً، يلتئم هذا الحرق ببطء وقد يلتهب.\n\n• اختبر ماء الاستحمام بالكوع أو بالترمومتر، وليس بالقدم.\n• ابتعد مترًا على الأقل عن الدفاية، ولا تنم وقربة الماء الساخن على قدميك.\n• ارتدِ جوارب دافئة بدون أستك ضيق، حتى في البيت.\n• رطب الكعب الجاف المتشقق، لكن ليس بين الأصابع.\n• افحص قدميك كل مساء بمرآة أو بمساعدة أحد أفراد الأسرة.\n\nأي فقاعة أو تغير في اللون أو جرح في القدم السكري يجب أن يُفحص خلال 24 إلى 48 ساعة. العلاج المبكر هو أفضل طريقة لحماية القدم.",
    },
    readMins: 3,
    published: true,
    date: '2026-12-25',
  },
  {
    id: 'tip-15',
    slug: 'leg-ulcer-venous-or-arterial',
    category: { en: "Wounds", ar: "الجروح" },
    title: { en: "A leg ulcer that will not heal: venous or arterial?", ar: "قرحة الساق التي لا تلتئم: وريدية أم شريانية؟" },
    excerpt: {
      en: "The cause decides the treatment. Compression heals venous ulcers but can harm a leg with poor arterial flow.",
      ar: "السبب يحدد العلاج. الرباط الضاغط يعالج القرحة الوريدية لكنه قد يضر الساق ضعيفة التروية الشريانية.",
    },
    body: {
      en: "A wound on the lower leg that has not healed in four to six weeks is called a chronic ulcer, and in most cases the cause is in the blood vessels.\n\nVenous ulcers usually sit above the inner ankle, are shallow and weeping, and come with swelling, brown skin staining and varicose veins. They heal with compression bandaging and by treating the faulty veins.\n\nArterial ulcers are often on the toes, heel or shin, look punched-out and dry, and are painful, especially at night with the leg raised. They need the artery opened to heal.\n\nMany ulcers are mixed. That is why every leg ulcer needs a Doppler and ankle pressure test before any compression is applied. Treating the cause, not only dressing the wound, is what finally closes it.",
      ar: "الجرح في أسفل الساق الذي لم يلتئم خلال أربعة إلى ستة أسابيع يسمى قرحة مزمنة، وفي معظم الحالات يكون السبب في الأوعية الدموية.\n\nالقرحة الوريدية تكون غالباً فوق الكعب الداخلي، سطحية وبها إفرازات، ويصاحبها تورم وتصبغ بني في الجلد ودوالي. وتلتئم بالرباط الضاغط وعلاج الأوردة المعيبة.\n\nأما القرحة الشريانية فتكون غالباً في الأصابع أو الكعب أو مقدمة الساق، جافة وحوافها حادة، ومؤلمة خاصة ليلاً مع رفع الساق. وتحتاج إلى فتح الشريان حتى تلتئم.\n\nكثير من القرح مختلطة. لذلك تحتاج كل قرحة ساق إلى دوبلر وقياس ضغط الكاحل قبل استخدام أي رباط ضاغط. علاج السبب، وليس الغيار فقط، هو ما يغلق الجرح في النهاية.",
    },
    readMins: 4,
    published: true,
    date: '2027-01-10',
  },
  {
    id: 'tip-16',
    slug: 'dvt-symptoms-what-to-do',
    category: { en: "Clots", ar: "الجلطات" },
    title: { en: "Deep vein thrombosis: symptoms and what to do today", ar: "جلطة الأوردة العميقة: الأعراض وماذا تفعل اليوم" },
    excerpt: {
      en: "A swollen, painful calf in one leg needs a same-day scan. Here is why speed matters.",
      ar: "تورم وألم في سمانة ساق واحدة يحتاج إلى فحص في نفس اليوم. إليك لماذا تهم السرعة.",
    },
    body: {
      en: "Deep vein thrombosis (DVT) is a blood clot in a deep leg vein. The danger is that part of it can break off and travel to the lungs.\n\nTypical signs are swelling of one calf or the whole leg, pain or tenderness, warmth and redness. It is more likely after surgery, a long journey, a fracture or bed rest, during pregnancy or on hormone pills, and in people with cancer.\n\nIf you notice these signs, get a duplex ultrasound the same day. Do not massage the leg.\n\nGo to the emergency room at once if you have sudden shortness of breath, chest pain or cough with blood.\n\nTreatment is usually blood-thinning tablets for at least three months, and most people carry on with daily life. Early treatment also lowers the risk of long-term leg swelling and skin damage.",
      ar: "جلطة الأوردة العميقة هي تجلط دموي في أحد أوردة الساق العميقة. وخطورتها أن جزءاً منها قد ينفصل ويصل إلى الرئة.\n\nالعلامات المعتادة تورم في سمانة ساق واحدة أو الساق كلها، وألم أو إيلام عند اللمس، ودفء واحمرار. وتزيد احتمالاتها بعد الجراحة أو السفر الطويل أو الكسور أو ملازمة الفراش، وأثناء الحمل أو مع حبوب الهرمونات، وعند مرضى الأورام.\n\nإذا لاحظت هذه العلامات، اعمل دوبلر على الأوردة في نفس اليوم، ولا تدلك الساق.\n\nتوجه إلى الطوارئ فوراً إذا شعرت بضيق تنفس مفاجئ أو ألم في الصدر أو سعال بدم.\n\nالعلاج غالباً أقراص سيولة لمدة ثلاثة أشهر على الأقل، ويواصل معظم المرضى حياتهم اليومية. والعلاج المبكر يقلل أيضاً خطر تورم الساق وتلف الجلد على المدى الطويل.",
    },
    readMins: 3,
    published: true,
    date: '2027-01-25',
  },
  {
    id: 'tip-17',
    slug: 'ramadan-fasting-vascular-patients',
    category: { en: "Prevention", ar: "الوقاية" },
    title: { en: "Fasting Ramadan with artery disease or on blood thinners", ar: "صيام رمضان مع أمراض الشرايين أو أدوية السيولة" },
    excerpt: {
      en: "Most vascular patients can fast safely with a plan for medicine timing, fluids and walking.",
      ar: "معظم مرضى الأوعية الدموية يمكنهم الصيام بأمان مع خطة لمواعيد الدواء والسوائل والمشي.",
    },
    body: {
      en: "Many of our patients ask whether they can fast. For most people with stable artery disease, varicose veins or on blood thinners, the answer is yes, with a few adjustments agreed with your doctor before Ramadan.\n\n• Blood thinners: most once-daily tablets can move to iftar or suhoor. Twice-daily tablets are split between the two. Never skip doses.\n• Fluids: dehydration thickens the blood. Spread at least eight glasses of water between iftar and suhoor.\n• Walking: keep up your daily walk after iftar or taraweeh, especially if you have claudication.\n• Diabetes: check your sugar and your feet daily; low sugar is a reason to break the fast.\n\nFasting is not advised soon after vascular surgery, with an open foot wound, or with unstable heart or kidney disease. Book a short visit before Ramadan to review your plan.",
      ar: "يسألنا كثير من المرضى عن إمكانية الصيام. ولمعظم مرضى الشرايين المستقرين ومرضى الدوالي ومن يتناولون أدوية السيولة، الإجابة نعم، مع بعض التعديلات التي تتفق عليها مع طبيبك قبل رمضان.\n\n• أدوية السيولة: معظم الأقراص التي تؤخذ مرة يومياً يمكن نقلها إلى الإفطار أو السحور، والتي تؤخذ مرتين توزع بينهما. لا تتخطَّ أي جرعة.\n• السوائل: الجفاف يزيد لزوجة الدم. وزع ثمانية أكواب ماء على الأقل بين الإفطار والسحور.\n• المشي: حافظ على المشي اليومي بعد الإفطار أو التراويح، خاصة مع العرج المتقطع.\n• السكري: افحص السكر وقدميك يومياً، وانخفاض السكر سبب للإفطار.\n\nلا يُنصح بالصيام بعد جراحة الأوعية مباشرة، أو مع جرح مفتوح في القدم، أو مع أمراض قلب أو كلى غير مستقرة. احجز زيارة قصيرة قبل رمضان لمراجعة خطتك.",
    },
    readMins: 4,
    published: true,
    date: '2027-02-10',
  },
  {
    id: 'tip-18',
    slug: 'diabetic-foot-wudu-ramadan',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "Wudu, prayer and the diabetic foot: small habits that prevent wounds", ar: "الوضوء والصلاة والقدم السكري: عادات صغيرة تمنع الجروح" },
    excerpt: {
      en: "Frequent washing and long periods kneeling on prayer mats can stress diabetic feet. Here is how to protect them.",
      ar: "كثرة الغسيل والسجود لفترات طويلة على السجاد قد ترهق القدم السكري. إليك كيف تحميها.",
    },
    body: {
      en: "Washing the feet several times a day is good hygiene, but for people with diabetes it brings a few risks that are easy to manage.\n\n• Dry carefully between the toes after every wudu; moisture there leads to fungal infection and skin cracks.\n• Use lukewarm water, never hot.\n• Avoid walking barefoot to and from the mosque or on hot floors; wear soft socks or slippers until the prayer area.\n• Check the tops of the toes and the outer ankles, where pressure from sitting and prostration can cause redness or calluses.\n• Moisturise the heels at night to prevent cracks.\n\nRedness that does not fade within 30 minutes, a blister, or any break in the skin needs to be seen quickly. With good habits you can pray and fast while keeping your feet safe.",
      ar: "غسل القدمين عدة مرات يومياً نظافة مطلوبة، لكنه عند مرضى السكري يحمل بعض المخاطر التي يسهل التعامل معها.\n\n• جفف جيداً بين الأصابع بعد كل وضوء، فالرطوبة هناك تسبب الفطريات وتشقق الجلد.\n• استخدم ماء فاتراً وليس ساخناً.\n• تجنب المشي حافياً إلى المسجد ومنه أو على الأرضيات الساخنة، وارتدِ جوارب أو شبشباً ناعماً حتى مكان الصلاة.\n• افحص ظهر الأصابع والكعب الخارجي، فالضغط مع الجلوس والسجود قد يسبب احمراراً أو تصلباً في الجلد.\n• رطب الكعب ليلاً لمنع التشقق.\n\nالاحمرار الذي لا يختفي خلال 30 دقيقة، أو الفقاعة، أو أي جرح في الجلد يحتاج إلى فحص سريع. ومع العادات الصحيحة يمكنك الصلاة والصيام مع الحفاظ على قدميك.",
    },
    readMins: 3,
    published: true,
    date: '2027-02-25',
  },
  {
    id: 'tip-19',
    slug: 'varicose-veins-pregnancy',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Varicose veins in pregnancy: what helps and what can wait", ar: "الدوالي أثناء الحمل: ما الذي يساعد وما الذي يمكن تأجيله" },
    excerpt: {
      en: "Pregnancy hormones and extra blood volume stretch the veins. Many improve after delivery.",
      ar: "هرمونات الحمل وزيادة حجم الدم تمدد الأوردة، وكثير منها يتحسن بعد الولادة.",
    },
    body: {
      en: "During pregnancy blood volume rises, hormones relax the vein walls and the growing womb presses on the pelvic veins. Leg and vulval varicose veins are therefore common, especially from the second pregnancy.\n\n• Wear graduated compression stockings from the morning; ask for the right size.\n• Avoid standing still for long; walk and flex your ankles often.\n• Rest with your legs raised and sleep on your left side.\n• Keep your weight gain within your doctor's advice.\n\nProcedures for varicose veins are not done during pregnancy. Many veins shrink in the months after birth, so we usually reassess three to six months after delivery.\n\nSeek urgent care for one swollen, painful leg, or a hard, red, tender vein, because the risk of clots is higher in pregnancy.",
      ar: "أثناء الحمل يزيد حجم الدم، وترخي الهرمونات جدران الأوردة، ويضغط الرحم على أوردة الحوض. لذلك تنتشر دوالي الساقين ومنطقة الحوض، خاصة بدءاً من الحمل الثاني.\n\n• ارتدي جوارب الضغط المتدرج من الصباح، واطلبي المقاس الصحيح.\n• تجنبي الوقوف الثابت طويلاً، وامشي وحركي الكاحلين كثيراً.\n• استريحي مع رفع الساقين ونامي على الجانب الأيسر.\n• حافظي على زيادة الوزن في حدود نصيحة طبيبتك.\n\nلا تُجرى إجراءات الدوالي أثناء الحمل. كثير من الأوردة يصغر في الشهور التالية للولادة، لذلك نعيد التقييم عادة بعد الولادة بثلاثة إلى ستة أشهر.\n\nاطلبي الرعاية العاجلة عند تورم وألم في ساق واحدة، أو وريد صلب أحمر مؤلم، لأن خطر الجلطات أعلى أثناء الحمل.",
    },
    readMins: 3,
    published: true,
    date: '2027-03-10',
  },
  {
    id: 'tip-20',
    slug: 'laser-radiofrequency-glue-varicose',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Laser, radiofrequency or glue: modern treatments for varicose veins", ar: "الليزر أم التردد الحراري أم اللاصق الطبي: العلاجات الحديثة للدوالي" },
    excerpt: {
      en: "Most varicose veins are now closed from the inside through a needle, without stripping or general anaesthesia.",
      ar: "معظم الدوالي تُغلق اليوم من الداخل عبر إبرة، دون جراحة شد الوريد أو تخدير كلي.",
    },
    body: {
      en: "The old operation that stripped out the vein has largely been replaced by endovenous treatments, done through a needle under local anaesthesia with ultrasound guidance.\n\n• Laser (EVLA) and radiofrequency (RFA) heat the faulty vein from inside so it seals and is absorbed by the body.\n• Medical glue (cyanoacrylate) seals the vein without heat and usually without stockings afterwards.\n• Foam sclerotherapy treats smaller branches and recurrent veins with an injection.\n\nThe choice depends on the vein's size and path, your skin and your preferences, and it comes from a detailed Doppler map. All are day procedures: you walk out, and most people return to desk work within a day or two.\n\nTreating the main leaking vein, not only the visible branches, is what lowers the chance of the veins coming back.",
      ar: "حلت العلاجات من داخل الوريد بشكل كبير محل العملية القديمة التي كانت تنزع الوريد، وتتم عبر إبرة تحت تخدير موضعي وبتوجيه الموجات الصوتية.\n\n• الليزر والتردد الحراري يسخنان الوريد المعيب من الداخل فيغلق ويمتصه الجسم.\n• اللاصق الطبي يغلق الوريد دون حرارة، وغالباً دون الحاجة إلى جوارب بعد الإجراء.\n• الحقن بالفوم يعالج الفروع الصغيرة والدوالي المرتجعة.\n\nيعتمد الاختيار على حجم الوريد ومساره وطبيعة الجلد وتفضيلك، ويُحدد من خريطة دوبلر تفصيلية. جميعها إجراءات يوم واحد: تخرج ماشياً، ويعود معظم المرضى إلى العمل المكتبي خلال يوم أو يومين.\n\nعلاج الوريد الرئيسي المسرب، وليس الفروع الظاهرة فقط، هو ما يقلل فرص عودة الدوالي.",
    },
    readMins: 4,
    published: true,
    date: '2027-03-25',
  },
  {
    id: 'tip-21',
    slug: 'choosing-shoes-diabetic-feet',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "How to choose shoes for diabetic feet", ar: "كيف تختار الحذاء المناسب لمريض السكري" },
    excerpt: {
      en: "The wrong shoe is one of the commonest causes of diabetic foot wounds. A checklist for your next pair.",
      ar: "الحذاء غير المناسب من أشهر أسباب جروح القدم السكري. قائمة مراجعة قبل شراء حذائك القادم.",
    },
    body: {
      en: "When feeling in the feet is reduced, a tight or rough shoe can rub for hours without any pain, and a blister becomes a wound.\n\n• Shop in the afternoon, when feet are slightly larger, and fit both feet.\n• Leave about a thumb's width beyond the longest toe and choose a wide, deep toe box.\n• Choose soft uppers without inner seams, and laces or straps that adjust.\n• A cushioned, firm sole protects against stones and hot ground.\n• Avoid pointed shoes, high heels, and open sandals with a strap between the toes.\n\nBreak new shoes in for an hour or two a day and check your feet after. Always feel inside the shoe before putting it on.\n\nIf you have had an ulcer, deformity or partial amputation, ask about custom insoles or medical footwear.",
      ar: "عندما يقل الإحساس بالقدمين، قد يحتك الحذاء الضيق أو الخشن ساعات دون أي ألم، فتتحول الفقاعة إلى جرح.\n\n• اشترِ الحذاء بعد الظهر حين تكون القدم أكبر قليلاً، وقِس القدمين معاً.\n• اترك مسافة بعرض الإبهام بعد أطول إصبع، واختر مقدمة واسعة وعميقة.\n• اختر جلداً ناعماً بدون خياطات داخلية، ورباطاً أو أشرطة يمكن ضبطها.\n• النعل المبطن الثابت يحمي من الحصى والأرض الساخنة.\n• تجنب الأحذية المدببة والكعب العالي والصنادل المفتوحة ذات السير بين الأصابع.\n\nالبس الحذاء الجديد ساعة أو ساعتين يومياً في البداية وافحص قدميك بعدها. وتحسس داخل الحذاء دائماً قبل لبسه.\n\nإذا كان لديك قرحة سابقة أو تشوه أو بتر جزئي، اسأل عن الفرش الطبي المخصص أو الأحذية الطبية.",
    },
    readMins: 3,
    published: true,
    date: '2027-04-10',
  },
  {
    id: 'tip-22',
    slug: 'carotid-stenosis-stroke-prevention',
    category: { en: "Arteries", ar: "الشرايين" },
    title: { en: "Carotid artery narrowing: preventing a stroke before it happens", ar: "ضيق الشريان السباتي: الوقاية من السكتة الدماغية قبل حدوثها" },
    excerpt: {
      en: "A brief loss of vision or weakness that recovers is a warning sign. A neck scan can find the cause.",
      ar: "فقدان مؤقت للرؤية أو ضعف يتحسن سريعاً علامة إنذار. أشعة على الرقبة قد تكشف السبب.",
    },
    body: {
      en: "The carotid arteries in the neck carry blood to the brain. Fatty plaque can narrow them, and small pieces can break off and cause a stroke.\n\nThe warning sign is a transient ischaemic attack (TIA, mini-stroke): sudden weakness or numbness of one side, difficulty speaking, or loss of vision in one eye that recovers within minutes or hours. Treat it as an emergency, because the risk of a full stroke is highest in the following days.\n\nA simple Doppler scan of the neck measures the narrowing. Treatment includes stopping smoking and controlling blood pressure, cholesterol and diabetes with medication.\n\nWhen the narrowing is severe and has caused symptoms, removing the plaque (carotid endarterectomy) or placing a stent greatly reduces the stroke risk. The decision is made with a neurologist.",
      ar: "الشريانان السباتيان في الرقبة يحملان الدم إلى المخ. وقد تضيقهما الترسبات الدهنية، وتنفصل منها أجزاء صغيرة فتسبب سكتة دماغية.\n\nعلامة الإنذار هي النوبة الإقفارية العابرة (السكتة الصغرى): ضعف أو تنميل مفاجئ في جانب واحد، أو صعوبة في الكلام، أو فقدان الرؤية في عين واحدة، ثم التحسن خلال دقائق أو ساعات. تعامل معها كحالة طارئة، لأن خطر السكتة الكاملة يكون أعلى في الأيام التالية.\n\nفحص دوبلر بسيط على الرقبة يقيس درجة الضيق. ويشمل العلاج التوقف عن التدخين وضبط الضغط والكوليسترول والسكري بالأدوية.\n\nعندما يكون الضيق شديداً وسبب أعراضاً، فإن إزالة الترسبات جراحياً أو تركيب دعامة يقلل خطر السكتة بشكل كبير. ويُتخذ القرار بالتعاون مع طبيب المخ والأعصاب.",
    },
    readMins: 4,
    published: true,
    date: '2027-04-25',
  },
  {
    id: 'tip-23',
    slug: 'women-hormones-leg-veins',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Women and leg veins: hormones, the pill and clot risk", ar: "المرأة وأوردة الساقين: الهرمونات وحبوب منع الحمل وخطر الجلطات" },
    excerpt: {
      en: "Women get varicose veins more often. Know how hormones affect your veins and when to ask about clot risk.",
      ar: "الدوالي أكثر شيوعاً عند السيدات. تعرفي على تأثير الهرمونات على الأوردة ومتى تسألين عن خطر الجلطات.",
    },
    body: {
      en: "Female hormones relax vein walls, which is one reason varicose and spider veins are more common in women, especially after pregnancies and with family history.\n\nCombined contraceptive pills and hormone replacement therapy slightly raise the risk of deep vein clots. The risk is higher with smoking, obesity, a previous clot, a family history of clots, or long immobility.\n\n• Tell your gynaecologist about any previous clot or family history before starting hormones.\n• Stop smoking and keep active.\n• Before planned surgery, ask whether to pause the pill.\n• Report one-sided leg swelling or pain promptly.\n\nSpider veins are mostly a cosmetic concern and respond to sclerotherapy, but aching, swelling or bulging veins deserve a Doppler scan to look for an underlying leak.",
      ar: "الهرمونات الأنثوية ترخي جدران الأوردة، وهذا أحد أسباب انتشار الدوالي والشعيرات الدموية عند السيدات، خاصة بعد الحمل ومع وجود تاريخ عائلي.\n\nحبوب منع الحمل المركبة والعلاج الهرموني التعويضي ترفع قليلاً خطر جلطات الأوردة العميقة. ويزيد الخطر مع التدخين والسمنة والجلطة السابقة والتاريخ العائلي للجلطات وقلة الحركة لفترات طويلة.\n\n• أخبري طبيبة النساء بأي جلطة سابقة أو تاريخ عائلي قبل بدء الهرمونات.\n• توقفي عن التدخين وحافظي على النشاط.\n• قبل أي جراحة مخططة، اسألي عن إيقاف الحبوب مؤقتاً.\n• أبلغي سريعاً عن تورم أو ألم في ساق واحدة.\n\nالشعيرات الدموية غالباً مشكلة تجميلية وتستجيب للحقن، لكن الألم أو التورم أو الأوردة البارزة تستحق فحص دوبلر للبحث عن تسريب في الأوردة الرئيسية.",
    },
    readMins: 3,
    published: true,
    date: '2027-05-10',
  },
  {
    id: 'tip-24',
    slug: 'summer-heat-varicose-veins',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Why varicose veins feel worse in summer, and what helps", ar: "لماذا تزيد أعراض الدوالي في الصيف؟ وما الذي يساعد" },
    excerpt: {
      en: "Heat widens veins, so legs swell and ache more. Cool, move and raise your legs.",
      ar: "الحرارة توسع الأوردة فيزيد تورم الساقين وألمهما. برّد وتحرك وارفع ساقيك.",
    },
    body: {
      en: "Heat makes veins widen so the body can lose warmth. In legs with weak valves, more blood pools, and heaviness, swelling and night cramps get worse.\n\n• Finish your shower with cool water on the legs.\n• Walk in the early morning or evening; swimming is excellent for the veins.\n• Raise your legs above heart level for 15 minutes once or twice a day.\n• Drink enough water and cut down on salt.\n• Light compression stockings still help; choose thinner summer fabrics.\n• Avoid hot baths, saunas and long sunbathing.\n\nSummer is also a common time to plan treatment, because modern procedures need little time off. A Doppler assessment will show whether your symptoms come from a treatable leak.",
      ar: "الحرارة توسع الأوردة حتى يتخلص الجسم من الدفء. وفي الساق ذات الصمامات الضعيفة يتجمع دم أكثر، فيزيد الثقل والتورم والتقلصات الليلية.\n\n• اختم الاستحمام بماء بارد على الساقين.\n• امشِ في الصباح الباكر أو المساء، والسباحة ممتازة للأوردة.\n• ارفع ساقيك أعلى من مستوى القلب 15 دقيقة مرة أو مرتين يومياً.\n• اشرب كمية كافية من الماء وقلل الملح.\n• جوارب الضغط الخفيفة ما زالت مفيدة، واختر أقمشة صيفية أرق.\n• تجنب الحمامات الساخنة والساونا والتشمس الطويل.\n\nالصيف أيضاً وقت مناسب لكثيرين لعلاج الدوالي، لأن الإجراءات الحديثة لا تحتاج إلى راحة طويلة. وتقييم الدوبلر يوضح إن كانت أعراضك ناتجة عن تسريب يمكن علاجه.",
    },
    readMins: 3,
    published: true,
    date: '2027-05-25',
  },
  {
    id: 'tip-25',
    slug: 'diabetic-foot-wound-emergency',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "Diabetic foot wound: the signs that mean go today", ar: "جرح القدم السكري: علامات تعني أن تذهب اليوم" },
    excerpt: {
      en: "Hours matter in an infected diabetic foot. Know the red flags that need same-day care.",
      ar: "الساعات تفرق في القدم السكري الملتهبة. اعرف علامات الخطر التي تحتاج رعاية في نفس اليوم.",
    },
    body: {
      en: "A diabetic foot infection can spread through the foot faster than people expect, and because pain is reduced it is often discovered late.\n\nGo for care the same day if you notice:\n• redness spreading from a wound, or a hot, swollen foot;\n• pus, a bad smell or black skin;\n• fever, shivering or very high blood sugar readings;\n• a wound that has suddenly become larger or deeper;\n• a cold, pale or blue foot or toes.\n\nWhile you arrange the visit, keep weight off the foot, cover the wound with a clean dry dressing and do not soak it or apply home remedies.\n\nTreatment combines cleaning the wound, antibiotics, offloading pressure and, when circulation is poor, restoring blood flow. Fast, coordinated care is the main reason feet are saved.",
      ar: "التهاب القدم السكري قد ينتشر في القدم أسرع مما يتوقع الناس، ولأن الألم يكون ضعيفاً يُكتشف غالباً متأخراً.\n\nتوجه للرعاية في نفس اليوم إذا لاحظت:\n• احمراراً ينتشر من الجرح، أو قدماً ساخنة متورمة؛\n• صديداً أو رائحة كريهة أو جلداً أسود؛\n• حرارة أو رعشة أو قراءات سكر مرتفعة جداً؛\n• جرحاً اتسع أو تعمق فجأة؛\n• قدماً أو أصابع باردة أو شاحبة أو زرقاء.\n\nأثناء ترتيب الزيارة، لا تضغط على القدم، وغطِّ الجرح بغيار نظيف جاف، ولا تنقعه ولا تضع عليه وصفات منزلية.\n\nيجمع العلاج بين تنظيف الجرح والمضادات الحيوية وتخفيف الضغط عن القدم، وإعادة التروية عندما تكون الدورة الدموية ضعيفة. والرعاية السريعة المنسقة هي السبب الأهم في إنقاذ القدم.",
    },
    readMins: 3,
    published: true,
    date: '2027-06-10',
  },
  {
    id: 'tip-26',
    slug: 'best-exercises-leg-circulation',
    category: { en: "Prevention", ar: "الوقاية" },
    title: { en: "The best exercises for leg circulation", ar: "أفضل التمارين لتنشيط الدورة الدموية في الساقين" },
    excerpt: {
      en: "The calf muscle is your second heart. Simple exercises that help both arteries and veins.",
      ar: "عضلة السمانة هي قلبك الثاني. تمارين بسيطة تفيد الشرايين والأوردة معاً.",
    },
    body: {
      en: "Every time the calf muscle contracts it squeezes the deep veins and pushes blood back to the heart. Regular exercise also helps narrowed arteries grow natural bypass channels.\n\n• Walking: 30 to 45 minutes most days. With claudication, walk until the pain is moderate, rest until it settles, then continue.\n• Heel raises: rise onto your toes and lower slowly, 15 times, three times a day.\n• Ankle pumps: while sitting, point and flex your feet 20 times every hour.\n• Cycling and swimming: low impact and excellent for the veins.\n• Leg raises: lie down with legs up the wall for 10 minutes after a long day.\n\nAvoid long periods of standing still. Supervised exercise programmes improve walking distance in artery disease as much as some procedures, so ask us for a plan that suits you.",
      ar: "كل انقباض لعضلة السمانة يضغط على الأوردة العميقة ويدفع الدم عائداً إلى القلب. والتمرين المنتظم يساعد أيضاً الشرايين الضيقة على تكوين قنوات جانبية طبيعية.\n\n• المشي: من 30 إلى 45 دقيقة معظم الأيام. مع العرج المتقطع، امشِ حتى يصبح الألم متوسطاً، واسترح حتى يهدأ، ثم أكمل.\n• رفع الكعبين: قف على أطراف أصابعك وانزل ببطء، 15 مرة، ثلاث مرات يومياً.\n• تحريك الكاحل: أثناء الجلوس، اثنِ القدم لأعلى ولأسفل 20 مرة كل ساعة.\n• الدراجة والسباحة: قليلة الإجهاد على المفاصل وممتازة للأوردة.\n• رفع الساقين: استلقِ والساقان على الحائط 10 دقائق بعد يوم طويل.\n\nتجنب الوقوف الثابت لفترات طويلة. برامج المشي تحت إشراف تحسن مسافة المشي في أمراض الشرايين بقدر بعض الإجراءات، فاسألنا عن خطة تناسبك.",
    },
    readMins: 3,
    published: true,
    date: '2027-06-25',
  },
  {
    id: 'tip-27',
    slug: 'diabetes-barefoot-beach',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "The beach with diabetes: protect your feet from sand and sun", ar: "المصيف مع السكري: احمِ قدميك من الرمل والشمس" },
    excerpt: {
      en: "Hot sand, sharp shells and wet feet cause many summer foot wounds. A holiday checklist.",
      ar: "الرمل الساخن والأصداف الحادة والقدم المبللة سبب كثير من جروح الصيف. قائمة مراجعة للإجازة.",
    },
    body: {
      en: "Every summer we see diabetic foot wounds that started on holiday: a burn from hot sand, a cut from a shell, or a blister from new sandals.\n\n• Never walk barefoot, on sand, by the pool or in the sea; use closed water shoes.\n• Put sunscreen on the tops of your feet.\n• Dry and check your feet after every swim, including between the toes.\n• Pack your usual shoes; holidays are not the time for new ones.\n• Take a small first-aid kit with sterile dressings.\n• Keep your diabetes medicines and glucose meter with you, and drink plenty of water.\n\nIf you find a wound, clean it, cover it and avoid the sea until it is checked. Do not wait until you return home if it becomes red, swollen or painful.",
      ar: "كل صيف نرى جروحاً في القدم السكري بدأت في الإجازة: حرق من الرمل الساخن، أو جرح من صدفة، أو فقاعة من صندل جديد.\n\n• لا تمشِ حافياً أبداً، لا على الرمل ولا حول حمام السباحة ولا في البحر، واستخدم حذاء ماء مغلقاً.\n• ضع واقي الشمس على ظهر القدمين.\n• جفف قدميك وافحصهما بعد كل مرة سباحة، بما في ذلك بين الأصابع.\n• خذ حذاءك المعتاد، فالإجازة ليست وقت الحذاء الجديد.\n• احمل حقيبة إسعافات صغيرة بها غيارات معقمة.\n• احتفظ بأدوية السكر وجهاز القياس معك، واشرب كمية كافية من الماء.\n\nإذا وجدت جرحاً، نظفه وغطِّه وابتعد عن البحر حتى يُفحص. ولا تنتظر العودة إلى المنزل إذا احمر أو تورم أو أصبح مؤلماً.",
    },
    readMins: 3,
    published: true,
    date: '2027-07-10',
  },
  {
    id: 'tip-28',
    slug: 'living-with-blood-thinners',
    category: { en: "Clots", ar: "الجلطات" },
    title: { en: "Living safely on blood thinners", ar: "كيف تعيش بأمان مع أدوية السيولة" },
    excerpt: {
      en: "Anticoagulants prevent dangerous clots. Know the bleeding signs, drug interactions and what to tell other doctors.",
      ar: "أدوية السيولة تمنع الجلطات الخطيرة. اعرف علامات النزيف والتداخلات الدوائية وماذا تخبر الأطباء.",
    },
    body: {
      en: "Blood thinners (anticoagulants such as warfarin, rivaroxaban and apixaban) are prescribed after a clot, for some heart rhythm problems and after certain procedures.\n\n• Take them at the same time each day and do not double a missed dose without advice.\n• Warfarin needs regular INR tests, and big changes in leafy green vegetables affect it. Newer tablets need no routine blood tests.\n• Painkillers such as ibuprofen and aspirin raise bleeding risk; paracetamol is usually safer.\n• Tell every doctor and dentist that you take a blood thinner, and carry a card.\n\nSeek urgent care for black or bloody stools, vomiting blood, blood in the urine, a severe headache or a fall with a head injury.\n\nMinor bruising and slightly longer bleeding from small cuts are expected. Never stop the medicine on your own.",
      ar: "تُوصف أدوية السيولة (مثل الوارفارين والريفاروكسابان والأبيكسابان) بعد الجلطات، ولبعض اضطرابات نظم القلب، وبعد بعض الإجراءات.\n\n• تناولها في نفس الموعد يومياً، ولا تضاعف الجرعة المنسية دون استشارة.\n• الوارفارين يحتاج إلى تحليل INR بانتظام، ويتأثر بالتغيير الكبير في أكل الخضروات الورقية. أما الأقراص الأحدث فلا تحتاج إلى تحاليل روتينية.\n• المسكنات مثل الإيبوبروفين والأسبرين تزيد خطر النزيف، والباراسيتامول غالباً أكثر أماناً.\n• أخبر كل طبيب وطبيب أسنان بأنك تتناول دواء سيولة، واحمل بطاقة بذلك.\n\nاطلب رعاية عاجلة عند وجود براز أسود أو بدم، أو قيء دموي، أو دم في البول، أو صداع شديد، أو سقوط مع إصابة في الرأس.\n\nالكدمات البسيطة وطول النزيف قليلاً من الجروح الصغيرة أمر متوقع. لا توقف الدواء من نفسك أبداً.",
    },
    readMins: 4,
    published: true,
    date: '2027-07-25',
  },
  {
    id: 'tip-29',
    slug: 'leg-artery-angioplasty-stent',
    category: { en: "Arteries", ar: "الشرايين" },
    title: { en: "Balloon and stent for leg arteries: what to expect", ar: "البالون والدعامة لشرايين الساق: ماذا تتوقع" },
    excerpt: {
      en: "Narrowed leg arteries can often be opened through a pinhole in the groin, with a short hospital stay.",
      ar: "الشرايين الضيقة في الساق يمكن فتحها غالباً عبر ثقب صغير في أعلى الفخذ، مع إقامة قصيرة في المستشفى.",
    },
    body: {
      en: "Angioplasty opens a narrowed or blocked artery from the inside. A thin wire is passed through a small puncture, usually in the groin, a balloon widens the artery, and a stent may be left to keep it open.\n\nBefore: you will have a Doppler or CT angiogram, blood tests, and instructions about your diabetes and blood thinner medicines.\n\nDuring: local anaesthesia, sometimes with light sedation. Most procedures take one to two hours.\n\nAfter: you lie flat for a few hours, and most people go home the same or next day. You will take antiplatelet tablets and a statin, often long term.\n\nThe result lasts best when you stop smoking, walk daily and keep follow-up scans. Wounds that would not heal often start healing within weeks once blood flow returns.",
      ar: "توسيع الشرايين بالبالون يفتح الشريان الضيق أو المسدود من الداخل. يُمرر سلك رفيع عبر ثقب صغير غالباً في أعلى الفخذ، ثم يوسع البالون الشريان، وقد تُترك دعامة لتحافظ عليه مفتوحاً.\n\nقبل الإجراء: دوبلر أو أشعة مقطعية بالصبغة، وتحاليل، وتعليمات بخصوص أدوية السكر والسيولة.\n\nأثناء الإجراء: تخدير موضعي، وأحياناً مهدئ خفيف. معظم الإجراءات تستغرق ساعة إلى ساعتين.\n\nبعد الإجراء: تستلقي على ظهرك بضع ساعات، ويعود معظم المرضى إلى المنزل في نفس اليوم أو اليوم التالي. وستتناول أقراص مضادة للصفائح ودواء للكوليسترول، غالباً لفترة طويلة.\n\nتدوم النتيجة أكثر مع التوقف عن التدخين والمشي اليومي والالتزام بمتابعة الدوبلر. والجروح التي لم تكن تلتئم تبدأ غالباً في الالتئام خلال أسابيع من عودة التروية.",
    },
    readMins: 4,
    published: true,
    date: '2027-08-10',
  },
  {
    id: 'tip-30',
    slug: 'preventing-diabetic-amputation',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "Preventing amputation in diabetes: a team effort", ar: "الوقاية من البتر لمرضى السكري: عمل فريق" },
    excerpt: {
      en: "Most diabetes-related amputations start with a small wound. Early action and teamwork save limbs.",
      ar: "معظم حالات البتر المرتبطة بالسكري تبدأ بجرح صغير. التدخل المبكر والعمل الجماعي ينقذان الأطراف.",
    },
    body: {
      en: "Most amputations in diabetes begin with a small ulcer that became infected or did not heal because blood flow was poor. The good news is that many of them can be prevented.\n\nLimb salvage depends on several steps working together:\n• daily foot checks and proper footwear;\n• tight control of blood sugar, blood pressure and cholesterol;\n• stopping smoking;\n• early treatment of every wound, with offloading of pressure;\n• checking circulation and restoring it with angioplasty or bypass when needed;\n• regular visits to a diabetic foot clinic.\n\nIf you have been told that a toe or foot must be amputated, it is reasonable to ask whether the circulation has been fully assessed. Sometimes restoring blood flow allows a smaller operation or none at all.",
      ar: "معظم حالات البتر عند مرضى السكري تبدأ بقرحة صغيرة التهبت أو لم تلتئم بسبب ضعف التروية. والخبر الجيد أن كثيراً منها يمكن منعه.\n\nإنقاذ الطرف يعتمد على عدة خطوات تعمل معاً:\n• فحص القدم يومياً والحذاء المناسب؛\n• ضبط السكر والضغط والكوليسترول جيداً؛\n• التوقف عن التدخين؛\n• علاج كل جرح مبكراً مع تخفيف الضغط عنه؛\n• فحص الدورة الدموية وإعادتها بالبالون أو التوصيلة الجراحية عند الحاجة؛\n• زيارات منتظمة لعيادة القدم السكري.\n\nإذا قيل لك إن إصبعاً أو قدماً تحتاج إلى بتر، فمن المعقول أن تسأل إن كانت الدورة الدموية قد قُيّمت بالكامل. فأحياناً تسمح إعادة التروية بجراحة أصغر أو تغني عنها تماماً.",
    },
    readMins: 4,
    published: true,
    date: '2027-08-25',
  },
  {
    id: 'tip-31',
    slug: 'office-workers-leg-health',
    category: { en: "Prevention", ar: "الوقاية" },
    title: { en: "Desk jobs and your legs: protect your veins at work", ar: "العمل المكتبي وساقاك: احمِ أوردتك في العمل" },
    excerpt: {
      en: "Hours of sitting slow the blood in your legs. Small habits at your desk make a difference.",
      ar: "ساعات الجلوس تبطئ حركة الدم في الساقين. عادات صغيرة على مكتبك تصنع فرقاً.",
    },
    body: {
      en: "When you sit for hours, the calf pump is idle and blood moves slowly in the leg veins. Over time this adds to swelling, heaviness and varicose veins, and very long sitting raises clot risk.\n\n• Stand and walk for two or three minutes every 30 to 45 minutes; set a reminder.\n• Pump your ankles under the desk.\n• Do not sit with your legs crossed for long periods.\n• Keep your feet flat and the chair at a height where your knees are level with your hips.\n• Drink water through the day, which also makes you get up.\n• Consider light compression socks if your ankles swell by evening.\n\nIf your legs ache or swell every day despite these steps, a Doppler scan can check for a valve problem that can be treated.",
      ar: "عند الجلوس لساعات تتوقف مضخة السمانة عن العمل ويتحرك الدم ببطء في أوردة الساق. ومع الوقت يزيد ذلك التورم والثقل والدوالي، والجلوس الطويل جداً يرفع خطر الجلطات.\n\n• قف وامشِ دقيقتين أو ثلاثاً كل 30 إلى 45 دقيقة، واضبط منبهاً لذلك.\n• حرك كاحليك تحت المكتب.\n• لا تجلس واضعاً ساقاً على ساق لفترات طويلة.\n• اجعل قدميك مسطحتين على الأرض والكرسي بارتفاع يجعل الركبتين في مستوى الحوض.\n• اشرب الماء طوال اليوم، فهو يجعلك تقوم أيضاً.\n• فكر في جوارب ضغط خفيفة إذا تورم الكاحل مساءً.\n\nإذا كانت ساقاك تؤلمانك أو تتورمان يومياً رغم هذه الخطوات، فإن فحص الدوبلر يكشف وجود مشكلة في الصمامات يمكن علاجها.",
    },
    readMins: 3,
    published: true,
    date: '2027-09-10',
  },
  {
    id: 'tip-32',
    slug: 'lymphoedema-or-venous-swelling',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Leg swelling: veins, lymph or something else?", ar: "تورم الساقين: أوردة أم ليمفاوي أم سبب آخر؟" },
    excerpt: {
      en: "Not all swollen legs are the same. The cause changes the treatment.",
      ar: "ليس كل تورم في الساقين متشابهاً، والسبب يغير العلاج.",
    },
    body: {
      en: "Swelling of the legs is common and has many causes, so the first step is finding the right one.\n\n• Venous swelling: worse in the evening, better overnight, often with varicose veins, aching and brown skin around the ankle.\n• Lymphoedema: firm swelling that often involves the foot and toes, does not go down much overnight, and may follow surgery, radiotherapy or infection.\n• Both legs suddenly: can come from the heart, kidneys, liver, thyroid or some medicines, such as certain blood pressure tablets.\n• One leg suddenly, with pain: rule out a clot the same day.\n\nAssessment includes an examination, a venous Doppler and blood tests when needed. Venous swelling responds to compression and treating faulty veins. Lymphoedema needs specialised massage, bandaging and skin care. Diuretics alone rarely fix leg swelling.",
      ar: "تورم الساقين شائع وله أسباب كثيرة، لذلك الخطوة الأولى هي معرفة السبب الصحيح.\n\n• التورم الوريدي: يزيد مساءً ويتحسن بعد النوم، وغالباً مع دوالي وألم وتصبغ بني حول الكاحل.\n• التورم الليمفاوي: تورم صلب يشمل غالباً ظهر القدم والأصابع، ولا ينقص كثيراً بعد النوم، وقد يأتي بعد جراحة أو علاج إشعاعي أو التهاب.\n• تورم الساقين معاً فجأة: قد يكون من القلب أو الكلى أو الكبد أو الغدة الدرقية أو بعض الأدوية مثل بعض أدوية الضغط.\n• تورم ساق واحدة فجأة مع ألم: يجب استبعاد الجلطة في نفس اليوم.\n\nيشمل التقييم الكشف ودوبلر الأوردة وتحاليل عند الحاجة. التورم الوريدي يستجيب للضغط وعلاج الأوردة المعيبة، والليمفاوي يحتاج إلى تدليك متخصص ورباط وعناية بالجلد. ومدرات البول وحدها نادراً ما تعالج تورم الساقين.",
    },
    readMins: 4,
    published: true,
    date: '2027-09-25',
  },
  {
    id: 'tip-33',
    slug: 'cholesterol-and-leg-arteries',
    category: { en: "Prevention", ar: "الوقاية" },
    title: { en: "Cholesterol is not only a heart problem: your leg arteries", ar: "الكوليسترول ليس مشكلة القلب فقط: شرايين ساقيك أيضاً" },
    excerpt: {
      en: "The same plaque that blocks heart arteries narrows the arteries in the legs. Statins protect both.",
      ar: "نفس الترسبات التي تسد شرايين القلب تضيق شرايين الساقين، وأدوية الكوليسترول تحمي الاثنين.",
    },
    body: {
      en: "Atherosclerosis, the build-up of fatty plaque in artery walls, affects the whole body. People with narrowed leg arteries have a high chance of heart and brain artery disease too.\n\nThat is why a statin is recommended for almost everyone with peripheral arterial disease, even if their cholesterol reading looks normal. Statins stabilise plaque, reduce heart attacks and strokes, and help keep stents and bypasses open.\n\n• Target: your doctor will usually aim for a low LDL (bad cholesterol), often below 55 mg/dL in established artery disease.\n• Diet: more vegetables, fish, olive oil, nuts and whole grains; less fried food, processed meat and sweets.\n• Activity: daily walking improves cholesterol and builds collateral circulation.\n\nMuscle aches on a statin are often manageable by changing the dose or type, so speak to your doctor rather than stopping.",
      ar: "تصلب الشرايين، أي تراكم الترسبات الدهنية في جدران الشرايين، يصيب الجسم كله. ومن لديه ضيق في شرايين الساقين تكون احتمالات إصابته بأمراض شرايين القلب والمخ عالية أيضاً.\n\nلذلك يُنصح بدواء الستاتين لكل مرضى الشرايين الطرفية تقريباً، حتى لو بدت قراءة الكوليسترول طبيعية. فهو يثبت الترسبات، ويقلل الأزمات القلبية والسكتات، ويساعد على بقاء الدعامات والتوصيلات مفتوحة.\n\n• الهدف: يسعى الطبيب عادة إلى خفض الكوليسترول الضار (LDL) إلى مستوى منخفض، غالباً أقل من 55 مجم/دل مع مرض الشرايين المؤكد.\n• الغذاء: خضروات وأسماك وزيت زيتون ومكسرات وحبوب كاملة أكثر، ومقليات ولحوم مصنعة وحلويات أقل.\n• النشاط: المشي اليومي يحسن الكوليسترول ويبني دورة دموية جانبية.\n\nآلام العضلات مع الستاتين يمكن غالباً التعامل معها بتغيير الجرعة أو النوع، فتحدث مع طبيبك بدلاً من إيقافه.",
    },
    readMins: 3,
    published: true,
    date: '2027-10-10',
  },
  {
    id: 'tip-34',
    slug: 'dialysis-access-options',
    category: { en: "Dialysis access", ar: "وصلات الغسيل" },
    title: { en: "Dialysis access: fistula, graft or catheter?", ar: "وصلة الغسيل الكلوي: فيستولا أم وصلة صناعية أم قسطرة؟" },
    excerpt: {
      en: "Planning access early, before dialysis starts, gives the best and safest option.",
      ar: "التخطيط المبكر للوصلة قبل بدء الغسيل يمنحك الخيار الأفضل والأكثر أماناً.",
    },
    body: {
      en: "Haemodialysis needs a reliable way to reach the bloodstream several times a week. There are three options.\n\n• Arteriovenous fistula: an artery joined to a vein in the arm. It is the first choice because it lasts longest and has the fewest infections, but it needs six to twelve weeks to mature.\n• Graft: a soft tube linking an artery and a vein, used when veins are too small. It can be used sooner but needs more maintenance.\n• Central venous catheter: a tube in a neck vein for urgent or short-term dialysis. It carries the highest risk of infection and clots.\n\nIf your kidney doctor says dialysis may be needed within the next year, ask for a vascular assessment now. A vein-mapping scan chooses the best site, and protecting the veins of your non-dominant arm from blood tests and cannulas keeps the options open.",
      ar: "الغسيل الدموي يحتاج إلى طريقة موثوقة للوصول إلى الدم عدة مرات أسبوعياً، وهناك ثلاثة خيارات.\n\n• الفيستولا الشريانية الوريدية: توصيل شريان بوريد في الذراع. وهي الخيار الأول لأنها تدوم أطول وأقل التهاباً، لكنها تحتاج من ستة إلى اثني عشر أسبوعاً لتنضج.\n• الوصلة الصناعية: أنبوب مرن يصل بين شريان ووريد، وتستخدم عندما تكون الأوردة صغيرة. يمكن استخدامها أسرع لكنها تحتاج إلى صيانة أكثر.\n• القسطرة الوريدية المركزية: أنبوب في وريد الرقبة للغسيل العاجل أو المؤقت، وهي الأعلى في خطر الالتهاب والجلطات.\n\nإذا أخبرك طبيب الكلى أن الغسيل قد يكون مطلوباً خلال العام القادم، فاطلب تقييماً من جراح الأوعية الآن. فحص خريطة الأوردة يحدد أفضل مكان، وحماية أوردة الذراع غير المستخدمة من سحب الدم والكانيولات يحافظ على الخيارات متاحة.",
    },
    readMins: 4,
    published: true,
    date: '2027-10-25',
  },
  {
    id: 'tip-35',
    slug: 'diabetic-foot-risk-levels',
    category: { en: "Diabetic foot", ar: "القدم السكري" },
    title: { en: "World Diabetes Day: what is your foot risk level?", ar: "اليوم العالمي للسكري: ما درجة الخطر على قدمك؟" },
    excerpt: {
      en: "A yearly foot check sorts you into a risk level that decides how often your feet need professional care.",
      ar: "فحص القدم السنوي يحدد درجة الخطر، ومنها يتحدد عدد مرات المتابعة المتخصصة.",
    },
    body: {
      en: "Everyone with diabetes should have a foot examination at least once a year. It checks feeling with a monofilament, the foot pulses, skin, nails and foot shape, and places you in a risk level.\n\n• Low risk: normal feeling and pulses. Yearly check and daily self-care.\n• Moderate risk: reduced feeling or weak pulses or deformity. Check every three to six months.\n• High risk: a previous ulcer or amputation, or reduced feeling with poor circulation. Check every one to three months, with specialist footwear.\n• Active problem: an open wound, infection or a hot swollen foot. Same-day care.\n\nKnowing your level tells you how carefully to look after your feet. Use World Diabetes Day as a reminder to book your yearly check and bring your shoes with you.",
      ar: "كل مريض سكري يحتاج إلى فحص القدم مرة سنوياً على الأقل. يفحص الإحساس بخيط خاص، والنبض في القدم، والجلد والأظافر وشكل القدم، ثم يحدد درجة الخطر.\n\n• خطر منخفض: إحساس ونبض طبيعيان. فحص سنوي وعناية ذاتية يومية.\n• خطر متوسط: ضعف الإحساس أو النبض أو وجود تشوه. فحص كل ثلاثة إلى ستة أشهر.\n• خطر مرتفع: قرحة أو بتر سابق، أو ضعف الإحساس مع ضعف التروية. فحص كل شهر إلى ثلاثة أشهر مع حذاء طبي.\n• مشكلة نشطة: جرح مفتوح أو التهاب أو قدم ساخنة متورمة. رعاية في نفس اليوم.\n\nمعرفة درجتك تخبرك بمقدار الحرص المطلوب في العناية بقدميك. اجعل اليوم العالمي للسكري تذكيراً بحجز فحصك السنوي، وأحضر حذاءك معك.",
    },
    readMins: 3,
    published: true,
    date: '2027-11-10',
  },
  {
    id: 'tip-36',
    slug: 'critical-limb-ischaemia-signs',
    category: { en: "Arteries", ar: "الشرايين" },
    title: { en: "Rest pain and black toes: signs of critical limb ischaemia", ar: "ألم أثناء الراحة وأصابع سوداء: علامات نقص التروية الحرج" },
    excerpt: {
      en: "When the foot hurts at night and feels better hanging down, blood flow is dangerously low.",
      ar: "عندما تؤلم القدم ليلاً وتتحسن عند إنزالها من السرير، تكون التروية منخفضة بشكل خطير.",
    },
    body: {
      en: "Critical limb ischaemia is the most severe stage of peripheral arterial disease. Blood flow is too low to meet the foot's needs even at rest.\n\nTypical signs:\n• burning pain in the toes or forefoot at night, eased by hanging the leg over the bed or sleeping in a chair;\n• wounds on the toes or heel that do not heal;\n• black or dark patches on the toes (gangrene);\n• a cold, pale foot with shiny skin and no hair.\n\nThis needs urgent assessment by a vascular surgeon, ideally within days. Without restoring blood flow, the risk of amputation is high.\n\nTreatment usually means opening the arteries with angioplasty or a bypass operation, along with wound care, infection control and medicines. Many patients keep their leg when treatment starts early.",
      ar: "نقص التروية الحرج هو أشد مراحل مرض الشرايين الطرفية، حيث تكون التروية أقل من حاجة القدم حتى أثناء الراحة.\n\nالعلامات المعتادة:\n• ألم حارق في الأصابع أو مقدمة القدم ليلاً، يتحسن بإنزال الساق من السرير أو النوم على كرسي؛\n• جروح في الأصابع أو الكعب لا تلتئم؛\n• بقع سوداء أو داكنة في الأصابع (غرغرينا)؛\n• قدم باردة شاحبة بجلد لامع وبدون شعر.\n\nتحتاج هذه الحالة إلى تقييم عاجل من جراح الأوعية الدموية، ويُفضل خلال أيام. فبدون إعادة التروية يكون خطر البتر مرتفعاً.\n\nيشمل العلاج غالباً فتح الشرايين بالبالون أو بتوصيلة جراحية، مع العناية بالجرح وعلاج الالتهاب والأدوية. وكثير من المرضى يحتفظون بساقهم عندما يبدأ العلاج مبكراً.",
    },
    readMins: 4,
    published: true,
    date: '2027-11-25',
  },
  {
    id: 'tip-37',
    slug: 'varicose-veins-coming-back',
    category: { en: "Veins", ar: "الأوردة" },
    title: { en: "Why varicose veins come back, and how to lower the chance", ar: "لماذا تعود الدوالي بعد العلاج؟ وكيف تقلل فرص رجوعها" },
    excerpt: {
      en: "Recurrence is often due to an untreated source vein or new leaks over time. A Doppler finds the cause.",
      ar: "عودة الدوالي سببها غالباً وريد مصدر لم يُعالج أو تسريب جديد مع الوقت. والدوبلر يكشف السبب.",
    },
    body: {
      en: "Varicose veins can return after any treatment. The commonest reasons are:\n• the main leaking vein was not treated, only the visible branches;\n• a new leak develops in another vein over the years;\n• new vessels grow at the site of an old operation;\n• risk factors continue: pregnancy, weight gain, standing jobs and family tendency.\n\nTo lower the chance:\n• get a full Doppler map before any treatment, so the true source is closed;\n• keep a healthy weight and stay active;\n• wear compression during long standing or travel;\n• have a check-up scan if symptoms return.\n\nRecurrent veins are usually treatable with the same minimally invasive methods, foam sclerotherapy or a targeted endovenous procedure, without another big operation.",
      ar: "قد تعود الدوالي بعد أي علاج، وأشهر الأسباب:\n• عدم علاج الوريد الرئيسي المسرب، والاكتفاء بالفروع الظاهرة؛\n• ظهور تسريب جديد في وريد آخر مع مرور السنين؛\n• نمو أوعية جديدة في مكان عملية قديمة؛\n• استمرار عوامل الخطر: الحمل وزيادة الوزن والعمل وقوفاً والاستعداد الوراثي.\n\nلتقليل الفرص:\n• اعمل خريطة دوبلر كاملة قبل أي علاج حتى يُغلق المصدر الحقيقي؛\n• حافظ على وزن صحي ونشاط مستمر؛\n• ارتدِ جوارب الضغط أثناء الوقوف الطويل أو السفر؛\n• اعمل فحص متابعة إذا عادت الأعراض.\n\nالدوالي المرتجعة يمكن علاجها غالباً بنفس الطرق الحديثة، كالحقن بالفوم أو إجراء موجه من داخل الوريد، دون جراحة كبيرة جديدة.",
    },
    readMins: 3,
    published: true,
    date: '2027-12-10',
  },
  {
    id: 'tip-38',
    slug: 'new-year-vascular-checklist',
    category: { en: "Prevention", ar: "الوقاية" },
    title: { en: "A new year checklist for healthy arteries and veins", ar: "قائمة العام الجديد لشرايين وأوردة سليمة" },
    excerpt: {
      en: "Seven simple goals for the coming year that protect your legs, heart and brain.",
      ar: "سبعة أهداف بسيطة للعام القادم تحمي ساقيك وقلبك ومخك.",
    },
    body: {
      en: "The habits that protect your leg arteries and veins also protect your heart and brain. Choose a few for the year ahead.\n\n• Stop smoking: the single most powerful step for your arteries. Ask for support; it works better than willpower alone.\n• Walk 30 minutes a day, most days.\n• Know your numbers: blood pressure, sugar (HbA1c) and LDL cholesterol.\n• Take your medicines regularly, especially statins and antiplatelets if prescribed.\n• Look at your feet daily if you have diabetes.\n• Keep a healthy weight; even 5 kg less eases the veins.\n• Book a check if you have leg pain on walking, swelling, a non-healing wound or visible varicose veins.\n\nFrom all of us at the clinic, we wish you a healthy new year.",
      ar: "العادات التي تحمي شرايين وأوردة الساقين تحمي أيضاً قلبك ومخك. اختر بعضها للعام القادم.\n\n• التوقف عن التدخين: أقوى خطوة لحماية شرايينك. اطلب الدعم، فهو أنجح من الإرادة وحدها.\n• المشي 30 دقيقة يومياً، معظم الأيام.\n• اعرف أرقامك: الضغط والسكر التراكمي والكوليسترول الضار.\n• التزم بأدويتك، خاصة الستاتين ومضادات الصفائح إن وُصفت لك.\n• افحص قدميك يومياً إذا كنت مريض سكري.\n• حافظ على وزن صحي، فحتى 5 كيلوجرامات أقل تريح الأوردة.\n• احجز فحصاً إذا كان لديك ألم في الساق مع المشي، أو تورم، أو جرح لا يلتئم، أو دوالي ظاهرة.\n\nمن فريق العيادة، نتمنى لكم عاماً جديداً بصحة وعافية.",
    },
    readMins: 3,
    published: true,
    date: '2027-12-25',
  },
]

/* ───────────────────────── Reviews ───────────────────────── */

export const reviews: Review[] = [
  { id: 'rv-1', name: 'Ahmed S.', rating: 5, lang: 'en', serviceId: 'svc-varicose', status: 'approved', date: '2026-10-02', text: 'He showed me the scan on screen and explained every step before the procedure. I walked out the same afternoon.' },
  { id: 'rv-2', name: 'منى ع.', rating: 5, lang: 'ar', serviceId: 'svc-diabetic', status: 'approved', date: '2026-09-21', text: 'دكتور هيثم تابع جرح والدتي أسبوعاً بأسبوع حتى التأم تماماً. شرح هادئ ومتابعة شخصية حقيقية.' },
  { id: 'rv-3', name: 'Karim H.', rating: 5, lang: 'en', serviceId: 'svc-arterial', status: 'approved', date: '2026-09-09', text: 'Clear, calm and honest. No pressure, just the options and what each one means. The follow-up calls made a real difference.' },
  { id: 'rv-4', name: 'سارة م.', rating: 5, lang: 'ar', serviceId: 'svc-varicose', status: 'approved', date: '2026-08-27', text: 'كنت قلقة جداً من العملية، لكن الشرح كان واضحاً والعيادة مريحة. الحمد لله النتيجة ممتازة.' },
  { id: 'rv-5', name: 'Omar F.', rating: 5, lang: 'en', serviceId: 'svc-dialysis', status: 'approved', date: '2026-08-11', text: 'My fistula was planned around my work and it has worked perfectly for dialysis since. Very organised clinic.' },
  { id: 'rv-6', name: 'هالة ر.', rating: 4, lang: 'ar', serviceId: 'svc-doppler', status: 'approved', date: '2026-07-30', text: 'فحص الدوبلر كان سريعاً، والدكتور شرح الصور بنفسه. انتظار بسيط لكن يستحق.' },
  { id: 'rv-7', name: 'Youssef T.', rating: 5, lang: 'en', serviceId: 'svc-endovascular', status: 'pending', date: '2026-10-18', text: 'Stent through the groin, home the next day. Thank you to the whole team.' },
]

/* ───────────────────────── FAQ ───────────────────────── */

export const faqs: Faq[] = [
  {
    id: 'faq-1',
    q: { en: 'Do I need a referral to book?', ar: 'هل أحتاج تحويلاً من طبيب للحجز؟' },
    a: { en: 'No. You can book directly online, by phone or on WhatsApp. Bring any previous scans or reports with you.', ar: 'لا. يمكنك الحجز مباشرة عبر الموقع أو الهاتف أو واتساب. أحضر معك أي أشعة أو تقارير سابقة.' },
  },
  {
    id: 'faq-2',
    q: { en: 'What happens at the first visit?', ar: 'ماذا يحدث في الزيارة الأولى؟' },
    a: { en: 'A conversation about your symptoms, an examination and — in most cases — a Doppler scan in the same visit. You leave with a clear explanation and a written plan.', ar: 'حوار عن الأعراض، ثم فحص سريري، وفي معظم الحالات فحص دوبلر في نفس الزيارة. وتغادر بشرح واضح وخطة مكتوبة.' },
  },
  {
    id: 'faq-3',
    q: { en: 'Is varicose vein treatment painful?', ar: 'هل علاج الدوالي مؤلم؟' },
    a: { en: 'Modern treatment is done under local anaesthesia through a needle. Most patients describe mild discomfort and return to normal walking the same day.', ar: 'يُجرى العلاج الحديث بتخدير موضعي عبر إبرة. يصف معظم المرضى انزعاجاً بسيطاً ويعودون للمشي الطبيعي في نفس اليوم.' },
  },
  {
    id: 'faq-4',
    q: { en: 'How long is recovery after an endovascular procedure?', ar: 'كم تستغرق فترة التعافي بعد القسطرة؟' },
    a: { en: 'It depends on the procedure. Many patients go home the same day or the next morning and return to light activity within a few days.', ar: 'يعتمد ذلك على نوع الإجراء. كثير من المرضى يعودون للمنزل في نفس اليوم أو صباح اليوم التالي، ويستأنفون النشاط الخفيف خلال أيام.' },
  },
  {
    id: 'faq-5',
    q: { en: 'Will I be followed up after treatment?', ar: 'هل توجد متابعة بعد العلاج؟' },
    a: { en: 'Always. Care continues after the procedure — every patient has scheduled follow-up visits and a direct line to the clinic.', ar: 'دائماً. الرعاية تستمر بعد الإجراء — لكل مريض مواعيد متابعة محددة وتواصل مباشر مع العيادة.' },
  },
]

/* ───────────────────────── Settings ───────────────────────── */

export const settings: Settings = {
  doctor: {
    name: { en: 'Dr. Haitham AlHatiem', ar: 'د. هيثم الحطيم' },
    title: { en: 'Consultant Vascular & Endovascular Surgeon', ar: 'استشاري جراحة الأوعية الدموية والقسطرة' },
    credentials: { en: 'Fellow of the Royal College of Surgeons (UK)', ar: 'زميل كلية الجراحين الملكية البريطانية' },
    bio: {
      en: 'Dr. Haitham AlHatiem is a consultant vascular surgeon and a Fellow of the Royal College of Surgeons (UK). His practice covers the full range of venous and arterial disease — from varicose veins and diabetic foot to minimally invasive endovascular repair. Patients know him for three things: he explains clearly, treats precisely and follows up personally.',
      ar: 'د. هيثم الحطيم استشاري جراحة الأوعية الدموية وزميل كلية الجراحين الملكية البريطانية. تشمل ممارسته أمراض الأوردة والشرايين بكافة أنواعها — من الدوالي والقدم السكري إلى الإصلاح بالقسطرة بأقل تدخل جراحي. يعرفه مرضاه بثلاثة أشياء: يشرح بوضوح، ويعالج بدقة، ويتابع بنفسه.',
    },
  },
  whatsapp: '201060934438',
  email: 'haitamalhatiem@gmail.com',
  phones: ['010 6093 4438'],
  branches: [
    {
      id: 'br-new-giza',
      name: { en: 'New Giza Clinic', ar: 'عيادة نيو جيزة' },
      address: { en: 'New Giza Medical City, Building B1, Clinic 322, 3rd floor', ar: 'المدينة الطبية نيو جيزة، مبنى B1، عيادة 322، الدور الثالث' },
      days: ['sat', 'mon', 'wed'],
      from: '16:00',
      phones: [],
      mapUrl: 'https://www.google.com/maps/place/NEWGIZA+MEDIPARK/@29.9901638,31.0642233,17z/data=!4m6!3m5!1s0x145851004049dab1:0x23f3433635cc611d!8m2!3d29.9901638!4d31.0642233',
    },
    {
      id: 'br-arab-contractors',
      name: { en: 'Arab Contractors Hospital Clinic', ar: 'عيادة مستشفى المقاولون العرب' },
      address: { en: 'Private clinics inside Arab Contractors Hospital', ar: 'العيادات الخاصة داخل مستشفى المقاولون العرب' },
      days: ['sun', 'tue'],
      from: '14:00',
      phones: [],
      mapUrl: 'https://www.google.com/maps/place/Arab+Contractors+Medical+Centre/@30.0541947,31.2965303,17z/data=!4m6!3m5!1s0x14583c4000000001:0xb9013e8e0b1ba3e9!8m2!3d30.0541947!4d31.2965303',
    },
    {
      id: 'br-misr-university',
      name: { en: 'Misr University Hospital Clinic', ar: 'عيادة مستشفى جامعة مصر' },
      address: { en: 'Misr University Hospital (Souad Kafafi Hospital)', ar: 'مستشفى جامعة مصر (مستشفى سعاد كفافي)' },
      days: ['sat', 'mon', 'thu'],
      from: '14:00',
      phones: [],
      mapUrl: 'https://www.google.com/maps/place/The+Memorial+Souad+Kafafi+University+Hospital/@29.9974119,30.9659736,17z/data=!4m6!3m5!1s0x1458573fca14f8dd:0x5b4426c019012200!8m2!3d29.9974119!4d30.9659736',
    },
  ],
  stats: [
    { id: 'st-1', value: 15, suffix: '+', label: { en: 'Years in vascular surgery', ar: 'عاماً في جراحة الأوعية' } },
    { id: 'st-2', value: 15, suffix: ' min', label: { en: 'Doppler scan, same visit', ar: 'دقيقة لفحص الدوبلر' } },
    { id: 'st-3', value: 8, suffix: '', label: { en: 'Specialised services', ar: 'خدمات متخصصة' } },
    { id: 'st-4', value: 100, suffix: '%', label: { en: 'Patients personally followed up', ar: 'من المرضى بمتابعة شخصية' } },
  ],
  social: {
    instagram: 'https://www.instagram.com/dr.haitamalhatiem/',
    facebook: 'https://www.facebook.com/DrHaithamElHatiem',
    // the clinic's Google Business Profile, once it is claimed and verified ('' hides the button)
    google: '',
  },
  announcement: {
    en: 'New: same-visit Doppler scans every clinic day.',
    ar: 'جديد: فحص الدوبلر في نفس الزيارة كل أيام العيادة.',
  },
  announcementOn: true,
}

export function iso(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function createSeed(): DB {
  return { services, tips, reviews, faqs, settings }
}
