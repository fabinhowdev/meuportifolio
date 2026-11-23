const DEFAULT_LANGUAGE = "pt-BR";
const STORAGE_KEY = "portfolio-language";

const translations = {
  "pt-BR": {
    pageTitle: "Portfólio | Fábio Luiz",
    metaDescription:
      "Portfólio de Fábio Luiz, desenvolvedor full-stack focado em interfaces modernas e aplicações web responsivas.",
    languageButtonText: "EN",
    languageButtonAriaLabel: "Traduzir portfólio para inglês",
    "menu.openLabel": "Abrir menu de navegação",
    "menu.closeLabel": "Fechar menu de navegação",
    "menu.home": "Início",
    "menu.about": "Sobre",
    "menu.skills": "Habilidades",
    "menu.projects": "Projetos",
    "menu.certificate": "Certificado",
    "menu.contact": "Contato",
    "hero.kicker": "Portfólio",
    "hero.availability": "Disponível para oportunidades",
    "hero.role": "Desenvolvedor Full-Stack",
    "hero.text":
      "Construo experiências digitais modernas com foco em performance, clareza visual e código organizado. Estou em evolução contínua para transformar ideias em projetos profissionais.",
    "hero.ctaProjects": "Ver Projetos",
    "hero.ctaContact": "Falar Comigo",
    "hero.statsProjects": "Projetos publicados",
    "hero.statsCertificate": "Certificação concluída",
    "hero.statsFocus": "Foco em evolução diária",
    "hero.photoAlt": "Foto de Fábio Luiz",
    "about.kicker": "Sobre mim",
    "about.title": "Quem sou eu no código e no dia a dia",
    "about.p1":
      "Sou estudante de Engenharia de Software e desenvolvedor Full Stack em formação, apaixonado por tecnologia e pela criação de soluções digitais que resolvem problemas reais.",
    "about.p2":
      "Tenho conhecimentos em HTML, CSS, JavaScript, Python e Node.js, além de experiência prática no desenvolvimento de interfaces responsivas, APIs, integração com bancos de dados e sistemas web completos.",
    "about.p3":
      "Meu objetivo é conquistar minha primeira oportunidade na área de tecnologia, contribuir com projetos reais e evoluir profissionalmente como desenvolvedor Full Stack.",
    "skills.kicker": "Conhecimento",
    "skills.title": "Habilidades em destaque",
    "projects.kicker": "Portfólio",
    "projects.title": "Projetos em destaque",
    "projects.project1.badge": "Landing Page",
    "projects.project1.openLabel": "Abrir projeto Linktree para Agência",
    "projects.project1.alt":
      "Preview do projeto Linktree para a agência LKZ Mídia",
    "projects.project1.title": "Linktree para Agência",
    "projects.project1.description":
      "Página para apresentação de serviços e canais da LKZ Mídia, com foco em identidade visual e direcionamento rápido para conversão.",
    "projects.project2.badge": "Site Institucional",
    "projects.project2.openLabel":
      "Abrir projeto Site de Academia de Jiu-Jitsu",
    "projects.project2.alt":
      "Preview do site institucional da academia Raiz Jiu-Jitsu",
    "projects.project2.title": "Site de Academia de Jiu-Jitsu",
    "projects.project2.description":
      "Projeto responsivo com apresentação da academia, modalidades e contato, priorizando navegação clara e layout de alto impacto visual.",
    "projects.project4.badge": "Landing Page",
    "projects.project4.openLabel": "Abrir projeto Site da Agência FL Sites",
    "projects.project4.alt": "Preview do projeto Site da Agência FL Sites",
    "projects.project4.title": "Site da Agência FL Sites",
    "projects.project4.description":
      "Landing page com foco em posicionamento digital da agência, demonstrando benefícios, processo e chamadas para conversão de leads.",
    "certificate.kicker": "Formação",
    "certificate.title": "Certificação",
    "certificate.alt":
      "Certificado de conclusão da formação Front-end na Udemy",
    "certificate.courseTitle":
      "Formação Front-end: HTML, CSS, JavaScript e React",
    "certificate.institutionLabel": "Instituição:",
    "certificate.institutionValue": "Udemy",
    "certificate.conclusionLabel": "Conclusão:",
    "certificate.conclusionValue": "28 de setembro de 2025",
    "contact.kicker": "Contato",
    "contact.title": "Vamos construir algo juntos?",
    "contact.form.nameLabel": "Nome",
    "contact.form.namePlaceholder": "Seu nome",
    "contact.form.messageLabel": "Mensagem",
    "contact.form.messagePlaceholder": "Fale um pouco sobre seu projeto",
    "contact.form.submit": "Enviar no WhatsApp",
    "footer.rights": "Fábio Nascimento. Todos os direitos reservados.",
    "footer.tagline": "Transformando ideias em códigos.",
    contactWhatsAppMessage: "Olá, me chamo {name}. {message}",
    contactFormStatus: "Abrindo o WhatsApp com sua mensagem...",
  },
  en: {
    pageTitle: "Portfolio | Fábio Luiz",
    metaDescription:
      "Portfolio of Fábio Luiz, a full-stack developer focused on modern interfaces and responsive web applications.",
    languageButtonText: "PT-BR",
    languageButtonAriaLabel: "Switch portfolio language to Portuguese",
    "menu.openLabel": "Open navigation menu",
    "menu.closeLabel": "Close navigation menu",
    "menu.home": "Home",
    "menu.about": "About",
    "menu.skills": "Skills",
    "menu.projects": "Projects",
    "menu.certificate": "Certificate",
    "menu.contact": "Contact",
    "hero.kicker": "Portfolio",
    "hero.availability": "Available for opportunities",
    "hero.role": "Full-Stack Developer",
    "hero.text":
      "I build modern digital experiences focused on performance, visual clarity, and organized code. I am constantly improving to turn ideas into professional projects.",
    "hero.ctaProjects": "See Projects",
    "hero.ctaContact": "Contact Me",
    "hero.statsProjects": "Published projects",
    "hero.statsCertificate": "Certification completed",
    "hero.statsFocus": "Focus on daily improvement",
    "hero.photoAlt": "Photo of Fábio Luiz",
    "about.kicker": "About me",
    "about.title": "Who I am in code and in daily life",
    "about.p1":
      "I am a Software Engineering student and developer in training, focused on functional web applications and interfaces that value user experience.",
    "about.p2":
      "I have knowledge in HTML, CSS, and JavaScript, applying best practices in semantics, responsiveness, Git version control, and component organization.",
    "about.p3":
      "My goal is to grow into increasingly robust projects, with clean code, solid architecture, and real impact for people and businesses.",
    "skills.kicker": "Knowledge",
    "skills.title": "Highlighted skills",
    "projects.kicker": "Portfolio",
    "projects.title": "Featured projects",
    "projects.project1.badge": "Landing Page",
    "projects.project1.openLabel": "Open Agency Linktree project",
    "projects.project1.alt":
      "Preview of the Linktree project for LKZ Mídia agency",
    "projects.project1.title": "Agency Linktree",
    "projects.project1.description":
      "Page for presenting LKZ Mídia services and channels, focused on visual identity and quick conversion-oriented navigation.",
    "projects.project2.badge": "Institutional Website",
    "projects.project2.openLabel": "Open Jiu-Jitsu Academy website project",
    "projects.project2.alt":
      "Preview of the institutional website for Raiz Jiu-Jitsu academy",
    "projects.project2.title": "Jiu-Jitsu Academy Website",
    "projects.project2.description":
      "Responsive project featuring the academy, classes, and contact information, prioritizing clear navigation and a high-impact visual layout.",
    "projects.project4.badge": "Landing Page",
    "projects.project4.openLabel": "Open FL Sites agency website project",
    "projects.project4.alt": "Preview of the FL Sites agency website project",
    "projects.project4.title": "FL Sites Agency Website",
    "projects.project4.description":
      "Landing page focused on the agency's digital positioning, highlighting benefits, process, and conversion-oriented calls to action.",
    "certificate.kicker": "Education",
    "certificate.title": "Certification",
    "certificate.alt":
      "Certificate of completion of the Front-end program on Udemy",
    "certificate.courseTitle":
      "Front-end Program: HTML, CSS, JavaScript and React",
    "certificate.institutionLabel": "Institution:",
    "certificate.institutionValue": "Udemy",
    "certificate.conclusionLabel": "Completion:",
    "certificate.conclusionValue": "September 28, 2025",
    "contact.kicker": "Contact",
    "contact.title": "Shall we build something together?",
    "contact.form.nameLabel": "Name",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.messageLabel": "Message",
    "contact.form.messagePlaceholder": "Tell me a little about your project",
    "contact.form.submit": "Send on WhatsApp",
    "footer.rights": "Fábio Nascimento. All rights reserved.",
    "footer.tagline": "Turning ideas into code.",
    contactWhatsAppMessage: "Hi, my name is {name}. {message}",
    contactFormStatus: "Opening WhatsApp with your message...",
  },
};

const menuButton = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");
const menuLinks = [...document.querySelectorAll(".menu-link")];
const languageToggle = document.getElementById("language-toggle");
const metaDescription = document.getElementById("meta-description");
const form = document.getElementById("formulario");
const nameInput = document.getElementById("nome");
const messageInput = document.getElementById("mensagem");
const formStatus = document.getElementById("form-status");
const projectCountElement = document.getElementById("projects-count");
const yearElement = document.getElementById("ano-atual");
const revealElements = [...document.querySelectorAll(".reveal")];
const projectCards = [...document.querySelectorAll(".project-card")];
const translatableElements = [...document.querySelectorAll("[data-i18n]")];
const placeholderElements = [
  ...document.querySelectorAll("[data-i18n-placeholder]"),
];
const altTextElements = [...document.querySelectorAll("[data-i18n-alt]")];
const ariaLabelElements = [
  ...document.querySelectorAll("[data-i18n-aria-label]"),
];
const prefersReducedMotion =
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const supportsHover = window.matchMedia?.("(hover: hover)").matches ?? true;

let currentLanguage = DEFAULT_LANGUAGE;

function hasTranslation(dictionary, key) {
  return key && Object.prototype.hasOwnProperty.call(dictionary, key);
}

function getSavedLanguage() {
  try {
    const storedLanguage = localStorage.getItem(STORAGE_KEY);
    if (storedLanguage && Object.prototype.hasOwnProperty.call(translations, storedLanguage)) {
      return storedLanguage;
    }
  } catch (error) {
    return DEFAULT_LANGUAGE;
  }

  return DEFAULT_LANGUAGE;
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch (error) {
    return;
  }
}

function updateMenuButtonAriaLabel() {
  if (!menuButton) {
    return;
  }

  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  const labelKey = isExpanded ? "menu.closeLabel" : "menu.openLabel";
  menuButton.setAttribute("aria-label", translations[currentLanguage][labelKey]);
}

function updateLanguageButton() {
  if (!languageToggle) {
    return;
  }

  languageToggle.textContent = translations[currentLanguage].languageButtonText;
  languageToggle.setAttribute(
    "aria-label",
    translations[currentLanguage].languageButtonAriaLabel,
  );
}

function applyLanguage(language) {
  if (!Object.prototype.hasOwnProperty.call(translations, language)) {
    return;
  }

  currentLanguage = language;
  const dictionary = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.title = dictionary.pageTitle;

  if (metaDescription) {
    metaDescription.setAttribute("content", dictionary.metaDescription);
  }

  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;
    if (hasTranslation(dictionary, key)) {
      element.textContent = dictionary[key];
    }
  });

  placeholderElements.forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (hasTranslation(dictionary, key)) {
      element.setAttribute("placeholder", dictionary[key]);
    }
  });

  altTextElements.forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (hasTranslation(dictionary, key)) {
      element.setAttribute("alt", dictionary[key]);
    }
  });

  ariaLabelElements.forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (hasTranslation(dictionary, key)) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  updateLanguageButton();
  updateMenuButtonAriaLabel();
}

function isMenuExpanded() {
  return menuButton?.getAttribute("aria-expanded") === "true";
}

function syncMenuState(isOpen) {
  if (!menuButton || !menu) {
    return;
  }

  menu.classList.toggle("ativo", isOpen);
  menuButton.classList.toggle("ativo", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
  updateMenuButtonAriaLabel();
}

function closeMenu() {
  syncMenuState(false);
}

function toggleMenu() {
  syncMenuState(!isMenuExpanded());
}

function initializeMenuInteractions() {
  if (!menuButton || !menu) {
    return;
  }

  menuButton.addEventListener("click", toggleMenu);
  menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuExpanded()) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!isMenuExpanded()) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    if (menu.contains(target) || menuButton.contains(target)) {
      return;
    }

    closeMenu();
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 900 && isMenuExpanded()) {
        closeMenu();
      }
    },
    { passive: true },
  );

  if (menu.contains(document.activeElement)) {
    closeMenu();
  }
}

function initializeLanguageToggle() {
  if (!languageToggle) {
    return;
  }

  languageToggle.addEventListener("click", () => {
    const nextLanguage = currentLanguage === "pt-BR" ? "en" : "pt-BR";
    applyLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  });
}

function initializeContactForm() {
  if (!form || !nameInput || !messageInput) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = nameInput.value.trim();
    const mensagem = messageInput.value.trim();

    if (!nome || !mensagem) {
      (!nome ? nameInput : messageInput).focus();
      return;
    }

    const telefone = "5527999124763";
    const whatsappTemplate =
      translations[currentLanguage].contactWhatsAppMessage;
    const texto = whatsappTemplate
      .replace("{name}", nome)
      .replace("{message}", mensagem);
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    if (formStatus) {
      formStatus.textContent = translations[currentLanguage].contactFormStatus;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function initializeActiveNavigation() {
  const sections = menuLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter((section) => section instanceof HTMLElement);

  if (!sections.length || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleSection) {
        return;
      }

      menuLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${visibleSection.target.id}`;
        link.toggleAttribute("aria-current", isCurrent);
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.5] },
  );

  sections.forEach((section) => observer.observe(section));
}

function initializeRevealAnimation() {
  if (!revealElements.length) {
    return;
  }

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("has-reveal-animations");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((element) => observer.observe(element));
}

function initializeProjectCardHighlight() {
  if (!projectCards.length || !supportsHover || prefersReducedMotion) {
    return;
  }

  projectCards.forEach((card) => {
    let frameId = null;
    let pointerClientX = 0;
    let pointerClientY = 0;

    card.addEventListener(
      "pointermove",
      (event) => {
        pointerClientX = event.clientX;
        pointerClientY = event.clientY;

        if (frameId !== null) {
          return;
        }

        frameId = requestAnimationFrame(() => {
          const cardBounds = card.getBoundingClientRect();
          const pointerX = pointerClientX - cardBounds.left;
          const pointerY = pointerClientY - cardBounds.top;

          card.style.setProperty("--mouse-x", `${pointerX}px`);
          card.style.setProperty("--mouse-y", `${pointerY}px`);
          frameId = null;
        });
      },
      { passive: true },
    );

    card.addEventListener("pointerleave", () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }

      card.style.removeProperty("--mouse-x");
      card.style.removeProperty("--mouse-y");
    });
  });
}

function updateProjectCount() {
  if (!projectCountElement) {
    return;
  }

  projectCountElement.textContent = `${projectCards.length}+`;
}

function updateFooterYear() {
  if (!yearElement) {
    return;
  }

  yearElement.textContent = new Date().getFullYear();
}

function init() {
  updateProjectCount();
  updateFooterYear();
  applyLanguage(getSavedLanguage());
  initializeMenuInteractions();
  initializeLanguageToggle();
  initializeContactForm();
  initializeActiveNavigation();
  initializeRevealAnimation();
  initializeProjectCardHighlight();
}

init();
