// --- Constants & Extended 20-Module Configurations ---
const MODULE_IMAGES = {
    0: "assets/virtual_camera.jpg",
    1: "assets/ai_storyboard.jpg",
    2: "assets/ai_storyboard.jpg",
    3: "assets/chroma_studio.jpg",
    4: "assets/virtual_camera.jpg",
    5: "assets/ai_storyboard.jpg",
    6: "assets/chroma_studio.jpg",
    7: "assets/ai_storyboard.jpg",
    8: "assets/chroma_studio.jpg",
    9: "assets/virtual_camera.jpg",
    10: "assets/vfx_explosion.jpg",
    11: "assets/virtual_camera.jpg",
    12: "assets/virtual_camera.jpg",
    13: "assets/chroma_studio.jpg",
    14: "assets/vfx_explosion.jpg",
    15: "assets/miniature_city.jpg",
    16: "assets/miniature_city.jpg",
    17: "assets/miniature_city.jpg",
    18: "assets/miniature_city.jpg",
    19: "assets/virtual_camera.jpg",
    20: "assets/vfx_explosion.jpg"
};

const MODULE_CONFIGS = {
    0: {
        title: "3D VFX SIMULATOR: IDLE",
        name: "00 // نظرة عامة",
        color: "#00f3ff",
        logs: ["> نظام المحاكاة الفنية نشط...", "> قم بالمرور فوق الوحدات لمعاينة النماذج ثلاثية الأبعاد...", "> انقر على أي وحدة لفتح كواليس المحاكاة وتفاصيل الأدوات."],
        desc: "البرنامج الدراسي المتطور لتسريع خطوط الإنتاج ونقل مهارات الممارسين من المستوى المتوسط إلى الاحتراف الكامل.",
        concepts: []
    },
    1: {
        title: "ASSET ENGINE: 2D VECTOR ANALYSIS",
        name: "01 // هندسة وتجهيز الأصول",
        color: "#00f3ff",
        logs: ["> تحليل ملفات Illustrator...", "> فحص هرمية الطبقات وتوافق المتجهات...", "> تحسين أبعاد الـ Artboards للتكامل..."],
        desc: "تأسيس سليم لخطوط الإنتاج عبر تحضير وتصدير الرسومات المتجهة (Vectors) وملفات Photoshop بذكاء وعزل الطبقات بدقة، وتفادي مشاكل الدقة والـ Rasterization عند التكبير اللانهائي داخل بيئة التحريك.",
        concepts: [
            "الفصل الهرمي للطبقات (Smart Layers) وتسميتها البرمجية لتوافق الاستيراد.",
            "إعداد أصول متجهة متسقة في Illustrator مع تفعيل خاصية الـ Continuous Rasterization.",
            "إدارة مساحات الألوان والترميز اللوني المتطابق وتوحيد معايير (RGB / CMYK).",
            "ضبط مقاييس الملفات الرسومية لتخفيف العبء على ذاكرة كرت الشاشة VRAM."
        ]
    },
    2: {
        title: "AI GENERATIVE & SEGMENTATION CORE",
        name: "02 // الذكاء الاصطناعي التوليدي",
        color: "#a832fc",
        logs: ["> الاتصال بنماذج التوليد البصري...", "> تحليل موجهات هندسة الأوامر (Prompts)...", "> تفعيل خوارزمية AI Rotoscoping لعزل العناصر..."],
        desc: "توظيف أحدث خوارزميات الذكاء الاصطناعي التوليدي لتسريع عزل الأجسام المعقدة وتوليد الخلفيات السينمائية بدقة متناهية، وتحسين دقة المشاهد الضعيفة وترقية الحركة يدوياً ومزامنتها بذكاء.",
        concepts: [
            "الربط البرمجي بين محركات التوليد (Stable Diffusion & Firefly) وسير العمل.",
            "هندسة الأوامر البصرية (Prompting) لتوليد خلفيات وعناصر 3D متطابقة الزوايا.",
            "استخدام الذكاء الاصطناعي لترقية الحركة (Frame Interpolation) لرفع معدل الإطارات.",
            "تقنيات الروتوسكوب الذكي لعزل العناصر الصعبة كالشعر والمقاطع المشوشة."
        ]
    },
    3: {
        title: "COMPOSITION ARCHITECT & MANAGER",
        name: "03 // بنية ومقاييس الأداء",
        color: "#00ff66",
        logs: ["> تهيئة بنية الـ Pre-compositions...", "> تطبيق بروتوكول Asset Archiving للمجلدات...", "> تفعيل الملاحظات المرجعية للعمل الجماعي..."],
        desc: "بناء بنية مشاريع نظيفة ومدروسة داخل برنامج After Effects وتطبيق المزامنة الهرمية للـ Pre-comps لضمان سرعة التعديل وسلاسة العمل بين أعضاء الفريق الفني وتجنب بطء رندرة المشاهد.",
        concepts: [
            "تطوير نظام الأرشفة الداخلي للمجلدات (فيديو، صوت، متجهات، نماذج).",
            "بناء هيكلية الـ Nested Compositions لتسهيل الوصول والتعديل الفوري.",
            "استخدام الـ Null Objects وأدوات الربط لبناء أنظمة تحكم هرمية.",
            "تطبيق بروتوكولات حماية المشاريع لتفادي فقدان الروابط (Missing Assets)."
        ]
    },
    4: {
        title: "MOTION DYNAMICS & EASING ENGINE",
        name: "04 // ديناميكية الحركة والمنحنيات",
        color: "#ff0055",
        logs: ["> تحميل منحنى السرعة (Speed Graph)...", "> حساب القصور الذاتي الفيزيائي للمجسم...", "> ضبط الـ Easing وتطابق مبادئ ديزني..."],
        desc: "الانتقال من الحركة الآلية والخطية التقليدية إلى تطبيق فيزياء الحركة الحقيقية، والتحكم المطلق بمنحنيات السرعة لإنشاء حركات فائقة السلاسة تحاكي الواقع وتلفت الأنظار.",
        concepts: [
            "دراسة منحنيات القيمة والسرعة (Value & Speed Graphs) في لوحة التحكم.",
            "تطبيق مبدأ التوقع (Anticipation) والمط والارتداد (Squash & Stretch).",
            "هندسة التوقيت والمساحات (Timing and Spacing) لبناء حس الوزن والكتلة للقطع البصرية.",
            "تطوير سلاسة الانتقالات وحركات الكاميرا الافتراضية (Camera Easing)."
        ]
    },
    5: {
        title: "EXPRESSIONS AUTOMATION RUNTIME",
        name: "05 // البرمجة وأتمتة الـ Expressions",
        color: "#ffcc00",
        logs: ["> تشغيل بيئة Expressions JavaScript...", "> حساب وتعديل معادلة الارتداد المرن...", "> ربط متحكمات الـ Sliders بالتحريك البرمجي..."],
        desc: "أتمتة الحركات المتكررة وكتابة وتوظيف التعبيرات البرمجية (Expressions) المبنية على جافا سكريبت الرياضية لبناء أنظمة تحكم متطورة وتجنب تكرار وضع إطارات التحريك يدوياً.",
        concepts: [
            "استخدام الدوال الأساسية مثل wiggle, loopOut, index, valueAtTime.",
            "كتابة أكواد الارتداد المرن (Overshoot & Elastic Bounce) ذاتياً.",
            "بناء لوحات تحكم مركزية (Control Rigs) باستخدام الـ Sliders والأزرار.",
            "تطوير دوال ربط الحركة الرياضية المبنية على المسافة والسرعة والزوايا."
        ]
    },
    6: {
        title: "CHARACTER RIGGING & IK SOLVERS",
        name: "06 // هيكلة وتحريك الشخصيات",
        color: "#ffaa00",
        logs: ["> تشغيل محرك تحريك العظام (IK/FK)...", "> ربط مفاصل وأوتار الشخصية...", "> تفعيل خوارزمية المشي التلقائي (Auto-Walk)..."],
        desc: "تصميم المفاصل وهيكلة الشخصيات ثنائية الأبعاد (Rigging) وبناء هياكل العظام والروابط الفيزيائية باستخدام أدوات احترافية مثل Duik Angela و Limber للوصول لتحريك واقعي وسريع.",
        concepts: [
            "فهم وتحليل الفروقات الفيزيائية بين حركية الـ IK (Kinematics) والـ FK.",
            "تجهيز وتركيب الهيكل العظمي للشخصيات الكرتونية والبشرية باحترافية.",
            "بناء وحدات التحكم المتقدمة للأطراف، وتفاصيل ملامح الوجه وحركة الشعر.",
            "محاكاة الوزن والجاذبية في تحريك الأجسام الكرتونية المعقدة."
        ]
    },
    7: {
        title: "KINETIC TYPOGRAPHY & BRANDING",
        name: "07 // النصوص الحركية وملفات الـ MOGRT",
        color: "#00ffa6",
        logs: ["> بناء قوالب النصوص المتجاوبة...", "> إعداد لوحة Essential Graphics للتصدير...", "> مزامنة الحركة مع الهوية البصرية للعلامات..."],
        desc: "صناعة نصوص حركية (Kinetic Typography) متطورة وتطبيق أسلوب الكولاج الديناميكي (Motion Collage) الذي يدمج الصور الفوتوغرافية والخرائط القديمة والقصاصات في فضاء ثلاثي الأبعاد لبناء هوية بصرية متميزة.",
        concepts: [
            "بناء تأثيرات نصوص سينمائية تفاعلية ومزامنتها بذكاء مع المشاهد.",
            "تطبيق أسلوب الـ Photo Motion Collage لعمل تسلسلات سردية بصرية للوثائقيات.",
            "استيراد وتوجيه متحكمات الألوان والخطوط للوحة Essential Graphics.",
            "بناء تصاميم متحركة للمؤسسات والقنوات الإخبارية تدعم التعديل الفوري."
        ]
    },
    8: {
        title: "NON-LINEAR EDITOR & STORYTELLER",
        name: "08 // المونتاج وسرد القصة",
        color: "#ff00cc",
        logs: ["> تهيئة المخطط الزمني للمونتاج...", "> تطبيق القطع الإيقاعي على الموسيقى...", "> ربط زوايا تصوير الكاميرات المتعددة..."],
        desc: "فهم أسس المونتاج غير الخطي (NLE) وترتيب المشاهد وبناء تدفق القصة البصرية وإيقاع التحرير لخدمة هدف الفيديو، بالإضافة للتعامل مع المقاطع الطويلة وإدارة الكاميرات المتعددة.",
        concepts: [
            "تقنيات القطع على الإيقاع الموسيقي (Cut to the Beat) وتناغم الإحساس البصري.",
            "تحرير مقاطع الفيديو الطويلة والوثائقيات والتقارير وحفظ الفهارس الرقمية.",
            "إدارة اللقطات المتعددة ومزامنة كاميرات تصوير الأحداث الحية.",
            "بناء انتقالات مونتاجية غير تقليدية باستخدام الخدع البصرية المدمجة."
        ]
    },
    9: {
        title: "AUDIO ENGINEERING & SIGNAL CHAIN",
        name: "09 // هندسة الصوت والـ SFX",
        color: "#0077ff",
        logs: ["> تنقية الصوت البشري وعزل الضجيج...", "> موازنة مستويات الصوت (Normalization)...", "> توزيع المؤثرات الصوتية ثلاثية الأبعاد (Spatial SFX)..."],
        desc: "تأسيس بيئة صوتية متكاملة لرفع جودة الفيديوهات عبر تنقية تسجيل الصوت، وتوزيع المؤثرات السمعية (SFX)، ومطابقة الموسيقى والمؤثرات، وعمل الموازنة النهائية للصوت وفق المعايير العالمية.",
        concepts: [
            "تنقية الصوت البشري (Dialogue Cleanup) وعزل الضجيج الخلفي.",
            "استخدام موازنات الترددات (EQ) ومحددات الصوت (Limiters) لمنع التشويه.",
            "توزيع المؤثرات السمعية (Sound Design) لزيادة واقعية حركات الموشن.",
            "معايير قياس شدة الصوت وتطبيعها للبث التلفزيوني والرقمي (LUFS Standards)."
        ]
    },
    10: {
        title: "BROADCAST EXPORT STANDARDS",
        name: "10 // التصدير والترميز القياسي",
        color: "#ff5500",
        logs: ["> تحليل ملف الترميز والتصدير...", "> حساب معايير الـ Bitrate وحجم الملف المستهدف...", "> تهيئة ترميز H.265 للبث الرقمي الفائق..."],
        desc: "دراسة شاملة لملفات وتنسيقات الفيديو العالمية وبروتوكولات ضغط وترميز الملفات (Codecs) لضمان تسليم الفيديوهات بأعلى جودة بكسلية ممكنة وبأصغر حجم ملف يناسب منصات البث المختلفة.",
        concepts: [
            "الفروق الجوهرية واستخدامات بروتوكولات ProRes, DNxHR, H.264, H.265.",
            "ضبط خوارزميات الـ Bitrate (CBR, VBR 1-Pass, VBR 2-Pass) بدقة.",
            "إعداد قنوات الشفافية (Alpha Channel) وتصدير الرسومات دون خلفيات.",
            "تجهيز وتوزيع الفيديوهات لمعايير العرض على المنصات الرقمية ومحطات البث."
        ]
    },
    11: {
        title: "DYNAMIC LINK & PRE-CACHE SYSTEM",
        name: "11 // المزامنة وخطوط الإرسال",
        color: "#00e5ff",
        logs: ["> ربط Premiere و After Effects حياً...", "> تهيئة خوادم الرندرة الإقليمية والـ Cache...", "> تصدير نسخ الـ Proxy خفيفة المعاينة..."],
        desc: "ربط بيئات العمل المتعددة ومزامنتها لحظياً لتجنب عمليات الرندرة والتصدير المتكررة وضياع الوقت، وبناء خطة عمل سريعة (Fast Pipeline Workflow) تسهم في تسليم المشاريع قبل الموعد.",
        concepts: [
            "تفعيل واستقرار خوادم Adobe Dynamic Link للعمل المشترك الفوري.",
            "إنشاء وتوجيه ملفات الـ Proxies للملفات الثقيلة وعالية الجودة.",
            "تنظيف وإدارة الذاكرة المؤقتة (Render Cache) لتسريع وتيرة المعاينة.",
            "تأسيس جسر نقل أصول التحريك ثلاثي الأبعاد إلى الجدول الزمني مباشرة."
        ]
    },
    12: {
        title: "3D CAMERA SOLVER & MATCHMOVING ENGINE",
        name: "12 // تتبع الحركة والـ Matchmoving",
        color: "#00ffd5",
        logs: ["> تشغيل محاكي تتبع الكاميرا (3D Tracker)...", "> توليد نقاط الفراغ ثلاثية الأبعاد (Points Cloud)...", "> مطابقة الإضاءة الافتراضية والظلال على الأرضية..."],
        desc: "تحليل لقطات الكاميرا الواقعية وتتبع الحركة (Matchmoving) لإسقاط الأجسام والساعات ثلاثية الأبعاد الفاخرة، أو دمج مركبات حركية (كعربات الهامفي العسكرية) تقفز على الطرق وتثير الغبار والدخان مع اهتزاز كاميرا واقعي.",
        concepts: [
            "حل حركة الكاميرا (Camera Solving) واستنتاج العمق البؤري للعدسات والتشوه البصري.",
            "دمج الساعات الفاخرة والمنتجات وإعلانات الـ FOOH مع واجهات المحلات الواقعية.",
            "إسقاط وتتبع المركبات الحربية والسيارات السريعة وتوليد تأثيرات الغبار وتطاير الأوراق خلفها.",
            "تطوير الخرائط الطبوغرافية التفاعلية ومحاكاة وضع الأجسام العسكرية والمباني عليها."
        ]
    },
    13: {
        title: "PLANAR TRACKING & NEON COMPOSITING MESH",
        name: "13 // التتبع المساحي ومؤثرات النيون",
        color: "#00aaff",
        logs: ["> تشغيل محاكي التتبع المساحي Mocha AE...", "> بناء شبكة المنظور (Perspective Mesh)...", "> دمج مسارات النيون والصدمات الكهربائية..."],
        desc: "تتبع الأسطح والمنظور المائل باستخدام Mocha AE، والدمج الفني للشخصيات الحية الحركية مع مؤثرات النيون والبرق (Neon/Lightning VFX) وبناء خلفيات درامية ديناميكية تجذب المشاهدين.",
        concepts: [
            "تتبع شاشات الهواتف واللوحات الإعلانية بدقة ثنائية الأبعاد (Screen Replacement).",
            "دمج الشخصيات الرياضية والعدائين مع تأثيرات الطاقة والنيون والشرارات المتوهجة.",
            "استخدام الـ Masks والـ Rotoscoping لعزل الأطراف المتحركة مع مطابقة إضاءة البيئة.",
            "علاج تشوهات وانحراف الأسطح المائلة في اللقطات الإعلانية والإشهارية الحركية."
        ]
    },
    14: {
        title: "PARTICLE SYSTEMS & SIMULATION FLUIDS",
        name: "14 // محاكاة المؤثرات والجسيمات",
        color: "#9900ff",
        logs: ["> تشغيل محرك الجسيمات الفيزياء...", "> ضبط قوى الجاذبية ومقاومة الهواء للغبار...", "> توليد الانفجارات وتشتت الحطام الحجمي..."],
        desc: "بناء ومحاكاة المؤثرات البصرية، وتوليد الانفجارات الواقعية في الشوارع (Street Explosions) باستخدام مكتبات الجسيمات والدخان والشرارات والكتل الحجمية (OpenVDB) وتشتت حطام السيارات والمباني.",
        concepts: [
            "محاكاة الانفجارات الحجمية المتطورة (Cinematic Smoke & Fire) وتفتيت الهياكل والكتل.",
            "استخدام ودمج مكتبات الـ VFX الجاهزة وعناصر النار والدخان والشرارات الاحترافية.",
            "تطبيق القوى الفيزيائية الافتراضية كالمقاومة والرياح والجاذبية وتصادم الأنقاض بالأرض.",
            "دمج تأثيرات الطقس كالمطر والثلج لإعطاء واقعية كاملة للمقاطع الرسومية المعقدة."
        ]
    },
    15: {
        title: "CINEMA 4D NAVIGATION & 3D VIEWPORT",
        name: "15 // بيئة الفراغ ثلاثي الأبعاد C4D",
        color: "#ff00a0",
        logs: ["> إعداد واجهة العمل الإحداثية ثلاثية الأبعاد...", "> توجيه كاميرات التصوير الافتراضية ومقاس العدسة...", "> معاينة وتنسيق منابع الضوء وتظليل المجسم..."],
        desc: "تأسيس متين وفهم عميق لفراغ البعد الثالث ومحاور الإحداثيات (X, Y, Z)، والملاحة السلسة داخل البرنامج، وإعداد الإضاءات والكاميرات والعدسات الافتراضية لمحاكاة استوديوهات التصوير الواقعية.",
        concepts: [
            "الملاحة المتقدمة داخل منافذ العرض والتحكم بالمجسمات الفراغية.",
            "إعداد كاميرات 3D ومطابقة قيم العدسات البؤرية (Focal Length).",
            "توزيع الإضاءات الأساسية (Three-Point Lighting) والظلال ثلاثية الأبعاد.",
            "مزامنة كاميرات C4D لحظياً مع After Effects عبر Cineware."
        ]
    },
    16: {
        title: "POLYGONAL MODELING & ISOMETRIC CITIES",
        name: "16 // النمذجة ثلاثية الأبعاد والمدن",
        color: "#ff0050",
        logs: ["> فحص مضلعات النموذج وتوزيع النقاط...", "> بناء وتشكيل كتل المباني المعمارية...", "> إعداد المدن الآيزومترية (Isometric Cities)..."],
        desc: "تعلم أسس النمذجة المضلعة وبناء مجسمات من الصفر، وهندسة المدن والمباني ثلاثية الأبعاد بالأسلوب الآيزومتري (Isometric 3D Cities) وتجهيز الديكورات لتأهيل الطلاب لبناء عوالم ومجسمات متناسقة.",
        concepts: [
            "استخدام أدوات البثق والتعديل الأساسي لتشكيل المباني المعمارية وتفاصيل النوافذ.",
            "تصميم وبناء المدن ثلاثية الأبعاد المصغرة والأسلوب الآيزومتري المبسط (Stylized 3D Cities).",
            "تحسين المضلعات والـ Topology لضمان خفة الرندرة المعمارية وسلاسة الإضاءة.",
            "إعداد أصول ومحاكاة بيئية ثلاثية الأبعاد لتمثيل المشاريع الفنية المعقدة."
        ]
    },
    17: {
        title: "MOGRAPH ENGINE: CLONERS & FIELDS",
        name: "17 // محرك MoGraph والمستنسخات",
        color: "#ff8c00",
        logs: ["> تفعيل المستنسخ الهرمي Cloner Object...", "> إعداد مؤثرات الموشن (Random & Plain Effectors)...", "> ربط وتوجيه حقول الحركة التفاعلية (Fields)..."],
        desc: "دراسة أقوى محركات تحريك العناصر في Cinema 4D (MoGraph) لإنشاء حركات هندسية مكررة ومعقدة، والتحكم المطلق بها عبر الحقول الفيزيائية (Fields) والمؤثرات البرمجية دون كتابة أكواد.",
        concepts: [
            "استخدام أداة الـ Cloner لتكرار المجسمات على الأسطح والخطوط.",
            "بناء انتقالات حركية جماعية باستخدام Plain Effector والـ Random.",
            "تفعيل الارتداد والتباطؤ الفيزيائي الجماعي باستخدام Delay Effector.",
            "توظيف حقول الحركة (Linear, Spherical, Box Fields) لإطلاق التأثيرات."
        ]
    },
    18: {
        title: "SUBSTANCE PAINTER PBR TEXTURING",
        name: "18 // تلوين المجسمات وخامات PBR",
        color: "#e1ff00",
        logs: ["> استيراد الخرائط الطبوغرافية للمجسم ثلاثي الأبعاد...", "> رسم وتلوين الخدوش والمعادن والصدأ...", "> تصدير خامات PBR وتفاصيل Normal Maps 4K..."],
        desc: "الانتقال بالمجسمات إلى ذروة الواقعية البصرية عبر طلاء وتطبيق الأنسجة والخدوش والمعادن في برنامج Substance Painter، وتصدير قنوات الخامة لتفاعل حقيقي ومبهر مع منابع الضوء الافتراضية.",
        concepts: [
            "الرسم ثلاثي الأبعاد المباشر وتطبيق المواد الذكية (Smart Materials).",
            "إعداد وطلاء تفاصيل الأتربة، الصدأ، الخدوش، والملصقات بدقة 4K.",
            "تصدير قنوات الإكساء (Color, Metallic, Roughness, Normal maps).",
            "تطبيق وتوافق الخامات المصدرة في محركات الرندرة المختلفة بدقة تامة."
        ]
    },
    19: {
        title: "NATIVE AFTER EFFECTS 3D GLB ENGINE",
        name: "19 // محرك AE ثلاثي الأبعاد المطور",
        color: "#00ffb7",
        logs: ["> سحب مجسم GLB للجدول الزمني...", "> ربط خرائط البيئة المضيئة IBL...", "> تفعيل رندرة الظلال المتساقطة المدمجة..."],
        desc: "استغلال محرك After Effects الجديد لدمج ملفات GLB ثلاثية الأبعاد، ومحاكاة الستائر والحرير حول المنتجات، وبناء عروض الهولوغرام التقنية ثلاثية الأبعاد (Sci-Fi Holograms) كعرض الهياكل البشرية المتوهجة في الفضاء.",
        concepts: [
            "استيراد وتحريك ملفات GLB/GLTF ثلاثية الأبعاد وتأثيرات الإضاءة المحيطة (IBL).",
            "صناعة الهولوغرامات التقنية والمؤثرات الزجاجية الرقمية والشبكات الهيكلية المتوهجة في المشهد.",
            "محاكاة حركة الأقمشة والستائر والفيزياء المحيطة بالمنتجات الفاخرة لإعلانات الـ CGI.",
            "دمج كاميرا After Effects المدمجة بالمجسمات ثلاثية الأبعاد والتحكم بعمق الميدان."
        ]
    },
    20: {
        title: "MASTERPIECE CAPSTONE & PORTFOLIO",
        name: "20 // مشروع التخرج والشوريل",
        color: "#00ffe1",
        logs: ["> دمج وتدقيق كل العناصر الفنية المنتجة...", "> رندرة المشهد البصري النهائي وإخراجه...", "> تجميع أعمال الدورة التدريبية في فيديو استعراض..."],
        desc: "تتويج المسار الدراسي المتقدم بإنتاج مقطع ترويجي هجين (CGI Hybrid) يدمج تصوير الشوارع الحقيقي مع مجسمات ضخمة طائرة، أو بناء خريطة مسارات تاريخية ثلاثية الأبعاد متحركة بكاميرا عمق ميداني سينمائية.",
        concepts: [
            "إنتاج فيديو ترويجي هجين (CGI Product Render) يطابق إضاءة الواقع مع نماذج 3D.",
            "بناء خرائط جغرافية تاريخية وتصميم حركة مسارات الكشوفات الجغرافية المتحركة.",
            "جلسات تدقيق نقدي فني وتقييم نهائي للجودة والسرعة والكفاءة الإنتاجية.",
            "تجميع وتصدير ملف استعراض الأعمال (Showreel) المهني للالتحاق بالاستوديوهات."
        ]
    }
};

// --- Global Variables ---
let scene, camera, renderer, controls;
let activeGroup = new THREE.Group();
let currentModule = 0;
let mouse = { x: 0, y: 0 };
let targetRotation = { x: 0, y: 0 };
const clock = new THREE.Clock();
let isMobile = window.innerWidth <= 1024;

// --- Modal Three.js Sub-Scene Variables ---
let modalScene, modalCamera, modalRenderer, modalControls;
let modalActiveGroup = new THREE.Group();
let modalClock = new THREE.Clock();
let modalAnimFrameId = null;

// --- Initialize Three.js (Main Viewport) ---
function initThree() {
    const container = document.getElementById('canvas-container');
    if (!container) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0812, 0.05);

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const canvas = document.getElementById('three-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.18);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f3ff, 1.5);
    dirLight1.position.set(5, 5, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xb026ff, 1.2);
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 2, 15);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);

    scene.add(activeGroup);

    // OrbitControls
    if (typeof THREE.OrbitControls !== 'undefined') {
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxDistance = 15;
        controls.minDistance = 2;
        controls.enablePan = false;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.6;
    }

    buildModuleScene(0);

    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousemove', onMouseMove);
    
    animate();
}

// --- Animation Loop ---
function animate() {
    requestAnimationFrame(animate);

    if (controls) {
        controls.update();
    } else {
        targetRotation.x += (mouse.x * 0.5 - targetRotation.x) * 0.05;
        targetRotation.y += (mouse.y * 0.3 - targetRotation.y) * 0.05;
        activeGroup.rotation.y = targetRotation.x;
        activeGroup.rotation.x = targetRotation.y;
    }

    animateModuleSpecifics();
    updateHudCameraPos();
    updateViewfinderTimecode();

    renderer.render(scene, camera);
}

function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    if (!container) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
    isMobile = window.innerWidth <= 1024;
}

function updateHudCameraPos() {
    const camPosEl = document.getElementById('hud-cam-pos');
    if (camPosEl) {
        const x = camera.position.x.toFixed(2);
        const y = camera.position.y.toFixed(2);
        const z = camera.position.z.toFixed(2);
        camPosEl.textContent = `X: ${x} | Y: ${y} | Z: ${z}`;
    }
}

function updateViewfinderTimecode() {
    const elapsed = clock.getElapsedTime();
    const totalFrames = Math.floor(elapsed * 24);
    
    const f = totalFrames % 24;
    const s = Math.floor(totalFrames / 24) % 60;
    const m = Math.floor(totalFrames / (24 * 60)) % 60;
    const h = Math.floor(totalFrames / (24 * 60 * 60)) % 24;
    
    const startSec = 54 + s;
    const finalSec = startSec % 60;
    const carryMin = Math.floor(startSec / 60);
    
    const startMin = 10 + m + carryMin;
    const finalMin = startMin % 60;
    const carryHr = Math.floor(startMin / 60);
    
    const finalHr = (8 + h + carryHr) % 24;
    
    const tcEl = document.getElementById('viewfinder-tc');
    if (tcEl) {
        const hh = String(finalHr).padStart(2, '0');
        const mm = String(finalMin).padStart(2, '0');
        const ss = String(finalSec).padStart(2, '0');
        const ff = String(f).padStart(2, '0');
        tcEl.textContent = `${hh}:${mm}:${ss}:${ff}`;
    }
}

// --- Console Logs System ---
function pushConsoleLogs(logsArray, colorClass) {
    const consoleEl = document.querySelector('.hud-log-console');
    if (!consoleEl) return;
    
    consoleEl.innerHTML = '';
    
    logsArray.forEach((text, index) => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = `log-line ${colorClass || ''}`;
            line.textContent = text;
            consoleEl.appendChild(line);
            consoleEl.scrollTop = consoleEl.scrollHeight;
        }, index * 400);
    });
}

// --- Procedural shapes for the main viewport ---
function buildModuleScene(moduleNum) {
    while(activeGroup.children.length > 0){
        activeGroup.remove(activeGroup.children[0]);
    }

    const config = MODULE_CONFIGS[moduleNum] || MODULE_CONFIGS[0];
    const themeColor = new THREE.Color(config.color);

    const wireMaterial = new THREE.MeshPhongMaterial({
        color: themeColor,
        wireframe: true,
        transparent: true,
        opacity: 0.8,
        shininess: 100
    });

    const solidMaterial = new THREE.MeshStandardMaterial({
        color: themeColor,
        roughness: 0.2,
        metalness: 0.8,
        flatShading: true,
        transparent: true,
        opacity: 0.9
    });

    switch(moduleNum) {
        case 0: // Idle - Particles and Ring
            const partCount = 300;
            const partGeom = new THREE.BufferGeometry();
            const partPos = new Float32Array(partCount * 3);
            for(let i=0; i < partCount * 3; i++) {
                partPos[i] = (Math.random() - 0.5) * 6;
            }
            partGeom.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
            const partMat = new THREE.PointsMaterial({ color: themeColor, size: 0.07, transparent: true, opacity: 0.8 });
            const particles = new THREE.Points(partGeom, partMat);
            activeGroup.add(particles);
            
            const oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.4, 1), wireMaterial);
            activeGroup.add(oct);
            break;

        case 1: // Asset Prep - Splitting layers
        case 3: // SMART COMPS: stacked boxes
            for(let i = 0; i < 3; i++) {
                const geom = new THREE.BoxGeometry(2.2, 0.08, 1.6);
                const mat = new THREE.MeshStandardMaterial({
                    color: i === 0 ? 0x00f3ff : (i === 1 ? 0xb026ff : 0x00ff66),
                    roughness: 0.2,
                    metalness: 0.8,
                    transparent: true,
                    opacity: 0.85
                });
                const mesh = new THREE.Mesh(geom, mat);
                mesh.position.y = (i - 1) * 0.7;
                
                const edges = new THREE.EdgesGeometry(geom);
                const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 }));
                mesh.add(line);
                activeGroup.add(mesh);
            }
            break;

        case 2: // AI Core - Neural Net
        case 11: // SYNC PROCESSOR: particle connections
            const nodes = [];
            const nodeGeom = new THREE.SphereGeometry(0.1, 16, 16);
            const nodeMat = new THREE.MeshPhongMaterial({ color: themeColor, emissive: themeColor, emissiveIntensity: 0.6 });
            for(let i = 0; i < 12; i++) {
                const node = new THREE.Mesh(nodeGeom, nodeMat);
                node.position.set((Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 3.5);
                nodes.push(node.position);
                activeGroup.add(node);
            }
            const lineGeom = new THREE.BufferGeometry();
            const linePos = [];
            for(let i = 0; i < nodes.length; i++) {
                for(let j = i + 1; j < nodes.length; j++) {
                    if (nodes[i].distanceTo(nodes[j]) < 2.2) {
                        linePos.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
                    }
                }
            }
            lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
            activeGroup.add(new THREE.LineSegments(lineGeom, new THREE.LineBasicMaterial({ color: themeColor, transparent: true, opacity: 0.4 })));
            break;

        case 4: // Graph Curves - Bezier Wave
            const waveGeom = new THREE.BufferGeometry();
            const wavePos = new Float32Array(300 * 3);
            for(let i = 0; i < 300; i++) {
                const ratio = i / 300;
                wavePos[i*3] = (ratio - 0.5) * 4;
                wavePos[i*3+1] = Math.sin(ratio * Math.PI * 4) * 0.7;
                wavePos[i*3+2] = (Math.random() - 0.5) * 1.2;
            }
            waveGeom.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
            activeGroup.add(new THREE.Points(waveGeom, new THREE.PointsMaterial({ color: themeColor, size: 0.08 })));
            
            const grid = new THREE.GridHelper(4, 8, themeColor, 0x444444);
            grid.position.y = -1.0;
            activeGroup.add(grid);
            break;

        case 5: // Expressions & Code Console
            const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.8), wireMaterial);
            activeGroup.add(consoleBox);
            
            const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), solidMaterial);
            activeGroup.add(coreSphere);
            break;

        case 6: // RIGGING - Bone connections
            const boneA = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5), solidMaterial);
            boneA.position.y = 0.75;
            const jointA = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshPhongMaterial({color: 0xffffff}));
            jointA.position.y = 1.5;
            
            const boneB = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2), wireMaterial);
            boneB.position.y = -0.6;
            
            const riggingGroup = new THREE.Group();
            riggingGroup.add(boneA, jointA, boneB);
            activeGroup.add(riggingGroup);
            break;

        case 7: // Text Shapes / MOGRT - Floating rings
        case 9: // SFX Audio Wave
            const discGeom = new THREE.TorusGeometry(1.2, 0.12, 16, 100);
            const disc = new THREE.Mesh(discGeom, solidMaterial);
            const discWire = new THREE.Mesh(discGeom, wireMaterial);
            discWire.scale.setScalar(1.05);
            activeGroup.add(disc, discWire);
            break;

        case 8: // Premiere Editing - Film roll
        case 10: // Codec standards - Rotating cylinders
            const roll = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.8, 32), solidMaterial);
            const innerRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.85, 16), wireMaterial);
            activeGroup.add(roll, innerRoll);
            break;

        case 12: // Camera Tracker & Ground Grid
        case 13: // Planar tracking Mocha
            const cameraCone = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.6, 4), wireMaterial);
            cameraCone.rotateX(Math.PI / 2);
            cameraCone.position.y = 1.0;
            
            const groundGrid = new THREE.GridHelper(4, 10, themeColor, 0x555555);
            groundGrid.position.y = -1.0;
            
            activeGroup.add(cameraCone, groundGrid);
            break;

        case 14: // Particle systems Particular
            const fountainGeom = new THREE.BufferGeometry();
            const fPos = new Float32Array(200 * 3);
            for(let i=0; i<200; i++) {
                fPos[i*3] = (Math.random() - 0.5) * 0.5;
                fPos[i*3+1] = -1.0 + Math.random() * 2.0;
                fPos[i*3+2] = (Math.random() - 0.5) * 0.5;
            }
            fountainGeom.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
            activeGroup.add(new THREE.Points(fountainGeom, new THREE.PointsMaterial({color: themeColor, size: 0.08})));
            break;

        case 15: // Cinema 4D space - Wireframe shapes
        case 16: // Polygonal modeling
            const knotGeom = new THREE.TorusKnotGeometry(0.9, 0.3, 100, 16);
            activeGroup.add(new THREE.Mesh(knotGeom, solidMaterial));
            activeGroup.add(new THREE.Mesh(knotGeom, wireMaterial));
            break;

        case 17: // MoGraph cloner grid
            const clonerGroup = new THREE.Group();
            for(let x = -1; x <= 1; x++) {
                for(let y = -1; y <= 1; y++) {
                    const box = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), solidMaterial);
                    box.position.set(x * 0.8, y * 0.8, 0);
                    clonerGroup.add(box);
                }
            }
            activeGroup.add(clonerGroup);
            break;

        case 18: // Substance Painter - PBR Sphere
            const pbrMesh = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), new THREE.MeshStandardMaterial({
                color: themeColor,
                roughness: 0.1,
                metalness: 0.9,
                bumpScale: 0.05
            }));
            const pbrWire = new THREE.Mesh(new THREE.SphereGeometry(1.22, 32, 32), wireMaterial);
            activeGroup.add(pbrMesh, pbrWire);
            break;

        case 19: // Native AE 3D Engine - Orbiting Satellite
            const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 2), solidMaterial);
            const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.03, 8, 64), wireMaterial);
            orbitRing.rotation.x = Math.PI / 2.2;
            
            const sat = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), new THREE.MeshBasicMaterial({color: 0xffffff}));
            sat.position.x = 1.6;
            
            const orbitGroup = new THREE.Group();
            orbitGroup.add(orbitRing, sat);
            activeGroup.add(core, orbitGroup);
            break;

        case 20: // Capstone Project - Stellar System
            const center = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), new THREE.MeshStandardMaterial({
                color: 0xffffff,
                emissive: themeColor,
                emissiveIntensity: 0.8
            }));
            activeGroup.add(center);
            
            for(let i=0; i<3; i++) {
                const orb = new THREE.Group();
                orb.rotation.x = Math.random() * Math.PI;
                orb.rotation.y = Math.random() * Math.PI;
                
                const satellite = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), solidMaterial);
                satellite.position.x = 1.4 + i*0.4;
                orb.add(satellite);
                activeGroup.add(orb);
            }
            break;
    }
}

// --- Frame by frame animations for each module in main Viewport ---
function animateModuleSpecifics() {
    const elapsed = clock.getElapsedTime();

    if (currentModule === 0) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.05;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.x = elapsed * 0.15;
    } else if (currentModule === 1 || currentModule === 3) {
        activeGroup.children.forEach((layer, idx) => {
            if(layer instanceof THREE.Mesh) {
                layer.position.y = ((idx - 1) * 0.7) + Math.sin(elapsed * 2 + idx) * 0.06;
                layer.rotation.y = elapsed * 0.15;
            }
        });
    } else if (currentModule === 2 || currentModule === 11) {
        activeGroup.children.forEach((child) => {
            if(child instanceof THREE.Mesh) {
                child.position.y += Math.sin(elapsed * 2.5 + child.position.x) * 0.002;
                child.position.x += Math.cos(elapsed * 2 + child.position.y) * 0.002;
            }
        });
    } else if (currentModule === 4) {
        const wave = activeGroup.children[0];
        if (wave && wave.geometry) {
            const posArr = wave.geometry.attributes.position.array;
            const count = posArr.length / 3;
            for (let i = 0; i < count; i++) {
                const x = posArr[i * 3];
                const z = posArr[i * 3 + 2];
                posArr[i * 3 + 1] = Math.sin(x * 3.5 + elapsed * 3) * Math.cos(z * 1.5 + elapsed * 2) * 0.4;
            }
            wave.geometry.attributes.position.needsUpdate = true;
        }
    } else if (currentModule === 5) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.2;
        if (activeGroup.children[1]) {
            activeGroup.children[1].rotation.x = -elapsed * 0.4;
            activeGroup.children[1].scale.setScalar(1.0 + Math.sin(elapsed * 4) * 0.1);
        }
    } else if (currentModule === 6) {
        const rig = activeGroup.children[0];
        if (rig) {
            rig.rotation.z = Math.sin(elapsed * 2) * 0.4;
            rig.children[2].rotation.z = Math.sin(elapsed * 3) * 0.3;
        }
    } else if (currentModule === 7 || currentModule === 9) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.x = elapsed * 0.3;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.y = elapsed * 0.4;
    } else if (currentModule === 8 || currentModule === 10) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.4;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.x = -elapsed * 0.3;
    } else if (currentModule === 12 || currentModule === 13) {
        const cone = activeGroup.children[0];
        if (cone) {
            cone.position.x = Math.sin(elapsed) * 1.0;
            cone.position.z = Math.cos(elapsed) * 1.0;
            cone.lookAt(0, -1.0, 0);
        }
    } else if (currentModule === 14) {
        const points = activeGroup.children[0];
        if (points && points.geometry) {
            const pos = points.geometry.attributes.position.array;
            for(let i=0; i<200; i++) {
                pos[i*3+1] -= 0.02; // Gravity fall
                if (pos[i*3+1] < -1.0) {
                    pos[i*3+1] = 1.0; // Reset fountain top
                    pos[i*3] = (Math.random() - 0.5) * 0.5;
                }
            }
            points.geometry.attributes.position.needsUpdate = true;
        }
    } else if (currentModule === 15 || currentModule === 16) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.3;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.x = -elapsed * 0.2;
    } else if (currentModule === 17) {
        const cloner = activeGroup.children[0];
        if (cloner) {
            cloner.children.forEach((box, idx) => {
                box.scale.y = 1.0 + Math.sin(elapsed * 4 + idx) * 0.4;
                box.rotation.y = elapsed * 0.5;
            });
        }
    } else if (currentModule === 18) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.2;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.x = elapsed * 0.3;
    } else if (currentModule === 19) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.15;
        if (activeGroup.children[1]) activeGroup.children[1].rotation.y = elapsed * 0.5;
    } else if (currentModule === 20) {
        if (activeGroup.children[0]) activeGroup.children[0].rotation.y = elapsed * 0.3;
        for(let i=1; i<activeGroup.children.length; i++) {
            activeGroup.children[i].rotation.y = elapsed * (0.8 + i*0.2);
        }
    }
}

// --- Smooth Module transitions in main viewport ---
function transitionToModule(moduleNum) {
    if (moduleNum === currentModule) return;
    currentModule = moduleNum;

    const config = MODULE_CONFIGS[moduleNum] || MODULE_CONFIGS[0];
    const themeColor = config.color;

    document.getElementById('hud-title').textContent = config.title;
    
    const activeModEl = document.getElementById('hud-active-module');
    activeModEl.textContent = config.name;
    activeModEl.style.color = themeColor;
    activeModEl.style.textShadow = `0 0 10px ${themeColor}`;

    const glowBg = document.querySelector('.glow-bg');
    if (glowBg) {
        glowBg.style.background = `radial-gradient(circle, ${themeColor}22 0%, ${themeColor}05 50%, transparent 100%)`;
    }

    const vfImg = document.getElementById('viewfinder-img');
    if (vfImg && MODULE_IMAGES[moduleNum]) {
        vfImg.style.opacity = 0.3;
        setTimeout(() => {
            vfImg.src = MODULE_IMAGES[moduleNum];
            vfImg.style.opacity = 1;
        }, 100);
    }

    pushConsoleLogs(config.logs);

    gsap.to(activeGroup.scale, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
            buildModuleScene(moduleNum);
            
            const targetZ = moduleNum === 0 ? 8 : (moduleNum === 4 ? 9 : 7);
            gsap.to(camera.position, { z: targetZ, duration: 0.6, ease: "power2.out" });

            gsap.to(activeGroup.scale, {
                x: 1, y: 1, z: 1,
                duration: 0.5,
                ease: "back.out(1.5)"
            });
        }
    });
}

// --- Initialize Menu Hover Controls ---
function initHoverTriggers() {
    const cards = document.querySelectorAll('.module-card');
    
    cards.forEach(card => {
        const modNum = parseInt(card.getAttribute('data-module'), 10);
        const color = card.getAttribute('data-color');
        
        card.style.setProperty('--hover-color', color);
        
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        card.style.setProperty('--hover-rgb', `${r}, ${g}, ${b}`);

        card.addEventListener('mouseenter', () => {
            transitionToModule(modNum);
            updateActiveSidebarItem(modNum);
        });

        // Click handler to open advanced interactive overlays
        card.addEventListener('click', () => {
            openDetailModal(modNum);
        });
    });

    // Setup Pipeline Steps Hover/Click Triggers
    const steps = document.querySelectorAll('.pipeline-step');
    const stepToModule = {
        'storyboard': 2,
        'miniature': 16,
        'chroma': 13,
        'tracking': 12,
        'render': 14
    };
    
    steps.forEach(step => {
        const stepName = step.getAttribute('data-step');
        const color = step.getAttribute('data-color');
        const modNum = stepToModule[stepName];
        
        step.style.setProperty('--hover-color', color);
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        step.style.setProperty('--hover-rgb', `${r}, ${g}, ${b}`);
        
        step.addEventListener('mouseenter', () => {
            steps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');
            transitionToModule(modNum);
        });

        step.addEventListener('click', () => {
            openDetailModal(modNum);
        });
    });

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            const targetId = item.getAttribute('data-target');
            if (targetId === 'overview') {
                transitionToModule(0);
            } else if (targetId === 'syllabus') {
                transitionToModule(1);
            } else if (targetId === 'virtual-studio') {
                transitionToModule(2);
            }
        });
    });

    // Tab switching for 3D simulation and CGI Feed
    const tab3d = document.getElementById('tab-3d');
    const tabFeed = document.getElementById('tab-feed');
    const viewport3d = document.getElementById('three-viewport');
    const viewportFeed = document.getElementById('feed-viewport');

    if (tab3d && tabFeed && viewport3d && viewportFeed) {
        tab3d.addEventListener('click', () => {
            tabFeed.classList.remove('active');
            tab3d.classList.add('active');
            viewportFeed.classList.remove('active');
            viewport3d.classList.add('active');
        });

        tabFeed.addEventListener('click', () => {
            tab3d.classList.remove('active');
            tabFeed.classList.add('active');
            viewport3d.classList.remove('active');
            viewportFeed.classList.add('active');
        });
    }

    // Setup Showcase Cards Hover/Click Triggers
    const showcaseCards = document.querySelectorAll('.showcase-card');
    showcaseCards.forEach(card => {
        const stepName = card.getAttribute('data-step');
        const modNum = stepToModule[stepName];
        
        card.addEventListener('mouseenter', () => {
            // Highlight matching pipeline step
            steps.forEach(s => {
                if (s.getAttribute('data-step') === stepName) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            transitionToModule(modNum);
        });

        card.addEventListener('click', () => {
            openDetailModal(modNum);
        });
    });
}


function updateActiveSidebarItem(modNum) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    const syllabusNav = document.querySelector('[data-target="syllabus"]');
    const overviewNav = document.querySelector('[data-target="overview"]');
    
    if (modNum === 0) {
        if (overviewNav) overviewNav.classList.add('active');
    } else {
        if (syllabusNav) syllabusNav.classList.add('active');
    }
}

// --- Open Details Modal & Build Custom Sub-Simulations ---
function openDetailModal(moduleNum) {
    const modal = document.getElementById('details-modal');
    const config = MODULE_CONFIGS[moduleNum];
    if (!modal || !config) return;

    // Populate Modal Text Content
    document.getElementById('modal-module-num').textContent = String(moduleNum).padStart(2, '0');
    document.getElementById('modal-module-title').textContent = config.name.replace(/^\d+\s\/\/\s/, '');
    document.getElementById('modal-desc-p1').textContent = config.desc;
    
    const tagEl = document.getElementById('modal-module-tag');
    tagEl.textContent = config.title;
    tagEl.style.color = config.color;
    tagEl.style.borderColor = config.color;
    tagEl.style.backgroundColor = `${config.color}15`;

    const conceptsUl = document.getElementById('modal-concepts-ul');
    conceptsUl.innerHTML = '';
    config.concepts.forEach(concept => {
        const li = document.createElement('li');
        li.textContent = concept;
        conceptsUl.appendChild(li);
    });

    // Reset Modal Sim Panels
    const container = document.getElementById('modal-canvas-container');
    const controlsPanel = document.getElementById('sim-controls-panel');
    container.innerHTML = '';
    controlsPanel.innerHTML = '';

    // Stop previous modal loops
    if (modalAnimFrameId) {
        cancelAnimationFrame(modalAnimFrameId);
        modalAnimFrameId = null;
    }

    modal.classList.add('active');

    // Trigger Custom Simulator based on the selected module
    if (moduleNum === 12) {
        // Module 12: 3D Camera Tracking / Interactive Topographical Map
        initMapSimulator(container, controlsPanel);
    } else if (moduleNum === 4) {
        // Module 4: Easing Curves Editor Simulator
        initEasingCurveSimulator(container, controlsPanel);
    } else if (moduleNum === 5) {
        // Module 5: Expressions & Code Controller Simulator
        initExpressionSimulator(container, controlsPanel);
    } else if (moduleNum === 20) {
        // Module 20: 3D Sports Car CGI Studio Simulator
        initCarStudioSimulator(container, controlsPanel);
    } else {
        // Fallback: Display a gorgeous high-fidelity morphing WebGL object
        initGenericMeshSimulator(container, moduleNum);
    }
}

// --- Close Modal ---
function closeModal() {
    const modal = document.getElementById('details-modal');
    if (modal) {
        modal.classList.remove('active');
        if (modalAnimFrameId) {
            cancelAnimationFrame(modalAnimFrameId);
            modalAnimFrameId = null;
        }
    }
}

document.getElementById('modal-close-btn').addEventListener('click', closeModal);
document.getElementById('details-modal').addEventListener('click', (e) => {
    if (e.target.id === 'details-modal') closeModal();
});

// ==========================================
// 🛠️ SIMULATOR 1: Module 12 - 3D Map & Object Placement (Tanks & Houses)
// ==========================================
let simObjects = [];

function initMapSimulator(container, controls) {
    simObjects = []; // Reset simulation elements

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 350;

    modalScene = new THREE.Scene();
    modalScene.fog = new THREE.FogExp2(0x0a0812, 0.08);

    modalCamera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    modalCamera.position.set(4, 4, 6);

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);

    modalRenderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    modalRenderer.setSize(width, height);
    modalRenderer.shadowMap.enabled = true;

    // Lights
    modalScene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const dir = new THREE.DirectionalLight(0x00ffd5, 1.8);
    dir.position.set(5, 8, 5);
    dir.castShadow = true;
    modalScene.add(dir);

    // Floor Map grid with roads
    const size = 6;
    const divisions = 12;
    const grid = new THREE.GridHelper(size, divisions, 0x00f3ff, 0x222222);
    grid.position.y = 0;
    modalScene.add(grid);

    // Add visual roads (lines on floor)
    const roadMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
    const roadGeom = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([
        -3, 0.01, -1,  3, 0.01, -1,
        -3, 0.01,  1,  3, 0.01,  1,
        -1, 0.01, -3, -1, 0.01,  3,
         1, 0.01, -3,  1, 0.01,  3
    ], 3));
    modalScene.add(new THREE.LineSegments(roadGeom, roadMat));

    // Controls
    modalControls = new THREE.OrbitControls(modalCamera, modalRenderer.domElement);
    modalControls.enableDamping = true;
    modalControls.dampingFactor = 0.05;

    // Setup simulator buttons
    const btnHouse = document.createElement('button');
    btnHouse.className = 'sim-btn';
    btnHouse.innerHTML = '<i class="fa-solid fa-house"></i> إضافة مبنى';
    btnHouse.onclick = () => spawnMapObject('house');

    const btnTank = document.createElement('button');
    btnTank.className = 'sim-btn';
    btnTank.innerHTML = '<i class="fa-solid fa-truck-monster"></i> إضافة دبابة';
    btnTank.onclick = () => spawnMapObject('tank');

    const btnClear = document.createElement('button');
    btnClear.className = 'sim-btn clear-btn';
    btnClear.innerHTML = '<i class="fa-solid fa-trash"></i> مسح';
    btnClear.onclick = () => {
        simObjects.forEach(obj => modalScene.remove(obj));
        simObjects = [];
    };

    controls.appendChild(btnHouse);
    controls.appendChild(btnTank);
    controls.appendChild(btnClear);

    // Spawn initial elements
    spawnMapObject('house', -1, 1);
    spawnMapObject('tank', 1, -1);

    function animateModal() {
        modalAnimFrameId = requestAnimationFrame(animateModal);
        modalControls.update();
        
        // Satellite and particles animation
        simObjects.forEach(obj => {
            if (obj.userData.type === 'tank') {
                // Animate tank turret rotating
                obj.children[1].rotation.y = Math.sin(modalClock.getElapsedTime() + obj.position.x) * 0.5;
            }
        });

        modalRenderer.render(modalScene, modalCamera);
    }
    
    modalClock.getElapsedTime();
    animateModal();
}

function spawnMapObject(type, posX, posZ) {
    const x = posX !== undefined ? posX : (Math.random() - 0.5) * 4;
    const z = posZ !== undefined ? posZ : (Math.random() - 0.5) * 4;
    
    const objGroup = new THREE.Group();
    objGroup.position.set(x, 4, z); // Spawn above to fall with physics
    objGroup.userData = { type: type, targetY: 0 };

    if (type === 'house') {
        // Base structure
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.5), new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.5 }));
        base.position.y = 0.2;
        
        // Red triangular roof
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 4), new THREE.MeshStandardMaterial({ color: 0xff3355 }));
        roof.position.y = 0.55;
        roof.rotation.y = Math.PI / 4;
        
        objGroup.add(base, roof);
    } else {
        // Tank body
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.25, 0.4), new THREE.MeshStandardMaterial({ color: 0x447733, roughness: 0.6 }));
        base.position.y = 0.125;
        
        // Rotating Turret
        const turret = new THREE.Group();
        turret.position.y = 0.25;
        
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.25), new THREE.MeshStandardMaterial({ color: 0x335522 }));
        cabin.position.y = 0.075;
        
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4), new THREE.MeshStandardMaterial({ color: 0x222222 }));
        barrel.rotateZ(Math.PI / 2);
        barrel.position.set(-0.25, 0.075, 0);
        
        turret.add(cabin, barrel);
        objGroup.add(base, turret);
    }

    modalScene.add(objGroup);
    simObjects.push(objGroup);

    // Gravity fall animation using GSAP
    gsap.to(objGroup.position, {
        y: 0,
        duration: 0.6,
        ease: "bounce.out"
    });
}

// ==========================================
// 🛠️ SIMULATOR 2: Module 4 - Motion Easing Curve Editor
// ==========================================
function initEasingCurveSimulator(container, controls) {
    container.innerHTML = `
        <div class="curve-editor-demo">
            <h4 style="font-family: 'Cairo'; font-size: 13px; color:#9f9cb2; text-align: center;">اضغط على الأزرار لتطبيق قيم الـ Easing وملاحظة تسارع الكرة الحمرء:</h4>
            <div class="curve-svg-area">
                <div class="curve-ball" id="easing-demo-ball"></div>
            </div>
        </div>
    `;

    const ball = document.getElementById('easing-demo-ball');
    
    const btnLinear = document.createElement('button');
    btnLinear.className = 'sim-btn';
    btnLinear.textContent = 'Linear (خطية)';
    btnLinear.onclick = () => runBallAnimation("none");

    const btnEaseInOut = document.createElement('button');
    btnEaseInOut.className = 'sim-btn';
    btnEaseInOut.textContent = 'Ease-In-Out (سلس)';
    btnEaseInOut.onclick = () => runBallAnimation("power2.inOut");

    const btnElastic = document.createElement('button');
    btnElastic.className = 'sim-btn';
    btnElastic.textContent = 'Elastic (ارتداد مرن)';
    btnElastic.onclick = () => runBallAnimation("elastic.out(1, 0.3)");

    const btnBounce = document.createElement('button');
    btnBounce.className = 'sim-btn';
    btnBounce.textContent = 'Bounce (جاذبية ارتدادية)';
    btnBounce.onclick = () => runBallAnimation("bounce.out");

    controls.appendChild(btnLinear);
    controls.appendChild(btnEaseInOut);
    controls.appendChild(btnElastic);
    controls.appendChild(btnBounce);

    // Trigger initial run
    runBallAnimation("power2.inOut");

    function runBallAnimation(easeType) {
        gsap.killTweensOf(ball);
        
        // Reset position
        ball.style.left = '20px';
        
        // Dynamic horizontal translation
        gsap.to(ball, {
            left: "calc(100% - 40px)",
            duration: 1.5,
            ease: easeType,
            yoyo: true,
            repeat: 1
        });
    }
}

// ==========================================
// 🛠️ SIMULATOR 3: Module 5 - Expression Code Execution
// ==========================================
function initExpressionSimulator(container, controls) {
    container.innerHTML = `
        <div class="code-editor-demo">
            <h4 style="font-family: 'Cairo'; font-size: 13px; color:#9f9cb2; text-align: center;">عدل الكود البرمجي (Expressions) للتحكم بحركة المربع مباشرة:</h4>
            <textarea class="code-textarea" id="expression-editor-code">freq = 3;\namplitude = 100;\ndecay = 0.7;\n\n// كود تحريك الاهتزاز الفيزيائي\nwiggle(freq, amplitude);</textarea>
            <div class="code-ball-target">
                <div class="code-animated-box" id="expression-demo-box"></div>
            </div>
        </div>
    `;

    const box = document.getElementById('expression-demo-box');
    const editor = document.getElementById('expression-editor-code');

    const btnRun = document.createElement('button');
    btnRun.className = 'sim-btn';
    btnRun.innerHTML = '<i class="fa-solid fa-play"></i> تطبيق الكود البرمجي';
    btnRun.onclick = () => applyCustomExpressions();

    controls.appendChild(btnRun);

    let loopInterval = null;
    applyCustomExpressions();

    function applyCustomExpressions() {
        if (loopInterval) clearInterval(loopInterval);
        const codeText = editor.value;

        // Simple Regex parsing for demo variables
        let freq = 3;
        let amp = 80;
        
        const freqMatch = codeText.match(/freq\s*=\s*(\d+(\.\d+)?)/);
        if (freqMatch) freq = parseFloat(freqMatch[1]);

        const ampMatch = codeText.match(/amplitude\s*=\s*(\d+(\.\d+)?)/);
        if (ampMatch) amp = parseFloat(ampMatch[1]);

        // Mock expression execution loop
        let time = 0;
        loopInterval = setInterval(() => {
            time += 0.05;
            // Calculations mimicking wiggle formulas
            const x = Math.sin(time * freq) * Math.cos(time * 0.7) * amp;
            const y = Math.cos(time * freq * 1.3) * Math.sin(time * 0.9) * (amp * 0.4);
            
            gsap.to(box, {
                x: Math.max(-50, Math.min(250, x + 100)),
                y: Math.max(-10, Math.min(30, y)),
                duration: 0.05,
                ease: "none"
            });
        }, 50);
    }

    // Clear interval when modal closes
    const closeTrigger = () => {
        if (loopInterval) clearInterval(loopInterval);
        document.removeEventListener('click', closeTrigger);
    };
    document.getElementById('modal-close-btn').addEventListener('click', closeTrigger);
}

// ==========================================
// 🛠️ SIMULATOR 4: Generic high fidelity shapes for other modules
// ==========================================
function initGenericMeshSimulator(container, moduleNum) {
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 350;

    modalScene = new THREE.Scene();
    modalScene.fog = new THREE.FogExp2(0x0a0812, 0.06);

    modalCamera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    modalCamera.position.set(0, 0, 6);

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);

    modalRenderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    modalRenderer.setSize(width, height);

    modalScene.add(new THREE.AmbientLight(0xffffff, 0.2));
    const point = new THREE.PointLight(0x00f3ff, 2.5, 12);
    point.position.set(3, 3, 3);
    modalScene.add(point);

    while(modalActiveGroup.children.length > 0){
        modalActiveGroup.remove(modalActiveGroup.children[0]);
    }
    modalScene.add(modalActiveGroup);

    modalControls = new THREE.OrbitControls(modalCamera, modalRenderer.domElement);
    modalControls.enableDamping = true;

    // Build unique procedural mesh based on active module number
    const color = MODULE_CONFIGS[moduleNum].color;
    const mat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(color),
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });

    let geom;
    if (moduleNum === 14) {
        // Particle emit stream
        const count = 400;
        const positions = new Float32Array(count * 3);
        for(let i=0; i<count; i++) {
            positions[i*3] = (Math.random() - 0.5) * 3;
            positions[i*3+1] = (Math.random() - 0.5) * 3;
            positions[i*3+2] = (Math.random() - 0.5) * 3;
        }
        geom = new THREE.BufferGeometry();
        geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particles = new THREE.Points(geom, new THREE.PointsMaterial({color: color, size: 0.08}));
        modalActiveGroup.add(particles);
    } else {
        if (moduleNum === 8 || moduleNum === 10) geom = new THREE.CylinderGeometry(1.0, 1.0, 1.5, 32);
        else if (moduleNum === 18) geom = new THREE.TorusKnotGeometry(0.8, 0.28, 100, 16);
        else geom = new THREE.IcosahedronGeometry(1.2, 2);

        const mesh = new THREE.Mesh(geom, mat);
        modalActiveGroup.add(mesh);
    }

    function animateModalGeneric() {
        modalAnimFrameId = requestAnimationFrame(animateModalGeneric);
        modalControls.update();
        modalActiveGroup.rotation.y += 0.01;
        modalActiveGroup.rotation.x += 0.005;
        modalRenderer.render(modalScene, modalCamera);
    }
    animateModalGeneric();
}

// ==========================================
// 🛠️ SIMULATOR 5: Module 20 - 3D Sports Car CGI Studio Simulator
// ==========================================
function createProceduralCar(colorHex) {
    const carGroup = new THREE.Group();

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
        color: colorHex || 0xff0055,
        metalness: 0.9,
        roughness: 0.15,
        flatShading: true
    });
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x00f3ff,
        metalness: 0.9,
        roughness: 0.05,
        transparent: true,
        opacity: 0.6
    });
    const wheelMat = new THREE.MeshStandardMaterial({
        color: 0x111111,
        roughness: 0.8
    });
    const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xdddddd,
        metalness: 1.0,
        roughness: 0.1
    });
    const emissiveMat = new THREE.MeshBasicMaterial({
        color: 0x00ffff
    });

    // Main Body
    const bodyGeom = new THREE.BoxGeometry(2.4, 0.4, 1.1);
    const body = new THREE.Mesh(bodyGeom, bodyMat);
    body.position.y = 0.25;
    carGroup.add(body);

    // Cabin
    const cabinGeom = new THREE.BoxGeometry(1.1, 0.35, 0.9);
    const cabin = new THREE.Mesh(cabinGeom, glassMat);
    cabin.position.set(-0.2, 0.55, 0);
    carGroup.add(cabin);

    // Hood / Nose (sloped front)
    const noseGeom = new THREE.BoxGeometry(0.7, 0.2, 1.1);
    const nose = new THREE.Mesh(noseGeom, bodyMat);
    nose.position.set(1.0, 0.2, 0);
    nose.rotation.z = -0.15;
    carGroup.add(nose);

    // Spoiler
    const spoilerStrutGeom = new THREE.BoxGeometry(0.1, 0.3, 0.8);
    const spoilerStrut = new THREE.Mesh(spoilerStrutGeom, chromeMat);
    spoilerStrut.position.set(-1.1, 0.45, 0);
    
    const spoilerWingGeom = new THREE.BoxGeometry(0.3, 0.05, 1.3);
    const spoilerWing = new THREE.Mesh(spoilerWingGeom, bodyMat);
    spoilerWing.position.set(-1.1, 0.6, 0);
    carGroup.add(spoilerStrut, spoilerWing);

    // Wheels
    const wheelGeom = new THREE.CylinderGeometry(0.3, 0.3, 0.25, 24);
    wheelGeom.rotateX(Math.PI / 2);

    const wheels = [];
    const wheelPositions = [
        [0.7, 0.15, 0.6],  // Front Left
        [0.7, 0.15, -0.6], // Front Right
        [-0.7, 0.15, 0.6], // Rear Left
        [-0.7, 0.15, -0.6] // Rear Right
    ];

    wheelPositions.forEach((pos, idx) => {
        const wGroup = new THREE.Group();
        wGroup.position.set(pos[0], pos[1], pos[2]);

        const tire = new THREE.Mesh(wheelGeom, wheelMat);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.26, 12), chromeMat);
        rim.rotateX(Math.PI / 2);

        wGroup.add(tire, rim);
        carGroup.add(wGroup);
        wheels.push(wGroup);
    });

    // Headlights
    const lightGeom = new THREE.BoxGeometry(0.05, 0.1, 0.3);
    const headlightL = new THREE.Mesh(lightGeom, emissiveMat);
    headlightL.position.set(1.2, 0.25, 0.35);
    const headlightR = headlightL.clone();
    headlightR.position.z = -0.35;
    carGroup.add(headlightL, headlightR);

    carGroup.userData = { wheels: wheels };
    return carGroup;
}

function initCarStudioSimulator(container, controls) {
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 350;

    modalScene = new THREE.Scene();
    modalScene.background = new THREE.Color(0x050409);
    modalScene.fog = new THREE.FogExp2(0x050409, 0.05);

    modalCamera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    modalCamera.position.set(4, 2.5, 5);

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);

    modalRenderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
    modalRenderer.setSize(width, height);
    modalRenderer.shadowMap.enabled = true;

    // Default Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    modalScene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 5, 2);
    modalScene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xff00ff, 1.2);
    fillLight.position.set(-5, 2, -2);
    modalScene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x00f3ff, 1.5);
    rimLight.position.set(0, 4, -5);
    modalScene.add(rimLight);

    // Floor Grid
    const grid = new THREE.GridHelper(10, 20, 0x00f3ff, 0x1c1a2e);
    grid.position.y = 0;
    modalScene.add(grid);

    // Build the car
    let carColor = 0xff0055;
    let carModel = createProceduralCar(carColor);
    modalScene.add(carModel);

    // Exhaust particles setup
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = [];
    for(let i=0; i<particleCount; i++) {
        // Initialize at exhaust position (-1.2, 0.15, 0)
        particlePositions[i*3] = -1.2;
        particlePositions[i*3+1] = 0.15;
        particlePositions[i*3+2] = (Math.random() - 0.5) * 0.1;
        particleSpeeds.push({
            x: -0.05 - Math.random() * 0.05,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02,
            life: Math.random()
        });
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
        color: 0xff8c00,
        size: 0.15,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    const exhaustParticles = new THREE.Points(particleGeometry, particleMaterial);
    modalScene.add(exhaustParticles);

    // Controls
    modalControls = new THREE.OrbitControls(modalCamera, modalRenderer.domElement);
    modalControls.enableDamping = true;
    modalControls.dampingFactor = 0.05;
    modalControls.maxPolarAngle = Math.PI / 2.1; // Don't go below floor

    // Controls Panel Buttons
    // 1. Color Selector
    const colorSelect = document.createElement('select');
    colorSelect.className = 'sim-btn';
    colorSelect.innerHTML = `
        <option value="red">طلاء أحمر رياضي</option>
        <option value="cyan">أزرق سيان معدني</option>
        <option value="purple">بنفسجي نيون</option>
        <option value="gold">ذهبي كروم</option>
    `;
    colorSelect.onchange = (e) => {
        const val = e.target.value;
        if (val === 'red') carColor = 0xff0055;
        else if (val === 'cyan') carColor = 0x00ffd5;
        else if (val === 'purple') carColor = 0x9900ff;
        else if (val === 'gold') carColor = 0xffcc00;
        
        modalScene.remove(carModel);
        carModel = createProceduralCar(carColor);
        modalScene.add(carModel);
    };

    // 2. Lighting Presets
    const lightSelect = document.createElement('select');
    lightSelect.className = 'sim-btn';
    lightSelect.innerHTML = `
        <option value="studio">إضاءة استوديو</option>
        <option value="cyber">نيون سايبربنك</option>
        <option value="sunset">غروب سينمائي</option>
    `;
    lightSelect.onchange = (e) => {
        const val = e.target.value;
        if (val === 'studio') {
            keyLight.color.setHex(0xffffff);
            fillLight.color.setHex(0xff00ff);
            rimLight.color.setHex(0x00f3ff);
            modalScene.background.setHex(0x050409);
        } else if (val === 'cyber') {
            keyLight.color.setHex(0x00ff66);
            fillLight.color.setHex(0xff0055);
            rimLight.color.setHex(0x00ffff);
            modalScene.background.setHex(0x020105);
        } else if (val === 'sunset') {
            keyLight.color.setHex(0xffaa00);
            fillLight.color.setHex(0xff3300);
            rimLight.color.setHex(0x9900ff);
            modalScene.background.setHex(0x100505);
        }
    };

    // 3. Render Pass
    const passSelect = document.createElement('select');
    passSelect.className = 'sim-btn';
    passSelect.innerHTML = `
        <option value="beauty">رندرة Beauty</option>
        <option value="wireframe">هيكل شبكي (Wireframe)</option>
    `;
    passSelect.onchange = (e) => {
        const val = e.target.value;
        carModel.traverse(child => {
            if (child.isMesh) {
                child.material.wireframe = (val === 'wireframe');
            }
        });
    };

    controls.appendChild(colorSelect);
    controls.appendChild(lightSelect);
    controls.appendChild(passSelect);

    // Animation Loop
    function animateModal() {
        modalAnimFrameId = requestAnimationFrame(animateModal);
        modalControls.update();

        const elapsed = modalClock.getElapsedTime();

        // Spin wheels and bounce car slightly
        if (carModel.userData.wheels) {
            carModel.userData.wheels.forEach(w => {
                w.rotation.z = -elapsed * 5;
            });
        }
        carModel.position.y = Math.sin(elapsed * 8) * 0.02;

        // Exhaust Particles Animation
        const positions = exhaustParticles.geometry.attributes.position.array;
        for(let i=0; i<particleCount; i++) {
            positions[i*3] += particleSpeeds[i].x;
            positions[i*3+1] += particleSpeeds[i].y;
            positions[i*3+2] += particleSpeeds[i].z;

            // Fade out
            particleSpeeds[i].life -= 0.02;

            if (particleSpeeds[i].life <= 0 || positions[i*3] < -3) {
                // Reset
                positions[i*3] = -1.2;
                positions[i*3+1] = 0.15 + (Math.sin(elapsed*10)*0.02);
                positions[i*3+2] = (Math.random() - 0.5) * 0.08;
                particleSpeeds[i].x = -0.05 - Math.random() * 0.05;
                particleSpeeds[i].y = (Math.random() - 0.5) * 0.02;
                particleSpeeds[i].z = (Math.random() - 0.5) * 0.02;
                particleSpeeds[i].life = 1.0;
            }
        }
        exhaustParticles.geometry.attributes.position.needsUpdate = true;

        modalRenderer.render(modalScene, modalCamera);
    }
    
    modalClock.getElapsedTime();
    animateModal();
}

// --- Start the main application ---
window.onload = () => {
    initThree();
    initHoverTriggers();
    pushConsoleLogs(MODULE_CONFIGS[0].logs, 'cyan');
};
