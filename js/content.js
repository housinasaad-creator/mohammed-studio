/*
  MJH Code: كل النصوص والروابط هنا. ثلاث لغات: ar / en / tr (الرمز code يظهر في مبدّل اللغة بحرفين لاتينيين).
  الأعمال: WORKS (الترتيب من الأهم إلى الأقل، والروابط)، وتفاصيل كل مشروع (صور وشرح) في cases.js.
  لا تقييمات ولا أرقام عملاء ولا أسماء منافسين: نضيف فقط ما هو حقيقي ومؤكَّد.
*/
export const CONFIG = {
  BRAND: 'MJH Code',
  CREDIT: 'Muhammed Elhuseyin',
  LINKEDIN: 'https://www.linkedin.com/in/muhammed-elhuseyin-702a5b213/',
  INSTAGRAM: 'https://www.instagram.com/mjh.6_6/',
  INSTAGRAM_SHOW: '@mjh.6_6',
  WA_NUMBER: '905537410520',  // بالصيغة الدولية بدون + ؛ فارغ = يُخفى زر واتساب والرقم
  WA_SHOW: '+90 553 741 05 20', // نص الرقم المعروض (يُعرض دائماً من اليسار لليمين)
  DEFAULT_LANG: 'ar',
  YEAR: 2026
};

/* url: null = لا رابط (يُخفى زر «افتح الموقع»): الأنظمة الخاصة (الشبكات، سما تدمر، النسيج الذهبي، AirControl) بلا روابط عامة عمداً.
   الترتيب = ترتيب العرض من الأعلى للأسفل. desktop = برنامج أو نظام للكمبيوتر (بلا صورة جوال). wip = جارٍ العمل عليه. hidden = لا يظهر. year = سنة التنفيذ */
export const WORKS = [
  { id: 'mozaik', year: 2026, url: 'https://www.mozaikofset.com.tr/', tags: ['B2B', '3D', 'TR · EN · AR'] },
  { id: 'ftth', year: 2026, url: null, desktop: true, tags: ['FTTH', 'GIS', 'AutoCAD · KMZ'] },
  { id: 'aircontrol', year: 2026, url: null, desktop: true, tags: ['AI', 'Windows', 'AR · EN'] },
  { id: 'sama', year: 2026, url: null, tags: ['AI', 'Live map', 'AR · TR · EN'] },
  { id: 'erp', year: 2026, url: null, tags: ['ERP', 'OEE', 'AR · EN · TR'] },
  { id: 'packaging', year: 2026, url: 'https://fortunepack.com.tr/', tags: ['3D fold', 'Box studio', 'TR · EN · AR'] },
  { id: 'chocolate', year: 2026, url: 'https://housinasaad-creator.github.io/mh-chocolate-site/', tags: ['3D', 'WhatsApp', 'Mobile'] },
  { id: 'english', year: 2026, url: 'https://housinasaad-creator.github.io/english-learning-platform/', tags: ['Education', 'A1 → C1', 'Audio'] },
  { id: 'tekton', year: 2026, url: 'https://housinasaad-creator.github.io/tekton-construction-site/', tags: ['3D story', 'Site lab', 'AR · TR · EN'] },
  { id: 'verdara', year: 2026, url: 'https://housinasaad-creator.github.io/verdara-seeds-demo/', tags: ['3D', 'Catalogue', 'TR · EN · FR · AR'] },
  { id: 'perfume', year: 2026, url: 'https://housinasaad-creator.github.io/mohammed-perfume-site/', tags: ['3D', 'Store', 'AR · EN'] },
  { id: 'hayyak', year: 2026, url: 'https://housinasaad-creator.github.io/hayyak-coffee-site/', tags: ['3D', 'Wholesale', 'AR · TR · EN'] },
  { id: 'furniture', year: 2026, url: 'https://housinasaad-creator.github.io/mohammed-furniture-site/', tags: ['3D', 'Store', 'TR · EN · AR'] },
  { id: 'khayt', year: 2026, url: 'https://housinasaad-creator.github.io/khayt-fashion-store/', tags: ['Flutter', 'Store', 'Mobile'] },
  { id: 'hazem', year: 2026, url: 'https://housinasaad-creator.github.io/hazem-driving-school/', tags: ['5 languages', 'Video hero'] }
];
/* المشاريع المعروضة في الصفحة الرئيسية قبل زر "المزيد" */
export const FEATURED = ['mozaik', 'ftth', 'aircontrol', 'sama', 'erp', 'packaging'];

/* أنشطة "ما نشاطك؟": ex = مثال حقيقي من أعمالنا (يُعرض فقط حيث يوجد مثال مناسب) */
export const PICK = [
  { id: 'food' },
  { id: 'clinic' },
  { id: 'fashion', ex: 'https://housinasaad-creator.github.io/khayt-fashion-store/' },
  { id: 'office' },
  { id: 'maker', ex: 'https://housinasaad-creator.github.io/mh-chocolate-site/' },
  { id: 'edu', ex: 'https://housinasaad-creator.github.io/hazem-driving-school/' }
];

/* dir = ltr للغات الثلاث: تخطيط الصفحة لا ينعكس عند تبديل اللغة؛ النص العربي نفسه يُرتَّب يمين-يسار بالـCSS (unicode-bidi: plaintext). */
export const T = {
  ar: {
    dir: 'ltr', lang: 'ar', code: 'AR', name: 'العربية',
    title: 'MJH Code · وكالة رقمية: مواقع وأنظمة وتطبيقات',
    desc: 'MJH Code وكالة رقمية في غازي عنتاب بقيادة محمد: مواقع بتصميم خاص وحركة وثلاثي الأبعاد، وأنظمة إدارة وتطبيقات، سريعة على كل الأجهزة، وزبونك يصلك على واتساب.',
    skip: 'تخطَّ إلى المحتوى',
    nav: { works: 'المشاريع', why: 'لماذا نحن', services: 'ما نقدّمه', about: 'من نحن', contact: 'تواصل' },
    cta: 'اطلب موقعك', up: 'إلى أعلى الصفحة', menu: 'القائمة',
    hero: {
      scroll: 'مرّر لتستكشف', cta2: 'شاهد مشاريعنا',
      ch: [
        ['وكالة رقمية · غازي عنتاب', 'موقعٌ يجعل الناس تتوقف لتنظر.', 'تصميم خاص وحركة حقيقية وثلاثي الأبعاد، يُبنى بسرعة ويعمل بسلاسة على الجوال والكمبيوتر.'],
        ['٠١ · التصميم', 'يُصمَّم لأجلك، لا قالب جاهز.', 'لكل موقع شكله وحركته وشخصيته، فيتذكّر الزبون نشاطك.'],
        ['٠٢ · السرعة', 'سريع وسلس على كل الأجهزة.', 'لا يُحمَّل إلا ما تراه، فتفتح الصفحة بسرعة وتبقى سلسة على الجوال والكمبيوتر.'],
        ['٠٣ · الطلبات', 'وزبونك يصلك على واتساب.', 'لمسة واحدة تصلك منها رسالة جاهزة بطلبه أو سؤاله، بدون بوابة دفع معقّدة.']
      ],
      chat: ['مرحباً، أريد أن أطلب', 'أهلاً! وصلنا طلبك، شكراً لك']
    },
    pick: {
      kicker: 'اقتراح سريع', h2: 'ما نشاطك؟', sub: 'اختر نشاطك لنقترح عليك شكل الموقع المناسب.',
      build: 'نقترح لك', pkg: 'الباقة', cta: 'ابدأ الحديث على واتساب', example: 'شاهد مثالاً',
      waMsg: 'مرحباً، أرغب بموقع {x}. أرسلت لكم من صفحة MJH Code.',
      items: {
        food: ['مطعم أو مقهى', 'موقع يفتح الشهية ويستقبل الطلبات', ['قائمة طعام بصور جميلة تُفتح بسرعة على الجوال', 'زر طلب برسالة واتساب جاهزة', 'الموقع والمواعيد وطريق الوصول'], 'متجر بطلب عبر واتساب', 'لمطعم أو مقهى'],
        clinic: ['عيادة أو مركز طبي', 'موقع يطمئن المراجع ويحجز له موعداً', ['الخدمات والفريق بتصميم نظيف وهادئ', 'حجز موعد: يختار الزبون الخدمة والوقت وتصلك رسالة جاهزة', 'بعدة لغات إن أردت'], 'موقع صغير + حجز المواعيد', 'لعيادة أو مركز طبي'],
        fashion: ['متجر أزياء', 'متجر أنيق يتلوّن مع كل قطعة', ['سلة بسيطة تنتهي برسالة واتساب جاهزة', 'تجربة سلسة على الجوال', 'بدون بوابة دفع معقّدة'], 'متجر بطلب عبر واتساب', 'لمتجر أزياء'],
        office: ['مكتب أو شركة', 'موقع رصين يبني الثقة من أول نظرة', ['صفحات واضحة: من نحن، الخدمات، التواصل', 'حجز استشارة برسالة واتساب جاهزة', 'هوية وألوان تشبه مكتبك'], 'موقع صغير + حجز المواعيد', 'لمكتب أو شركة'],
        maker: ['صانع أو حِرفي', 'منتجك يدور أمام الزبون', ['عرض ثلاثي الأبعاد لمنتجك على الصفحة', 'تصميم خاص للطلب', 'سلة تنتهي برسالة واتساب'], 'عرض ثلاثي الأبعاد', 'لصانع أو حِرفي'],
        edu: ['مدرسة أو تعليم', 'موقع يشرح ويسجّل', ['عدة لغات ودروس وتسجيل', 'فيديو أو صور تعرّف بمدرستك', 'تواصل مباشر على واتساب'], 'موقع صغير', 'لمدرسة أو مركز تعليمي']
      }
    },
    featured: { kicker: 'من أعمالنا', h2: 'مشاريع نعتزّ بها', more: 'كل المشاريع' },
    works: {
      kicker: 'المشاريع', h2: 'كل ما بنيناه، بحركته الحقيقية', lead: 'مرّر فوق أي مشروع لترى لقطات سريعة من داخله، ثم اضغط «المزيد» لتقرأ قصته وترى صوره.',
      open: 'افتح الموقع', more: 'المزيد', wip: 'جارٍ العمل عليه، لم ينتهِ بعد',
      items: {
        mozaik: ['Mozaik Ofset', 'شركة تغليف وطباعة، غازي عنتاب', 'موقع تعريفي وكتالوج منتجات لشركة B2B: عرض ثلاثي الأبعاد للعلب، طلب عرض سعر، وثلاث لغات.'],
        ftth: ['شبكات الألياف · مخطِّط شبكات FTTH لمدينة حمص', 'نظام لتخطيط شبكات الاتصالات · حمص', 'نظام على الويب لتخطيط شبكات الألياف الضوئية في أحياء حمص: ترقيم المباني والبيوت، وصناديق التوزيع، والأنابيب والكابلات، وتصميم آلي للحي، وحساب قوة الإشارة، وتقرير بالكميات والتكاليف، وتصدير إلى AutoCAD وGoogle Earth.'],
        aircontrol: ['MJH AirControl · الكمبيوتر بحركة اليد', 'برنامج ويندوز بالذكاء الاصطناعي', 'برنامج يتحكم بالكمبيوتر بحركات اليد أمام الكاميرا: الماوس يتبع كفّ اليد، وإغلاق الكف ضغطة، وإغلاقه مطوّلاً سحب، واليد الثانية بإشارات للصوت والتشغيل. كل المعالجة داخل الجهاز، ولا يُحفظ أي فيديو.'],
        sama: ['سما تدمر · مدينة ترى طرقها بعين الذكاء الاصطناعي', 'تطبيق ولوحة تحكم بالذكاء الاصطناعي · تدمر', 'تطبيق للمتطوعين فيه ذكاء اصطناعي داخل الهاتف يقترح الحفر والمطبات والشقوق دون إنترنت، ويصل كل بلاغ بصورته وموقعه إلى لوحة تحكم مباشرة: خريطة وفلاتر وتقارير PDF وإشعارات تيليغرام.'],
        erp: ['النسيج الذهبي · مصنع الملابس على شاشة واحدة', 'نظام إدارة إنتاج لمصنع ملابس', 'نظام ERP لإدارة مصنع ملابس: أرقام اليوم، وكفاءة آلات الخياطة (OEE)، وخط الإنتاج بمراحله، ومستودع قماش ينبّه عند انخفاض المخزون، وتقارير شهرية. بثلاث صلاحيات وثلاث لغات.'],
        chocolate: ['MH Chocolate', 'صانعة شوكولا منزلية، غازي عنتاب', 'قطع شوكولا ثلاثية الأبعاد تُدار بالسحب، وتصميم خاص للطلب، وسلة تنتهي برسالة واتساب جاهزة. يعمل بسلاسة على الجوال.'],
        packaging: ['موقع مصنّع تغليف', 'كرتون مضلّع، غازي عنتاب', 'موقع بثلاث لغات: علبة تنطوي أمامك مع التمرير، ومولّد قالب قصّ حيّ بمقاساتك، وكتالوج منتجات، وطلب عرض سعر عبر واتساب. التجربة الكاملة على الكمبيوتر.'],
        english: ['منصة تعلّم الإنجليزية', 'منصة تعليمية، مشروعنا الخاص', 'منصة لتعلّم الإنجليزية بالعربية من A1 إلى C1: شرح للقواعد بالعربي، تمارين تفاعلية، وتسجيلات صوتية.'],
        tekton: ['TEKTON · تكتون', 'موقع شركة إنشاءات', 'قصة بالتمرير من مخطط مرسوم إلى مبنى مضيء: البرج يرتفع تحت رافعة، والخرسانة تُعالَج وتُكسر، وطبقات أشعة، وطاولة مجسّمات ومختبر موقع. التجربة الكاملة على الكمبيوتر.'],
        verdara: ['VERDARA · فيردارا', 'شركة بذور بالجملة', 'معرض ثلاثي الأبعاد لأنواع البذور والحبوب: بذرة تنفتح مع التمرير إلى جذور فساق فحصاد، وكتالوج من 427 صنفاً يتبدّل مع موسم السنة، وطلب سعر عبر واتساب. بأربع لغات. التجربة الكاملة على الكمبيوتر.'],
        perfume: ['MOHAMMED Parfum', 'متجر عطور', 'قصة متجر بتجربة ثلاثية الأبعاد: زجاجات حقيقية الإضاءة، وجو لكل عطر، ومدّة العطر على الجلد، وسلة. التجربة الكاملة على الكمبيوتر.'],
        hayyak: ['HAYYAK · حيّاك', 'محمصة قهوة', 'رحلة قهوة ثلاثية الأبعاد: من حبّة الهيل إلى البنّ والتحميص والطحن، والدلّة على الجمر، وفنجان يُهَزّ. بالعربية والتركية والإنجليزية. التجربة الكاملة على الكمبيوتر.'],
        furniture: ['MOHAMMED Mobilia', 'موقع أثاث', 'جولة ثلاثية الأبعاد في بيت يتغيّر مع ساعات اليوم: الشمس تعبر النوافذ، والقطع تُبنى أمامك، ويتبدّل القماش والخشب مباشرة. التجربة الكاملة على الكمبيوتر.'],
        khayt: ['Khayt · خيط', 'متجر أزياء', 'متجر خفيف وجميل يتلوّن مع القطعة المختارة، مبني بـ Flutter ويعمل بسرعة على الجوال.'],
        hazem: ['موقع مدرسة قيادة', 'موقع بخمس لغات', 'موقع لمدرسة قيادة بالعربية والألمانية وغيرها: فيديو بالواجهة، دروس، ونظام تسجيل.']
      }
    },
    demos: {
      kicker: 'حركة تبيع', h2: 'جرّب الحركات بنفسك', sub: 'أربع عيّنات صغيرة من الحركات التي نبنيها لمواقعنا. اسحب واضغط وشاهد الفرق.',
      build: { t: 'من الكود إلى موقع حيّ', p: 'اسحب المنزلق لترى الموقع يُبنى مرحلة بعد مرحلة', stages: ['الهيكل', 'الألوان', 'الحركة', 'النشر'], play: 'تشغيل', pause: 'إيقاف' },
      coffee: { t: 'حمّصها', p: 'اسحب الحرارة وشاهد الحبّة تتغيّر.', unit: '°م', stages: ['أخضر', 'أصفر', 'قرفي', 'مدينة', 'مدينة كاملة', 'داكن'], c1: 'الطقطقة الأولى', c2: 'الطقطقة الثانية' },
      perfume: { t: 'اثنتا عشرة ساعة على الجلد', p: 'اضغط تشغيل وشاهد العطر يفتح ويتفتّح ويستقر.', play: 'تشغيل', pause: 'إيقاف', notes: ['الرأس: زعفران وبرغموت', 'القلب: ورد وعود', 'القاعدة: عنبر ومسك'], hours: 'ساعة' },
      choco: { t: 'ذوّبها', p: 'سخّن الغرفة وشاهد الشوكولا تستسلم.', unit: '°م', states: ['طقطقة مثالية', 'تلين', 'تذوب'] },
      see: 'شاهد المشروع كاملاً'
    },
    why: {
      kicker: 'لماذا نحن', h2: 'الفرق بيننا وبين غيرنا، بكلمات بسيطة',
      cols: ['عادةً عند غيرنا', 'عندنا'],
      rows: [
        ['التصميم', 'قالب جاهز بشعارك', 'تصميم خاص بُني لنشاطك'],
        ['الحركة والثلاثي الأبعاد', 'نادرة، أو ثقيلة وبطيئة', 'حركة حقيقية وثلاثي أبعاد يبقى سلساً'],
        ['السرعة على الجوال', 'غالباً بطيء، يحمّل كل شيء دفعة واحدة', 'لا يُحمَّل إلا ما تراه، فيفتح بسرعة'],
        ['السعر', 'العمل الخاص يُسعَّر عادةً بأسعار الشركات الكبيرة', 'بسعر موقع عادي، وأحياناً أقل'],
        ['الملكية', 'مربوط بالشركة المنفّذة', 'النطاق والمحتوى ملكك'],
        ['الردّ', 'أيام، وللأسئلة الكبيرة فقط', 'نرد على كل استفسار مهما كان صغيراً'],
        ['التسليم', 'أسابيع', 'أيام']
      ],
      priceT: 'موقع يُبهر الزائر، بسعر موقع عادي.', priceP: 'المواقع بهذا المستوى من التصميم والحركة تُسعَّر عادةً بأكثر بكثير. نحن نبنيها بأنفسنا وبسرعة وبدون طبقات وسطاء، فنقدّمها بسعر الموقع العادي عند غيرنا، وأحياناً بأقل.',
      challengeT: 'السرعة والجودة والسلاسة على كل الأجهزة', challengeP: 'نقف خلف هذا الكلام، ونرحّب بأي مقارنة: افتح موقعنا وموقع أي مطوّر آخر على الجوال نفسه وانظر بنفسك. نقولها باحترام لكل زملاء المهنة، وبثقة بما نبنيه.',
      cta: 'اطلب عرضاً بسعر واضح'
    },
    prog: {
      kicker: 'البرمجة', h2: 'كود نكتبه بأيدينا، لا قوالب جاهزة', sub: 'كل سطر مكتوب لموقعك: خفيف في التحميل، واضح في التنظيم، ويستطيع أي مطوّر إكماله لاحقاً.',
      points: ['بلا إضافات ثقيلة', 'الصور والفيديو لا تُحمَّل إلا حين تظهر', 'يعمل على الجوالات القديمة', 'حركة تتوقف حين تخرج من الشاشة'],
      chips: ['HTML', 'CSS', 'JavaScript', 'three.js', 'Flutter', 'طلب عبر واتساب', 'حجز المواعيد']
    },
    steps: {
      kicker: 'خطوات التواصل', h2: 'سهلة جداً، ولن تأخذ من وقتك',
      items: [['اكتب لنا', 'سطر واحد على واتساب أو انستغرام يكفي.'], ['نردّ بفكرة', 'فكرة واضحة وعرض سعر، بدون أي التزام.'], ['نبني ونسلّم', 'تراجع معنا، نعدّل، ثم ننشر الموقع باسمك.']],
      promise: 'أي استفسار نردّ عليه مهما كان صغيراً.'
    },
    about: {
      kicker: 'من نحن', h1: 'وكالة رقمية بقيادة محمد',
      lead: 'MJH Code وكالة رقمية في غازي عنتاب، يقودها محمد ومعه فريق من الأصدقاء. نبني المواقع والأنظمة والتطبيقات، ونقف مع صاحب المشروع من الفكرة حتى التسليم وبعده.',
      videoT: 'تعرّف علينا في دقيقة', videoP: 'فيديو قصير صنعناه بأنفسنا: من نحن، وماذا نقدّم، ولماذا نعمل بهذه الطريقة.',
      storyT: 'قصتنا',
      p: ['بدأت MJH Code مجموعةَ أصدقاء يجمعهم شغف البرمجة، ثم صارت وكالة رقمية تعمل أونلاين من غازي عنتاب. في الفريق خبرة قوية في هندسة البرمجيات، وإلى جانبها اختصاصات تكمّلها: المونتاج وصناعة الفيديو، والتسويق الرقمي.',
        'نبني مواقع بتصميم خاص وحركة حقيقية وثلاثي الأبعاد، ومتاجر تصلك طلباتها على واتساب، وأنظمة إدارة للمصانع والشركات، وتطبيقات للجوال والكمبيوتر، وأنظمة هندسية مثل تخطيط شبكات الألياف الضوئية، وبرامج تعمل بالذكاء الاصطناعي.',
        'نؤمن أن النصيحة الصادقة تأتي قبل البيع: ننبّه صاحب المشروع إلى الأخطاء الشائعة قبل أن يدفع ثمنها، ونقول له ما يجب أن يسأله لأي مبرمج، ونشرح كل خطوة بلغة بسيطة.',
        'ويهمّنا كثيراً أن تكون التجربة سلسة والواجهة مريحة وجميلة (UI / UX)، لأن زبونك يحكم على نشاطك في ثوانٍ على جواله. لذلك نعتني بالتفاصيل الصغيرة: السرعة، والحركة، والألوان، وسهولة الوصول إليك.'],
      valuesT: 'كيف نعمل',
      values: [['النصيحة قبل البيع', 'نقول لك ما يناسب نشاطك فعلاً، حتى لو كان أبسط وأرخص مما طلبت.'], ['كود مكتوب لك', 'لا قوالب جاهزة: كل مشروع يُبنى ليكون خفيفاً وسريعاً وقابلاً للتطوير.'], ['وضوح كامل', 'سعر واضح ومراحل واضحة، والنطاق والمحتوى ملكك.'], ['معك بعد التسليم', 'نرد على كل استفسار مهما كان صغيراً، قبل التسليم وبعده.']],
      servT: 'ما نبنيه',
      chips: ['مواقع بتصميم خاص', 'متاجر بطلب عبر واتساب', 'ثلاثي الأبعاد على الويب', 'أنظمة إدارة للأعمال', 'تطبيقات جوال (Flutter)', 'برامج بالذكاء الاصطناعي', 'أنظمة هندسية وخرائط', 'مونتاج وفيديو', 'تسويق رقمي', 'UI / UX'],
      leadT: 'قائد الفريق', role: 'المؤسس وقائد الفريق · غازي عنتاب',
      workT: 'من أعمالنا', ctaT: 'عندك فكرة أو مشروع؟', ctaP: 'اكتب لنا سطراً واحداً، ونرد بفكرة واضحة وسعر واضح، بدون التزام.',
      title: 'من نحن · MJH Code', desc: 'تعرّف على MJH Code: وكالة رقمية في غازي عنتاب بقيادة محمد، تبني المواقع والأنظمة والتطبيقات، مع فيديو قصير عن الفريق.'
    },
    services: {
      kicker: 'ما نقدّمه', h2: 'من صفحة واحدة إلى متجر',
      items: [
        ['صفحة تعريفية', 'صفحة واحدة احترافية تعرّف بنشاطك وخدماتك وتضع زر التواصل أمام الزبون.'],
        ['موقع صغير', 'عدة صفحات (من نحن، الخدمات، المعرض، التواصل) بتصميم يشبه هويتك.'],
        ['متجر بطلب عبر واتساب', 'منتجاتك مع سلة بسيطة تصلك منها رسالة جاهزة بالطلب، بدون بوابة دفع معقّدة.'],
        ['عرض ثلاثي الأبعاد', 'منتجك يدور أمام الزبون على صفحتك. للأنشطة التي تُباع بالصورة.'],
        ['أنظمة حجز المواعيد', 'صفحة حجز لعيادتك أو مكتبك أو صالونك: يختار الزبون الخدمة والوقت وتصلك رسالة جاهزة على واتساب.']
      ]
    },
    contact: {
      kicker: 'تواصل', h2: 'احكِ لنا عن نشاطك', lead: 'أرسل رسالة قصيرة عن نشاطك، ونرد بفكرة واضحة لموقعك بدون التزام.',
      linkedin: 'لينكدإن', instagram: 'انستغرام', wa: 'راسلنا على واتساب', waTip: 'اكتب لنا', waMsg: 'مرحباً، أرغب بموقع لنشاطي. أرسلت لكم من صفحة MJH Code.'
    },
    footer: { tag: 'مواقع تُبهر من أول نظرة.', rights: 'جميع الحقوق محفوظة', credit: 'تصميم وتطوير' },
    list: { kicker: 'المشاريع', h2: 'كل المشاريع', back: 'الرئيسية', empty: '' },
    case: {
      back: 'كل المشاريع', open: 'افتح الموقع', ask: 'أريد موقعاً مثل هذا', wip: 'جارٍ العمل عليه، لم ينتهِ بعد',
      facts: { type: 'النوع', year: 'السنة', role: 'دورنا', langs: 'اللغات', stack: 'التقنيات' }, role: 'تصميم وبرمجة',
      about: 'عن المشروع', inside: 'ماذا بداخله', phones: 'على الجوال', highlights: 'أبرز ما فيه', more: 'مشروع آخر', prev: 'السابق', next: 'التالي',
      ctaT: 'هل تريد موقعاً بهذا المستوى؟', ctaP: 'أخبرنا عن نشاطك ونردّ بفكرة واضحة وسعر واضح، بدون التزام.', close: 'إغلاق', kinds: { motion: 'حركة', model: 'ثلاثي الأبعاد', cursor: 'المؤشر', ui: 'الواجهة', lang: 'اللغات', phone: 'الجوال' },
      waMsg: 'مرحباً، أعجبني مشروع {x} على موقعكم وأريد موقعاً بهذا المستوى لنشاطي.', soon: 'قريباً'
    }
  },

  en: {
    dir: 'ltr', lang: 'en', code: 'EN', name: 'English',
    title: 'MJH Code · Digital agency: websites, systems and apps',
    desc: 'MJH Code is a digital agency in Gaziantep led by Mohammed: custom websites with motion and 3D, business systems and apps, fast on every device, with customers reaching you on WhatsApp.',
    skip: 'Skip to content',
    nav: { works: 'Projects', why: 'Why us', services: 'What we do', about: 'About', contact: 'Contact' },
    cta: 'Get your website', up: 'Back to top', menu: 'Menu',
    hero: {
      scroll: 'Scroll to explore', cta2: 'See our projects',
      ch: [
        ['Digital agency · Gaziantep', 'A website that makes people stop and look.', 'Custom design, real motion and 3D, built fast and smooth for phones and desktops.'],
        ['01 · Design', 'Designed for you. Never a template.', 'Every site gets its own look, motion and personality, so customers remember your business.'],
        ['02 · Speed', 'Fast and smooth on every device.', 'Only what you see is loaded, so pages open quickly and stay smooth on phones and desktops.'],
        ['03 · Orders', 'And customers reach you on WhatsApp.', 'One tap sends you a ready message with their order or question. No complicated payment gateway.']
      ],
      chat: ['Hi, I would like to order', 'Hello! We got your order, thank you']
    },
    pick: {
      kicker: 'Quick idea', h2: 'What is your business?', sub: 'Pick your business and we suggest the right kind of site.',
      build: 'We suggest', pkg: 'Package', cta: 'Start on WhatsApp', example: 'See an example',
      waMsg: 'Hello, I would like a website {x}. I wrote from the MJH Code page.',
      items: {
        food: ['Restaurant or café', 'A site that opens the appetite and takes orders', ['A menu with beautiful photos that opens fast on phones', 'An order button with a ready WhatsApp message', 'Location, opening hours and directions'], 'Store with WhatsApp orders', 'for a restaurant or café'],
        clinic: ['Clinic or medical centre', 'A site that reassures patients and books them in', ['Services and team in a clean, calm design', 'Booking: the customer picks the service and time and a ready message reaches you', 'In several languages if you want'], 'Small website + booking', 'for a clinic or medical centre'],
        fashion: ['Fashion store', 'A stylish store that recolours with every piece', ['A simple bag that ends in a ready WhatsApp message', 'A smooth experience on phones', 'No complicated payment gateway'], 'Store with WhatsApp orders', 'for a fashion store'],
        office: ['Office or company', 'A sober site that builds trust at first glance', ['Clear pages: about, services, contact', 'Consultation booking with a ready WhatsApp message', 'An identity and colours that match your office'], 'Small website + booking', 'for an office or company'],
        maker: ['Maker or craftsperson', 'Your product rotates in front of the customer', ['A 3D view of your product on the page', 'A custom design for the order', 'A bag that ends in a WhatsApp message'], '3D showcase', 'for a maker or craftsperson'],
        edu: ['School or education', 'A site that explains and enrols', ['Several languages, lessons and sign-up', 'Video or photos that introduce your school', 'Direct contact on WhatsApp'], 'Small website', 'for a school or training centre']
      }
    },
    featured: { kicker: 'Selected work', h2: 'Projects we are proud of', more: 'All projects' },
    works: {
      kicker: 'Projects', h2: 'Everything we built, in real motion', lead: 'Hover any project for a quick look inside, then press “More” to read its story and see its pictures.',
      open: 'Open the site', more: 'More', wip: 'Work in progress, not finished yet',
      items: {
        mozaik: ['Mozaik Ofset', 'Packaging and printing company, Gaziantep', 'A company site and product catalogue for a B2B business: 3D box viewer, quote requests and three languages.'],
        ftth: ['Fibre networks · An FTTH planner for Homs', 'Telecom network planning system · Homs', 'A web system for planning fibre-optic networks across the neighbourhoods of Homs: building and house numbering, distribution boxes, ducts and cables, automatic design for a whole area, signal-loss calculation, a bill of quantities with costs, and export to AutoCAD and Google Earth.'],
        aircontrol: ['MJH AirControl · The computer by hand', 'AI-powered Windows app', 'An app that controls the computer with hand gestures in front of the camera: the mouse follows your palm, closing the hand clicks, a long close drags, and the other hand gives signs for volume and playback. Everything runs on the device and no video is stored.'],
        sama: ['Sama Tadmor · A city that sees its roads through AI eyes', 'AI app and control panel · Tadmur', 'A volunteers’ app where an AI inside the phone suggests potholes, bumps and cracks with no internet. Each report reaches a live control panel with its photo and location: a map, filters, PDF reports and Telegram alerts.'],
        erp: ['Golden Weave · A whole garment factory on one screen', 'Production management system for a garment factory', 'An ERP for running a garment factory: today’s numbers, sewing-machine efficiency (OEE), a production line with stages, a fabric warehouse that warns when stock runs low, and monthly reports. Three roles and three languages.'],
        chocolate: ['MH Chocolate', 'Home chocolatier, Gaziantep', 'Draggable 3D chocolate pieces, a custom order builder and a bag that ends in a ready WhatsApp message. Runs smoothly on phones.'],
        packaging: ['Packaging manufacturer website', 'Corrugated packaging, Gaziantep', 'A three-language site: a box that folds as you scroll, a live die-line generator with your own dimensions, a product catalogue and a WhatsApp quote request. Best on desktop.'],
        english: ['English Learning Platform', 'Education platform, our own project', 'An English-learning site for Arabic speakers from A1 to C1: grammar explained in Arabic, interactive exercises and audio recordings.'],
        tekton: ['TEKTON · تكتون', 'Construction company website', 'A scroll story from a drawn plan to a lit building: the tower rises under a crane, concrete cures and is crushed, X-ray layers, a model table and a site lab. Best on desktop.'],
        verdara: ['VERDARA · فيردارا', 'Wholesale seed company', 'A 3D showcase of seeds and grains: a seed opens as you scroll into roots, a shoot and a harvest, a catalogue of 427 varieties that follows the season, and price requests over WhatsApp. In four languages. Best experienced on a computer.'],
        perfume: ['MOHAMMED Parfum', 'Fragrance store', 'A store story with a 3D experience: realistically lit bottles, a mood per scent, how long the scent lasts on skin, and a bag. Best on desktop.'],
        hayyak: ['HAYYAK · حيّاك', 'Coffee roaster', 'A 3D coffee journey: cardamom to bean, roast, grind, the dallah on the embers and a cup you can shake. In Arabic, Turkish and English. Best on desktop.'],
        furniture: ['MOHAMMED Mobilia', 'Furniture store', 'A 3D walk through a home that changes with the hours of the day: sun crossing the windows, pieces that build themselves in front of you, and live fabric and wood swaps. Best on desktop.'],
        khayt: ['Khayt · خيط', 'Fashion store', 'A light, beautiful store that recolours with the chosen piece, built with Flutter and fast on phones.'],
        hazem: ['Driving school website', 'A five-language website', 'A driving school site in Arabic, German and more: video hero, lessons and a sign-up system.']
      }
    },
    demos: {
      kicker: 'Motion that sells', h2: 'Try the animations yourself', sub: 'Four small samples of the kind of motion we build for our sites. Drag, press play and feel the difference.',
      build: { t: 'From code to a live site', p: 'Drag the slider and watch the site get built, stage by stage', stages: ['Structure', 'Colour', 'Motion', 'Publish'], play: 'Play', pause: 'Pause' },
      coffee: { t: 'Roast it', p: 'Drag the temperature and watch the bean change.', unit: '°C', stages: ['Green', 'Yellow', 'Cinnamon', 'City', 'Full city', 'Dark'], c1: 'First crack', c2: 'Second crack' },
      perfume: { t: 'Twelve hours on skin', p: 'Press play and watch the scent open, bloom and settle.', play: 'Play', pause: 'Pause', notes: ['Top: saffron and bergamot', 'Heart: rose and oud', 'Base: amber and musk'], hours: 'h' },
      choco: { t: 'Melt it', p: 'Warm the room and watch the chocolate give in.', unit: '°C', states: ['Perfect snap', 'Softening', 'Melting'] },
      see: 'See the full project'
    },
    why: {
      kicker: 'Why us', h2: 'The difference between us and the rest, in plain words',
      cols: ['Usually elsewhere', 'With us'],
      rows: [
        ['Design', 'A template with your logo', 'A custom design built for your business'],
        ['Motion and 3D', 'Rare, or heavy and slow', 'Real motion and 3D that stays smooth'],
        ['Speed on phones', 'Often slow, loads everything at once', 'Loads only what you see, so it opens fast'],
        ['Price', 'Custom work is usually priced like a big agency', 'The price of an ordinary site, sometimes less'],
        ['Ownership', 'Tied to the company that built it', 'Domain and content are yours'],
        ['Replies', 'Days, and only for big questions', 'Every inquiry answered, however small'],
        ['Delivery', 'Weeks', 'Days']
      ],
      priceT: 'A site that wows visitors, at the price of an ordinary one.', priceP: 'Sites with this level of design and motion normally cost far more. We build them ourselves, fast, with no layers of middlemen, so we offer them at what an ordinary site costs elsewhere, and sometimes less.',
      challengeT: 'Speed, quality and smoothness on every device', challengeP: 'We stand behind it and welcome any comparison: open our site and anyone else’s on the same phone and judge for yourself. We say it with respect for everyone in the craft, and with confidence in what we build.',
      cta: 'Ask for a clear quote'
    },
    prog: {
      kicker: 'Code', h2: 'Hand-written code, not page builders', sub: 'Every line is written for your site: light to load, clearly organised, and any developer can continue it later.',
      points: ['No heavy plugins', 'Images and video load only when they appear', 'Works on older phones', 'Motion stops when it leaves the screen'],
      chips: ['HTML', 'CSS', 'JavaScript', 'three.js', 'Flutter', 'WhatsApp ordering', 'Booking systems']
    },
    steps: {
      kicker: 'How to reach us', h2: 'Very easy, and it will not take your time',
      items: [['Write to us', 'One line on WhatsApp or Instagram is enough.'], ['We reply with an idea', 'A clear idea and a quote, no commitment.'], ['We build and deliver', 'You review with us, we adjust, then we publish the site in your name.']],
      promise: 'Any inquiry gets an answer, however small.'
    },
    about: {
      kicker: 'About', h1: 'A digital agency led by Mohammed',
      lead: 'MJH Code is a digital agency in Gaziantep, led by Mohammed together with a team of friends. We build websites, systems and apps, and we stay with the business owner from the first idea to delivery and beyond.',
      videoT: 'Meet us in one minute', videoP: 'A short film we made ourselves: who we are, what we do, and why we work this way.',
      storyT: 'Our story',
      p: ['MJH Code started as a group of friends who share a passion for programming, and grew into a digital agency working online from Gaziantep. The team has strong experience in software engineering, alongside the skills that complete it: video editing and production, and digital marketing.',
        'We build custom websites with real motion and 3D, stores whose orders reach you on WhatsApp, management systems for factories and companies, apps for phones and computers, engineering systems such as fibre-optic network planning, and AI-powered software.',
        'We believe honest advice comes before selling: we warn business owners about common mistakes before they pay for them, tell them what to ask any developer, and explain every step in plain words.',
        'We care a lot about a smooth experience and an interface that is comfortable and beautiful (UI / UX), because your customer judges your business in seconds on their phone. So we sweat the small things: speed, motion, colour and how easily people can reach you.'],
      valuesT: 'How we work',
      values: [['Advice before selling', 'We tell you what really fits your business, even when it is simpler and cheaper than what you asked for.'], ['Code written for you', 'No templates: every project is built to be light, fast and easy to grow.'], ['Full clarity', 'A clear price and clear stages, and your domain and content are yours.'], ['With you after delivery', 'Every question gets an answer, however small, before and after delivery.']],
      servT: 'What we build',
      chips: ['Custom websites', 'Stores with WhatsApp orders', '3D on the web', 'Business systems', 'Mobile apps (Flutter)', 'AI-powered software', 'Engineering systems and maps', 'Video editing', 'Digital marketing', 'UI / UX'],
      leadT: 'Team lead', role: 'Founder and team lead · Gaziantep',
      workT: 'Selected work', ctaT: 'Have an idea or a project?', ctaP: 'Write us one line and we reply with a clear idea and a clear price, no obligation.',
      title: 'About · MJH Code', desc: 'Meet MJH Code: a digital agency in Gaziantep led by Mohammed that builds websites, systems and apps, with a short film about the team.'
    },
    services: {
      kicker: 'What we do', h2: 'From one page to a store',
      items: [
        ['Landing page', 'One professional page that introduces your business and puts the contact button in front of the customer.'],
        ['Small website', 'Several pages (about, services, gallery, contact) in a design that matches your identity.'],
        ['Store with WhatsApp orders', 'Your products with a simple bag that sends you a ready order message, no complicated payment gateway.'],
        ['3D showcase', 'Your product rotates in front of the customer on your page. For businesses that sell by looks.'],
        ['Booking systems', 'A booking form for your clinic, office or salon: the customer picks the service and time and a ready message lands on your WhatsApp.']
      ]
    },
    contact: {
      kicker: 'Contact', h2: 'Tell us about your business', lead: 'Send a short note about your business and we reply with a clear idea for your site, no obligation.',
      linkedin: 'LinkedIn', instagram: 'Instagram', wa: 'Message us on WhatsApp', waTip: 'Message us', waMsg: 'Hello, I would like a website for my business. I wrote from the MJH Code page.'
    },
    footer: { tag: 'Websites that wow at first sight.', rights: 'All rights reserved', credit: 'Designed & developed by' },
    list: { kicker: 'Projects', h2: 'All projects', back: 'Home', empty: '' },
    case: {
      back: 'All projects', open: 'Open the site', ask: 'I want a site like this', wip: 'Work in progress, not finished yet',
      facts: { type: 'Type', year: 'Year', role: 'Our role', langs: 'Languages', stack: 'Built with' }, role: 'Design and development',
      about: 'About the project', inside: 'What is inside', phones: 'On phones', highlights: 'Highlights', more: 'More projects', prev: 'Previous', next: 'Next',
      ctaT: 'Want a site at this level?', ctaP: 'Tell us about your business and we reply with a clear idea and a clear price, no obligation.', close: 'Close', kinds: { motion: 'Motion', model: '3D model', cursor: 'Cursor', ui: 'Interface', lang: 'Languages', phone: 'Mobile' },
      waMsg: 'Hello, I liked the {x} project on your site and I want a website at this level for my business.', soon: 'Soon'
    }
  },

  tr: {
    dir: 'ltr', lang: 'tr', code: 'TR', name: 'Türkçe',
    title: 'MJH Code · Dijital ajans: web siteleri, sistemler ve uygulamalar',
    desc: "MJH Code, Gaziantep'te Muhammed'in yönettiği bir dijital ajans: hareketli ve 3D özel tasarım web siteleri, işletme sistemleri ve uygulamalar; her cihazda hızlı, müşteri size WhatsApp'tan ulaşır.",
    skip: 'İçeriğe geç',
    nav: { works: 'Projeler', why: 'Neden biz', services: 'Neler yapıyoruz', about: 'Hakkımızda', contact: 'İletişim' },
    cta: 'Sitenizi isteyin', up: 'Yukarı çık', menu: 'Menü',
    hero: {
      scroll: 'Keşfetmek için kaydırın', cta2: 'Projelerimizi görün',
      ch: [
        ['Dijital ajans · Gaziantep', 'İnsanları durdurup baktıran bir web sitesi.', 'Özel tasarım, gerçek hareket ve 3D; hızlı kurulur, telefonda ve bilgisayarda akıcı çalışır.'],
        ['01 · Tasarım', 'Sizin için tasarlanır, hazır şablon değil.', 'Her sitenin kendi görünümü, hareketi ve kişiliği vardır; müşteriniz işletmenizi hatırlar.'],
        ['02 · Hız', 'Her cihazda hızlı ve akıcı.', 'Yalnızca gördüğünüz yüklenir; sayfa hızlı açılır, telefonda ve bilgisayarda akıcı kalır.'],
        ['03 · Sipariş', "Müşteriniz size WhatsApp'tan ulaşır.", 'Tek dokunuşla sipariş veya sorusu hazır bir mesaj olarak size gelir; karmaşık ödeme altyapısı yok.']
      ],
      chat: ['Merhaba, sipariş vermek istiyorum', 'Merhaba! Siparişiniz bize ulaştı, teşekkürler']
    },
    pick: {
      kicker: 'Hızlı fikir', h2: 'İşletmeniz ne iş yapıyor?', sub: 'İşletmenizi seçin, size uygun site türünü önerelim.',
      build: 'Önerimiz', pkg: 'Paket', cta: "WhatsApp'tan başlayın", example: 'Örnek görün',
      waMsg: 'Merhaba, {x} bir web sitesi istiyorum. MJH Code sayfasından yazıyorum.',
      items: {
        food: ['Restoran veya kafe', 'İştah açan ve sipariş alan bir site', ['Telefonda hızlı açılan, güzel fotoğraflı menü', 'Hazır WhatsApp mesajlı sipariş düğmesi', 'Konum, çalışma saatleri ve yol tarifi'], 'WhatsApp siparişli mağaza', 'bir restoran veya kafe için'],
        clinic: ['Klinik veya tıp merkezi', 'Hastaya güven veren ve randevu aldıran bir site', ['Temiz ve sakin bir tasarımla hizmetler ve ekip', 'Randevu: müşteri hizmeti ve saati seçer, size hazır bir mesaj gelir', 'İsterseniz birden çok dilde'], 'Küçük web sitesi + randevu', 'bir klinik veya tıp merkezi için'],
        fashion: ['Moda mağazası', 'Her parçayla renklenen şık bir mağaza', ['Hazır WhatsApp mesajıyla biten basit bir sepet', 'Telefonda akıcı deneyim', 'Karmaşık ödeme altyapısı yok'], 'WhatsApp siparişli mağaza', 'bir moda mağazası için'],
        office: ['Ofis veya şirket', 'İlk bakışta güven veren ciddi bir site', ['Net sayfalar: hakkımızda, hizmetler, iletişim', 'Hazır WhatsApp mesajıyla danışma randevusu', 'Ofisinize benzeyen kimlik ve renkler'], 'Küçük web sitesi + randevu', 'bir ofis veya şirket için'],
        maker: ['Üretici veya zanaatkâr', 'Ürününüz müşterinin önünde döner', ['Ürününüzün sayfada 3D görünümü', 'Sipariş için özel tasarım', 'WhatsApp mesajıyla biten sepet'], '3D sunum', 'bir üretici veya zanaatkâr için'],
        edu: ['Okul veya eğitim', 'Anlatan ve kayıt alan bir site', ['Birden çok dil, dersler ve kayıt', 'Okulunuzu tanıtan video veya fotoğraflar', "WhatsApp'ta doğrudan iletişim"], 'Küçük web sitesi', 'bir okul veya eğitim merkezi için']
      }
    },
    featured: { kicker: 'Seçilmiş işler', h2: 'Gurur duyduğumuz projeler', more: 'Tüm projeler' },
    works: {
      kicker: 'Projeler', h2: 'Yaptığımız her şey, gerçek hareketiyle', lead: 'Bir projenin üzerine gelin, içinden hızlı görüntüler izleyin; sonra “Daha fazla” ile hikâyesini okuyun ve fotoğraflarını görün.',
      open: 'Siteyi aç', more: 'Daha fazla', wip: 'Üzerinde çalışılıyor, henüz bitmedi',
      items: {
        mozaik: ['Mozaik Ofset', 'Ambalaj ve baskı şirketi, Gaziantep', 'B2B bir şirket için tanıtım sitesi ve ürün kataloğu: kutular için 3D görüntüleyici, teklif talebi ve üç dil.'],
        ftth: ['Fiber ağlar · Humus için FTTH planlayıcı', 'Telekom ağı planlama sistemi · Humus', 'Humus mahallelerinde fiber optik ağ planlamak için web tabanlı bir sistem: bina ve konut numaralandırma, dağıtım kutuları, borular ve kablolar, bir bölgenin otomatik tasarımı, sinyal kaybı hesabı, maliyetli metraj raporu ve AutoCAD ile Google Earth’e aktarım.'],
        aircontrol: ['MJH AirControl · Bilgisayar el hareketiyle', 'Yapay zekâlı Windows uygulaması', 'Bilgisayarı kameranın önündeki el hareketleriyle yöneten bir uygulama: fare avucunuzu izler, eli kapatmak tıklar, uzun kapatmak sürükler, diğer el ses ve oynatma için işaret verir. Her şey cihazın içinde çalışır, hiçbir video kaydedilmez.'],
        sama: ['Sama Tadmor · Bir şehir yollarını yapay zekânın gözüyle görüyor', 'Yapay zekâlı uygulama ve kontrol paneli · Tedmür', 'Gönüllülerin telefonunda internetsiz çalışan bir yapay zekâ çukur, tümsek ve çatlakları öneriyor. Her bildirim fotoğrafı ve konumuyla canlı bir kontrol paneline düşüyor: harita, filtreler, PDF raporlar ve Telegram uyarıları.'],
        erp: ['Altın Dokuma · Tüm hazır giyim fabrikası tek ekranda', 'Hazır giyim fabrikası için üretim yönetim sistemi', 'Hazır giyim fabrikasını yönetmek için bir ERP: günün rakamları, dikiş makinesi verimliliği (OEE), aşamalı üretim hattı, stok azalınca uyaran kumaş deposu ve aylık raporlar. Üç yetki düzeyi ve üç dil.'],
        chocolate: ['MH Chocolate', 'Evde çikolata üreticisi, Gaziantep', 'Sürüklenerek döndürülen 3D çikolata parçaları, özel sipariş oluşturucu ve hazır bir WhatsApp mesajıyla biten sepet. Telefonda akıcı çalışır.'],
        packaging: ['Ambalaj üreticisi web sitesi', 'Oluklu ambalaj, Gaziantep', 'Üç dilli bir site: kaydırdıkça katlanan kutu, ölçülerinize göre canlı kesim şablonu üreteci, ürün kataloğu ve WhatsApp teklif talebi. Tam deneyim masaüstünde.'],
        english: ['English Learning Platform', 'Eğitim platformu, kendi projemiz', "Arapça konuşanlar için A1'den C1'e İngilizce öğrenme sitesi: Arapça anlatımlı dilbilgisi, etkileşimli alıştırmalar ve ses kayıtları."],
        tekton: ['TEKTON · تكتون', 'İnşaat şirketi web sitesi', 'Çizilmiş bir plandan ışıl ışıl bir binaya kaydırmalı hikâye: kule vincin altında yükselir, beton kürlenir ve kırılır, röntgen katmanları, maket masası ve şantiye laboratuvarı. Tam deneyim masaüstünde.'],
        verdara: ['VERDARA · فيردارا', 'Toptan tohum şirketi', 'Tohum ve tahılların 3D vitrini: kaydırdıkça tohum açılır, kök, filiz ve hasada dönüşür; 427 çeşitlik katalog mevsime göre değişir; fiyat talebi WhatsApp’tan gider. Dört dilli. En iyi deneyim bilgisayarda.'],
        perfume: ['MOHAMMED Parfum', 'Parfüm mağazası', '3D deneyimli bir mağaza hikâyesi: gerçekçi ışıklandırılmış şişeler, her koku için ayrı atmosfer, kokunun ciltte kalma süresi ve sepet. Tam deneyim masaüstünde.'],
        hayyak: ['HAYYAK · حيّاك', 'Kahve kavurucusu', '3D bir kahve yolculuğu: kakuleden çekirdeğe, kavurma, öğütme, közdeki dallah ve sallanan bir fincan. Arapça, Türkçe ve İngilizce. Tam deneyim masaüstünde.'],
        furniture: ['MOHAMMED Mobilia', 'Mobilya mağazası', 'Günün saatlerine göre değişen bir evde 3D gezinti: güneş pencerelerden geçer, parçalar gözünüzün önünde kurulur, kumaş ve ahşap anında değişir. Tam deneyim masaüstünde.'],
        khayt: ['Khayt · خيط', 'Moda mağazası', 'Seçilen parçaya göre renklenen, Flutter ile yapılmış hafif ve güzel bir mağaza; telefonda hızlı.'],
        hazem: ['Sürücü kursu web sitesi', 'Beş dilli web sitesi', 'Arapça, Almanca ve daha fazla dilde sürücü kursu sitesi: video girişli ana sayfa, dersler ve kayıt sistemi.']
      }
    },
    demos: {
      kicker: 'Satan hareket', h2: 'Animasyonları kendiniz deneyin', sub: 'Sitelerimiz için yaptığımız hareketlerden dört küçük örnek. Sürükleyin, oynatın ve farkı görün.',
      build: { t: 'Koddan canlı siteye', p: 'Kaydırıcıyı sürükleyin, sitenin aşama aşama kurulduğunu izleyin', stages: ['Yapı', 'Renk', 'Hareket', 'Yayın'], play: 'Oynat', pause: 'Durdur' },
      coffee: { t: 'Kavurun', p: 'Sıcaklığı sürükleyin, çekirdeğin değişimini izleyin.', unit: '°C', stages: ['Yeşil', 'Sarı', 'Tarçın', 'City', 'Full city', 'Koyu'], c1: 'Birinci çatlama', c2: 'İkinci çatlama' },
      perfume: { t: 'Ciltte on iki saat', p: 'Oynata basın; koku açılıyor, çiçek açıyor ve yerleşiyor.', play: 'Oynat', pause: 'Durdur', notes: ['Üst: safran ve bergamot', 'Kalp: gül ve ud', 'Taban: amber ve misk'], hours: 's' },
      choco: { t: 'Eritin', p: 'Odayı ısıtın, çikolatanın teslim oluşunu izleyin.', unit: '°C', states: ['Mükemmel çıtırtı', 'Yumuşuyor', 'Eriyor'] },
      see: 'Projenin tamamını gör'
    },
    why: {
      kicker: 'Neden biz', h2: 'Bizimle diğerleri arasındaki fark, sade sözlerle',
      cols: ['Genellikle başka yerde', 'Bizde'],
      rows: [
        ['Tasarım', 'Logonuz konmuş hazır şablon', 'İşletmeniz için özel tasarım'],
        ['Hareket ve 3D', 'Nadir ya da ağır ve yavaş', 'Akıcı kalan gerçek hareket ve 3D'],
        ['Telefonda hız', 'Çoğu zaman yavaş, her şeyi birden yükler', 'Yalnızca gördüğünüzü yükler, hızlı açılır'],
        ['Fiyat', 'Özel iş genelde büyük ajans fiyatına satılır', 'Sıradan bir sitenin fiyatına, bazen daha ucuza'],
        ['Mülkiyet', 'Yapan şirkete bağlı', 'Alan adı ve içerik sizin'],
        ['Yanıt', 'Günler, o da yalnızca büyük sorulara', 'Her soruya, ne kadar küçük olursa olsun yanıt'],
        ['Teslim', 'Haftalar', 'Günler']
      ],
      priceT: 'Ziyaretçiyi etkileyen bir site, sıradan bir sitenin fiyatına.', priceP: 'Bu seviyede tasarım ve hareketli siteler normalde çok daha pahalıdır. Biz kendimiz, hızlıca ve aracı katmanları olmadan yaptığımız için başka yerde sıradan bir sitenin maliyetine, bazen daha ucuza sunuyoruz.',
      challengeT: 'Her cihazda hız, kalite ve akıcılık', challengeP: 'Arkasında duruyoruz ve her karşılaştırmaya açığız: bizim sitemizi ve başkasınınkini aynı telefonda açın, kendiniz karar verin. Bunu meslektaşlarımıza saygıyla, yaptığımız işe güvenle söylüyoruz.',
      cta: 'Net bir teklif isteyin'
    },
    prog: {
      kicker: 'Kod', h2: 'Elle yazılmış kod, hazır sayfa oluşturucu değil', sub: 'Her satır sitenize özel yazılır: yüklemesi hafif, düzeni net ve herhangi bir geliştirici sonradan devam edebilir.',
      points: ['Ağır eklentiler yok', 'Görsel ve video yalnızca göründüğünde yüklenir', 'Eski telefonlarda çalışır', 'Hareket ekrandan çıkınca durur'],
      chips: ['HTML', 'CSS', 'JavaScript', 'three.js', 'Flutter', 'WhatsApp siparişi', 'Randevu sistemleri']
    },
    steps: {
      kicker: 'Bize ulaşmak', h2: 'Çok kolay ve vaktinizi almaz',
      items: [['Bize yazın', "WhatsApp veya Instagram'dan tek satır yeter."], ['Fikirle dönüyoruz', 'Net bir fikir ve fiyat teklifi, taahhüt yok.'], ['Yapıp teslim ediyoruz', 'Birlikte inceleriz, düzeltiriz, sonra siteyi sizin adınıza yayınlarız.']],
      promise: 'Her soruya, ne kadar küçük olursa olsun yanıt veriyoruz.'
    },
    about: {
      kicker: 'Hakkımızda', h1: "Muhammed'in yönettiği bir dijital ajans",
      lead: "MJH Code, Gaziantep'te Muhammed'in bir grup arkadaşıyla birlikte yönettiği bir dijital ajans. Web siteleri, sistemler ve uygulamalar yapıyor; işletme sahibinin yanında ilk fikirden teslimata ve sonrasına kadar duruyoruz.",
      videoT: 'Bir dakikada bizi tanıyın', videoP: 'Kendi yaptığımız kısa bir film: kim olduğumuz, ne yaptığımız ve neden böyle çalıştığımız.',
      storyT: 'Hikâyemiz',
      p: ["MJH Code, programlama tutkusunu paylaşan bir grup arkadaş olarak başladı ve Gaziantep'ten online çalışan bir dijital ajansa dönüştü. Ekipte yazılım mühendisliğinde güçlü bir deneyim ve onu tamamlayan uzmanlıklar var: video kurgu ve prodüksiyon, dijital pazarlama.",
        "Hareketli ve 3D özel tasarım web siteleri, siparişleri WhatsApp'tan size ulaşan mağazalar, fabrikalar ve şirketler için yönetim sistemleri, telefon ve bilgisayar uygulamaları, fiber optik ağ planlama gibi mühendislik sistemleri ve yapay zekâlı yazılımlar geliştiriyoruz.",
        'Dürüst tavsiyenin satıştan önce geldiğine inanıyoruz: işletme sahiplerini bedelini ödemeden önce sık yapılan hatalara karşı uyarıyor, herhangi bir yazılımcıya ne sormaları gerektiğini söylüyor ve her adımı sade bir dille anlatıyoruz.',
        'Akıcı bir deneyimi ve rahat, güzel bir arayüzü (UI / UX) çok önemsiyoruz; çünkü müşteriniz işletmenizi telefonunda birkaç saniyede değerlendirir. Bu yüzden küçük ayrıntılara özen gösteriyoruz: hız, hareket, renk ve size ulaşmanın kolaylığı.'],
      valuesT: 'Nasıl çalışıyoruz',
      values: [['Satıştan önce tavsiye', 'İstediğinizden daha basit ve ucuz olsa bile işinize gerçekten uyanı söyleriz.'], ['Size özel kod', 'Hazır şablon yok: her proje hafif, hızlı ve geliştirilebilir olacak şekilde yapılır.'], ['Tam şeffaflık', 'Net fiyat ve net aşamalar; alan adı ve içerik sizindir.'], ['Teslimattan sonra da yanınızda', 'Teslimattan önce ve sonra, ne kadar küçük olursa olsun her soruya yanıt veririz.']],
      servT: 'Neler yapıyoruz',
      chips: ['Özel tasarımlı siteler', 'WhatsApp siparişli mağazalar', "Web'de 3D", 'İşletme sistemleri', 'Mobil uygulamalar (Flutter)', 'Yapay zekâlı yazılımlar', 'Mühendislik sistemleri ve haritalar', 'Video kurgu', 'Dijital pazarlama', 'UI / UX'],
      leadT: 'Ekip lideri', role: 'Kurucu ve ekip lideri · Gaziantep',
      workT: 'Seçilmiş işler', ctaT: 'Bir fikriniz ya da projeniz mi var?', ctaP: 'Bize tek satır yazın; taahhüt olmadan net bir fikir ve net bir fiyatla dönelim.',
      title: 'Hakkımızda · MJH Code', desc: "MJH Code'u tanıyın: Gaziantep'te Muhammed'in yönettiği, web siteleri, sistemler ve uygulamalar yapan dijital ajans; ekip hakkında kısa bir filmle."
    },
    services: {
      kicker: 'Neler yapıyoruz', h2: 'Tek sayfadan mağazaya',
      items: [
        ['Tanıtım sayfası', 'İşletmenizi ve hizmetlerinizi tanıtan, iletişim düğmesini müşterinin önüne koyan tek sayfalık profesyonel bir site.'],
        ['Küçük web sitesi', 'Kimliğinize uygun tasarımla birkaç sayfa (hakkımızda, hizmetler, galeri, iletişim).'],
        ['WhatsApp siparişli mağaza', 'Ürünleriniz ve basit bir sepet; karmaşık ödeme altyapısı olmadan size hazır bir sipariş mesajı gelir.'],
        ['3D sunum', 'Ürününüz sayfanızda müşterinin önünde döner. Görünüşüyle satılan işler için.'],
        ['Randevu sistemleri', "Klinik, ofis veya salonunuz için randevu formu: müşteri hizmeti ve saati seçer, WhatsApp'ınıza hazır bir mesaj düşer."]
      ]
    },
    contact: {
      kicker: 'İletişim', h2: 'Bize işletmenizi anlatın', lead: 'İşletmeniz hakkında kısa bir not gönderin; taahhüt olmadan sitenize dair net bir fikirle dönelim.',
      linkedin: 'LinkedIn', instagram: 'Instagram', wa: "WhatsApp'tan yazın", waTip: 'Bize yazın', waMsg: 'Merhaba, işletmem için bir web sitesi istiyorum. MJH Code sayfasından yazıyorum.'
    },
    footer: { tag: 'İlk bakışta etkileyen web siteleri.', rights: 'Tüm hakları saklıdır', credit: 'Tasarım ve geliştirme:' },
    list: { kicker: 'Projeler', h2: 'Tüm projeler', back: 'Ana sayfa', empty: '' },
    case: {
      back: 'Tüm projeler', open: 'Siteyi aç', ask: 'Böyle bir site istiyorum', wip: 'Üzerinde çalışılıyor, henüz bitmedi',
      facts: { type: 'Tür', year: 'Yıl', role: 'Rolümüz', langs: 'Diller', stack: 'Teknolojiler' }, role: 'Tasarım ve yazılım',
      about: 'Proje hakkında', inside: 'İçinde neler var', phones: 'Telefonda', highlights: 'Öne çıkanlar', more: 'Diğer projeler', prev: 'Önceki', next: 'Sonraki',
      ctaT: 'Bu seviyede bir site ister misiniz?', ctaP: 'İşletmenizi anlatın, taahhüt olmadan net bir fikir ve net bir fiyatla dönelim.', close: 'Kapat', kinds: { motion: 'Hareket', model: '3D model', cursor: 'İmleç', ui: 'Arayüz', lang: 'Diller', phone: 'Mobil' },
      waMsg: 'Merhaba, sitenizdeki {x} projesini beğendim ve işletmem için bu seviyede bir web sitesi istiyorum.', soon: 'Yakında'
    }
  }
};
