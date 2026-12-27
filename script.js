/* French text. Each key matches a data-i18n attribute in index.html */
const french = {
  "projects.project1.tag": "Sécurité web · VAPT",
  "projects.project1.description": "Audit de sécurité complet d'une application simulée de services automobiles identifiant les vulnérabilités critiques du OWASP Top 10, notamment SQL Injection et Broken Access Control.",
  "projects.details": "Détails",
  "projects.project1.bullet1": "A01 - Broken Access Control : Exploitation de BOLA et IDOR pour accéder à des données non autorisées et rapports ; prise de contrôle de compte via contournement d'OTP par rétrogradation d'API (v3 → v2).",
  "projects.project1.bullet2": "A05 - Security Misconfiguration : Identification d'une exposition excessive de données et de méthodes HTTP dangereuses sur des endpoints publics ; simulation d'une perturbation de type Layer 7 DoS due à l'absence de limites de débit.",
  "projects.project1.bullet3": "Defense & Remediation : Proposition de mesures correctives telles que l'implémentation de Role-Based Access Control (RBAC) et la configuration de headers sécurisés pour renforcer la résilience organisationnelle.",
  "projects.project2.tag": "Sécurité réseau · Python",
  "projects.project2.description": "Développement d'un utilitaire réseau basé sur Python pour démontrer des attaques Man-in-the-Middle (MitM) dans un environnement contrôlé et évaluer la résilience réseau.",
  "projects.project2.bullet1": "Adversary Simulation : Script utilisant Scapy pour injecter des réponses ARP falsifiées et empoisonner le cache ARP afin de rediriger le trafic dans un laboratoire contrôlé.",
  "projects.project2.bullet2": "Traffic Interception : Capture et analyse du trafic à l'aide de Wireshark pour démontrer l'écoute passive sur communications redirigées (usage défensif et pédagogique uniquement).",
  "projects.project2.bullet3": "Defense Implementation : Documentation de contre-mesures telles que Static ARP entries et configurations réseau durcies pour prévenir la manipulation dynamique du cache.",
  "projects.project3.tag": "Analyse de trafic · Python",
  "projects.project3.description": "Développement d'un outil de surveillance réseau personnalisé en Python utilisant des sockets bruts pour capturer et analyser le trafic TCP/IP en temps réel.",
  "projects.project3.bullet1": "Dissection de protocoles personnalisés : Conception d'un parseur de paquets pour décoder les trames Ethernet et en-têtes IP/TCP et extraire IP source/destination, ports et flags.",
  "projects.project3.bullet2": "Surveillance du trafic en temps réel : Interface socket bas-niveau pour intercepter les flux de données en direct et observer les communications protocolaires.",
  "projects.project3.bullet3": "Détection d'anomalies : Conception de règles pour identifier des comportements suspects comme le balayage de ports ou des volumes de trafic inhabituels.",
  "projects.project3.bullet4": "Sécurité opérationnelle : Documentation des spécifications de déploiement sécurisé du sniffer dans un environnement surveillé.",
  "projects.project4.tag": "Blue team · Laboratoire SOC",
  "projects.project4.description": "Analyse de bout en bout d'incidents simulés dans un laboratoire virtualisé, reconstitution des chronologies d'attaque à partir des télémetries Email, Réseau et Endpoint.",
  "projects.project4.bullet1": "Analyse Email & Trafic : Analyse des en-têtes et contenus malveillants et inspection approfondie des paquets pour identifier les communications C2 et l'exfiltration.",
  "projects.project4.bullet2": "Endpoint & EDR : Surveillance des processus et utilisation d'outils EDR pour détecter des comportements suspects comme l'injection de processus ou les mouvements latéraux.",
  "projects.project4.bullet3": "SIEM & Corrélation : Agrégation des logs dans un SIEM pour corréler les événements et détecter les attaques multi-étapes.",
  "projects.project4.bullet4": "Forensique & Détection : Application de méthodes forensiques pour reconstituer les timelines et création de règles de détection.",
  "skills.category1.title": "Domaines de Sécurité",
  "skills.domain0": "Opérations SOC",
  "skills.domain1": "Réponse aux incidents",
  "skills.domain2": "Détection des menaces",
  "skills.domain3": "Gouvernance & politiques",
  "skills.domain4": "Sécurité des applications web",
  "skills.domain5": "Évaluation des vulnérabilités",
  "skills.domain6": "Tests d'intrusion",
  "skills.category2.title": "Outils & Technologies",
  "skills.category3.title": "Cadres & Standards",
  "skills.category4.title": "Programmation & Systèmes",
  "nav.home": "Accueil",
  "nav.about": "À propos",
  "hero.line1": "Bienvenue sur",
  "hero.line2": "Mon Portfolio",
  "hero.description_short": "Analyste & chercheur en opérations de sécurité.",
  "hero.text": "Je combine opérations SOC et recherche en sécurité avec des cadres de réponse aux incidents et de gouvernance, pour relier la défense en temps réel à la supervision stratégique.",
  "hero.projects": "Voir les projets",
  "hero.contact": "Me contacter",
  "hero.cv": "Télécharger CV",
  "hero.find": "ME TROUVER",
  "sections.about.title": "À propos de moi",
  "about.pill": "Sécurité défensive · Recherche",
  "hero.greeting": "Bonjour, je suis",
  "about.cta": "Travailler avec moi",
  "about.paragraph1": "Je suis un chercheur passionné en cybersécurité et un analyste SOC axé sur la technique, spécialisé dans la détection, l'analyse et la résolution des menaces multi-vecteurs. J'utilise des compétences pratiques en piratage éthique et sécurité réseau pour neutraliser de manière proactive les risques et renforcer les infrastructures critiques.",
  "about.paragraph2": "Mon approche est axée sur la recherche, spécifiquement concentrée sur le développement d'un cadre de cybersécurité pour la réponse aux incidents et la gouvernance. Ce travail comble le fossé entre l'exécution technique et la supervision stratégique pour rationaliser la récupération et la résilience organisationnelles.",
  "about.explore": "Explorer mes projets",
  "sections.education.title": "Éducation",
  "education.item1.title": "MSc en informatique (recherche), cybersécurité",
  "education.item1.institution": "Asia Pacific University (APU), Kuala Lumpur, Malaisie",
  "education.item1.text": "Programme de maîtrise avancé axé sur la recherche spécialisé en cybersécurité, se concentrant sur les menaces de pointe, les stratégies défensives et les solutions de sécurité innovantes.",
  "education.item1.period": "2026 - Présent",
  "education.item2.title": "Licence en cybersécurité",
  "education.item2.institution": "Reva University, Bangalore, Inde",
  "education.item2.text": "Licence en cybersécurité fournissant une base rigoureuse en piratage éthique et sécurité réseau, reliant l'architecture de sécurité technique à la gestion stratégique de la sécurité de l'information et à la confidentialité des données pour assurer une résilience organisationnelle complète.",
  "education.item3.title": "Licence en gestion des PME",
  "education.item3.institution": "ISG, Alger, Algérie",
  "education.item3.text": "Éducation commerciale complète axée sur la gestion des petites et moyennes entreprises, incluant la planification stratégique, les opérations, l'analyse financière et les compétences entrepreneuriales.",
  "sections.experience.title": "Expérience Professionnelle",
  "experience.jobTitle": "Stagiaire en Cybersécurité",
  "experience.company": "SecIQ Technologies LLP, Bangalore, Inde",
  "experience.bullet1": "Réalisation d'évaluations de vulnérabilités basées sur la méthodologie OWASP - Top 10 2021.",
  "experience.bullet2": "Exécution de tests de pénétration pour identifier les faiblesses des systèmes.",
  "experience.bullet3": "Analyse des incidents de sécurité et rédaction de rapports de remédiation complets.",
  "experience.bullet4": "Automatisation des tests de sécurité dans les pipelines CI/CD pour permettre les pratiques DevSecOps.",
  "experience.period": "Février 2025 - Juin 2025",
  "stats.projects": "Projets",
  "stats.projectsText": "Laboratoires de sécurité offensive et défensive",
  "stats.certsText": "ISC2, Cisco et Pearson",
  "stats.langs": "Langues",
  "stats.langsText": "Anglais, français et arabe",
  "stats.countries": "Pays",
  "stats.countriesText": "Études en Malaisie, en Inde et en Algérie",
  "projects.subtitle": "Mise en œuvre pratique des concepts de sécurité et qualifications reconnues par l'industrie.",
  "tabs.work": "Projets",
  "tabs.certs": "Certificats",
  "tabs.research": "Recherche",
  "tabs.stack": "Outils",
  "research.title": "Recherche en Cours",
  "research.projectTitle": "Cadre de cybersécurité pour la réponse aux incidents et la gouvernance afin de renforcer la résilience des e-gouvernements au Tchad",
  "research.description": "Développement d'un cadre complet adapté aux infrastructures numériques nationales. Cette recherche utilise la méthodologie de recherche en sciences du design pour intégrer les normes internationales (NIST CSF, ISO 27001, ISO 27035) dans un modèle de gouvernance localisé pour une atténuation efficace des menaces.",
  "research.tag1": "Réponse aux Incidents",
  "research.tag2": "Gouvernance",
  "research.tag3": "Recherche en Sciences du Design",
  "research.tag4": "E-Gouvernement",
  "sections.contact.title": "Contactez-moi",
  "contact.subtitle": "Intéressé par une collaboration, une recherche ou un conseil en sécurité ?",
  "contact.formTitle": "Écrivez-moi",
  "contact.name": "Nom",
  "contact.sendMessage": "Envoyer le Message",
  "contact.note": "Votre application de messagerie s’ouvrira avec le message prêt à envoyer.",
  "contact.quick": "Connexion rapide",
  "contact.quickText": "Retrouvez-moi sur mes profils professionnels ou copiez mon adresse email.",
  "contact.copy": "Copier",
  "contact.english": "Anglais",
  "contact.french": "Français",
  "contact.arabic": "Arabe",
  "contact.footer": "Sécuriser la frontière numérique, un paquet à la fois.",
  "contact.copyright": "© 2026 Hamid Cherif Issa. Tous droits réservés.",
  "footer.top": "Haut de page"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } },
};

/* Language: the English text lives in index.html, French in the list above */
const english = {};
$$('[data-i18n]').forEach((el) => { english[el.dataset.i18n] = el.textContent.trim(); });
let lang = store.get('language') === 'fr' ? 'fr' : 'en';
const messages = {
  en: { copied: 'Copied', failed: 'Copy failed', roles: ['Cybersecurity Researcher', 'SOC Analyst', 'Incident Response & Governance', 'Digital Resilience Advocate'] },
  fr: { copied: 'Copié', failed: 'Échec', roles: ['Chercheur en Cybersécurité', 'Analyste SOC', 'Réponse aux Incidents & Gouvernance', 'Résilience Numérique'] },
};

function applyLanguage() {
  const text = lang === 'fr' ? french : english;
  $$('[data-i18n]').forEach((el) => { el.textContent = text[el.dataset.i18n] ?? english[el.dataset.i18n]; });
  root.lang = lang;
  $('#lang-toggle').textContent = lang === 'en' ? 'FR' : 'EN';
  $('#lang-toggle').setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
}

$('#lang-toggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'fr' : 'en';
  store.set('language', lang);
  applyLanguage();
  restartRoles();
});

/* Light and dark theme */
const sun = '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>';
const moon = '<svg class="icon" viewBox="0 0 24 24"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>';
function applyTheme(theme) {
  root.dataset.theme = theme;
  $('#theme-toggle').innerHTML = theme === 'dark' ? sun : moon;
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#050a18' : '#f8fafc';
}
applyTheme(store.get('theme') === 'dark' ? 'dark' : 'light');
$('#theme-toggle').addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', theme);
  applyTheme(theme);
});

/* Mobile menu */
const menu = $('#nav-links');
const menuToggle = $('#menu-toggle');
const menuIcon = (path) => `<svg class="icon" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuToggle.innerHTML = menuIcon(open ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16');
  menuToggle.setAttribute('aria-expanded', String(open));
}
setMenu(false);
menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
// iOS Safari does not reliably send click events for taps on plain page content
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.nav')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Highlight the current section in the menu */
const navLinks = $$('a', menu);
const navSections = navLinks.map((a) => $(a.getAttribute('href')));
function markSection() {
  let current = 0;
  navSections.forEach((section, i) => { if (section.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (scrollY + innerHeight >= root.scrollHeight - 4) current = navSections.length - 1;
  navLinks.forEach((a, i) => a.classList.toggle('active', i === current));
}
addEventListener('scroll', markSection, { passive: true });
markSection();

/* Typed job titles */
let roleTimer;
function restartRoles() {
  clearTimeout(roleTimer);
  const { roles } = messages[lang];
  const el = $('#role');
  if (reducedMotion) { el.textContent = roles[0]; return; }
  let index = 0;
  let length = 0;
  let deleting = false;
  (function tick() {
    const word = roles[index];
    length += deleting ? -1 : 1;
    el.textContent = word.slice(0, length);
    let wait = deleting ? 35 : 75;
    if (length === word.length) { deleting = true; wait = 1900; }
    if (length === 0) { deleting = false; index = (index + 1) % roles.length; wait = 350; }
    roleTimer = setTimeout(tick, wait);
  })();
}

/* Swinging ID badge: drag it sideways and let go */
const badge = $('#badge');
let angle = reducedMotion ? 0 : 5;
let speed = 0;
let drag = null;
let heroVisible = true;
badge.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, angle };
  badge.setPointerCapture(e.pointerId);
});
badge.addEventListener('pointermove', (e) => {
  if (!drag) return;
  angle = Math.max(-16, Math.min(16, drag.angle - (e.clientX - drag.x) / 11));
  speed = 0;
  if (reducedMotion) badge.style.transform = `rotate(${angle}deg)`;
});
['pointerup', 'pointercancel'].forEach((type) => badge.addEventListener(type, () => {
  drag = null;
  if (reducedMotion) { angle = 0; badge.style.transform = ''; }
}));

/* Floating dots behind the hero */
const canvas = $('#particles');
const ctx = canvas.getContext('2d');
let dots = [];
function sizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  dots = Array.from({ length: Math.min(80, Math.round(width / 12)) }, () => ({
    x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.8 + 0.6, v: Math.random() * 0.25 + 0.05, a: Math.random() * 0.45 + 0.15,
  }));
  drawDots();
}
function drawDots() {
  const color = getComputedStyle(root).getPropertyValue('--particle');
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  dots.forEach((dot) => {
    dot.y -= dot.v;
    if (dot.y < -4) dot.y = canvas.clientHeight + 4;
    ctx.fillStyle = `rgba(${color}, ${dot.a})`;
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
    ctx.fill();
  });
}
new ResizeObserver(sizeCanvas).observe(canvas);

function frame(time) {
  if (heroVisible) {
    if (!drag) {
      const rest = Math.sin(time / 1600) * 1.8;
      speed = (speed + (rest - angle) * 0.0035) * 0.985;
      angle += speed;
    }
    badge.style.transform = `rotate(${angle}deg)`;
    drawDots();
  }
  requestAnimationFrame(frame);
}
if (!reducedMotion) {
  new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; }).observe($('#hero'));
  requestAnimationFrame(frame);
}

/* Portfolio tabs */
const tabs = $$('[role="tab"]');
function openTab(tab, focus = false) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    $(`#${item.getAttribute('aria-controls')}`).hidden = !selected;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => openTab(tab));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) openTab(tabs[(i + step + tabs.length) % tabs.length], true);
  });
});

/* Project details */
const dialog = $('#project-dialog');
$$('[data-details]').forEach((button) => button.addEventListener('click', () => {
  const card = button.closest('.project');
  $('#dialog-title').textContent = $('h3', card).textContent;
  $('#dialog-text').textContent = $('.summary', card).textContent;
  $('#dialog-body').innerHTML = $('.details', card).innerHTML;
  dialog.showModal();
}));
$('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

/* Contact */
const email = 'hamid.cherif.dev@gmail.com';
$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
  location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio: ${data.get('name')}`)}&body=${encodeURIComponent(body)}`;
});
$('#copy-email').addEventListener('click', async () => {
  const label = $('#copy-email span');
  try { await navigator.clipboard.writeText(email); label.textContent = messages[lang].copied; } catch { label.textContent = messages[lang].failed; }
  setTimeout(applyLanguage, 1800);
});

/* Reveal sections while scrolling */
if ('IntersectionObserver' in window && !reducedMotion) {
  root.classList.add('js');
  const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('seen'); reveal.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -40px' });
  $$('.reveal').forEach((el) => reveal.observe(el));
}

applyLanguage();
restartRoles();
