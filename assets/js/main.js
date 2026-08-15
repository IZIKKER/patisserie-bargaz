/**
 * PATISSERIE BARGAZ - KHENIFRA
 * Interactive Application Engine & Multilingual System
 */

// Pastry Database for Modals & Custom Trays
const PASTRY_DATA = {
  kaab_ghazal: {
    title_ar: "كعب لغزال الملكي الفاسي",
    title_fr: "Cornes de Gazelle Royales de Fès",
    category_ar: "حلويات اللوز الفاخرة",
    category_fr: "Pâtisseries aux Amandes",
    img: "assets/images/kaab_ghazal.jpg",
    desc_ar: "كعب غزال ملكي أصيل، يتميز بعجين رقيق وشفاف يبرز حشوة اللوز البلدي المطحون والمعطر بماء الزهر الفاسي المقطر والمسكة الحرة. الحلوى المغربية الأكثر شهرة في حفلات الاستقبال والأفراح.",
    desc_fr: "Les authentiques Cornes de Gazelle marocaines, avec une pâte ultra-fine et transparente enveloppant une farce généreuse d'amandes pures du terroir, parfumée à l'eau de fleur d'oranger et à la gomme arabique.",
    ingredients_ar: [
      "لوز مغربي بلدي مقشر ومطحون ناعماً",
      "ماء زهر البرتقال الطبيعي المقطر",
      "زبدة بلدية ممتازة ومسكة حرة أصلية",
      "عجين رقيق جداً محضر بدقة متناهية"
    ],
    ingredients_fr: [
      "Amandes marocaines de terroir de première qualité",
      "Eau de fleur d'oranger pure distillée",
      "Beurre fin d'artisan & Gomme arabique pure",
      "Pâte feuilletée fine et délicate"
    ]
  },
  chebakia: {
    title_ar: "الشباكية البلدية باللوز والزنجلان",
    title_fr: "Chebakia Traditionnelle au Miel Pur & Amandes",
    category_ar: "المعسلات المغربية",
    category_fr: "Miels & Délices du Terroir",
    img: "assets/images/chebakia.jpg",
    desc_ar: "شباكية مغربية أصيلة مجعبة وهشة، شاربة العسل الطبيعي الحر، معجونة بالنافع البلدي والزعفران الحر والزنجلان المحمص واللوز، تذوب في الفم بنكهة الزمن الجميل.",
    desc_fr: "La reine des pâtisseries mielleuses marocaines, croustillante et fondante, imprégnée de pur miel de montagne, parfumée au safran, à l'anis et aux graines de sésame grillées.",
    ingredients_ar: [
      "عسل طبيعي حر 100%",
      "زنجلان محمص ولوز بلدي",
      "زعفران حر وماء زهر مقطر",
      "قرفة ونافع بلدي وحبة حلاوة"
    ],
    ingredients_fr: [
      "Pur miel naturel 100%",
      "Graines de sésame torréfiées et amandes",
      "Safran pur et eau de fleur d'oranger",
      "Cannelle et anis vert du terroir"
    ]
  },
  ghoriba_bahla: {
    title_ar: "غريبة البهلة المشققة باللوز والزنجلان",
    title_fr: "Ghoriba Bahla Craquelée aux Amandes",
    category_ar: "الحلويات التقليدية",
    category_fr: "Classiques Marocains",
    img: "assets/images/ghoriba_bahla.jpg",
    desc_ar: "غريبة البهلة المشهورة بتشققاتها الفنية الجميلة، خفيفة ومقرمشة، غنية باللوز المحمص والمهرمش والزنجلان والزبدة الممتازة، تمنحكم تجربة تذوق كلاسيكية لا تقاوم.",
    desc_fr: "Le fameux biscuit sablé marocain à la texture craquelée inimitable, fondant et croustillant à la fois, aux amandes grillées concassées et graines de sésame.",
    ingredients_ar: [
      "لوز بلدي محمص ومهرمش",
      "زنجلان بلدي منقى ومحمص",
      "زبدة ممتازة وقرفة بلدية",
      "طريقة طهي تقليدية تضمن التشققات الملكية"
    ],
    ingredients_fr: [
      "Amandes grillées et concassées",
      "Sésame doré et cannelle",
      "Beurre pâtissier de haute qualité",
      "Cuisson traditionnelle pour craquelures parfaites"
    ]
  },
  fekkas: {
    title_ar: "الفقاص البلدي الفاسي باللوز والنافع",
    title_fr: "Fekkas Traditionnel aux Amandes & Anis",
    category_ar: "الحلويات التقليدية",
    category_fr: "Classiques Marocains",
    img: "assets/images/hero_bg.jpg",
    desc_ar: "فقاص بلدي فاسي مقرمش ومحمر بلون ذهبي جميل، محشو بحبات اللوز الكاملة وحبوب النافع وحبة حلاوة والزنجلان، رفيق جلسات الشاي والقهوة اليومية والضيافة العائلية.",
    desc_fr: "Le croquant marocain par excellence, biscuit tranché et doublement doré, parsemé d'amandes entières, de graines d'anis et de sésame. Idéal avec le thé à la menthe.",
    ingredients_ar: [
      "حبات لوز بلدي كاملة",
      "نافع بلدي وحبة حلاوة وزنجلان",
      "ماء زهر مقطر وبيض طازج",
      "تحميص مزدوج لقرمشة تدوم طويلاً"
    ],
    ingredients_fr: [
      "Amandes entières sélectionnées",
      "Graines d'anis vert et sésame doré",
      "Eau de fleur d'oranger et œufs frais",
      "Double cuisson artisanale croustillante"
    ]
  },
  briouat: {
    title_ar: "بريوات اللوز المقرمشة والمعسلة",
    title_fr: "Briouates aux Amandes & Miel Pur",
    category_ar: "حلويات اللوز الفاخرة",
    category_fr: "Pâtisseries aux Amandes",
    img: "assets/images/hero_bg.jpg",
    desc_ar: "مثلثات الورقة الذهبية المقرمشة والمحشوة بعقدة اللوز البلدي الفاخرة والمعطرة بالقرفة وماء الزهر، والمغموسة في العسل الطبيعي الحر للحصول على مذاق متوازن ولذيذ.",
    desc_fr: "Petits triangles de feuille filo croustillante dorée, garnis d'une farce savoureuse d'amandes pilées parfumées à la cannelle, et trempés dans le miel d'abeille pur.",
    ingredients_ar: [
      "لوز بلدي مطحون ناعماً ومتبل",
      "عسل حر طبيعي مصفى",
      "ورقة بسطيلة طازجة ومقرمشة",
      "ماء زهر وقرفة ومسكة حرة"
    ],
    ingredients_fr: [
      "Amandes pures finement broyées",
      "Miel d'abeille naturel pur",
      "Feuilles de pastilla croustillantes",
      "Cannelle, fleur d'oranger et gomme arabique"
    ]
  },
  mhancheh: {
    title_ar: "المحنشة الملكية باللوز والقرفة",
    title_fr: "M'hancha Royale aux Amandes & Cannelle",
    category_ar: "حلويات اللوز الفاخرة",
    category_fr: "Pâtisseries aux Amandes",
    img: "assets/images/kaab_ghazal.jpg",
    desc_ar: "محنشة لوز ملفوفة بإتقان هندسي مذهل، محشوة بعقدة اللوز الطرية والغنية، ومزينة بالسكر الصقيل والقرفة وحبات اللوز ايفيلي المحمص. طبق ملكي للأفراح والمناسبات الكبرى.",
    desc_fr: "Le serpentin royal marocain en spirale croustillante, garni d'amandes onctueuses, saupoudré de sucre glace, cannelle et amandes effilées dorées.",
    ingredients_ar: [
      "عقدة اللوز البلدي الفاخرة",
      "ورقة بسطيلة رقيقة ومدهونة بالزبدة الممتازة",
      "لوز ايفيلي محمص وسكر كلاصي",
      "تنسيق راقٍ في صواني فضية"
    ],
    ingredients_fr: [
      "Pâte d'amandes riche et parfumée",
      "Feuilles fines beurrées artisanalement",
      "Amandes effilées torréfiées et sucre glace",
      "Présentation prestige pour réceptions"
    ]
  },
  prestige: {
    title_ar: "تشكيلة حلويات بريستيج عصرية",
    title_fr: "Collection Pâtisserie Prestige & Moderne",
    category_ar: "حلويات بريستيج عصرية",
    category_fr: "Pâtisserie Fine & Prestige",
    img: "assets/images/kaab_ghazal.jpg",
    desc_ar: "إبداعات حلويات معاصرة تمزج بين أصالة اللوز المغربي ولمسات الشوكولاتة البلجيكية، الفستق الحلبي (بيستاش)، والكراميل المالح مع تزيين عصري بورق الذهب الغذائي.",
    desc_fr: "Créations contemporaines haut de gamme associant la finesse de l'amande marocaine au chocolat belge, pistaches croquantes, praliné et feuilles d'or comestibles.",
    ingredients_ar: [
      "عقدة لوز وفستق حلبي (Pistache)",
      "شوكولاتة بلجيكية فاخرة ومكسرات",
      "ورق الذهب والفضة الغذائي الصالح للأكل",
      "تنسيق هندسي فني مبهر"
    ],
    ingredients_fr: [
      "Pâte d'amandes et éclats de pistache",
      "Chocolats fins et pralinés d'exception",
      "Feuilles d'or et argent comestibles",
      "Finitions haute couture pour buffets"
    ]
  },
  savory: {
    title_ar: "بلاطو صابلي مالح ومملحات فاخرة",
    title_fr: "Plateau de Salés & Sablés Cocktails",
    category_ar: "المملحات والصابلي المالح",
    category_fr: "Salés & Cocktails",
    img: "assets/images/ghoriba_bahla.jpg",
    desc_ar: "تشكيلات كوكتيل من الصابلي المالح بنكهات الجبن، الزعتر، الزيتون، الحار، وميني بسطيلة كوكتيل. مثالية لبوفيهات الاستقبال وحفلات الشاي والندوات.",
    desc_fr: "Assortiments salés raffinés pour apéritifs et cocktails : sablés au fromage affiné, herbes de Provence, mini pastillas croustillantes et bouchées épicées.",
    ingredients_ar: [
      "أجبان ممتازة وتوابل منسمة",
      "زيتون وزعتر وأعشاب برية",
      "أشكال هندسية راقية",
      "ميني بسطيلة ومملحات مقرمشة"
    ],
    ingredients_fr: [
      "Fromages fins & herbes aromatiques",
      "Olives, graines et piment doux",
      "Mini pastillas cocktails dorées",
      "Bouchées apéritives croustillantes"
    ]
  }
};

// MULTILINGUAL DICTIONARY (Arabic / French)
const TRANSLATIONS = {
  ar: {
    top_address: "خنيفرة: شارع المسيرة أمالو اغريبن",
    top_hours: "مفتوح يومياً: 08:00 - 22:00",
    nav_home: "الرئيسية",
    nav_menu: "قائمة الحلويات",
    nav_tray: "صمم بلاطو الحلويات",
    nav_about: "أصالتنا وجودتنا",
    nav_events: "المناسبات والأعراس",
    nav_contact: "الموقع والاتصال",
    btn_order_wa: "اطلب عبر واتساب",
    hero_badge: "أرقى الحلويات المغربية الأصيلة بخنيفرة",
    hero_welcome: "مرحباً بكم في",
    hero_desc: "نأخذكم في رحلة من النكهات المغربية الملكية الأصيلة. تشكيلات ساحرة من كعب لغزال، الشباكية المعسلة، غريبة البهلة، الفقاص البلدي وحلويات البريستيج المحضرة بأجود أنواع اللوز البلدي، العسل الطبيعي الحر وماء الزهر المقطر.",
    feat_1: "لوز بلدي خالص 100%",
    feat_2: "عسل حر وزبدة ممتازة",
    feat_3: "صنعة تقليدية متوارثة",
    feat_4: "تجهيز طلبيات الأعراس والمناسبات",
    hero_btn_wa: "طلب مباشر عبر واتساب (0613730449)",
    hero_btn_menu: "استكشاف المنيو الكامل",
    hero_btn_tray: "صمم بلاطو الحلويات الخاص بك",
    address_title: "العنوان بالمحل:",
    address_val: "شارع المسيرة أمالو اغريبن، خنيفرة",
    phone_title: "الهاتف المباشر:",
    strip_1_h: "جودة ملكية أصيلة",
    strip_1_p: "مكونات طبيعية 100% بدون إضافات صناعية",
    strip_2_h: "حب وإتقان الصنعة",
    strip_2_p: "خبرة عريقة في إعداد أرقى الحلويات المغربية",
    strip_3_h: "تجهيز كل المناسبات",
    strip_3_p: "أعراس، عقيقة، خطوبة، وحفلات شاي راقية",
    strip_4_h: "تواصل وطلب فوري",
    strip_4_p: "خدمة واتساب سريعة على الرقم 0613730449",
    menu_badge: "تشكيلة الإبداع والذوق الرفيع",
    menu_title: "قائمة حلويات باتيسري بركاز",
    menu_subtitle: "اكتشفوا تشكيلتنا الفاخرة من الحلويات المغربية التقليدية والعصرية، المحضرة يومياً بكل حب وإتقان",
    cat_all: "جميع التشكيلات",
    cat_almond: "حلويات اللوز الفاخرة",
    cat_honey: "المعسلات والشباكية",
    cat_traditional: "التقليدية والفقاص والغريبة",
    cat_prestige: "حلويات بريستيج عصرية",
    cat_savory: "المملحات والصابلي المالح",
    tag_signature: "الأكثر طلباً ⭐",
    tag_honey: "عسل طبيعي حر 🍯",
    tag_tradition: "نكهة زمان الأصيلة",
    tag_crunch: "مقرمش ولذيذ ☕",
    tag_almond_honey: "لوز وعسل حر ✨",
    tag_festive: "للمناسبات والأفراح 👑",
    tag_prestige: "لمسة عصرية راقية 💎",
    tag_savory: "مقبلات ومملحات 🥐",
    pill_almond: "حلويات اللوز",
    pill_honey: "معسلات أصيلة",
    pill_traditional: "حلويات تقليدية",
    pill_prestige: "حلويات بريستيج",
    pill_savory: "مملحات وكوكتيل",
    btn_details: "تكبير والتفاصيل",
    btn_order_now: "اطلب عبر واتساب",
    price_from: "السعر:",
    p1_title: "كعب لغزال الملكي الفاسي",
    p1_desc: "كعب غزال أصيل برقائق عجين رقيقة وشفافة، محشو بعقدة اللوز البلدي المعطر بماء الزهر المقطر والمسكة الحرة.",
    p1_price: "حسب الكيلوغرام",
    p2_title: "الشباكية البلدية باللوز والزنجلان",
    p2_desc: "شباكية مجعبة، شاربة العسل الحر، هشة ومعلكة، متبلة بالقرفة والنافع وحبة حلاوة ومزينة بأجود أنواع الزنجلان المحمص.",
    p2_price: "حسب الكيلوغرام",
    p3_title: "غريبة البهلة المشققة باللوز والزنجلان",
    p3_desc: "غريبة بهلة مشققة ومقرمشة تذوب في الفم، محضرة بالزبدة الممتازة واللوز المهرمش والزنجلان بنكهة تقليدية لا تقاوم.",
    p3_price: "حسب الكيلوغرام",
    p4_title: "الفقاص البلدي الفاسي باللوز والنافع",
    p4_desc: "الفقاص المغربي المقرمش بحبات اللوز الكاملة المحمصة وحبوب النافع وحبة حلاوة، رفيق شاي المساء وجلسات الضيافة.",
    p4_price: "حسب الكيلوغرام",
    p5_title: "بريوات اللوز المقرمشة والمعسلة",
    p5_desc: "مثلثات الورقة الذهبية المقرمشة والمحشوة بعقدة اللوز البلدي المتبلة بماء الزهر والقرفة، معسلة بأجود أنواع العسل الطبيعي.",
    p5_price: "حسب الكيلوغرام",
    p6_title: "المحنشة الملكية باللوز والقرفة",
    p6_desc: "محنشة لوز دائرية ملفوفة بعناية فائقة بورقة البسطيلة الرقيقة، مزينة بالسكر الصقيل، القرفة واللوز ايفيلي المحمص.",
    p6_price: "حسب الحجم والوزن",
    p7_title: "تشكيلة حلويات بريستيج عصرية",
    p7_desc: "ابتكارات راقية تجمع بين نكهة اللوز والبيستاش والشوكولاتة البلجيكية الفاخرة وورق الذهب الغذائي لتقديم راقٍ في المناسبات.",
    p7_price: "حسب البلاطو/النوع",
    p8_title: "بلاطو صابلي مالح ومملحات فاخرة",
    p8_desc: "تشكيلة متنوعة من الصابلي المالح بالجبن والأعشاب المنسمة، ميني بيتزا بريستيج ومملحات راقية لبوفيهات الشاي والاستقبال.",
    p8_price: "حسب التشكيلة",
    ing_almond_pure: "لوز بلدي خالص",
    ing_zhar: "ماء زهر طبيعي",
    ing_honey_pure: "عسل حر 100%",
    ing_sesame: "زنجلان محمص ولوز",
    ing_butter: "زبدة بلدية ممتازة",
    ing_roasted_almond: "لوز محمص مهرمش",
    ing_whole_almond: "حبات لوز كاملة",
    ing_anise: "نافع وزنجلان بلدي",
    ing_almond_flaked: "لوز ايفيلي وعقدة",
    ing_cinnamon: "قرفة بلدية معطرة",
    ing_choc_belgian: "شوكولاتة فاخرة وبيستاش",
    ing_gold_leaf: "تزيين راقٍ وورق الذهب",
    ing_cheese: "أجبان ممتازة وتوابل",
    ing_cocktail: "أشكال كوكتيل متنوعة",
    tray_badge: "خدمة التخصيص الحصرية",
    tray_title: "صمم بلاطو / علبة الحلويات حسب ذوقك",
    tray_desc: "اختر حجم العلبة والحلويات المفضلة لديك لنقوم بتجهيز بلاطو ملكي أنيق وإرسال تفاصيل طلبك مباشرة للواتساب!",
    tray_step1: "اختر حجم أو نوع البلاطو:",
    tray_size_1: "بلاطو ضيافة مشكل",
    tray_size_2: "بلاطو مناسبات ملكي",
    tray_size_3: "صينية أعراس وأفراح فاخرة",
    tray_size_4: "علبة هدايا بريستيج",
    tray_step2: "اختر أنواع الحلويات المطلوبة داخل البلاطو:",
    tray_step3: "معلومات إضافية وموعد الاستلام:",
    lbl_name: "الاسم الكريم:",
    lbl_occasion: "المناسبة (اختياري):",
    lbl_notes: "ملاحظات أو تاريخ الاستلام:",
    btn_submit_tray: "إرسال الطلب المخصص للواتساب (0613730449)",
    tray_cta_note: "سيتم فتح محادثة الواتساب فوراً مع باتيسري بركاز بتفاصيل طلبك للرد السريع والتأكيد.",
    about_badge: "أصالة خنيفرية عريقة",
    about_title: "سر جودة حلويات باتيسري بركاز",
    about_lead: "في قلب مدينة خنيفرة، بشارع المسيرة أمالو اغريبن، نعتز في PATISSERIE BARGAZ بتقديم أرقى ما أبدعته أنامل المعلمات والصناع التقليديين المغاربة.",
    pil_1_h: "اللوز البلدي الخالص",
    pil_1_p: "نعتمد حصرياً على اللوز المغربي البلدي ذو النكهة القوية والمذاق الغني الأصيل.",
    pil_2_h: "ماء الزهر المقطر والعسل الحر",
    pil_2_p: "نكهة الزهر الفاسي الأصيل والعسل النقي الطبيعي تمنح حلوياتنا طعماً مميزاً لا يُنسى.",
    pil_3_h: "إتقان ونظافة تامة",
    pil_3_p: "معايير نظافة وجودة صارمة وتقديم في أرقى العلب والبلاطوات المناسبة للضيافة المغربية الرفيعة.",
    btn_contact_us: "تواصل معنا عبر واتساب",
    events_badge: "خدمة المناسبات والأعراس",
    events_title: "نجعل مناسباتكم وأفراحكم ذكرى لا تُنسى",
    events_desc: "نضع خبرتنا بين أيديكم لتجهيز أرقى بوفيهات الحلويات المغربية للأعراس، حفلات الخطوبة، العقيقة، والمؤتمرات بخنيفرة والنواحي مع تشكيلات مخصصة وتقديم راقٍ يليق بضيوفكم.",
    ev_f1: "حلويات أعراس ملكية",
    ev_f2: "حفلات العقيقة والسبوع",
    ev_f3: "بوفيهات شاي واستقبال",
    ev_f4: "توصيل وتنسيق احترافي",
    btn_book_event: "حجز واستشارة طلبية مناسبة (0613730449)",
    contact_badge: "مرحباً بكم في محلنا",
    contact_title: "الموقع ومعلومات الاتصال",
    contact_subtitle: "نسعد دائماً بزيارتكم في محلنا بمدينة خنيفرة أو بالتواصل المباشر معنا للطلبيات والاستفسارات",
    c_address_lbl: "العنوان:",
    c_address_val: "شارع المسيرة أمالو اغريبن، خنيفرة، المغرب",
    c_wa_lbl: "رقم الواتساب والطلبيات:",
    c_phone_lbl: "الهاتف المباشر:",
    c_hours_lbl: "أوقات العمل:",
    c_hours_val: "مفتوح يومياً من الساعة 08:00 صباحاً إلى 22:00 مساءً",
    btn_chat_wa: "محادثة واتساب سريعة",
    btn_call_now: "اتصال هاتفي مباشر",
    modal_ing_title: "المكونات الأساسية:",
    btn_order_this: "طلب هذا الصنف عبر واتساب",
    f_links_title: "روابط سريعة",
    f_contact_title: "الاتصال والموقع",
    footer_bio: "وجهتكم الأولى لأرقى الحلويات المغربية التقليدية والعصرية بمدينة خنيفرة. أصالة المذاق، نقاء المكونات، وتقديم ملكي يليق بجميع مناسباتكم.",
    wa_tooltip: "طلب مباشر عبر واتساب"
  },
  fr: {
    top_address: "Khénifra : Av. Al Massira Amalou Ighriben",
    top_hours: "Ouvert 7j/7 : 08:00 - 22:00",
    nav_home: "Accueil",
    nav_menu: "Nos Pâtisseries",
    nav_tray: "Plateau Sur-Mesure",
    nav_about: "Savoir-Faire & Qualité",
    nav_events: "Événements & Mariages",
    nav_contact: "Contact & Localisation",
    btn_order_wa: "Commander WhatsApp",
    hero_badge: "L'Excellence de la Pâtisserie Marocaine à Khénifra",
    hero_welcome: "Bienvenue chez",
    hero_desc: "Une expérience gustative d'exception au cœur de Khénifra. Découvrez nos créations royales : Cornes de Gazelle, Chebakia au miel pur, Ghoriba Bahla, Fekkas et Pâtisseries Prestige conçues avec les meilleures amandes du terroir et ingrédients nobles.",
    feat_1: "Amandes de Terroir 100% Pures",
    feat_2: "Pur Miel & Beurre d'Artisan",
    feat_3: "Savoir-Faire Ancestral",
    feat_4: "Traiteur Mariages & Fêtes",
    hero_btn_wa: "Commande WhatsApp (0613730449)",
    hero_btn_menu: "Découvrir la Carte Complète",
    hero_btn_tray: "Personnaliser Votre Plateau",
    address_title: "Adresse de la Boutique :",
    address_val: "Avenue Al Massira Amalou Ighriben, Khénifra",
    phone_title: "Téléphone Direct :",
    strip_1_h: "Qualité Royale",
    strip_1_p: "Ingrédients 100% naturels et nobles sans additifs",
    strip_2_h: "Passion & Maîtrise",
    strip_2_p: "Un savoir-faire authentique transmis avec passion",
    strip_3_h: "Toutes Vos Cérémonies",
    strip_3_p: "Mariages, fiançailles, baptêmes et buffets de thé",
    strip_4_h: "Contact Rapide",
    strip_4_p: "Service WhatsApp réactif au 0613730449",
    menu_badge: "Créations & Délices Gourmands",
    menu_title: "La Carte de Pâtisserie Bargaz",
    menu_subtitle: "Dégustez nos assortiments d'exception préparés quotidiennement avec soin et passion",
    cat_all: "Toutes les Collections",
    cat_almond: "Pâtisseries aux Amandes",
    cat_honey: "Miels & Chebakia",
    cat_traditional: "Classiques & Ghoriba",
    cat_prestige: "Pâtisserie Fine & Prestige",
    cat_savory: "Salés & Cocktails",
    tag_signature: "Best-Seller ⭐",
    tag_honey: "Pur Miel d'Abeille 🍯",
    tag_tradition: "Saveur d'Antan",
    tag_crunch: "Croustillant & Doré ☕",
    tag_almond_honey: "Amandes & Miel ✨",
    tag_festive: "Idéal Mariages & Fêtes 👑",
    tag_prestige: "Élégance Contemporaine 💎",
    tag_savory: "Cocktails & Salés 🥐",
    pill_almond: "Amandes Pures",
    pill_honey: "Miels du Terroir",
    pill_traditional: "Classiques Marocains",
    pill_prestige: "Pâtisserie Prestige",
    pill_savory: "Salés & Cocktails",
    btn_details: "Agrandir & Détails",
    btn_order_now: "Commander WhatsApp",
    price_from: "Prix :",
    p1_title: "Cornes de Gazelle Royales de Fès",
    p1_desc: "Une pâte fine et translucide renfermant une pâte d'amandes parfumée à l'eau de fleur d'oranger et gomme arabique.",
    p1_price: "Au Kilogramme",
    p2_title: "Chebakia au Miel Pur & Amandes",
    p2_desc: "Croustillante et moelleuse, imbibée de miel pur de montagne et parsemée de sésame doré.",
    p2_price: "Au Kilogramme",
    p3_title: "Ghoriba Bahla Craquelée aux Amandes",
    p3_desc: "Le sablé craquelé traditionnel aux amandes concassées et graines de sésame torréfiées.",
    p3_price: "Au Kilogramme",
    p4_title: "Fekkas Traditionnel aux Amandes & Anis",
    p4_desc: "Croquant marocain doré parsemé d'amandes entières et de graines d'anis du terroir.",
    p4_price: "Au Kilogramme",
    p5_title: "Briouates aux Amandes & Miel",
    p5_desc: "Triangles dorés croustillants garnis d'amandes et délicatement miellés.",
    p5_price: "Au Kilogramme",
    p6_title: "M'hancha Royale aux Amandes",
    p6_desc: "Spirale croustillante garnie d'amandes riches, cannelle et amandes effilées dorées.",
    p6_price: "Selon taille et poids",
    p7_title: "Collection Pâtisserie Prestige",
    p7_desc: "Alliances modernes d'amandes, pistaches, chocolats fins et feuilles d'or comestibles.",
    p7_price: "Par plateau / assortiment",
    p8_title: "Plateau de Salés & Sablés Cocktails",
    p8_desc: "Bouchées apéritives raffinées aux fromages, herbes fines et mini pastillas croustillantes.",
    p8_price: "Par assortiment",
    ing_almond_pure: "Amandes pures",
    ing_zhar: "Fleur d'oranger",
    ing_honey_pure: "Miel pur 100%",
    ing_sesame: "Sésame & Amandes",
    ing_butter: "Beurre fin",
    ing_roasted_almond: "Amandes grillées",
    ing_whole_almond: "Amandes entières",
    ing_anise: "Anis & Sésame",
    ing_almond_flaked: "Amandes effilées",
    ing_cinnamon: "Cannelle fine",
    ing_choc_belgian: "Chocolat & Pistache",
    ing_gold_leaf: "Feuille d'or noble",
    ing_cheese: "Fromages affinés",
    ing_cocktail: "Formats cocktails variés",
    tray_badge: "Service Personnalisé",
    tray_title: "Composez Votre Plateau Sur-Mesure",
    tray_desc: "Sélectionnez la taille et vos délices préférés. Nous préparons votre plateau royal et transmettons votre commande sur WhatsApp !",
    tray_step1: "1. Choisissez la taille ou le type de plateau :",
    tray_size_1: "Plateau Dégustation",
    tray_size_2: "Plateau Cérémonie Royal",
    tray_size_3: "Grand Plateau Mariage",
    tray_size_4: "Coffret Cadeau Prestige",
    tray_step2: "2. Sélectionnez les variétés souhaitées :",
    tray_step3: "3. Informations complémentaires & Date :",
    lbl_name: "Nom et Prénom :",
    lbl_occasion: "Événement (optionnel) :",
    lbl_notes: "Remarques ou date de réception à Khénifra :",
    btn_submit_tray: "Envoyer ma Commande sur WhatsApp (0613730449)",
    tray_cta_note: "Votre conversation WhatsApp avec Pâtisserie Bargaz s'ouvrira immédiatement avec les détails.",
    about_badge: "Héritage & Authenticité",
    about_title: "Le Secret de Pâtisserie Bargaz",
    about_lead: "Au cœur de Khénifra, Avenue Al Massira Amalou Ighriben, PATISSERIE BARGAZ perpétue l'excellence de la haute pâtisserie marocaine.",
    pil_1_h: "Amandes Pures du Terroir",
    pil_1_p: "Nous sélectionnons exclusivement les meilleures amandes marocaines pour une saveur intense et authentique.",
    pil_2_h: "Fleur d'Oranger & Miel Pur",
    pil_2_p: "Des arômes floraux délicats et du miel de montagne qui subliment chaque bouchée.",
    pil_3_h: "Hygiène & Présentation Royale",
    pil_3_p: "Des standards rigoureux de propreté et des emballages raffinés dignes des plus belles réceptions.",
    btn_contact_us: "Contactez-nous sur WhatsApp",
    events_badge: "Traiteur & Mariages",
    events_title: "Sublimez Vos Plus Beaux Événements",
    events_desc: "Notre équipe met son savoir-faire à votre disposition pour vos mariages, fiançailles, baptêmes et réunions d'affaires à Khénifra et région.",
    ev_f1: "Pâtisseries de Mariage",
    ev_f2: "Baptêmes & Naissances",
    ev_f3: "Buffets de Thé & Cocktails",
    ev_f4: "Livraison & Dressage Soigné",
    btn_book_event: "Demander un Devis WhatsApp (0613730449)",
    contact_badge: "Visitez Notre Boutique",
    contact_title: "Localisation & Coordonnées",
    contact_subtitle: "Nous serons ravis de vous accueillir dans notre boutique à Khénifra ou de vous renseigner par WhatsApp",
    c_address_lbl: "Adresse :",
    c_address_val: "Avenue Al Massira Amalou Ighriben, Khénifra, Maroc",
    c_wa_lbl: "WhatsApp & Commandes :",
    c_phone_lbl: "Téléphone Direct :",
    c_hours_lbl: "Horaires :",
    c_hours_val: "Ouvert tous les jours de 08h00 à 22h00",
    btn_chat_wa: "Discussion WhatsApp Directe",
    btn_call_now: "Appeler Directement",
    modal_ing_title: "Ingrédients Principaux :",
    btn_order_this: "Commander ce délice sur WhatsApp",
    f_links_title: "Liens Rapides",
    f_contact_title: "Contact & Boutique",
    footer_bio: "Votre adresse de référence pour la pâtisserie marocaine traditionnelle et moderne à Khénifra. Goût authentique et raffinement garanti.",
    wa_tooltip: "Commande directe sur WhatsApp"
  }
};

let currentLanguage = 'ar';

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCategoryFilters();
  initTrayOptions();
  initLanguageToggle();
});

// Navbar Scroll Effect & Mobile Menu
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }
}

// Category Filter Functionality
function initCategoryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.pastry-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Tray Builder Radio Highlight
function initTrayOptions() {
  const optionCards = document.querySelectorAll('.tray-option-card');
  optionCards.forEach(card => {
    card.addEventListener('click', () => {
      optionCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}

// Custom Tray WhatsApp Order Generator
function sendCustomTrayOrder() {
  const traySize = document.querySelector('input[name="traySize"]:checked')?.value || "1 كغ";
  const checkedSweets = Array.from(document.querySelectorAll('input[name="sweets"]:checked')).map(cb => cb.value);
  const custName = document.getElementById('custName').value.trim();
  const custOccasion = document.getElementById('custOccasion').value;
  const custNotes = document.getElementById('custNotes').value.trim();

  let message = "";

  if (currentLanguage === 'fr') {
    message = `Bonjour Patisserie Bargaz,\n\nJe souhaite passer une commande personnalisée :\n`;
    message += `• Nom du client : ${custName || 'Non précisé'}\n`;
    message += `• Format du plateau : ${traySize}\n`;
    message += `• Événement : ${custOccasion}\n`;
    message += `• Délices sélectionnés :\n  - ${checkedSweets.join('\n  - ')}\n`;
    if (custNotes) {
      message += `• Remarques / Date : ${custNotes}\n`;
    }
    message += `\nMerci de me confirmer la disponibilité et le tarif.`;
  } else {
    message = `السلام عليكم ورحمة الله، باتيسري بركاز\n\nأرغب في تسجيل طلبية مخصصة لبلاطو حلويات مغربية :\n`;
    message += `• اسم الزبون : ${custName || 'زبون كريم'}\n`;
    message += `• حجم / نوع البلاطو : ${traySize}\n`;
    message += `• نوع المناسبة : ${custOccasion}\n`;
    message += `• التشكيلة المختارة :\n  - ${checkedSweets.join('\n  - ')}\n`;
    if (custNotes) {
      message += `• ملاحظات أو تاريخ الاستلام : ${custNotes}\n`;
    }
    message += `\nالمرجو تأكيد الطلبية والتكلفة مع الشكر والتقدير.`;
  }

  const encoded = encodeURIComponent(message);
  const waUrl = `https://wa.me/212613730449?text=${encoded}`;
  window.open(waUrl, '_blank');
}

// Product Details Modal
function openDetailsModal(id) {
  const item = PASTRY_DATA[id];
  if (!item) return;

  const modal = document.getElementById('productModal');
  const img = document.getElementById('modalImg');
  const cat = document.getElementById('modalCategory');
  const title = document.getElementById('modalTitle');
  const desc = document.getElementById('modalDesc');
  const list = document.getElementById('modalIngredientsList');
  const waBtn = document.getElementById('modalWaBtn');

  img.src = item.img;
  img.alt = currentLanguage === 'fr' ? item.title_fr : item.title_ar;
  cat.textContent = currentLanguage === 'fr' ? item.category_fr : item.category_ar;
  title.textContent = currentLanguage === 'fr' ? item.title_fr : item.title_ar;
  desc.textContent = currentLanguage === 'fr' ? item.desc_fr : item.desc_ar;

  list.innerHTML = '';
  const ingredients = currentLanguage === 'fr' ? item.ingredients_fr : item.ingredients_ar;
  ingredients.forEach(ing => {
    const li = document.createElement('li');
    li.textContent = ing;
    list.appendChild(li);
  });

  const itemName = currentLanguage === 'fr' ? item.title_fr : item.title_ar;
  const waMsg = encodeURIComponent(
    currentLanguage === 'fr' 
      ? `Bonjour Patisserie Bargaz, je souhaite commander (${itemName}).`
      : `السلام عليكم باتيسري بركاز، أرغب في طلب (${itemName}).`
  );
  waBtn.href = `https://wa.me/212613730449?text=${waMsg}`;

  modal.classList.add('active');
}

function closeDetailsModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
  const modal = document.getElementById('productModal');
  if (e.target === modal) {
    closeDetailsModal();
  }
});

// Language Switcher Logic
function initLanguageToggle() {
  const btn = document.getElementById('langToggleBtn');
  const label = document.getElementById('currentLangLabel');

  btn.addEventListener('click', () => {
    if (currentLanguage === 'ar') {
      setLanguage('fr');
      label.textContent = "العربية";
    } else {
      setLanguage('ar');
      label.textContent = "Français";
    }
  });
}

function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}
