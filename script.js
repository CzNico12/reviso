(function () {
  "use strict";

  /* ============================================================
     RÉVISO — Prof Hibou (IA locale) + fiches de révision
     ============================================================ */

  const $ = (s) => document.querySelector(s);

  const chatBox = $("#chatBox");
  const chipsBox = $("#chatChips");
  const chatForm = $("#chatForm");
  const chatInput = $("#chatInput");
  const lessonsGrid = $("#lessonsGrid");
  const fichesGrid = $("#fichesGrid");
  const ficheCount = $("#ficheCount");
  const preview = $("#createPreview");
  const btnGenerate = $("#btnGenerate");
  const btnSample = $("#btnSample");
  const notesText = $("#notesText");
  const notesFile = $("#notesFile");
  const matiereInput = $("#matiereInput");
  const toast = $("#toast");

  const uid = () => Math.random().toString(36).slice(2, 10);

  const norm = (s) =>
    String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const COLORS = {
    maths: "#8b5cf6",
    sciences: "#10b981",
    histoire: "#f59e0b",
    francais: "#fb7185",
  };

  const SUBJECTS = {
    maths: "🔢 Mathématiques",
    sciences: "🔬 Sciences",
    histoire: "📜 Histoire",
    francais: "✍️ Français",
  };

  /* ============ BIBLIOTHÈQUE DE LEÇONS (niveau 6 ans) ============ */

  const KB = [
    {
      id: "pythagore",
      subject: "maths",
      title: "Théorème de Pythagore",
      emoji: "🔺",
      keywords: ["pythagore", "pytagore", "hypotenuse", "triangle rectangle"],
      blurb: "Le secret des triangles avec un coin bien droit, et un carré magique caché sur le côté le plus long.",
      level0: "Imagine un triangle qui a un coin parfaitement droit, comme le coin de ta feuille. Le côté de devant, le super long, s'appelle l'hypoténuse. On colle un grand carré dessus, et un petit carré sur chacune des deux autres lignes. Alors le grand carré est toujours rempli EXACTEMENT comme les deux petits carrés mis ensemble ! C'est comme une recette de pâte à sel : le gros = les deux petits.",
      level1: "Dans un triangle rectangle (il a un angle droit, comme le coin d'une feuille), le côté en face de l'angle droit est le plus long : c'est l'hypoténuse. Le théorème dit : si tu poses un carré sur chaque côté, l'aire du carré de l'hypoténuse est égale à la somme des aires des deux autres carrés.\nFormule : le carré de la grande ligne = le carré de la ligne 1 + le carré de la ligne 2. On l'écrit : a² + b² = c², avec c la plus longue.",
      formula: "a² + b² = c²",
      example: "a = 3 et b = 4 → 3² + 4² = 9 + 16 = 25. La racine de 25, c'est 5 : l'hypoténuse vaut 5. C'est le fameux triangle 3-4-5 !",
      points: [
        "L'hypoténuse est toujours le côté LE PLUS LONG.",
        "La formule ne marche que dans un triangle RECTANGLE (avec un coin droit).",
        "a² veut dire a × a. Exemple : 3² = 3 × 3 = 9.",
        "Ça sert à mesurer des diagonales ou vérifier un angle droit exactement.",
      ],
    },
    {
      id: "thales",
      subject: "maths",
      title: "Théorème de Thalès",
      emoji: "📐",
      keywords: ["thales", "proportion", "parallele"],
      blurb: "Des triangles jumeaux, l'un petit et l'autre grand : la clé pour mesurer les immeubles sans monter dessus.",
      level0: "Imagine un petit triangle bleu coincé dans un grand triangle. Si leurs bords vont tous dans le même sens (parallèles), alors le petit est exactement une mini-copie du grand ! Comme une photo qu'on agrandit : tout devient 2 fois plus grand, ou 3 fois plus grand, partout pareil.",
      level1: "Thalès compare deux triangles emboutis l'un dans l'autre, quand deux droites sont parallèles (elles vont dans le même sens, jamais elles se touchent). Alors toutes les fractions des côtés correspondants sont égales : côté petit / côté grand = côté petit / côté grand.\n\nUtilisation magique : tu peux calculer la hauteur d'un arbre, d'un pylône ou d'une pyramide sans jamais monter dessus. Il suffit de mesurer le mini-côté dans le grand.",
      formula: "Si BC // DE : AB/AD = AC/AE = BC/DE",
      example: "AB = 2, AD = 6 (3 × plus grand) et AC = 3 → AE = AC × 3 = 9.",
      points: [
        "Il faut deux droites PARALLÈLES : elles ne se touchent jamais.",
        "On compare avec des fractions : petit / grand = petit / grand.",
        "Les deux triangles ont les mêmes angles, comme des photos agrandies.",
        "Parfait pour mesurer la hauteur d'un arbre sans l'escalader !",
      ],
    },
    {
      id: "fractions",
      subject: "maths",
      title: "Les fractions",
      emoji: "🍰",
      keywords: ["fraction", "fractions", "numerateur", "denominateur", "nombre fractionnaire"],
      blurb: "Partager un gâteau proprement : le chiffre du bas coupe, le chiffre du haut choisit les parts.",
      level0: "Un gâteau ! Le chiffre du bas dit en combien de morceaux on le coupe, le chiffre du haut dit combien de morceaux tu prends. 2 sur 3, c'est : le gâteau coupé en 3 parts, et tu en prends 2. Comme au goûter, on se régale !",
      level1: "Une fraction décrit les parts d'un gâteau :\n• Numérateur (en haut) : les part que je prends.\n• Dénominateur (en bas) : en combien de parts égales tout est coupé (plus c'est grand, plus les parts sont petites).\n\nPour additionner, il faut des parts identiques : 1/2 + 1/4 devient 2/4 + 1/4 = 3/4.\nPour multiplier, on multiplie les hauts entre eux et les bas entre eux : (a/b) × (c/d) = (a×c)/(b×d).",
      formula: "a/b → a parts sur b au total",
      example: "1/2 + 1/4 = 2/4 + 1/4 = 3/4. Et 1/2 × 1/4 = 1/8 (la moitié d'un quart !).",
      points: [
        "Le dessous (dénominateur) ne change jamais quand on additionne.",
        "Si le haut = le bas, la fraction vaut 1 (le gâteau entier !).",
        "Plus le dénominateur est grand, plus les parts sont petites.",
        "Pour comparer : mets les deux fractions sur le même dénominateur.",
      ],
    },
    {
      id: "pourcentages",
      subject: "maths",
      title: "Les pourcentages",
      emoji: "💯",
      keywords: ["pourcent", "pourcentage", "pourcents", "%"],
      blurb: "« Pour-cent » veut dire sur cent : un et moins 100 petits carreaux, une astuce pour ne jamais te tromper.",
      level0: "Pour-cent veut dire : sur cent. Si tu as 100 bonbons et que tu en donnes 15, tu as donné 15 % de tes bonbons. 50 % c'est la moitié, 100 % c'est tout, et 0 % c'est rien du tout. Facile comme bonjour !",
      level1: "Le symbole % signifie « sur cent ». 50 % = la moitié, 25 % = un quart, 100 % = le tout, 75 % = trois quarts.\n\nPour calculer x % d'un nombre : nombre × x ÷ 100.\nExemple : 20 % de 80 € = 80 × 20 ÷ 100 = 16 €. C'est le rabais de tes soldes préférées !",
      formula: "x % de N = N × x ÷ 100",
      example: "30 % de 60 = 60 × 30 ÷ 100 = 18.",
      points: [
        "% veut dire « sur cent ».",
        "50 % = la moitié, 25 % = un quart, 100 % = tout.",
        "Calcul rapide : multiplier par x puis diviser par 100.",
        "Astuce magique : 10 % = je divise par 10 !",
      ],
    },
    {
      id: "vitesse",
      subject: "sciences",
      title: "La vitesse moyenne",
      emoji: "🚗",
      keywords: ["vitesse", "distance", "duree", "temps", "km/h"],
      blurb: "Quelle distance en quelle durée ? La fameuse formule v = d / t, comme un super-héros qui court.",
      level0: "La vitesse, c'est la distance qu'on avance pendant un temps. Si en 1 seconde tu avances de 2 mètres, ta vitesse c'est 2 mètres par seconde. Si tu cours plus vite, tu fais plus de mètres dans la même secouer !",
      level1: "La vitesse moyenne se calcule en divisant la distance parcourue par la durée :\n\nVitesse = Distance ÷ Durée (v = d / t).\n\nÀ l'envers : distance = vitesse × durée (d = v × t) et durée = distance ÷ vitesse.\nOn écrit km/h pour « kilomètres par heure » : à 60 km/h, on fait 60 km en 1 heure.",
      formula: "v = d ÷ t",
      example: "120 km parcourus en 2 h → v = 120 ÷ 2 = 60 km/h.",
      points: [
        "La formule magique : v = d ÷ t.",
        "km/h veut dire kilomètres EN chaque heure.",
        "Pour retrouver la distance : multiplie la vitesse par le temps.",
        "Attention aux unités : convertis les minutes en heures (30 min = 0,5 h).",
      ],
    },
    {
      id: "photosynthese",
      subject: "sciences",
      title: "La photosynthèse",
      emoji: "🌱",
      keywords: ["photosynthese", "plante", "chlorophylle", "solaire", "chloroplaste"],
      blurb: "Les plantes font leur petit-déjeuner au Soleil. Elles avalent du CO2 et sortent de l'oxygène à nous.",
      level0: "Les plantes sont des petites cuisinières ! Elles mettent dans leur assiette de l'eau, du gaz (le CO2) et la lumière du Soleil, et elles fabriquent leur propre sucre pour manger. En échange, elles relâchent de l'air bien frais pour nous. Merci les plantes !",
      level1: "La photosynthèse, c'est LA recette secrète des plantes : dans leurs feuilles vertes (la chlorophylle = le vert), elles mélangent :\n• l'eau (prise toujours les racines),\n• le CO2 (le gaz dans l'air),\n• la lumière du Soleil.\n\nEt elles fabriquent : du sucre (leur nourriture, et un peu la nôtre dans les fruits !) et de l'oxygène (l'air qu'on respire). Sans plantes, pas de goûter et pas d'air !",
      formula: "Eau + CO₂ + lumière → sucre + oxygène",
      example: "Un arbre relâche de l'oxygène, on respire, on expulse du CO2, l'arbre le mange : le grand prix du recyclage. ♻️",
      points: [
        "Sans la lumière du Soleil, la plante s'arrête : elle ne fabrique rien.",
        "Le vert des feuilles = pas un jouet : c'est la chlorophylle, la mini-usine.",
        "La plante respire à l'envers de nous : elle avale le CO2.",
        "Le sucre fabriqué se promène dans les fruits et les légumes.",
      ],
    },
    {
      id: "revolution",
      subject: "histoire",
      title: "La Révolution française",
      emoji: "🗼",
      keywords: ["revolution", "bastille", "louis", "1789", "droits"],
      blurb: "1789 : les gens en colère, la Bastille, et la naissance des idées de liberté d'égalité.",
      level0: "En 1789, en France, beaucoup de gens ont faim et le Roi dit tous tout. Ils sont fâchés, et ils vont prendre des armes à la grande prison de la Bastille, le 14 juillet. Après ça, ils changent les règles : les hommes sont libres et égaux ! C'est pour ça qu'on fait une fête chaque année avec des feux d'artifice : le 14 juillet !",
      level1: "En 1789, en France, le roi Louis XVI a tout le pouvoir, mais le peuple a peur : le pain est rare et cher. Le 14 juillet 1789, les Parisiens prennent la Bastille, une grande prison, pour se procurer des armes. La Révolution vient de commencer.\n\nEn août 1789, on écrit la Déclaration des droits de l'homme et du citoyen : « Les hommes naissent libres et égaux en droits ». Les privilèges des nobles sont supprimés et, en 1792, la monarchie est abolie : la France devient la République.",
      formula: "14 juillet 1789 → prise de la Bastille",
      example: "Aujourd'hui, le 14 juillet, on célèbre la Fête nationale avec un feu d'artifice !",
  points: [
        "La date à retenir : le 14 juillet 1789.",
        "La Bastille était une prison à Paris.",
        "Le roi s'appelait Louis XVI.",
        "Lidée majeure : les hommes naissent libres et égaux.",
      ],
    },
    {
      id: "participe",
      subject: "francais",
      title: "Le participe passé",
      emoji: "✏️",
      keywords: ["participe", "accord", "avoir", "etre", "conjugaison"],
      blurb: "Un bout de verbe qui s'habille en fonction de ce qui est avant : femm + e, pluri + s.",
      level0: "Le participe passé, c'est le « morceau fini » du verbe : manger devient mangé, tomber devient tombé. Il y a une petite règle : avec « avoir », il se colle comme un petit chaton à ce qui est posé devant. « Des pommes mangées » : comme « pommes » est une fille pluriel, sorte elle porte un E et un S ! S'il n'y a rien devant, il ne bouge pas. Magique !",
    level1: "Le participe passé est la forme « déjà finie » du verbe : manger → mangé, venir → venu, avoir → eu.\n\nAvec l'auxiliaire « avoir » : il s'accorde avec le complément d'objet direct (COD) seulement si celui-ci est PLACÉ AVANT le verbe.\n• « Elle a mangé une pomme. » → rien avant, invariable.\n• « Les pommes qu'elle a mangées. » → « pommes » est avant → mangées (féminin + pluriel).\n\nAvec l'auxiliaire « être » : il s'accorde TOUJOURS avec le sujet. « Elles sont tombées. »",
      example: "Ils ont couru (rien après ? pas d'accord) / Les garçons ont fini → « Les épreuves qu'elles ont surmontées ». ✔️",
    points: [
        "Avec avoir : accorde seulement si l'objet est avant le verbe.",
        "Avec être : accorde TOUJOURS avec le sujet.",
        "Participe passé en -é, verbes du 3e groupe à apprendre par cœur.",
        "Teste en tapotant : remplace par « il » pour voir si féminin reçoit un e.",
      ],
    },
  ];

  /* ============ SUPPORTS ============ */

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  /* ============ CHAT / IA ============ */

  function scrollChat() { chatBox.scrollTop = chatBox.scrollHeight; }

  function addMsg(role, content, isHtml) {
    const m = el("div", "msg " + role);
    if (isHtml) m.innerHTML = content;
    else m.textContent = content;
    chatBox.appendChild(m);
    scrollChat();
    return m;
  }

  function setChips(list) {
    chipsBox.innerHTML = "";
    (list || []).forEach((c) => {
      const b = el("button", "chip-btn", c.label);
      b.addEventListener("click", c.onClick);
      chipsBox.appendChild(b);
    });
    chipsBox.hidden = !(list || []).length;
  }

  function botThink() {
    const m = el("div", "msg bot typing");
    m.innerHTML = '<div class="dots"><i></i><i></i><i></i></div>';
    chatBox.appendChild(m);
    scrollChat();
    return m;
  }

  function botSay(text, chips, after) {
    const t = botThink();
    setTimeout(() => {
      t.remove();
      if (typeof text === "function") text = text();
      addMsg("bot", text);
      setChips(chips || []);
      if (after) after();
    }, 620 + Math.random() * 420);
  }

  const PRAISE = [
    "Bravo, le grand chef ! 🏅",
    "Oui ! Tu mérites une médaille d'or 💛",
    "Excellent, je suis fier de toi ! 🚀",
    "C'est ça ! Un pas de plus vers le 20/20 💯",
  ];

  const intro = "Bonjour ! Moi c'est le Professeur Hibou 🦉, ton prof IA. Raconte-moi sur quelle matière tu travailles — ou tape le nom d'un chapitre (ex : « pythagore », « fractions »). Je t'explique tout comme si tu avais 6 ans, et je peux même te préparer une fiche de révision super propre pour toi !";

  function subjectChips() {
    return Object.keys(SUBJECTS).map((k) => ({
      label: SUBJECTS[k],
      onClick: () => pickSubject(k),
    }));
  }

  function topicChips(subject) {
    const list = KB.filter((t) => t.subject === subject).map((t) => ({
      label: t.emoji + " " + t.title,
      onClick: () => explainTopic(t),
    }));
    list.push({ label: "🌈 Tous les sujets", onClick: () => startChat() });
    return list;
  }

  function pickSubject(key) {
    botSay(
      () => SUBJECTS[key] + ", c'est mon rayon ! 💪 Voici ce que je peux t'expliquer :",
      topicChips(key)
    );
  }

  function levelText(t) {
    return (
      t.emoji + " " + t.title +
      "\n\n" + t.level1 +
      (t.formula ? "\n\n🧮 Formule : " + t.formula : "") +
      (t.example ? "\n\n🧪 Exemple : " + t.example : "") +
      "\n\nDis-moi si c'est clair, réclame-moi plus simple, ou demande ta ✨ fiche de révision !"
    );
  }

  function explainTopic(t, fromCard) {
    const chips = [
      { label: "👍 C'est clair !", onClick: () => praise(t) },
      { label: "🧸 Encore plus simple", onClick: () => simpler(t) },
      { label: "✨ Ma fiche de révision", onClick: () => ficheFromTopic(t) },
      { label: "🔀 Un autre chapitre", onClick: () => topicChips(t.subject) },
    ];
    const fn = () => {
      if (fromCard) addMsg("user", "📖 Explique-moi " + t.title);
      botSay(() => levelText(t), chips);
    };
    // En cas de clic depuis les leçons : on ramène l'utilisateur au chat
    if (fromCard) {
      document.getElementById("assistant").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(fn, 300);
    } else {
      fn();
    }
  }

  function simpler(t) {
    botSay(
      t.emoji + " " + t.title + "\n\n🧸 La version très très facile :\n\n" + t.level0 +
      "\n\nC'est mieux comme ça, non ? 🍪",
      [
        { label: "👍 C'est clair !", onClick: () => praise(t) },
        { label: "✨ Ma fiche de révision", onClick: () => ficheFromTopic(t) },
        { label: "🔀 Un autre chapitre", onClick: () => topicChips(t.subject) },
      ]
    );
  }

  function praise(t) {
    botSay(
      () =>
        PRAISE[Math.floor(Math.random() * PRAISE.length)] +
        "\n\nOn continue ? " + (t ? "J'ai encore " + t.emoji + " " + t.title + " à te proposer, ou un autre sujet." : ""),
      [
        { label: "🔀 Un chapitre de la même matière", onClick: () => topicChips(t.subject) },
        { label: "🌈 Changer de matière", onClick: () => startChat() },
      ]
    );
  }

  function openChat() {
    const a = document.getElementById("assistant");
    a.scrollIntoView({ behavior: "smooth", block: "start" });
    return a;
  }

  /* ==== Entrée de texte libre ==== */

  function handleUser(text) {
    const t = norm(text);

    if (/bonjour|salut|hello|yo/i.test(norm(String(text)))) {
      botSay(intro, subjectChips());
      return;
    }
    if (/qui es(-| )tu|t'es qui|tu es quoi/.test(t)) {
      botSay("Moi c'est le Professeur Hibou 🦉, une IA un peu spéciale : je connais toute ta leçon par cœur et je t'explique tout avec des images dans la tête, comme si tu avais 6 ans. Pas de calculs, juste du simple et du rigolo !", [
        { label: "🌈 Parler matière", onClick: () => startChat() },
      ]);
      return;
    }

    // 1) Reconnaissance d'un chapitre (Pythagore, fraction…) — priorité absolue
    for (const topic of KB) {
      for (const kw of topic.keywords) {
        const nkw = norm(kw);
        if (t === nkw || t.includes(nkw)) {
          explainTopic(topic);
          return;
        }
      }
    }

    // 2) Reconnaissance d'une matière
    const subj = Object.keys(SUBJECTS).find((k) => {
      const name = norm(SUBJECTS[k].replace(/^[^\w]+/g, ""));
      return t === k || t.includes(name) || t.includes(k);
    });
    if (subj) { pickSubject(subj); return; }

    // 3) Mots magiques de la conversation
    if (/(compris|ok|super|genial|cool|entendu|merci)/.test(t) && t.length < 24) {
      botSay(
        "Quelle bonne nouvelle ! 😊 Alors, on reparle d'un sujet ?",
        subjectChips()
      );
      return;
    }

    // 4) Sinon
    botSay(
      () =>
        "Hmm, je n'ai pas reconnu « " + text.slice(0, 40) + " » 🤔. Voici ce que je connais par cœur — ou alors collez ton cours dans la section « ✨ Ma fiche » et je m'occupe de tout !",
      KB.map((t) => ({ label: t.emoji + " " + t.title, onClick: () => explainTopic(t) }))
    );
  }

  function submitChat() {
    const v = chatInput.value.trim();
    if (!v) return;
    addMsg("user", v);
    chatInput.value = "";
    setChips([]);
    handleUser(v);
  }

  /* ============ LEÇONS (cartes) ============ */

  function renderLessons(filter) {
    lessonsGrid.innerHTML = "";
    KB.filter((t) => !filter || filter === "all" || t.subject === filter).forEach((t) => {
      const card = el("div", "lesson-card");
      card.style.setProperty("--c", COLORS[t.subject]);
      card.dataset.subject = t.subject;

      const top = el("div", "lesson-top");
      top.appendChild(el("span", "lesson-emoji", t.emoji));
      const tag = el("span", "lesson-tag", SUBJECTS[t.subject].split(" ")[1]);
      top.appendChild(tag);
      card.appendChild(top);

      card.appendChild(el("h3", null, t.title));
      card.appendChild(el("p", "lesson-blurb", t.blurb));

      const actions = el("div", "lesson-actions");
      const b1 = el("button", "btn btn-ghost", "🤖 Explique-moi");
      b1.addEventListener("click", () => explainTopic(t, true));
      const b2 = el("button", "btn btn-ghost", "✨ Fiche");
      b2.addEventListener("click", () => ficheFromTopic(t));
      actions.appendChild(b1);
      actions.appendChild(b2);
      card.appendChild(actions);
      lessonsGrid.appendChild(card);
    });
  }

  /* ============ FICHES DE RÉVISION ============ */

  const STOPWORDS = new Set(
    "the et ou est un une des le la les de du au aux dans pour sur avec pas plus comme on ont sont ne n a c d qu que quoi si sa se ses son leur leurs ce cet cette ces votre nos eux elles il elle ils elles nous vous chez vers avoir été être doit doivent peut peuvent bien mauvais très vraiment tout tous toute toutes chaque encore aussi c'est n' plus donc alors alors ouf en à vers même même".split(
      /\s+/)
  );

  function sentencesFrom(text) {
    return text
      .split(/(?<=[.!?])\s+|\n{2,}/)
      .map((s) => s.trim().replace(/\s+/g, " "))
      .filter((s) => s.length > 12);
  }

  function tokens(text) {
    return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
  }

  function extractKeywords(text, n) {
    const freq = {};
    tokens(text).forEach((w) => {
      if (w.length < 4 || STOPWORDS.has(w)) return;
      freq[w] = (freq[w] || 0) + 1;
    });
    return Object.entries(freq)
      .sort((a2, b) => b[1] - a[1])
      .slice(0, n || 4)
      .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));
  }

  function extractDefinitions(sentences) {
    const out = [];
    for (const s of sentences) {
      if (/=|s'appelle|signifie|veut dire|désigne|est un|est une|c'est quand/.test(s) && out.length < 3) out.push(s);
    }
    if (!out.length) {
      const long = sentences.slice().sort((a, b) => b.length - a.length)[0];
      if (long) out.push(long);
    }
    return out.slice(0, 3);
  }

  function buildQuiz(lines) {
    const out = [];
    const seen = new Set();
    for (const line of lines) {
      if (!line || out.length >= 3) continue;
      const words = line.split(/\s+/);
      let best = null, bestIdx = -1;
      words.forEach((w, i) => {
        if (i < 2) return;
        const cw = w.replace(/[^\p{L}\p{N}-]/gu, "");
        if (cw.length >= 5 && (!best || cw.length > best.length)) { best = cw; bestIdx = i; }
      });
      if (!best || seen.has(norm(best))) continue;
      seen.add(norm(best));
      const q = words.map((w, i) => (i === bestIdx ? " ____ " : w)).join(" ");
      out.push({ q: q.replace(/\s+/g, " "), a: best });
    }
    return out;
  }

  function makeFicheFromTopic(t) {
    const quiz = buildQuiz([t.level1, t.example, t.formula || "", t.level0]);
    const f = {
      id: uid(),
      title: "Fiche · " + t.title,
      source: "teacher",
      subject: t.subject,
      keywords: t.keywords.slice(0, 4).map((k) => k.charAt(0).toUpperCase() + k.slice(1)),
      summary: t.level1,
      formula: t.formula || "",
      points: t.points,
      definitions: [t.level1, t.level0],
      quiz,
      created: Date.now(),
    };
    saveFiche(f);
  }

  function analyzeNotes(text) {
    const sentences = sentencesFrom(text);
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const keywords = extractKeywords(text, 5);
    const definitions = extractDefinitions(sentences);

    const titleLine = lines.find((l) => /^(cours|chapitre|leçon|fiche|thème|programme)\b/i.test(l));
    const title =
      (titleLine ? titleLine : lines[0] || "").slice(0, 60) ||
      matiereInput.value.trim() ||
      "Ma fiche de révision";

    const summary = definitions[0] || sentences.sort((a, b) => b.length - a.length)[0] || "Révise tes définitions ci-dessous !";

    const formula = sentences.find((s) => /[a-zA-Z]{1,3}(²|³)|sqrt|=\s*\d|km\/h|%/.test(s)) || "";

    const points = lines
      .filter((l) => l.length <= 90 && !/^(cours|chapitre|leçon|fiche|thème)\b/i.test(l))
      .slice(0, 5);

    const quiz = buildQuiz([...definitions, ...points]);

    return {
      id: uid(),
      title: (matiereInput.value.trim() ? matiereInput.value.trim() + " — " : "") + title,
      source: "notes",
      subject: "",
      keywords,
      summary,
      formula,
      points,
      definitions,
      quiz,
      created: Date.now(),
    };
  }

  /* ============ STOCKAGE ============ */

  const LS_KEY = "revisio_fiches";

  function getFiches() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveFiche(f) {
    const list = getFiches();
    list.push(f);
    setFiches(list);
  }

  function setFiches(list) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(list));
    } catch (e) { /* localStorage plein ou bloqué */ }
    renderFiches();
  }

  function renderFiches() {
    const list = getFiches().sort((a, b) => b.created - a.created);
    ficheCount.textContent = list.length;
    fichesGrid.innerHTML = "";
    if (!list.length) {
      const e = el("div", "empty");
      e.innerHTML = "🗂️ Aucune fiche pour l'instant…<br>Demande à l'IA « ✨ fiche » dans le chat, ou colle tes cours dans « ✨ Ma fiche » ci-dessus !";
      fichesGrid.appendChild(e);
      return;
    }
    list.forEach((f) => fichesGrid.appendChild(ficheCard(f)));
  }

  function ficheDate(ts) {
    try {
      return new Date(ts).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    } catch (e) {
      return "";
    }
  }

  function answerIsCorrect(input, answer) {
    const a = norm(input.trim());
    const b = norm(answer).replace(/[^\p{L}\p{N}-]/gu, "");
    return a === b || a === b.replace(/[-\s]/g, "");
  }

  function ficheCard(f) {
    const card = el("div", "fiche-card");

    const head = el("div", "fc-head");
    const titleBox = el("div");
    titleBox.appendChild(el("div", "fc-title", f.title));
    titleBox.appendChild(el("div", "fc-date", "📅 " + ficheDate(f.created)));
    head.appendChild(titleBox);
    const src = el("span", "fc-src", f.source === "teacher" ? "🤖 IA" : "✍️ Mes notes");
    head.appendChild(src);
    card.appendChild(head);

    if (f.keywords && f.keywords.length) {
      const kw = el("div", "kw");
      f.keywords.slice(0, 6).forEach((k) => kw.appendChild(el("span", null, "🏷️ " + k)));
      card.appendChild(kw);
    }

    const sum = el("div", "fc-summary");
    sum.appendChild(el("b", null, "🧠 En un clin d'œil"));
    sum.appendChild(el("span", null, f.summary));
    card.appendChild(sum);

    if (f.formula) {
      const fb = el("div", "fc-formula", "🧮 " + f.formula);
      card.appendChild(fb);
    }

    if (f.points && f.points.length) {
      const ul = el("ul", "fc-points");
      f.points.slice(0, 5).forEach((p) => ul.appendChild(el("li", null, p)));
      card.appendChild(ul);
    }

    if (f.quiz && f.quiz.length) {
      const qb = el("div", "quiz-box");
      qb.appendChild(el("h4", null, "🎯 Complète pour vérifier :"));
      f.quiz.forEach((q, idx) => {
        const qq = el("div", null);
        qq.appendChild(el("p", "quiz-q", "Question " + (idx + 1) + " : " + q.q));
        const form = el("form", "quiz-form");
        form.dataset.fid = f.id;
        const input = el("input", "quiz-input");
        input.placeholder = "ta réponse…";
        const btn = el("button", "btn btn-ghost", "Vérifier ✓");
        btn.type = "button";
        const res = el("span", "quiz-result", "");
        form.appendChild(input);
        form.appendChild(btn);
        form.appendChild(res);
        btn.addEventListener("click", () => {
          if (!input.value.trim()) return;
          if (answerIsCorrect(input.value, q.a)) {
            res.textContent = "✅ Bien joué !";
            res.className = "quiz-result ok";
            input.disabled = true;
            btn.disabled = true;
          } else {
            res.textContent = "❌ Essaye encore — indice : ça commence par « " + q.a.charAt(0).toLowerCase() + " »";
            res.className = "quiz-result ko";
          }
        });
        qq.appendChild(form);
        qb.appendChild(qq);
      });
      card.appendChild(qb);
    }

    const tools = el("div", "fc-tools");
    const dl = el("button", "btn btn-ghost", "⬇️ Export .txt");
    dl.addEventListener("click", () => downloadFiche(f));
    const del = el("button", "btn btn-ghost", "🗑️ Supprimer");
    del.addEventListener("click", () => {
      setFiches(getFiches().filter((x) => x.id !== f.id));
      showToast("Fiche supprimée 🗑️");
    });
    tools.appendChild(dl);
    tools.appendChild(del);
    card.appendChild(tools);

    return card;
  }

  function downloadFiche(f) {
    const lines = [
      "🏆 " + f.title,
      "Créée le " + ficheDate(f.created),
      "",
      "🧠 RÉSUMÉ",
      f.summary,
      "",
      "🧮 FORMULE",
      f.formula || "—",
      "",
      "⭐ POINTS IMPORTANTS",
      ...(f.points.length ? f.points : ["—"]),
      "",
      "📖 DÉFINITIONS",
      ...f.definitions,
      "",
      "🎯 MINI-QUIZ",
      ...f.quiz.map((q, i) => (i + 1) + ". " + q.q + "  →  réponse : " + q.a),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (f.title.replace(/[^a-z0-9à-û]+/gi, "-") || "fiche") + ".txt";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Fiche exportée 📄");
  }

  const NOTES_SAMPLE = `COURS : LE THÉORÈME DE PYTHAGORE

Le triangle rectangle a un angle droit, comme le coin d'une feuille de papier.
Le côté opposé à l'angle droit s'appelle l'hypoténuse et c'est toujours le côté le plus long.
La formule est : a² + b² = c²
Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.
Pour trouver un côté : c = racine carrée de (a² + b²)
Exemple : si a = 3 et b = 4 alors 3² + 4² = 9 + 16 = 25, donc c = 5.
Attention : le théorème marche uniquement si le triangle est rectangle.
Astuce : on l'utilise pour mesurer des longueurs impossibles à mesurer, comme la hauteur d'un bâtiment.`;

  /* ============ ÉVÉNEMENTS ============ */

  function init() {
    renderLessons("all");
    renderFiches();
    startChat();

    // Filtres matières
    document.querySelectorAll(".subj-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".subj-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        renderLessons(b.dataset.filter);
      });
    });

    // Chat
    chatForm.addEventListener("submit", (e) => { e.preventDefault(); submitChat(); });
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); submitChat(); }
    });

    // Fiche depuis notes
    btnGenerate.addEventListener("click", () => {
      const txt = notesText.value.trim();
      if (!txt) {
        showToast("Colle d'abord ton cours dans la zone de texte ✍️");
        return;
      }
      const f = analyzeNotes(txt);
      saveFiche(f);
      notesText.value = "";
      matiereInput.value = "";
      showToast("Fiche créée avec succès 🎉");
      preview.innerHTML = "";
      const h = el("h4", null, "✅ Fiche générée !");
      const p = el("p", null, "« " + f.title + " » — " + f.keywords.length + " mots-clés, " + f.quiz.length + " questions de quiz.");
      p.appendChild(document.createElement("br"));
      p.appendChild(el("small", null, "Elle est juste en dessous dans « Mes fiches ». 🗂️"));
      preview.appendChild(h);
      preview.appendChild(p);
      document.getElementById("fiches").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    btnSample.addEventListener("click", () => { notesText.value = NOTES_SAMPLE; notesText.focus(); });

    notesFile.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        notesText.value = String(reader.result || "");
        showToast("Fichier importé : " + file.name + " 📂");
      };
      reader.readAsText(file, "UTF-8");
      e.target.value = "";
    });

    // Ancres douces
    document.querySelectorAll(".pill-nav a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const t = document.querySelector(link.getAttribute("href"));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Apparition au scroll
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((x) => io.observe(x));
  }

  function startChat() {
    botThinkRemoveAll();
    // on réinitie proprement le chat
    chatBox.innerHTML = "";
    setChips([]);
    addMsg("user", "Salut ! Prêt à réviser 💪");
    botSay(intro, subjectChips());
  }

  function botThinkRemoveAll() {
    document.querySelectorAll(".typing").forEach((n) => n.remove());
  }

  const ficheFromTopic = (t) => {
    makeFicheFromTopic(t);
    showToast("Fiche « " + t.title + " » ajoutée à Mes fiches 🎉");
    botSay("Et voilà ! Ta fiche de révision pour « " + t.title + " » est prête : elle est rangée dans « 🗂️ Mes fiches ». Tu y trouveras un résumé, des points clés et un mini-quiz pour te tester !", [
      { label: "🔀 Un autre chapitre", onClick: () => topicChips(t.subject) },
      { label: "🌈 Changer de matière", onClick: () => startChat() },
    ]);
  };

  init();
})();