const translations = {
  en: {
    brandTag: 'Beverage since 1878',
    themeLabel: 'Dark',
    heroEyebrow: 'Algeria’s iconic soft drink',
    heroTitle: 'A refreshing taste of Algerian heritage',
    heroText:
      'Discover the timeless flavor of Hamoud Boualem — a beloved beverage born in Algeria and cherished across generations.',
    discoverBtn: 'Discover the story',
    productsBtn: 'Explore flavors',
    stat1: 'Founded in Algeria',
    stat2: 'Local heritage',
    stat3: 'Languages supported',
    noteFresh: 'Fresh, sparkling, authentic',
    noteTaste: 'The taste of Algerian gatherings',
    storyTag: 'Our story',
    storyTitle: 'A heritage brand that brings people together',
    storyText:
      'Hamoud Boualem has become more than a drink — it is a symbol of Algerian hospitality, celebration, and nostalgia.',
    whyTag: 'Why people love it',
    feature1: 'Classic citrus flavor with a crisp finish',
    feature2: 'A familiar bottle seen at family tables and special occasions',
    feature3: 'A proud part of Algerian culture and identity',
    productsTag: 'Product highlights',
    productsTitle: 'Classic refreshment for every moment',
    product1Title: 'Original',
    product1Text: 'The legendary lemon-lime taste loved for generations.',
    product2Title: 'Perfect pairing',
    product2Text: 'A refreshing companion for family meals, holidays, and sunny afternoons.',
    product3Title: 'Shared pride',
    product3Text: 'A beverage that celebrates Algerian craftsmanship and tradition.',
    ctaTag: 'Experience the difference',
    ctaTitle: 'Switch language, switch mood, keep the taste authentic.',
    backTopBtn: 'Back to top',
  },
  fr: {
    brandTag: 'Boisson depuis 1878',
    themeLabel: 'Sombre',
    heroEyebrow: 'La boisson gazeuse emblématique de l’Algérie',
    heroTitle: 'Un goût rafraîchissant du patrimoine algérien',
    heroText:
      'Découvrez la saveur intemporelle de Hamoud Boualem — une boisson adorée née en Algérie et transmise de génération en génération.',
    discoverBtn: 'Découvrir l’histoire',
    productsBtn: 'Explorer les saveurs',
    stat1: 'Fondée en Algérie',
    stat2: 'Patrimoine local',
    stat3: 'Langues prises en charge',
    noteFresh: 'Frais, pétillant, authentique',
    noteTaste: 'Le goût des moments partagés en Algérie',
    storyTag: 'Notre histoire',
    storyTitle: 'Une marque patrimoniale qui rassemble',
    storyText:
      'Hamoud Boualem est devenu plus qu’une boisson — c’est un symbole de l’hospitalité, de la célébration et de la nostalgie algériennes.',
    whyTag: 'Pourquoi on l’aime',
    feature1: 'Saveur agrumes classique avec une finale nette',
    feature2: 'Une bouteille familière sur les tables familiales et lors des grandes occasions',
    feature3: 'Une fierté de la culture et de l’identité algériennes',
    productsTag: 'Points forts du produit',
    productsTitle: 'Une fraîcheur classique pour chaque instant',
    product1Title: 'Original',
    product1Text: 'Le célèbre goût citron-lime apprécié depuis des générations.',
    product2Title: 'Accord parfait',
    product2Text: 'Un compagnon rafraîchissant pour les repas, les fêtes et les après-midis ensoleillés.',
    product3Title: 'Fierté partagée',
    product3Text: 'Une boisson qui célèbre le savoir-faire et la tradition algériens.',
    ctaTag: 'Vivez la différence',
    ctaTitle: 'Changez de langue, changez d’ambiance, gardez le goût authentique.',
    backTopBtn: 'Retour en haut',
  },
  ar: {
    brandTag: 'مشروب منذ 1878',
    themeLabel: 'داكن',
    heroEyebrow: 'المشروب الغازي الأيقوني في الجزائر',
    heroTitle: 'طعم منعش من التراث الجزائري الأصيل',
    heroText:
      'اكتشف النكهة الخالدة لمشروب حمود بوعلام — مشروب محبوب وُلد في الجزائر ورافق الأجيال عبر الزمن.',
    discoverBtn: 'اكتشف القصة',
    productsBtn: 'استعرض النكهات',
    stat1: 'تأسس في الجزائر',
    stat2: 'تراث محلي',
    stat3: 'لغات مدعومة',
    noteFresh: 'منعش، فوار، أصيل',
    noteTaste: 'طعم اللقاءات الجزائرية',
    storyTag: 'قصتنا',
    storyTitle: 'علامة تراثية تجمع الناس',
    storyText:
      'أصبح حمود بوعلام أكثر من مجرد مشروب — إنه رمز للضيافة والاحتفال والحنين في الجزائر.',
    whyTag: 'لماذا يحبّه الناس',
    feature1: 'نكهة حمضيات كلاسيكية بلمسة منعشة',
    feature2: 'زجاجة مألوفة على الموائد العائلية وفي المناسبات الخاصة',
    feature3: 'جزء فخور من الثقافة والهوية الجزائرية',
    productsTag: 'أبرز المزايا',
    productsTitle: 'انتعاش كلاسيكي لكل لحظة',
    product1Title: 'الأصلية',
    product1Text: 'الطعم الشهير بالليمون واللايم الذي أحبه الناس لأجيال.',
    product2Title: 'رفيق مثالي',
    product2Text: 'مشروب منعش يرافق الوجبات العائلية والعطل والأمسيات المشمسة.',
    product3Title: 'فخر مشترك',
    product3Text: 'مشروب يحتفي بالحرفة والتقاليد الجزائرية.',
    ctaTag: 'اختبر الفرق',
    ctaTitle: 'بدّل اللغة، وبدّل المزاج، مع الحفاظ على الطعم الأصيل.',
    backTopBtn: 'العودة للأعلى',
  },
};

const html = document.documentElement;
const body = document.body;
const langButtons = document.querySelectorAll('.lang-btn');
const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const themeIcon = document.querySelector('.theme-icon');
const textNodes = document.querySelectorAll('[data-i18n]');

function applyLanguage(lang) {
  const dict = translations[lang];
  body.dataset.lang = lang;
  html.lang = lang === 'ar' ? 'ar' : lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  textNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  langButtons.forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  localStorage.setItem('hb-lang', lang);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? translations[body.dataset.lang || 'en'].themeLabel : 'Light';
  localStorage.setItem('hb-theme', theme);
}

const savedLang = localStorage.getItem('hb-lang') || 'en';
const savedTheme = localStorage.getItem('hb-theme') || 'light';
applyLanguage(savedLang);
applyTheme(savedTheme);

document.querySelectorAll('.lang-btn').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});