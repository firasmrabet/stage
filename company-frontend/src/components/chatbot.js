import React, { useState, useEffect, useRef } from "react";
import { FaRobot } from "react-icons/fa"; // Import robot icon from react-icons

// Local knowledge base seeded from site pages (no external API or DB)
// base KB entries
const knowledgeBase = [
  {
    id: "home-overview",
    title: "Présentation de Bedoui Elec",
    text: "Bedoui Elec propose des solutions de transformation électrique, maintenance, installation et conseil. Spécialisée en tableaux électriques, assistance et maintenance, postes transformateurs, modifications tarifaires et bancs de condensateurs.",
    url: "/",
    section: "#company-info",
  },
  {
    id: "mission",
    title: "Mission",
    text: "Notre mission: fiabilité, innovation, sécurité et personnalisation des solutions électriques pour l'industrie et le tertiaire.",
    url: "/",
    section: "#mission",
  },
  {
    id: "offerings",
    title: "Prestations principales",
    text: "Prestations: tableaux électriques, services de maintenance, installations électriques industrielles, éclairage industriel, postes transformateurs (diagnostic, régénération, tests), et bancs de condensateurs.",
    url: "/works",
    section: "#ProductsServices",
  },
  {
    id: "works-overview",
    title: "Produits et références",
    text: "Nous présentons une gamme de produits et références: équipements, services liés aux transformateurs, réalisations clients et études techniques visibles dans la section 'Our Works'.",
    url: "/works",
    section: "#References",
  },
  {
    id: "about-history",
    title: "À propos / Historique",
    text: "Informations sur l'histoire et l'expérience de l'entreprise, ses clients et ses fournisseurs: expertise, années de service et cas concrets présentés.",
    url: "/about",
    section: "#",
  },
  {
    id: "hours",
    title: "Horaires",
    text: "Horaires société: Lun-Ven 08:00-17:00 (pause déjeuner 12:00-13:00). Industrie: 07:30-17:00 (pause 13:00-14:00). Fermé le dimanche.",
    url: "/about",
    section: "#",
  },
];

// enrich KB from product and references constants
try {
  // eslint-disable-next-line global-require
  const { productsAndServices, references } = require("../constants/product");
  productsAndServices.forEach((p, i) => {
    knowledgeBase.push({ id: `prod-${i}`, title: p.title, text: p.description, url: "/works", section: "#ProductsServices" });
  });
  references.forEach((r, i) => {
    knowledgeBase.push({ id: `ref-${i}`, title: `Référence ${r.client}`, text: r.details, url: "/works", section: "#References" });
  });
} catch (e) {
  // ignore if require fails in build-time environment
}
// rebuild vectors to include appended entries (initialized later after helper functions are defined)

const tokenize = (s) =>
  s
    .toLowerCase()
    .replace(/[\W_]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

// synonyms map: variant -> canonical
const synonymGroups = {
  prestation: ["service", "services", "prestations", "prestation"],
  realisation: ["réalisation", "réalisations", "works", "work", "projets", "réaliser"],
  horaire: ["horaires", "horaire", "ouverture", "heures", "opening"],
  transformateur: ["transformateur", "transformateurs", "poste", "postes"],
  maintenance: ["maintenance", "entretien"],
};

// reverse lookup: token -> canonical
const reverseSynonym = {};
for (const k of Object.keys(synonymGroups)) {
  reverseSynonym[k] = k;
  synonymGroups[k].forEach((v) => (reverseSynonym[v] = k));
}

const normalizeToken = (t) => {
  return reverseSynonym[t] || t;
};

const bagOfWords = (tokens) => {
  const map = {};
  tokens.forEach((t) => (map[t] = (map[t] || 0) + 1));
  return map;
};

const dot = (a, b) => {
  let s = 0;
  for (const k in a) if (b[k]) s += a[k] * b[k];
  return s;
};

const norm = (a) => Math.sqrt(Object.values(a).reduce((p, v) => p + v * v, 0));

const cosine = (a, b) => {
  const n = norm(a) * norm(b);
  if (n === 0) return 0;
  return dot(a, b) / n;
};

// Build KB vectors (call after KB enrichment)
const buildKbVectors = () =>
  knowledgeBase.map((entry) => {
    const tokens = tokenize((entry.title || "") + " " + (entry.text || "")).map(normalizeToken);
    return {
      ...entry,
      vec: bagOfWords(tokens),
    };
  });

let kbVectors = buildKbVectors();

const findBestMatch = (query) => {
  const qTokensRaw = tokenize(query);
  const qTokens = qTokensRaw.map(normalizeToken);
  const qVec = bagOfWords(qTokens);
  let best = { score: 0, entry: null };
  for (const e of kbVectors) {
    // base score by cosine
    let s = cosine(qVec, e.vec);
    // boost if any token (or its canonical) matches a term in the entry
    for (const t of qTokens) {
      if (e.vec[t]) s += 0.14; // boost
    }
    if (s > best.score) best = { score: s, entry: e };
  }
  return best;
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesRef = useRef(null);

  // Language-aware initial greetings
  const greetingsByLang = {
    fr: "Bonjour 👋 Je suis le chat de Bedoui Elec. Comment puis-je vous aider ?",
    en: "Hello 👋 I'm Bedoui Elec's chat. How can I help you?",
    ar: "مرحباً 👋 أنا روبوت دردشة Bedoui Elec. كيف أستطيع مساعدتك؟",
    'ar-TN': "عسلامة 👋 كيف نجم نعاونك؟",
  };

  const detectSiteLang = () => {
    // 1) prefer <html lang="..."> if present
    try {
      const htmlLang = document.documentElement.getAttribute('lang');
      if (htmlLang) return htmlLang.split('-')[0];
    } catch (e) {}
    // 2) fallback to localStorage (some apps store chosen lang)
    try {
      const stored = localStorage.getItem('i18nextLng') || localStorage.getItem('lang');
      if (stored) return stored.split('-')[0];
    } catch (e) {}
    // 3) finally use browser setting
    try {
      const nav = navigator.language || navigator.userLanguage || 'en';
      return nav.split('-')[0];
    } catch (e) {
      return 'en';
    }
  };

  // load persisted state (messages + isOpen)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("chat_messages");
      const open = localStorage.getItem("chat_isOpen");
      if (raw) {
        const parsed = JSON.parse(raw);
        // normalize legacy shape {text,sender} to structured messages
        const normalized = parsed.map((m) => {
          if (m && (m.kind || m.text === undefined)) return m; // already structured
          if (m && typeof m.text === "string") return { sender: m.sender || "bot", kind: "text", text: m.text, ts: m.ts || Date.now() };
          return m;
        });
        setMessages(normalized);
      }
      if (open === "1") setIsOpen(true);
    } catch (e) {
      // ignore
    }
  }, []);

  // persist messages and isOpen
  useEffect(() => {
    try {
      localStorage.setItem("chat_messages", JSON.stringify(messages));
      localStorage.setItem("chat_isOpen", isOpen ? "1" : "0");
    } catch (e) {
      // ignore
    }
  }, [messages, isOpen]);

  // When opening the chat, inject a localized initial bot message if chat was empty
  useEffect(() => {
    if (isOpen) {
      // only send initial message if there are no messages or last message isn't the greeting
      const hasMessages = messages && messages.length > 0;
      const last = hasMessages ? messages[messages.length - 1] : null;
      const lang = detectSiteLang();
      const greeting = greetingsByLang[lang] || greetingsByLang[lang.split('-')[0]] || greetingsByLang.fr || greetingsByLang.en;
      // avoid duplicating the same greeting
      if (!hasMessages || (last && last.sender !== 'bot')) {
        const botMsg = { sender: 'bot', kind: 'text', text: greeting, ts: Date.now() };
        // append greeting after a tiny delay so UI flips open first
        setTimeout(() => setMessages((prev) => [...prev, botMsg]), 150);
      }
    }
  }, [isOpen]);

  // auto-scroll when messages change
  useEffect(() => {
    if (messagesRef.current) {
      // scroll to bottom smoothly
      messagesRef.current.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  // Define website redirections (you can adjust these based on your site's structure)
  const redirections = [
    { name: "Accueil", url: "/" },
    { name: "Mission", url: "/#mission" },
    { name: "Prestations", url: "/works#ProductsServices" },
    { name: "Réalisations", url: "/works#References" },
    { name: "À propos", url: "/about" },
    { name: "Contact", url: "/contact" },
  ];

  const handleSendMessage = () => {
  if (input.trim()) {
  const query = input;
  // add structured user message
  const userMessage = { sender: "user", kind: "text", text: query, ts: Date.now() };
  setMessages((prev) => [...prev, userMessage]);
  setInput("");

      // greetings shortcut
      const greetings = ["hello", "hi", "hey", "salut", "bonjour", "salam", "marhaba", "مرحبا", "عسلامة"];
      const lowerInput = query.toLowerCase();
      const isGreeting = greetings.some((g) => lowerInput.includes(g));

      // quick affirmative detection to follow-up fallback question
      const affirmatives = ["oui", "yes", "y", "ok", "d'accord", "d accord", "si", "okey", "ya"];
      const isAffirmative = affirmatives.some((a) => lowerInput === a || lowerInput.includes(a));
      const lastBotMsg = messages.slice().reverse().find((m) => m && m.sender === "bot");

      if (isAffirmative && lastBotMsg && lastBotMsg.kind === "text" && lastBotMsg.text && lastBotMsg.text.toLowerCase().includes("dirige")) {
        // user said yes to being redirected to Contact
        setTimeout(() => {
          const navMsg = { sender: "bot", kind: "text", text: "Je vous y dirige...", ts: Date.now() };
          setMessages((prev) => [...prev, navMsg]);
          try { window.history.pushState({}, "", "/contact"); window.dispatchEvent(new PopStateEvent('popstate')); } catch (e) {}
          setTimeout(() => { window.location.href = "/contact"; }, 250);
        }, 250);
        return;
      }

      setTimeout(() => {
        if (isGreeting) {
          // structured links message
          const linksMsg = { sender: "bot", kind: "links", links: redirections, ts: Date.now() };
          setMessages((prev) => [...prev, linksMsg]);
          return;
        }

        // Attempt to answer from local KB
        const match = findBestMatch(query);
        // threshold tuned for simple bag-of-words
        const threshold = 0.12;
        if (match.entry && match.score >= threshold) {
          const entry = match.entry;
          // structured answer message (serializable)
          const answerMsg = {
            sender: "bot",
            kind: "answer",
            entryId: entry.id,
            title: entry.title,
            text: entry.text,
            url: entry.url,
            section: entry.section,
            ts: Date.now(),
          };
          setMessages((prev) => [...prev, answerMsg]);
        } else {
          // friendly fallback offering related keywords and contact
            const keywords = Object.keys(reverseSynonym).slice(0,6).join(", ");
            const fallbackMsg = { sender: "bot", kind: "text", text: `Je peux vous aider avec des sujets comme : ${keywords}. Souhaitez-vous que je vous dirige vers la page Contact pour en discuter en détail ?`, ts: Date.now() };
            setMessages((prev) => [...prev, fallbackMsg]);
        }
      }, 350);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-colors z-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 10h.01M12 10h.01M16 10h.01M9 16h6m-7 4h8a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-white rounded-lg shadow-xl flex flex-col z-50">
          {/* Chat Header */}
          <div className="bg-green-600 text-white p-3 rounded-t-lg flex justify-between items-center">
            <h3 className="font-bold">Chat with Us</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div ref={messagesRef} className="flex-1 p-3 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 ${
                  msg.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <div
                  className={`inline-flex items-start ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <FaRobot className="text-gray-500 mr-2 mt-1" />
                  )}
                  <span
                    className={`inline-block p-2 rounded-lg ${
                      msg.sender === "user"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {/* render by kind */}
                    {msg.kind === "text" && msg.text}
                    {msg.kind === "links" && (
                      <div>
                        <p className="mb-2">Bonjour, voici les sections principales :</p>
                        <ul className="list-disc pl-4 mt-2">
                          {msg.links.map((l, i) => (
                            <li key={i}>
                              <a
                                href={l.url}
                                className="text-blue-600 hover:underline"
                                onClick={(e) => {
                                  e.preventDefault();
                                  try { window.history.pushState({}, "", l.url); window.dispatchEvent(new PopStateEvent('popstate')); } catch(e){}
                                  const target = document.querySelector(l.url.split("#")[1] ? `#${l.url.split("#")[1]}` : "body");
                                  if (target) {
                                    setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
                                  } else {
                                    // fallback: navigate the browser to the url
                                    setTimeout(() => { window.location.href = l.url; }, 250);
                                  }
                                }}
                              >
                                {l.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {msg.kind === "answer" && (
                      <div>
                        <p className="mb-2"><strong>{msg.title}</strong></p>
                        <p className="text-sm text-gray-700 mb-3">{msg.text}</p>
                        <div className="flex gap-2">
                          <button
                            className="px-3 py-1 bg-green-600 text-white rounded"
                            onClick={() => {
                              try { window.history.pushState({}, "", msg.url + (msg.section || "")); window.dispatchEvent(new PopStateEvent('popstate')); } catch(e){}
                              const target = document.querySelector(msg.section || "body");
                              if (target) {
                                setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
                              } else {
                                setTimeout(() => { window.location.href = msg.url + (msg.section || ""); }, 250);
                              }
                            }}
                          >
                            Aller à la section
                          </button>
                          <button
                            className="px-3 py-1 bg-white border border-gray-300 rounded text-sm"
                            onClick={() => { window.location.href = "/contact"; }}
                          >
                            Contacter
                          </button>
                        </div>
                      </div>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-3 border-t">
            <div className="flex">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="text-black flex-1 p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="Posez une question ou tapez une commande..."
              />
              <button
                onClick={handleSendMessage}
                className="bg-green-600 text-white p-2 rounded-r-lg hover:bg-green-700"
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;