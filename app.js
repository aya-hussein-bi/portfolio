// Role typing rotator
const roles = [
  'Power BI Developer',
  'SQL & DAX Data Analyst',
  'QA & Operations BI Specialist',
  'Multilingual Analyst (EN • ES • AR • TR)'
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedRole');

function tickRole() {
  const word = roles[roleIdx];
  typedEl.textContent = deleting ? word.slice(0, charIdx--) : word.slice(0, charIdx++);
  if (!deleting && charIdx > word.length) {
    deleting = true;
    setTimeout(tickRole, 1500);
    return;
  }
  if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
  }
  setTimeout(tickRole, deleting ? 35 : 65);
}
tickRole();

// Hero showcase carousel
const slides = [
  { img: 'assets/proj_01_voxserve.png', title: 'VoxServe Global CX — BPO Analytics', shortTitle: 'VoxServe Global CX', stat: '600 Calls • 240 QA Audits • 84% QA Pass' },
  { img: 'assets/proj_02_banking.png', title: 'Banking Analytics Dashboard', shortTitle: 'Banking Analytics', stat: 'Customer Churn • Retention • Segmentation' },
  { img: 'assets/proj_09_supply_chain.png', title: 'Supply Chain Management Dashboard', shortTitle: 'Supply Chain Management', stat: 'Procurement • Inventory • Supplier KPIs' },
  { img: 'assets/proj_03_financial.png', title: 'Financial Analytics Dashboard', shortTitle: 'Financial Data Analytics', stat: 'Revenue Trends • Profitability • KPI Tracking' }
];
let slideIdx = 0;
const showcaseImg = document.getElementById('showcaseImg');
const showcaseTitle = document.getElementById('showcaseTitle');
const floatTitle = document.getElementById('floatTitle');
const floatStat = document.getElementById('floatStat');
const slideDots = document.querySelectorAll('.sdot');

function showSlide(i) {
  slideIdx = i;
  if (showcaseImg) showcaseImg.src = slides[i].img;
  showcaseTitle.textContent = slides[i].title;
  if (floatTitle) floatTitle.textContent = slides[i].shortTitle;
  floatStat.textContent = slides[i].stat;
  slideDots.forEach((d, idx) => d.classList.toggle('active', idx === i));
}
slideDots.forEach(d => d.addEventListener('click', () => showSlide(Number(d.dataset.slide))));
setInterval(() => showSlide((slideIdx + 1) % slides.length), 4500);

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// Bilingual EN / AR toggle
const i18n = {
  en: {
    brand: 'PORTFOLIO', openToWork: 'Open to Work & Freelance', heroEyebrow: 'DATA & BI REPORTING ANALYST',
    heroName: 'Aya Hussein', heroSub: 'I turn customer operations, QA audits, and raw metrics into executive dashboards leaders can act on.',
    btnLinkedIn: 'LinkedIn', btnCV: 'Download CV', btnEmail: 'Email', btnMostaql: 'Mostaql',
    featuredLabel: 'FEATURED PROJECT', navAbout: 'About', navSkills: 'Skills', navProjects: 'Projects', navContact: 'Contact',
    aboutEyebrow: 'ABOUT', aboutTitle: 'Turning Operations & QA Data Into Decisions',
    aboutP1: 'I am a Data & BI Reporting Analyst with 5+ years of hands-on experience across customer operations, recruitment reporting, and bilingual Quality Assurance (QA) at Xceed and iSON Xperiences.',
    aboutP2: 'Instead of just reporting numbers, I diagnose root causes—building Weekly & Monthly Business Reviews (WBR/MBR), Star Schema models in Power BI, DAX measures, and SQL queries that reveal why SLAs drop and where coaching delivers immediate ROI.',
    aboutP3: 'Fluent in English, Spanish, Arabic, and Turkish, I bridge technical BI engineering and executive stakeholder communication for remote and global teams.',
    kpi1: 'Years in Operations, QA & KPI Reporting', kpi2: 'Languages (EN • ES • AR • TR)', kpi3: 'End-to-End BI Portfolio Projects',
    skillsEyebrow: 'COMPETENCIES', skillsTitle: 'Technical Expertise', skillsSub: 'Tools I use to clean, model, analyze, and visualize business-critical data.',
    projEyebrow: 'SELECTED WORK', projTitle: 'Projects', tapHint: 'Tap a skill to explore',
    contactEyebrow: 'GET IN TOUCH', contactTitle: "Let's Turn Your Data Into Decisions",
    contactSub: 'Available for Junior Data Analyst / BI Reporting roles (Remote & Hybrid) and freelance Power BI & SQL projects.'
  },
  ar: {
    brand: 'معرض الأعمال', openToWork: 'متاحة للعمل الحر والوظائف', heroEyebrow: 'محللة بيانات وتقارير ذكاء الأعمال',
    heroName: 'آية حسين', heroSub: 'أحوّل بيانات خدمة العملاء وتقييمات الجودة والمؤشرات الخام إلى لوحات تحكم تنفيذية تدعم اتخاذ القرار.',
    btnLinkedIn: 'لينكدإن', btnCV: 'تحميل السيرة الذاتية', btnEmail: 'البريد الإلكتروني', btnMostaql: 'مستقل',
    featuredLabel: 'المشروع المميز', navAbout: 'عني', navSkills: 'المهارات', navProjects: 'المشاريع', navContact: 'تواصل معي',
    aboutEyebrow: 'نبذة عني', aboutTitle: 'تحويل بيانات العمليات والجودة إلى قرارات عملية',
    aboutP1: 'محللة بيانات وتقارير أعمال بخبرة عملية تتجاوز 5 سنوات في عمليات خدمة العملاء وتقارير التوظيف وضمان الجودة ثنائية اللغة في Xceed و iSON Xperiences.',
    aboutP2: 'لا أكتفي بعرض الأرقام، بل أبحث عن الأسباب الجذرية عبر بناء تقارير WBR/MBR ونماذج Star Schema في Power BI ومعادلات DAX واستعلامات SQL لكشف أسباب انخفاض SLA.',
    aboutP3: 'أتقن العربية والإنجليزية والإسبانية والتركية بطلاقة، مما يمكّنني من ربط التحليل التقني بالتواصل التنفيذي مع العملاء والفرق العالمية.',
    kpi1: 'سنوات خبرة في العمليات والجودة والتقارير', kpi2: 'لغات (العربية • الإنجليزية • الإسبانية • التركية)', kpi3: 'مشاريع ذكاء أعمال متكاملة',
    skillsEyebrow: 'الكفاءات', skillsTitle: 'المهارات التقنية', skillsSub: 'الأدوات التي أستخدمها لتنظيف البيانات ونمذجتها وبناء لوحات التحكم.',
    projEyebrow: 'أبرز الأعمال', projTitle: 'المشاريع', tapHint: 'اضغطي على المهارة للتفاصيل',
    contactEyebrow: 'تواصل معي', contactTitle: 'لنحوّل بياناتك إلى قرارات واضحة',
    contactSub: 'متاحة لوظائف تحليل البيانات وتقارير الأعمال (عن بُعد / هجين) ومشاريع Power BI و SQL المستقلة.'
  }
};
let lang = 'en';
const langBtn = document.getElementById('langToggle');
langBtn.addEventListener('click', () => {
  lang = lang === 'en' ? 'ar' : 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langBtn.textContent = lang === 'en' ? 'عربي' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
});

// Project filter pills
document.querySelectorAll('.filter-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.style.display = (f === 'all' || card.dataset.tools.includes(f)) ? 'block' : 'none';
    });
  });
});

// Skill spotlight pills
document.querySelectorAll('.spot-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    const box = btn.closest('.project-card').querySelector('.spotlight-box');
    const text = btn.dataset.spot;
    if (!box.hidden && box.textContent === text) {
      box.hidden = true;
    } else {
      box.textContent = text;
      box.hidden = false;
    }
  });
});

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
document.querySelectorAll('.shot-card').forEach(card => {
  card.addEventListener('click', () => {
    lbImg.src = card.dataset.full;
    lb.hidden = false;
  });
});
document.getElementById('lbClose').addEventListener('click', () => lb.hidden = true);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });

// Back to top
document.getElementById('backTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
