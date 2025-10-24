// assets/js/i18n.js
(function () {
  const HTML = document.documentElement;
  const rtlLink = document.getElementById("rtl-css");
  const flagAR = document.getElementById("AR");
  const flagEN = document.getElementById("EN");
  const LS_KEY = "pref_lang";

  // قواميس احتياطية للعمل محليًا (بدون سيرفر)
  const FALLBACK = {
    ar: {
      brand: "دليل فعاليات المدينة",
      "page.index.title": "الرئيسية - دليل فعاليات المدينة",
      "nav.home": "الرئيسية",
      "nav.events": "الفعاليات",
      "nav.about": "حول",
      "nav.contact": "تواصل معنا",
      "theme.label": "الوضع الداكن",
      "carousel.prev": "السابق",
      "carousel.next": "التالي",
      "home.featured.title": "فعاليات بارزة هذا الأسبوع",
      "home.featured.slide1.title": "سوق دمشق للمنتجات المحلية",
      "home.featured.slide1.desc":
        "فرصة رائعة للتسوق من المزارعين والحرفيين المحليين.",
      "home.featured.slide2.title": "ورش فنية للأطفال",
      "home.featured.slide2.desc": "ورشات تنمّي الإبداع والخيال الفني للصغار.",
      "home.featured.slide3.title": "حملة تنظيف تطوعية",
      "home.featured.slide3.desc": "ساهم معنا في جعل مدينتنا أنظف وأجمل.",
      "home.featured.card1.title": "استكشف سوق دمشق للمنتجات المحلية!",
      "home.featured.card1.desc":
        "فرصة رائعة للتسوق المباشر من المزارعين والحرفيين المحليين. تجد كل ما هو طازج ويدوي الصنع.",
      "home.featured.card2.title":
        "أطلق العنان لإبداع طفلك: ورش عمل فنية ممتعة!",
      "home.featured.card2.desc":
        "برامج مصممة خصيصاً لتعزيز الخيال والمهارات الفنية لدى الأطفال من خلال الرسم والنحت والحرف.",
      "home.featured.card3.title":
        "يداً بيد لدمشق أجمل: انضم لحملة التنظيف التطوعية!",
      "home.featured.card3.desc":
        "ساهم في تجميل حدائق وشوارع مدينتنا. بيئتنا مسؤوليتنا جميعاً.",
      "home.categories.title": "تصفح حسب التصنيف",
      "cat.culture": "ثقافة",
      "cat.family": "عائلي",
      "cat.volunteer": "تطوعي",
      "home.latest.title": "أحدث الفعاليات",
      "home.latest.card1.title": "سوق المنتجات الأصيلة",
      "home.latest.card1.desc":
        "دليلك للمنتجات السورية الطازجة والمشغولات اليدوية الفريدة.",
      "home.latest.card2.title": "ورش إبداعية للأطفال",
      "home.latest.card2.desc":
        "دورات فنية لتنمية مواهب الصغار في أجواء مليئة بالمرح والإلهام.",
      "home.latest.card3.title": "حملة تنظيف حدائق دمشق",
      "home.latest.card3.desc":
        "مبادرة مجتمعية لتنظيف الحدائق وتعزيز الوعي البيئي.",
      "home.team.title": "فريق العمل",
      "home.team.name": "الاسم",
      "home.team.id": "المعرف (ID)",
      "footer.copy": "دليل فعاليات المدينة - جميع الحقوق محفوظة ©",
      "footer.email": "البريد الإلكتروني:",
    },
    en: {
      brand: "City Events Guide",
      "page.index.title": "Home - City Events Guide",
      "nav.home": "Home",
      "nav.events": "Events",
      "nav.about": "About",
      "nav.contact": "Contact",
      "theme.label": "Dark Mode",
      "carousel.prev": "Previous",
      "carousel.next": "Next",
      "home.featured.title": "Highlights of the Week",
      "home.featured.slide1.title": "Damascus Local Products Market",
      "home.featured.slide1.desc":
        "A great chance to shop directly from local farmers and artisans.",
      "home.featured.slide2.title": "Art Workshops for Kids",
      "home.featured.slide2.desc":
        "Workshops that spark creativity and imagination for children.",
      "home.featured.slide3.title": "Volunteer Cleanup Campaign",
      "home.featured.slide3.desc":
        "Join us to keep our city cleaner and more beautiful.",
      "home.featured.card1.title": "Explore the Local Products Market!",
      "home.featured.card1.desc":
        "Buy fresh, handmade goods straight from farmers and artisans.",
      "home.featured.card2.title": "Unleash Your Child’s Creativity!",
      "home.featured.card2.desc":
        "Tailored programs to build artistic skills through drawing and crafts.",
      "home.featured.card3.title": "Hand in Hand for a Cleaner Damascus!",
      "home.featured.card3.desc":
        "Help beautify parks and streets. Our environment is our responsibility.",
      "home.categories.title": "Browse by Category",
      "cat.culture": "Culture",
      "cat.family": "Family",
      "cat.volunteer": "Volunteer",
      "home.latest.title": "Latest Events",
      "home.latest.card1.title": "Authentic Products Market",
      "home.latest.card1.desc":
        "Your guide to fresh Syrian products and unique handicrafts.",
      "home.latest.card2.title": "Creative Kids Workshops",
      "home.latest.card2.desc": "Fun courses that inspire young talents.",
      "home.latest.card3.title": "Damascus Parks Cleanup",
      "home.latest.card3.desc":
        "A community initiative to clean parks and raise environmental awareness.",
      "home.team.title": "Team",
      "home.team.name": "Name",
      "home.team.id": "ID",
      "footer.copy": "City Events Guide — All Rights Reserved ©",
      "footer.email": "Email:",
    },
  };

  function applyDir(lang) {
    const isAR = lang === "ar";
    HTML.setAttribute("lang", lang);
    HTML.setAttribute("dir", isAR ? "rtl" : "ltr");
    if (rtlLink) rtlLink.disabled = !isAR;
    document.title = window.__DICT__?.["page.index.title"] || document.title;
  }

  function translateDOM(dict) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const pairs = el.getAttribute("data-i18n-attr").split("|");
      pairs.forEach((p) => {
        const [attr, key] = p.split(":");
        if (attr && key && dict[key] !== undefined)
          el.setAttribute(attr, dict[key]);
      });
    });
  }

  async function loadDict(lang) {
    if (location.protocol.startsWith("http")) {
      try {
        const res = await fetch(`assets/lang/${lang}.json`, {
          cache: "no-store",
        });
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    return FALLBACK[lang];
  }

  async function setLanguage(lang) {
    const dict = await loadDict(lang);
    window.__DICT__ = dict;
    applyDir(lang);
    translateDOM(dict);
    localStorage.setItem(LS_KEY, lang);
  }

  // init
  const saved = localStorage.getItem(LS_KEY);
  const initial = saved || HTML.getAttribute("lang") || "ar";
  setLanguage(initial);

  // الأعلام
  if (flagAR) flagAR.addEventListener("click", () => setLanguage("ar"));
  if (flagEN) flagEN.addEventListener("click", () => setLanguage("en"));

  // متاح عالميًا عند الحاجة
  window.setLanguage = setLanguage;
})();
