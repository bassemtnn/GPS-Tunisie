export type Lang = 'ar' | 'fr';
export type ProductId = 'car' | 'moto';
export type PlanType = 'annual' | 'lifetime';

export interface ProductSpec {
  label: Record<Lang, string>;
  value: Record<Lang, string>;
}

export interface Product {
  id: ProductId;
  sku: string;
  name: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  category: Record<Lang, string>;
  price: number;
  image: string;
  heroImage: string;
  imageAlt: Record<Lang, string>;
  tag: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  specs: ProductSpec[];
}

export const IMAGES = {
  heroCar: '/src/assets/images/hero_car_gps_1796058577658.jpg',
  heroMoto: '/src/assets/images/hero_moto_gps_1796058578448.jpg',
  productCar: '/src/assets/images/product_gps_car_1796058577836.jpg',
  productMoto: '/src/assets/images/product_gps_moto_1796058582019.jpg',
  installApp: '/src/assets/images/install_technician_app_1796058580622.jpg',
} as const;

export const PRODUCTS: Record<ProductId, Product> = {
  car: {
    id: 'car',
    sku: 'TRK-CAR-4G',
    name: {
      ar: 'TrackCar Pro 4G للسيارات',
      fr: 'GPS Voiture TrackCar Pro 4G',
    },
    subtitle: {
      ar: 'تتبّع لحظي بدقة 5 أمتار مع إيقاف المحرك عن بُعد وبطارية احتياطية مدمجة',
      fr: 'Suivi temps réel précis à 5m avec coupure moteur à distance et batterie de secours',
    },
    category: {
      ar: 'للسيارات والمركبات النفعية · 9–90V',
      fr: 'Voitures, SUV & Utilitaires · 9–90V',
    },
    price: 290,
    image: IMAGES.productCar,
    heroImage: IMAGES.heroCar,
    imageAlt: {
      ar: 'جهاز تتبع GPS للسيارات TrackCar Pro 4G باللون الأسود المطفي مع كابل التوصيل المخفي',
      fr: 'Boîtier traceur GPS voiture TrackCar Pro 4G noir mat avec faisceau de câblage dissimulé',
    },
    tag: {
      ar: 'الأكثر طلباً · متوفر للتسليم الفوري',
      fr: 'Plus demandé · En stock Tunisie',
    },
    highlights: {
      ar: [
        'إيقاف وتشغيل المحرك عن بُعد بضغطة زر في حالة السرقة',
        'بطارية احتياطية مدمجة تُنبهك فوراً عند فصل بطارية السيارة',
        'سجل كامل للرحلات والسرعة والتوقفات لمدة 90 يوماً',
        'تركيب مخفي مجاني وشريحة + تطبيق iOS/Android السنة الأولى مجاناً',
      ],
      fr: [
        'Coupure et réactivation moteur à distance en cas de vol',
        'Batterie interne de secours avec alerte coupure d’alimentation',
        'Historique détaillé des trajets, vitesses et arrêts sur 90 jours',
        'Installation dissimulée incluse + 1ère année app iOS/Android offerte',
      ],
    },
    specs: [
      { label: { ar: 'الشبكة وتحديد الموقع', fr: 'Réseau & GNSS' }, value: { ar: '4G LTE + GPS / BeiDou / GLONASS', fr: '4G LTE + GPS / BeiDou / GLONASS' } },
      { label: { ar: 'دقة الموقع والتحديث', fr: 'Précision & Rafraîchissement' }, value: { ar: '5 أمتار · تحديث كل 5 ثوانٍ', fr: '5 mètres · Mise à jour chaque 5s' } },
      { label: { ar: 'الجهد الكهربائي', fr: 'Tension compatible' }, value: { ar: '9V – 90V (جميع السيارات والشاحنات)', fr: '9V – 90V (Voitures, 4x4, Camions)' } },
      { label: { ar: 'مقاومة الماء والغبار', fr: 'Étanchéité' }, value: { ar: 'IP65 مقاوم للحرارة والرطوبة', fr: 'IP65 résistant chaleur & humidité' } },
      { label: { ar: 'الضمان والتغطية', fr: 'Garantie & Couverture' }, value: { ar: 'ضمان سنتين · 24 ولاية تونسية', fr: 'Garantie 2 ans · 24 gouvernorats' } },
    ],
  },
  moto: {
    id: 'moto',
    sku: 'TRK-MOTO-IP67',
    name: {
      ar: 'TrackMoto IP67 للدراجات',
      fr: 'GPS Moto TrackMoto IP67',
    },
    subtitle: {
      ar: 'مقاوم للماء IP67 بحجم مصغّر مخفي، استهلاك فائق الانخفاض وتنبيه اهتزاز فوري',
      fr: 'Étanche IP67 ultra-compact, consommation ultra-basse et alarme vibration instantanée',
    },
    category: {
      ar: 'للدراجات النارية والسكوتر · IP67',
      fr: 'Motos, Scooters & Quads · IP67',
    },
    price: 260,
    image: IMAGES.productMoto,
    heroImage: IMAGES.heroMoto,
    imageAlt: {
      ar: 'جهاز تتبع GPS للدراجات النارية TrackMoto IP67 مقاوم للماء مع كابل محكم الإغلاق',
      fr: 'Boîtier traceur GPS moto étanche IP67 TrackMoto avec connecteur scellé',
    },
    tag: {
      ar: 'مقاوم للماء IP67 · يحافظ على البطارية',
      fr: 'Étanche IP67 · Protection batterie',
    },
    highlights: {
      ar: [
        'حماية IP67 كاملة ضد المطر والغسيل بالضغط العالي والغبار',
        'مستشعر اهتزاز وإمالة فوري ينبهك عند لمس أو جر الدراجة',
        'وضع السكون الذكي يحمي بطارية الدراجة من النفاد نهائياً',
        'إيقاف المحرك عن بُعد وتتبع حي عبر تطبيق iOS/Android',
      ],
      fr: [
        'Boîtier scellé IP67 résistant à la pluie et au lavage haute pression',
        'Capteur de vibration et d’inclinaison avec alerte anti-soulèvement',
        'Mode veille intelligent protégeant la batterie moto contre la décharge',
        'Coupure moteur à distance et suivi en direct sur iOS & Android',
      ],
    },
    specs: [
      { label: { ar: 'الشبكة وتحديد الموقع', fr: 'Réseau & GNSS' }, value: { ar: '4G / GSM + GPS / GLONASS', fr: '4G / GSM + GPS / GLONASS' } },
      { label: { ar: 'مقاومة الماء', fr: 'Certification étanchéité' }, value: { ar: 'IP67 محكم الإغلاق بالكامل', fr: 'IP67 totalement hermétique' } },
      { label: { ar: 'حماية البطارية', fr: 'Gestion batterie' }, value: { ar: 'استهلاك < 2mA في وضع السكون', fr: 'Veille intelligente < 2mA' } },
      { label: { ar: 'الأبعاد والتركيب', fr: 'Dimensions & Montage' }, value: { ar: '72 × 32 × 13 مم · تركيب مخفي', fr: '72 × 32 × 13 mm · Pose invisible' } },
      { label: { ar: 'الضمان والتغطية', fr: 'Garantie & Couverture' }, value: { ar: 'ضمان سنتين · 24 ولاية تونسية', fr: 'Garantie 2 ans · 24 gouvernorats' } },
    ],
  },
};

export const GOVERNORATES: Array<{ id: string; ar: string; fr: string }> = [
  { id: 'tunis', ar: 'تونس', fr: 'Tunis' },
  { id: 'ariana', ar: 'أريانة', fr: 'Ariana' },
  { id: 'ben-arous', ar: 'بن عروس', fr: 'Ben Arous' },
  { id: 'manouba', ar: 'منوبة', fr: 'La Manouba' },
  { id: 'sousse', ar: 'سوسة', fr: 'Sousse' },
  { id: 'sfax', ar: 'صفاقس', fr: 'Sfax' },
  { id: 'nabeul', ar: 'نابل', fr: 'Nabeul' },
  { id: 'bizerte', ar: 'بنزرت', fr: 'Bizerte' },
  { id: 'monastir', ar: 'المنستير', fr: 'Monastir' },
  { id: 'mahdia', ar: 'المهدية', fr: 'Mahdia' },
  { id: 'kairouan', ar: 'القيروان', fr: 'Kairouan' },
  { id: 'gabes', ar: 'قابس', fr: 'Gabès' },
  { id: 'medenine', ar: 'مدنين', fr: 'Médenine' },
  { id: 'beja', ar: 'باجة', fr: 'Béja' },
  { id: 'jendouba', ar: 'جندوبة', fr: 'Jendouba' },
  { id: 'kef', ar: 'الكاف', fr: 'Le Kef' },
  { id: 'siliana', ar: 'سليانة', fr: 'Siliana' },
  { id: 'zaghouan', ar: 'زغوان', fr: 'Zaghouan' },
  { id: 'kasserine', ar: 'القصرين', fr: 'Kasserine' },
  { id: 'sidi-bouzid', ar: 'سيدي بوزيد', fr: 'Sidi Bouzid' },
  { id: 'gafsa', ar: 'قفصة', fr: 'Gafsa' },
  { id: 'tozeur', ar: 'توزر', fr: 'Tozeur' },
  { id: 'kebili', ar: 'قبلي', fr: 'Kébili' },
  { id: 'tataouine', ar: 'تطاوين', fr: 'Tataouine' },
];

export const TESTIMONIALS: Array<{
  name: Record<Lang, string>;
  role: Record<Lang, string>;
  city: Record<Lang, string>;
  quote: Record<Lang, string>;
  metric: Record<Lang, string>;
}> = [
  {
    name: { ar: 'مهدي بن علي', fr: 'Mehdi Ben Ali' },
    role: { ar: 'مالك Golf 8 · استخدام شخصي', fr: 'Propriétaire Golf 8 · Particulier' },
    city: { ar: 'البحيرة 2، تونس', fr: 'Les Berges du Lac 2, Tunis' },
    quote: {
      ar: 'التقني ركّب الجهاز في أقل من 25 دقيقة بدون قطع أي سلك ظاهر. التطبيق سريع جداً وجربت إيقاف المحرك عن بُعد أمامه واشتغل في ثوانٍ.',
      fr: 'Le technicien a posé le boîtier en 25 minutes sans aucun fil visible. L’application est fluide et le test de coupure moteur a répondu en 3 secondes.',
    },
    metric: { ar: 'تركيب مخفي في 25 دقيقة', fr: 'Pose invisible en 25 min' },
  },
  {
    name: { ar: 'سامي الطرابلسي', fr: 'Sami Trabelsi' },
    role: { ar: 'صاحب Yamaha TMAX 560', fr: 'Propriétaire Yamaha TMAX 560' },
    city: { ar: 'حمام سوسة، سوسة', fr: 'Hammam Sousse, Sousse' },
    quote: {
      ar: 'كنت أخاف على الدراجة بالليل وعلى البطارية من النفاد. جهاز TrackMoto بـ 260 دينار أعطاني تنبيهاً فورياً لما حاول شخص تحريكها أمام المقهى.',
      fr: 'Je craignais pour ma moto la nuit et pour la décharge batterie. Le TrackMoto à 260 DT m’a alerté instantanément dès qu’on a déplacé la béquille.',
    },
    metric: { ar: 'تنبيه اهتزاز خلال ثانيتين', fr: 'Alerte mouvement en 2s' },
  },
  {
    name: { ar: 'يوسف الغربي', fr: 'Youssef Gharbi' },
    role: { ar: 'مسير أسطول 6 سيارات كراء', fr: 'Gérant agence de location (6 véhicules)' },
    city: { ar: 'طريق قرمدة، صفاقس', fr: 'Route Gremda, Sfax' },
    quote: {
      ar: 'جهّزنا كل سيارات الوكالة بأجهزة TrackCar Pro. نراقب السرعة والمناطق الجغرافية وسجل الكيلومترات يومياً بدون أي تأخير.',
      fr: 'Toute notre flotte est équipée en TrackCar Pro. Nous suivons la vitesse, les zones autorisées et le kilométrage quotidien sans latence.',
    },
    metric: { ar: 'خفض حوادث السرعة 40%', fr: '-40% d’excès de vitesse' },
  },
];

export const FAQS: Array<{
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}> = [
  {
    q: {
      ar: 'هل يوجد اشتراك شهري أو مصاريف مخفية بعد الشراء؟',
      fr: 'Y a-t-il un abonnement mensuel ou des frais cachés ?',
    },
    a: {
      ar: 'لا توجد أي مصاريف مخفية. سعر الجهاز (290 د.ت للسيارة أو 260 د.ت للدراجة) يشمل السنة الأولى مجاناً بالكامل لمنصة التتبع والتطبيق. بعد السنة الأولى التجديد رمزي بـ 60 د.ت سنوياً فقط، أو يمكنك اختيار باقة "مدى الحياة" (+120 د.ت مرة واحدة) بدون أي اشتراك سنوي لاحقاً.',
      fr: 'Aucun frais caché. Le prix (290 DT voiture ou 260 DT moto) inclut la 1ère année complète de plateforme et application mobile. Ensuite, le renouvellement est de 60 DT/an seulement, ou vous pouvez opter pour l’accès à vie (+120 DT en une seule fois).',
    },
  },
  {
    q: {
      ar: 'هل يؤثر جهاز GPS الدراجة على بطارية الموتو عند التوقف الطويل؟',
      fr: 'Le GPS moto risque-t-il de décharger la batterie à l’arrêt ?',
    },
    a: {
      ar: 'لا إطلاقاً. جهاز TrackMoto IP67 يدخل تلقائياً في وضع السكون الذكي (أقل من 2 ميلي أمبير) بمجرد إطفاء الدراجة لعدة دقائق، ويستيقظ فوراً عند استشعار أي اهتزاز أو تشغيل.',
      fr: 'Non. Le TrackMoto IP67 passe automatiquement en mode veille profonde (< 2 mA) dès que la moto est stationnée, et se réveille instantanément au moindre choc ou contact.',
    },
  },
  {
    q: {
      ar: 'هل إيقاف المحرك عن بُعد آمن إذا كانت السيارة تسير بسرعة عالية؟',
      fr: 'La coupure moteur à distance est-elle sûre si le véhicule roule vite ?',
    },
    a: {
      ar: 'نعم، نظام الأمان الذكي يمنع توقف المحرك المفاجئ أثناء السرعة العالية؛ حيث ينتظر انخفاض السرعة إلى أقل من 20 كم/س أو توقف المركبة عند مفترق ثم يقطع الوقود/التشغيل بأمان ويمنع إعادة التشغيل.',
      fr: 'Oui. Le relais intelligent n’exécute la coupure qu’en dessous de 20 km/h ou au premier arrêt, empêchant tout blocage dangereux sur autoroute tout en bloquant le redémarrage.',
    },
  },
  {
    q: {
      ar: 'كيف يتم التركيب والدفع في مختلف ولايات تونس؟',
      fr: 'Comment se déroulent l’installation et le paiement dans les 24 gouvernorats ?',
    },
    a: {
      ar: 'الدفع يتم عند الاستلام وبعد التركيب والتجربة أمامك على هاتفك. نوفر فنيين معتمدين للتركيب المخفي في تونس الكبرى وسوسة وصفاقس ونابل وبنزرت، وتوصيلاً سريعاً خلال 24-48 ساعة لبقية الولايات مع مخطط تركيب ودعم تقني مباشر.',
      fr: 'Le paiement s’effectue à la livraison après installation et test sur votre smartphone. Nos techniciens interviennent à domicile sur le Grand Tunis, Sousse, Sfax, Nabeul et Bizerte, avec livraison express 24–48h partout en Tunisie.',
    },
  },
];

export const COPY = {
  nav: {
    products: { ar: 'الأجهزة والأسعار', fr: 'Produits' },
    demo: { ar: 'التجربة المباشرة', fr: 'Démo Live' },
    comparison: { ar: 'المقارنة', fr: 'Comparateur' },
    faq: { ar: 'الأسئلة الشائعة', fr: 'FAQ' },
    cartBtn: { ar: 'سلة الطلب', fr: 'Commander' },
  },
  hero: {
    eyebrow: {
      ar: 'تونس · 24 ولاية · الدفع عند الاستلام',
      fr: 'Tunisie · 24 Gouvernorats · Paiement à la livraison',
    },
    headline: {
      ar: 'تحكّم في سيارتك ودراجتك لحظة بلحظة من هاتفك',
      fr: 'Protégez votre voiture et votre moto en temps réel',
    },
    subhead: {
      ar: 'أجهزة GPS احترافية بتتبّع حي كل 5 ثوانٍ، إيقاف المحرك عن بُعد، وتنبيهات فورية ضد السرقة — بـ 290 د.ت للسيارات و260 د.ت للدراجات مع ضمان سنتين.',
      fr: 'Traceurs GPS 4G avec localisation toutes les 5 secondes, coupure moteur à distance et alertes vol instantanées — 290 DT voiture et 260 DT moto, garantie 2 ans.',
    },
    primaryCta: { ar: 'اختر جهازك الآن', fr: 'Choisir mon traceur' },
    secondaryCta: { ar: 'جرّب الخريطة التفاعلية', fr: 'Tester la démo live' },
    carTab: { ar: 'للسيارات · 290 د.ت', fr: 'Voiture · 290 DT' },
    motoTab: { ar: 'للدراجات · 260 د.ت', fr: 'Moto · 260 DT' },
    quickOrder: { ar: 'طلب فوري', fr: 'Commander' },
    metrics: [
      { value: { ar: '290 د.ت', fr: '290 DT' }, label: { ar: 'جهاز GPS للسيارات شامل التركيب', fr: 'Traceur GPS Voiture Pro 4G' } },
      { value: { ar: '260 د.ت', fr: '260 DT' }, label: { ar: 'جهاز GPS للدراجات مقاوم للماء IP67', fr: 'Traceur GPS Moto IP67' } },
      { value: { ar: '5 أمتار', fr: '5 m' }, label: { ar: 'دقة التموضع عبر الأقمار الصناعية', fr: 'Précision satellite GPS + GLONASS' } },
      { value: { ar: '24/7', fr: '24/7' }, label: { ar: 'تنبيهات سرقة واهتزاز فورية في 24 ولاية', fr: 'Alertes vol & suivi sur 24 gouvernorats' } },
    ],
  },
  products: {
    kicker: { ar: 'التشكيلة الاحترافية · تسليم وتركيب في تونس', fr: 'Gamme certifiée · Livraison & pose Tunisie' },
    title: { ar: 'اختر الحماية المناسبة لمركبتك', fr: 'Deux boîtiers conçus pour les routes tunisiennes' },
    subtitle: {
      ar: 'أسعار شفافة بدون مفاجآت، السنة الأولى للتطبيق مجانية، والدفع عند الاستلام بعد التجربة.',
      fr: 'Tarifs transparents TTC, première année de plateforme offerte et paiement à la livraison.',
    },
    planLabel: { ar: 'خطة منصة التتبع', fr: 'Formule plateforme' },
    planAnnual: { ar: 'السنة الأولى مجانية (0 د.ت)', fr: '1ère année offerte (0 DT)' },
    planLifetime: { ar: 'مدى الحياة بدون اشتراك (+120 د.ت)', fr: 'Accès à vie sans abo (+120 DT)' },
    addToCart: { ar: 'أضف إلى السلة', fr: 'Ajouter au panier' },
    viewSpecs: { ar: 'المواصفات التقنية', fr: 'Fiche technique' },
    hideSpecs: { ar: 'إخفاء المواصفات', fr: 'Masquer la fiche' },
    duoTitle: { ar: 'باقة الثنائي: سيارة + دراجة نارية', fr: 'Pack Duo : Voiture + Moto' },
    duoDesc: {
      ar: 'اطلب جهاز السيارة (290 د.ت) وجهاز الدراجة (260 د.ت) معاً واستفد تلقائياً من تخفيض 30 دينار مع حساب واحد لمتابعة المركبتين.',
      fr: 'Combinez TrackCar Pro (290 DT) et TrackMoto IP67 (260 DT) et économisez 30 DT automatiquement sur un seul compte mobile.',
    },
    duoCta: { ar: 'أضف باقة الثنائي — 520 د.ت', fr: 'Ajouter le Pack Duo — 520 DT' },
  },
  demo: {
    kicker: { ar: 'محاكاة حية للتطبيق في تونس الكبرى', fr: 'Simulateur interactif · Grand Tunis' },
    title: { ar: 'جرّب التتبّع المباشر وإيقاف المحرك عن بُعد الآن', fr: 'Testez le suivi en direct et la coupure moteur' },
    subtitle: {
      ar: 'اختبر بنفسك كيف تراقب مركبتك على الخريطة، تفعّل السياج الجغرافي، وتوقف المحرك فوراً في حالة الطوارئ.',
      fr: 'Manipulez le tableau de bord en direct : changez de véhicule, activez le géofencing et coupez le moteur à distance.',
    },
    carMode: { ar: 'سيارة · Golf 8 (290 د.ت)', fr: 'Voiture · Golf 8 (290 DT)' },
    motoMode: { ar: 'دراجة · TMAX 560 (260 د.ت)', fr: 'Moto · TMAX 560 (260 DT)' },
    play: { ar: 'تشغيل المسار', fr: 'Lancer' },
    pause: { ar: 'إيقاف مؤقت', fr: 'Pause' },
    geofenceOn: { ar: 'السياج الجغرافي: مفعّل', fr: 'Géofence : Actif' },
    geofenceOff: { ar: 'تفعيل السياج الجغرافي', fr: 'Activer Géofence' },
    theftSim: { ar: 'محاكاة تنبيه سرقة', fr: 'Simuler alerte vol' },
    cutEngine: { ar: 'إيقاف المحرك عن بُعد', fr: 'Couper le moteur' },
    restoreEngine: { ar: 'إعادة تشغيل المحرك', fr: 'Rétablir le moteur' },
    replayLabel: { ar: 'إعادة عرض مسار آخر 90 يوماً', fr: 'Replay trajet (historique 90j)' },
    speed: { ar: 'السرعة', fr: 'Vitesse' },
    battery: { ar: 'البطارية', fr: 'Batterie' },
    ignition: { ar: 'المحرك', fr: 'Moteur' },
    ignitionOn: { ar: 'شغّال', fr: 'Actif' },
    ignitionCut: { ar: 'متوقف ومقفل', fr: 'Coupé & Verrouillé' },
    satellites: { ar: 'الأقمار', fr: 'Satellites' },
    alertsTitle: { ar: 'سجل التنبيهات الفورية', fr: 'Journal des alertes instantanées' },
  },
  comparison: {
    kicker: { ar: 'مقارنة تقنية دقيقة', fr: 'Comparatif technique' },
    title: { ar: 'الفرق بين جهاز السيارة وجهاز الدراجة', fr: 'TrackCar Pro vs TrackMoto IP67' },
    featureCol: { ar: 'الخاصية', fr: 'Caractéristique' },
    carCol: { ar: 'GPS السيارة · 290 د.ت', fr: 'GPS Voiture · 290 DT' },
    motoCol: { ar: 'GPS الدراجة · 260 د.ت', fr: 'GPS Moto · 260 DT' },
    rows: [
      { f: { ar: 'السعر الشامل (TTC)', fr: 'Prix TTC' }, c: { ar: '290 د.ت', fr: '290 DT' }, m: { ar: '260 د.ت', fr: '260 DT' } },
      { f: { ar: 'تتبع مباشر كل 5 ثوانٍ', fr: 'Suivi temps réel (5s)' }, c: { ar: 'نعم · 4G + GPS', fr: 'Oui · 4G + GPS' }, m: { ar: 'نعم · 4G + GPS', fr: 'Oui · 4G + GPS' } },
      { f: { ar: 'إيقاف المحرك عن بُعد', fr: 'Coupure moteur à distance' }, c: { ar: 'مدمج (ريلي أمان)', fr: 'Inclus (Relais sécurité)' }, m: { ar: 'مدمج (ريلي مصغّر)', fr: 'Inclus (Micro-relais)' } },
      { f: { ar: 'مقاومة الماء والغبار', fr: 'Étanchéité' }, c: { ar: 'IP65 داخلي مخفي', fr: 'IP65 intérieur caché' }, m: { ar: 'IP67 ضد المطر والغسيل', fr: 'IP67 pluie & lavage' } },
      { f: { ar: 'حماية بطارية المركبة', fr: 'Protection batterie' }, c: { ar: 'بطارية احتياطية + تنبيه فصل', fr: 'Batterie secours + alerte' }, m: { ar: 'سكون ذكي < 2mA', fr: 'Veille intelligente < 2mA' } },
      { f: { ar: 'تنبيه الاهتزاز والإمالة', fr: 'Alerte choc & inclinaison' }, c: { ar: 'نعم · حساس صدمات', fr: 'Oui · Capteur choc' }, m: { ar: 'نعم · عالي الحساسية', fr: 'Oui · Haute sensibilité' } },
      { f: { ar: 'الضمان والتطبيق', fr: 'Garantie & Application' }, c: { ar: 'سنتان · السنة الأولى مجاناً', fr: '2 ans · 1ère année offerte' }, m: { ar: 'سنتان · السنة الأولى مجاناً', fr: '2 ans · 1ère année offerte' } },
    ],
    processKicker: { ar: 'كيف يعمل الطلب في تونس', fr: 'Commande & Installation en 3 étapes' },
    processTitle: { ar: 'من الطلب إلى الحماية الكاملة في أقل من 24 ساعة', fr: 'Installé et opérationnel en moins de 24h' },
    steps: [
      {
        num: '01.',
        title: { ar: 'اطلب بدون دفع مسبق', fr: 'Commandez sans acompte' },
        desc: {
          ar: 'اختر جهاز السيارة أو الدراجة، أدخل رقم هاتفك وولايتك، وسيتصل بك فريقنا خلال ساعة لتأكيد الموعد.',
          fr: 'Sélectionnez votre boîtier et indiquez votre gouvernorat. Notre équipe confirme votre créneau sous 1 heure.',
        },
      },
      {
        num: '02.',
        title: { ar: 'تركيب مخفي خلال 30 دقيقة', fr: 'Pose dissimulée en 30 minutes' },
        desc: {
          ar: 'فنيونا يركّبون الجهاز في مكان غير مرئي تماماً دون المساس بضمان السيارة أو إتلاف الأسلاك الأصلية.',
          fr: 'Nos techniciens installent le traceur de façon totalement invisible, sans couper le faisceau d’origine.',
        },
      },
      {
        num: '03.',
        title: { ar: 'جرّب التطبيق ثم ادفع', fr: 'Testez sur votre mobile, puis payez' },
        desc: {
          ar: 'نفعّل حسابك على iOS أو Android، تجرّب التتبّع المباشر وإيقاف المحرك أمامنا، ثم تدفع عند الاستلام.',
          fr: 'Nous configurons l’app iOS/Android, vous vérifiez la position et la coupure moteur, puis vous réglez à la livraison.',
        },
      },
    ],
    testimonialsTitle: { ar: 'تجارب حرفائنا في تونس', fr: 'Retours clients en Tunisie' },
    faqTitle: { ar: 'الأسئلة الشائعة', fr: 'Questions fréquentes' },
  },
  checkout: {
    title: { ar: 'سلة الطلب والدفع عند الاستلام', fr: 'Votre panier & Paiement à la livraison' },
    empty: { ar: 'سلة الطلب فارغة حالياً. أضف جهاز سيارة أو دراجة للبدء.', fr: 'Votre panier est vide. Ajoutez un traceur voiture ou moto.' },
    browseProducts: { ar: 'تصفح الأجهزة', fr: 'Voir les traceurs' },
    subtotal: { ar: 'مجموع الأجهزة', fr: 'Sous-total appareils' },
    lifetimeAddon: { ar: 'خيار بدون اشتراك مدى الحياة', fr: 'Option accès à vie' },
    duoDiscount: { ar: 'تخفيض باقة الثنائي (سيارة + دراجة)', fr: 'Remise Pack Duo (Voiture + Moto)' },
    delivery: { ar: 'التوصيل والتركيب في 24 ولاية', fr: 'Livraison 24 gouvernorats' },
    free: { ar: 'مجاني', fr: 'Offert' },
    total: { ar: 'المجموع عند الاستلام', fr: 'Total à la livraison' },
    formTitle: { ar: 'معلومات التوصيل والتركيب', fr: 'Coordonnées de livraison' },
    nameLabel: { ar: 'الاسم الكامل', fr: 'Nom complet' },
    namePlaceholder: { ar: 'مثال: أحمد بن سالم', fr: 'Ex : Ahmed Ben Salem' },
    phoneLabel: { ar: 'رقم الهاتف التونسي (+216)', fr: 'Téléphone tunisien (+216)' },
    phonePlaceholder: { ar: 'مثال: 55 123 456', fr: 'Ex : 55 123 456' },
    govLabel: { ar: 'الولاية', fr: 'Gouvernorat' },
    addressLabel: { ar: 'المعتمدية / العنوان', fr: 'Délégation / Adresse' },
    addressPlaceholder: { ar: 'مثال: المرسى، شارع الحبيب بورقيبة', fr: 'Ex : La Marsa, Av. Habib Bourguiba' },
    installLabel: { ar: 'طريقة الاستلام', fr: 'Mode de réception' },
    installTech: { ar: 'تركيب بواسطة تقني عند الموعد', fr: 'Installation par technicien' },
    installDelivery: { ar: 'توصيل فقط + دليل تركيب فيديو', fr: 'Livraison seule + guide vidéo' },
    submitOrder: { ar: 'تأكيد الطلب — الدفع عند الاستلام', fr: 'Confirmer — Paiement à la livraison' },
    confirmedTitle: { ar: 'تم تأكيد طلبك بنجاح', fr: 'Commande confirmée avec succès' },
    confirmedSub: {
      ar: 'سيتواصل معك فريق TrackTN قريباً على رقم هاتفك لتأكيد موعد التوصيل والتركيب.',
      fr: 'L’équipe TrackTN vous appellera sous peu pour confirmer votre rendez-vous de livraison et pose.',
    },
    recentOrders: { ar: 'طلباتك السابقة', fr: 'Vos commandes récentes' },
    newOrder: { ar: 'مواصلة التصفح', fr: 'Continuer la visite' },
  },
  footer: {
    tagline: {
      ar: 'حلول التتبع والحماية ضد السرقة للسيارات والدراجات النارية في كافة ولايات الجمهورية التونسية.',
      fr: 'Solutions GPS anti-vol et télématique pour voitures et motos sur les 24 gouvernorats de Tunisie.',
    },
    serviceHours: { ar: 'تونس · سوسة · صفاقس · خدمة 7/7', fr: 'Tunis · Sousse · Sfax · Support 7j/7' },
    copyright: { ar: '© 2026 TrackTN. جميع الحقوق محفوظة.', fr: '© 2026 TrackTN. Tous droits réservés.' },
  },
};
