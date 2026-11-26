(function () {
  // Età calcolata dalla data di nascita (26 gennaio 2008)
  function getAge() {
    var birth = new Date(2008, 0, 26);
    var now = new Date();
    var age = now.getFullYear() - birth.getFullYear();
    var m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
    return age;
  }
  var AGE = getAge();

  var dict = {
    it: {
      "nav.about": "Chi sono",
      "nav.projects": "Progetti",
      "nav.skills": "Competenze",
      "nav.contact": "Contatti",
      "hero.label": "// ciao, sono",
      "hero.role.prefix": "Sviluppo",
      "hero.role.sr": "Sviluppo app con Flutter, software in C / C++, programmi in Java e backend con Firebase",
      "hero.intro": "Ho {age} anni, vivo a Roma e studio Informatica alla Sapienza. Sviluppo app mobile con Flutter e software con C++ e Java, quasi tutto imparato da autodidatta.",
      "hero.cta1": "Guarda i progetti",
      "about.label": "// chi_sono",
      "about.title": "L'informatica mi affascina da sempre",
      "about.p1": "La programmazione mi ha sempre incuriosito, e quasi tutto quello che so l'ho imparato da solo, un progetto alla volta. Mi sono diplomato in Informatica all'ITIS John von Neumann di Roma e oggi studio Informatica all'Università La Sapienza.",
      "about.p2": "Nel frattempo lavoro come cameriere in location come la Casina Valadier e il Circolo degli Esteri. È un ambiente dove contano precisione, tempismo e calma, e sono le stesse qualità che porto nel codice.",
      "about.p3": "Fuori dallo studio e dal lavoro pratico boxe e mi piace guidare. Sto cercando un lavoro come sviluppatore, in sede a Roma o da remoto.",
      "facts.age.k": "Età",
      "facts.age.v": "{age} anni",
      "facts.city.k": "Base",
      "facts.city.v": "Roma · in sede o da remoto",
      "facts.study.k": "Studi",
      "facts.study.v": "Informatica, Sapienza Università di Roma",
      "facts.lang.k": "Lingue",
      "facts.lang.v": "Italiano (madrelingua) · Inglese B1 (Cambridge)",
      "cert.link": "Vedi i risultati ↗",
      "facts.status.k": "Disponibilità",
      "facts.status.v": "Cerco lavoro come sviluppatore",
      "projects.label": "// progetti",
      "projects.title": "Progetti selezionati",
      "projects.r8ed": "Piattaforma per la ricerca di personale a chiamata: i datori di lavoro trovano lavoratori giornalieri e chi cerca lavoro trova incarichi occasionali.",
      "projects.twentyone": "App mobile per Android e iOS che aiuta a costruire nuove abitudini con un percorso guidato di 21 giorni, ispirato all'idea che tre settimane di costanza bastino a fissare un'abitudine.",
      "projects.notepad": "Una replica in Java del classico Blocco note di Windows: editor di testo con apertura, modifica e salvataggio dei file.",
      "projects.xbox": "Un livello di traduzione che permette di avviare i giochi Xbox su PC. È il progetto più ambizioso a cui sto lavorando.",
      "tag.recruiting": "Recruiting",
      "tag.wip": "In sviluppo",
      "projects.view": "Vedi codice →",
      "projects.more": "Altri progetti e aggiornamenti su",
      "skills.label": "// competenze",
      "skills.title": "Competenze ed esperienze",
      "skills.tech": "Tecnologie",
      "skills.soft": "Dalle esperienze di lavoro",
      "lvl.mid": "intermedio",
      "lvl.base": "base",
      "soft.1": "Cura del dettaglio",
      "soft.2": "Lavoro sotto pressione",
      "soft.3": "Affidabilità",
      "soft.4": "Lavoro in squadra",
      "soft.5": "Rispetto delle procedure",
      "soft.6": "Apprendimento autonomo",
      "tl.edu": "Formazione",
      "tl.uni.k": "In corso",
      "tl.uni.t": "Informatica · Sapienza Università di Roma",
      "tl.uni.d": "Corso di laurea in Informatica.",
      "tl.itis.k": "Diploma",
      "tl.itis.t": "Diploma in Informatica · ITIS John von Neumann, Roma",
      "tl.itis.d": "Istituto tecnico a indirizzo informatico, sede di via del Tufo.",
      "tl.eng.k": "Maggio 2024",
      "tl.eng.t": "Inglese B1 · Cambridge English Preliminary (PET)",
      "tl.eng.d": "Superato con 149 punti sulla Cambridge English Scale.",
      "tl.work": "Esperienze di lavoro",
      "tl.hosp.k": "Circa 3 mesi · in corso",
      "tl.hosp.t": "Cameriere · Casina Valadier, Circolo degli Esteri",
      "tl.hosp.d": "Servizio in sala in location di lusso a Roma, per eventi e clientela di alto livello, dove precisione e tempismo fanno la differenza.",
      "tl.sec.k": "1 mese",
      "tl.sec.t": "Addetto alla sicurezza · Fiera di Roma",
      "tl.sec.d": "Controllo degli accessi e vigilanza durante i concorsi pubblici, con il rispetto rigoroso di regole e procedure.",
      "contact.label": "// contatti",
      "contact.title": "Lavoriamo insieme",
      "contact.intro": "Hai un progetto, un'offerta di lavoro o vuoi solo fare due chiacchiere sul codice? Scrivimi, rispondo volentieri.",
      "contact.copy": "Copia",
      "contact.copied": "Copiata",
      "contact.where.k": "Dove",
      "contact.where.v": "Roma · in sede o da remoto",
      "footer": "Scritto a mano in HTML, CSS e JavaScript"
    },
    en: {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "hero.label": "// hi, I'm",
      "hero.role.prefix": "I build",
      "hero.role.sr": "I build apps with Flutter, software in C / C++, programs in Java and backends with Firebase",
      "hero.intro": "I'm {age} years old, I live in Rome and I study Computer Science at Sapienza University. I build mobile apps with Flutter and software with C++ and Java, almost all of it self-taught.",
      "hero.cta1": "See my projects",
      "about.label": "// about_me",
      "about.title": "Computers have always fascinated me",
      "about.p1": "Programming has always made me curious, and almost everything I know I taught myself, one project at a time. I graduated in Computer Science from ITIS John von Neumann in Rome and I'm now studying Computer Science at Sapienza University.",
      "about.p2": "Meanwhile I work as a waiter at venues like Casina Valadier and Circolo degli Esteri. It's a setting where precision, timing and calm matter, and those are the same qualities I bring to my code.",
      "about.p3": "Outside of studying and work I do boxing and I enjoy driving. I'm looking for a developer job, on-site in Rome or remote.",
      "facts.age.k": "Age",
      "facts.age.v": "{age} years old",
      "facts.city.k": "Based in",
      "facts.city.v": "Rome · on-site or remote",
      "facts.study.k": "Studies",
      "facts.study.v": "Computer Science, Sapienza University of Rome",
      "facts.lang.k": "Languages",
      "facts.lang.v": "Italian (native) · English B1 (Cambridge)",
      "cert.link": "View results ↗",
      "facts.status.k": "Availability",
      "facts.status.v": "Looking for a developer job",
      "projects.label": "// projects",
      "projects.title": "Selected projects",
      "projects.r8ed": "A platform for on-call hiring: employers find day workers, and people looking for work find short-term gigs.",
      "projects.twentyone": "A mobile app for Android and iOS that helps you build new habits through a guided 21-day journey, inspired by the idea that three weeks of consistency are enough to make a habit stick.",
      "projects.notepad": "A Java replica of the classic Windows Notepad: a text editor that opens, edits and saves files.",
      "projects.xbox": "A translation layer that lets Xbox games run on PC. It's the most ambitious project I'm working on.",
      "tag.recruiting": "Recruiting",
      "tag.wip": "In progress",
      "projects.view": "View code →",
      "projects.more": "More projects and updates on",
      "skills.label": "// skills",
      "skills.title": "Skills and experience",
      "skills.tech": "Technologies",
      "skills.soft": "From my work experience",
      "lvl.mid": "intermediate",
      "lvl.base": "basic",
      "soft.1": "Attention to detail",
      "soft.2": "Working under pressure",
      "soft.3": "Reliability",
      "soft.4": "Teamwork",
      "soft.5": "Following procedures",
      "soft.6": "Self-directed learning",
      "tl.edu": "Education",
      "tl.uni.k": "Ongoing",
      "tl.uni.t": "Computer Science · Sapienza University of Rome",
      "tl.uni.d": "Bachelor's degree in Computer Science.",
      "tl.itis.k": "Diploma",
      "tl.itis.t": "Diploma in Computer Science · ITIS John von Neumann, Rome",
      "tl.itis.d": "Technical high school specialising in computer science, via del Tufo campus.",
      "tl.eng.k": "May 2024",
      "tl.eng.t": "English B1 · Cambridge English Preliminary (PET)",
      "tl.eng.d": "Passed with a score of 149 on the Cambridge English Scale.",
      "tl.work": "Work experience",
      "tl.hosp.k": "About 3 months · ongoing",
      "tl.hosp.t": "Waiter · Casina Valadier, Circolo degli Esteri",
      "tl.hosp.d": "Table service at luxury venues in Rome, for events and high-end guests, where precision and timing make the difference.",
      "tl.sec.k": "1 month",
      "tl.sec.t": "Security staff · Fiera di Roma",
      "tl.sec.d": "Access control and supervision during public competitive exams, strictly following rules and procedures.",
      "contact.label": "// contact",
      "contact.title": "Let's work together",
      "contact.intro": "Have a project, a job offer, or just want to chat about code? Write to me, I'm happy to reply.",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.where.k": "Where",
      "contact.where.v": "Rome · on-site or remote",
      "footer": "Handwritten in HTML, CSS and JavaScript"
    }
  };

  var current = "it";

  // Effetto macchina da scrivere sotto il nome
  var phrases = {
    it: ["app con Flutter", "software in C / C++", "programmi in Java", "backend con Firebase"],
    en: ["apps with Flutter", "software in C / C++", "programs in Java", "backends with Firebase"]
  };
  var typedEl = document.getElementById("typed");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var typeTimer = null;

  function startTyping(lang) {
    clearTimeout(typeTimer);
    var list = phrases[lang];
    var i = 0;
    var text = list[0];
    typedEl.textContent = text;
    if (reduceMotion) return;

    function tick(deleting) {
      if (deleting) {
        text = text.slice(0, -1);
        typedEl.textContent = text;
        if (text.length === 0) {
          i = (i + 1) % list.length;
          typeTimer = setTimeout(function () { tick(false); }, 350);
        } else {
          typeTimer = setTimeout(function () { tick(true); }, 35);
        }
      } else {
        var target = list[i];
        text = target.slice(0, text.length + 1);
        typedEl.textContent = text;
        if (text === target) {
          typeTimer = setTimeout(function () { tick(true); }, 2200);
        } else {
          typeTimer = setTimeout(function () { tick(false); }, 60 + Math.random() * 50);
        }
      }
    }
    typeTimer = setTimeout(function () { tick(true); }, 2200);
  }

  function setLang(lang) {
    if (!dict[lang]) lang = "it";
    current = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = dict[lang][el.getAttribute("data-i18n")];
      if (text != null) el.textContent = text.replace("{age}", AGE);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    startTyping(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "it").slice(0, 2).toLowerCase();
  setLang(saved || (browser === "it" ? "it" : "en"));

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  // Copia email
  var btn = document.getElementById("copy-email");
  var email = document.getElementById("email");
  btn.addEventListener("click", function () {
    var text = email.textContent.trim();
    function done() {
      btn.textContent = dict[current]["contact.copied"];
      setTimeout(function () { btn.textContent = dict[current]["contact.copy"]; }, 1800);
    }
    function fallback() {
      var r = document.createRange();
      r.selectNodeContents(email);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
