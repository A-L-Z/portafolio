(() => {
  const root = document.documentElement;
  const storageKey = "ak-lang";
  const translations = {
    es: {
      "ak.role.value": "Diseño y desarrollo",
      "ak.manual": "Copia con el teclado",
      "ak.portfolio": "Portafolio",
      "ak.latest": "Última versión",
      "ak.version": "Versión",
      "ak.dl.btn": "Descargar",
      "ak.dl.win": "Windows 10 y 11 (64 bits)",
      "ak.dl.mac": "Mac con Apple Silicon (M1–M4)",
      "ak.dl.linux": "Ubuntu, Debian y derivados (64 bits)",
      "ak.copy": "Copiar",
      "ak.copied": "Copiado",
      "ak.f1.t": "Varios proyectos a la vez",
      "ak.f1.d": "Las tareas siguen al cerrar el proyecto. En Inicio ves qué hace cada uno.",
      "ak.f2.t": "La IA en vivo",
      "ak.f2.d": "Ves qué lee, edita y ejecuta la IA y la corriges a media tarea.",
      "ak.f3.t": "Especificación primero",
      "ak.f3.d": "Apruebas requisitos, diseño y tareas antes de programar.",
      "ak.f4.t": "Revisas cada cambio",
      "ak.f4.d": "Ves líneas + y −, puntos de restauración y pruebas automáticas.",
      "ak.f5.t": "Ojos",
      "ak.f5.d": "La IA revisa capturas de escritorio, tableta y móvil y corrige fallos visuales.",
      "ak.f6.t": "Pull requests",
      "ak.f6.d": "Ves el diff, comentas en línea y pides una revisión con IA.",
      "ak.f7.t": "Automatizaciones",
      "ak.f7.d": "Al guardar, revisa seguridad y pruebas. También trabaja en issues de GitHub.",
      "ak.f8.t": "Cualquier agente",
      "ak.f8.d": "Usa Claude Code, Codex, Grok, Gemini o agentes ACP.",
      "ak.f9.t": "IA local",
      "ak.f9.d": "Usa Ollama o LM Studio sin conexión a internet.",
      "ak.priv.telemetry": "Sin telemetría: Arkon no envía datos por su cuenta.",
      "ak.priv.accounts": "Usas tus propias cuentas; nada pasa por servidores de Arkon.",
      "ak.faq.signed.q": "¿Es seguro instalarlo si no está firmado?",
      "ak.faq.signed.a": "Sí. Firmar cuesta dinero y Arkon es gratis. Los instaladores se compilan en GitHub a la vista de todos, cada versión publica sus huellas SHA-256 y Arkon las comprueba al actualizarse.",
      "ak.sup.link": "Apoyar",
      "ak.sup.intro": "También ayuda mucho",
      "ak.sup.star": "darle una estrella en GitHub",
      "ak.sup.issues": "reportar errores",
      "ak.sup.share": "y contarle a otros programadores.",
      "ak.sup.title": "Apoya a Arkon",
      "ak.sup.text": "Arkon es gratis y de código abierto, y lo hago yo solo. Desarrollarlo cuesta: pruebo cada versión con Claude y Codex, que consumen tokens, y compilo los instaladores para Windows, Mac y Linux. Si Arkon te ahorra tiempo, tu apoyo me ayuda a seguir: nuevas funciones, la versión para Android y firmar los instaladores para que no salgan avisos.",
      "ak.sponsor": "Patrocinar en GitHub",
      "ak.paypal": "Donar con PayPal",
      "ak.sup.note": "GitHub Sponsors permite apoyo mensual o de una sola vez. PayPal sirve para una donación única.",
      "ak.plan": "Plan de Claude",
      "ak.code": "Código de Codex",
      "ak.review": "Revisión",
      "ak.api": "Arkon también se puede usar como extensión de VS Code.",
      "ak.control": "Cambios",
      "ak.diff": "Puedes revisar los cambios antes de aceptarlos.",
      "proj.title": "Proyectos",
      "proj.count": "03 proyectos",
      "proj.cta": "Ver caso de estudio →",
      "proj.arkon.line": "Editor de código con IA, gratis y de código abierto.",
      "proj.arkon.alt": "Interfaz del editor de código Arkon con asistente de IA",
      "proj.arkon.badge": "Código abierto",
      "proj.arkon.ai": "IA",
      "proj.bolt.line": "Consola para un proveedor de internet inalámbrico: clientes, cobranza y control de MikroTik.",
      "proj.bolt.alt": "Ilustración de una red inalámbrica de Bolt Internet",
      "proj.credi.line": "Sistema de microcréditos en producción: clientas, préstamos, cobranza en campo y contratos en PDF.",
      "proj.credi.alt": "Panel de Credi Mujer con información de clientas, préstamos y pagos",
      "pj.role": "Rol",
      "pj.year": "Año",
      "pj.status": "Estado",
      "pj.tech": "Tecnologías",
      "pj.architecture": "Arquitectura",
      "pj.decisions": "Decisiones técnicas",
      "pj.back": "← Volver a proyectos",
      "pj.contact": "Contactar",
    },
    en: {
      "ak.role.value": "Design and development",
      "ak.manual": "Copy with your keyboard",
      "ak.portfolio": "Portfolio",
      "ak.latest": "Latest release",
      "ak.version": "Version",
      "ak.dl.btn": "Download",
      "ak.dl.win": "Windows 10 and 11 (64-bit)",
      "ak.dl.mac": "Mac with Apple Silicon (M1–M4)",
      "ak.dl.linux": "Ubuntu, Debian and derivatives (64-bit)",
      "ak.copy": "Copy",
      "ak.copied": "Copied",
      "ak.f1.t": "Multiple projects at once",
      "ak.f1.d": "Tasks keep running when you close a project. Track each one in Home.",
      "ak.f2.t": "AI in real time",
      "ak.f2.d": "See what AI reads, edits and runs. Steer it mid-task.",
      "ak.f3.t": "Specs first",
      "ak.f3.d": "Approve requirements, design and tasks before coding starts.",
      "ak.f4.t": "Review every change",
      "ak.f4.d": "See lines added (+) and removed (−), restore points and automated tests.",
      "ak.f5.t": "Eyes",
      "ak.f5.d": "AI checks desktop, tablet and mobile screenshots and fixes visual issues.",
      "ak.f6.t": "Pull requests",
      "ak.f6.d": "View the diff, comment on lines and request an AI review.",
      "ak.f7.t": "Automations",
      "ak.f7.d": "Checks security and runs tests on save. Works on GitHub issues too.",
      "ak.f8.t": "Any agent",
      "ak.f8.d": "Use Claude Code, Codex, Grok, Gemini or ACP agents.",
      "ak.f9.t": "Local AI",
      "ak.f9.d": "Use Ollama or LM Studio offline.",
      "ak.priv.telemetry": "No telemetry. Arkon never sends data on its own.",
      "ak.priv.accounts": "You use your own accounts. Nothing goes through Arkon’s servers.",
      "ak.faq.signed.q": "Is it safe to install Arkon if it’s unsigned?",
      "ak.faq.signed.a": "Yes. Code signing costs money, and Arkon is free. The installers are built publicly on GitHub. Each release includes SHA-256 checksums, and Arkon verifies them when it updates.",
      "ak.sup.link": "Support",
      "ak.sup.intro": "You can also help by",
      "ak.sup.star": "starring Arkon on GitHub",
      "ak.sup.issues": "reporting bugs",
      "ak.sup.share": "and telling other developers about it.",
      "ak.sup.title": "Support Arkon",
      "ak.sup.text": "Arkon is free and open source, and I build it on my own. Development costs money. I test each release with Claude and Codex, which use tokens, and build installers for Windows, Mac and Linux. If Arkon saves you time, your support helps me keep adding features, build the Android version and sign the installers so you won’t see warnings.",
      "ak.sponsor": "Sponsor on GitHub",
      "ak.paypal": "Donate with PayPal",
      "ak.sup.note": "GitHub Sponsors lets you give monthly or as a one-time gift. PayPal is for a one-time donation.",
      "ak.plan": "Claude plan",
      "ak.code": "Codex code",
      "ak.review": "Review",
      "ak.api": "Arkon can also run as a VS Code extension.",
      "ak.control": "Changes",
      "ak.diff": "You can review changes before accepting them.",
      "proj.title": "Projects",
      "proj.count": "03 projects",
      "proj.cta": "View case study →",
      "proj.arkon.line": "A free, open-source AI code editor.",
      "proj.arkon.alt": "Arkon code editor interface with an AI assistant",
      "proj.arkon.badge": "Open source",
      "proj.arkon.ai": "AI",
      "proj.bolt.line": "A console for a wireless internet provider to manage customers, collections, and MikroTik devices.",
      "proj.bolt.alt": "Illustration of a Bolt Internet wireless network",
      "proj.credi.line": "A microloan system in production for managing clients, loans, field collections, and PDF contracts.",
      "proj.credi.alt": "Credi Mujer dashboard with client, loan, and payment information",
      "pj.role": "Role",
      "pj.year": "Year",
      "pj.status": "Status",
      "pj.tech": "Technologies",
      "pj.architecture": "Architecture",
      "pj.decisions": "Technical decisions",
      "pj.back": "← Back to projects",
      "pj.contact": "Get in touch",
    },
  };

  function isSupported(language) {
    return language === "es" || language === "en";
  }

  function savedLanguage() {
    try {
      const language = localStorage.getItem(storageKey);
      return isSupported(language) ? language : localStorage.getItem("arkon-language");
    } catch {
      return null;
    }
  }

  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  const saved = savedLanguage();
  root.lang = isSupported(requestedLanguage) ? requestedLanguage
    : isSupported(saved) ? saved
    : isSupported(root.lang) ? root.lang
    : "es";

  window.portfolioT = (key) => {
    const messages = isSupported(root.lang) ? translations[root.lang] : translations.es;
    return typeof key === "string" && Object.hasOwn(messages, key) ? messages[key] : "";
  };

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("language-toggle");
    const links = document.querySelectorAll("[data-language-link]");

    function updateLanguage() {
      for (const element of document.querySelectorAll("[data-text-es][data-text-en]")) {
        element.textContent = element.getAttribute(`data-text-${root.lang}`);
      }
      for (const attribute of ["alt", "aria-label", "content"]) {
        for (const element of document.querySelectorAll(`[data-${attribute}-${root.lang}]`)) {
          element.setAttribute(attribute, element.getAttribute(`data-${attribute}-${root.lang}`));
        }
      }
      const messages = translations[root.lang];
      for (const element of document.querySelectorAll("[data-i18n]")) {
        const key = element.dataset.i18n;
        if (Object.hasOwn(messages, key)) element.textContent = messages[key];
      }
      for (const element of document.querySelectorAll("[data-i18n-alt]")) {
        const key = element.dataset.i18nAlt;
        if (Object.hasOwn(messages, key)) element.setAttribute("alt", messages[key]);
      }
      for (const element of document.querySelectorAll("[data-i18n-content]")) {
        element.content = messages[element.dataset.i18nContent];
      }
      for (const link of links) {
        const url = new URL(link.href);
        url.searchParams.set("lang", root.lang);
        link.href = url.href;
      }
      document.dispatchEvent(new Event("portfolio-language-change"));
    }

    button?.addEventListener("click", () => {
      root.lang = root.lang === "es" ? "en" : "es";
      const url = new URL(location.href);
      url.searchParams.set("lang", root.lang);
      history.replaceState(history.state, "", url);
      try {
        localStorage.setItem(storageKey, root.lang);
      } catch {
        // El idioma se conserva en la URL si el navegador bloquea el almacenamiento.
      }
      updateLanguage();
    });

    window.addEventListener("pageshow", (event) => {
      const language = savedLanguage();
      if (event.persisted && isSupported(language) && language !== root.lang) {
        root.lang = language;
        updateLanguage();
      }
    });

    updateLanguage();
    if (button) button.hidden = false;
  });
})();
