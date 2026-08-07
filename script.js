(function () {
  "use strict";

  /* ============================================================
     RÉVISO — Prof Hibou (IA locale) + fiches de révision
     Tout le collège, tout le brevet, expliqué simplement.
     ============================================================ */

  const $ = (s) => document.querySelector(s);

  const chatBox = $("#chatBox");
  const chipsBox = $("#chatChips");
  const chatForm = $("#chatForm");
  const chatInput = $("#chatInput");
  const lessonsGrid = $("#lessonsGrid");
  const subjectFilter = $("#subjectFilter");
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
    francais: "#fb7185",
    physique: "#38bdf8",
    svt: "#10b981",
    histoire: "#fbbf24",
    anglais: "#f472b6",
  };

  const SUBJECTS = {
    maths: "🔢 Maths",
    francais: "✍️ Français",
    physique: "⚗️ Physique-Chimie",
    svt: "🌿 SVT",
    histoire: "📜 Histoire-Géo · EMC",
    anglais: "🌍 Anglais",
  };

  /* ============ BIBLIOTHÈQUE DE LEÇONS (collège / brevet) ============ */

  const KB = [
    {
      id: "pythagore",
      subject: "maths",
      title: "Théorème de Pythagore",
      emoji: "🔺",
      keywords: ["pythagore", "pytagore", "hypotenuse", "triangle rectangle"],
      blurb: "Le secret des triangles avec un coin bien droit, et un carré magique caché sur le côté le plus long.",
      level0: "Imagine un triangle qui a un coin parfaitement droit, comme le coin de ta feuille. Le côté de devant, le super long, s'appelle l'hypoténuse. On colle un grand carré dessus, et un petit carré sur chacune des deux autres lignes. Alors le grand carré est toujours rempli EXACTEMENT comme les deux petits carrés mis ensemble ! C'est comme une recette : le gros = les deux petits.",
      level1: "Dans un triangle rectangle (il a un angle droit, comme le coin d'une feuille), le côté en face de l'angle droit est le plus long : c'est l'hypoténuse. Le théorème dit : si on pose un carré sur chaque côté, l'aire du carré de l'hypoténuse est égale à la somme des aires des deux autres carrés.\nFormule : a² + b² = c², avec c la longueur de l'hypoténuse. Pour trouver c : c = √(a² + b²).",
      formula: "a² + b² = c²",
      example: "a = 3 et b = 4 → 3² + 4² = 9 + 16 = 25. La racine de 25, c'est 5 : l'hypoténuse vaut 5. C'est le fameux triangle 3-4-5 !",
      brevet: true,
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
      level1: "Thalès compare deux triangles imbriqués l'un dans l'autre quand deux droites sont parallèles (elles vont dans le même sens, jamais elles ne se touchent). Alors toutes les fractions des côtés correspondants sont égales : côté petit / côté grand = côté petit / côté grand.\n\nUtilisation magique : on peut calculer la hauteur d'un arbre, d'un pylône ou d'une pyramide sans jamais monter dessus : il suffit de mesurer la mini-copie.",
      formula: "Si BC // DE : AB/AD = AC/AE = BC/DE",
      example: "AB = 2, AD = 6 (3 fois plus grand) et AC = 3 → AE = AC × 3 = 9.",
      brevet: true,
      points: [
        "Il faut deux droites PARALLÈLES : elles ne se touchent jamais.",
        "On compare avec des fractions : petit / grand = petit / grand.",
        "Les deux triangles ont les mêmes angles, comme des photos.",
        "Parfait pour mesurer la hauteur d'un arbre sans l'escalader !",
      ],
    },
    {
      id: "fractions",
      subject: "maths",
      title: "Les fractions",
      emoji: "🍰",
      keywords: ["fraction", "numerateur", "denominateur"],
      blurb: "Partager un gâteau proprement : le chiffre du bas coupe, le chiffre du haut choisit les parts.",
      level0: "Un gâteau ! Le chiffre du bas dit en combien de morceaux on le coupe, le chiffre du haut dit combien de morceaux tu prends. 2 sur 3, c'est : le gâteau coupé en 3 parts, et tu en prends 2. Comme au goûter !",
      level1: "Une fraction décrit les parts d'un gâteau :\n• Numérateur (en haut) : les parts que je prends.\n• Dénominateur (en bas) : en combien de parts égales tout est coupé (plus c'est grand, plus les parts sont petites).\n\nPour additionner, il faut des parts identiques : 1/2 + 1/4 devient 2/4 + 1/4 = 3/4.\nPour multiplier : on multiplie les hauts entre eux et les bas entre eux : (a/b) × (c/d) = (a×c)/(b×d).",
      formula: "a/b → a parts sur b au total",
      example: "1/2 + 1/4 = 2/4 + 1/4 = 3/4. Et 1/2 × 1/4 = 1/8 (la moitié d'un quart !).",
      brevet: true,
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
      keywords: ["pourcent", "pourcentage", "pourcents"],
      blurb: "« Pour-cent » veut dire sur cent : un tableau de 100 petits carreaux, une astuce pour ne jamais te tromper.",
      level0: "Pour-cent veut dire : sur cent. Si tu as 100 bonbons et que tu en donnes 15, tu as donné 15 % de tes bonbons. 50 % c'est la moitié, 100 % c'est tout, et 0 %, c'est rien du tout. Facile comme bonjour !",
      level1: "Le symbole % signifie « sur cent ». 50 % = la moitié, 25 % = un quart, 100 % = le tout, 75 % = trois quarts.\n\nPour calculer x % d'un nombre : nombre × x ÷ 100.\nExemple : 20 % de 80 € = 80 × 20 ÷ 100 = 16 €. C'est le rabais de tes soldes préférées !",
      formula: "x % de N = N × x ÷ 100",
      example: "30 % de 60 = 60 × 30 ÷ 100 = 18.",
      brevet: true,
      points: [
        "% veut dire « sur cent ».",
        "50 % = la moitié, 25 % = un quart, 100 % = tout.",
        "Calcul rapide : multiplier par x puis diviser par 100.",
        "Astuce magique : 10 % = je divise par 10 !",
      ],
    },
    {
      id: "puissances",
      subject: "maths",
      title: "Les puissances",
      emoji: "🔟",
      keywords: ["puissance", "puissances", "exposant"],
      blurb: "Une astuce pour écrire des multiplications très longues : 10×10×10 devient 10³ !",
      level0: "Au lieu de réécrire plein de fois le même nombre, on pose un petit numéro en haut : 10 × 10 × 10 devient 10³. Le petit 3 dit simplement « répète-moi 3 fois ». Un énorme raccourci pour les nombres géants !",
      level1: "Une puissance est une multiplication répétée : aⁿ = a × a × … (n fois).\n• 10ⁿ = un 1 suivi de n zéros (10⁴ = 10 000).\n• Multiplier deux puissances du même nombre : on ADDITIONNE les exposants (10² × 10³ = 10⁵).\n• Diviser : on SOUSTRAIT (10⁷ ÷ 10² = 10⁵).\n• Élever à la puissance : on MULTIPLIE les exposants ((10²)³ = 10⁶).\nAttention, piège : 10⁰ = 1, pas 0 !",
      formula: "10² × 10³ = 10⁵ · (10²)³ = 10⁶ · 10⁰ = 1",
      example: "2³ = 2×2×2 = 8. 10⁴ = 10 000. 10⁻³ = 0,001.",
      brevet: true,
      points: [
        "Le petit chiffre en haut = combien de fois je multiplie.",
        "10ⁿ s'écrit : un 1 suivi de n zéros.",
        "Pour multiplier : on additionne. Pour diviser : on soustrait.",
        "10⁰ = 1 (même le « rien » vaut 1 chez les puissances !).",
      ],
    },
    {
      id: "racines",
      subject: "maths",
      title: "Les racines carrées",
      emoji: "🧩",
      keywords: ["racine", "racines", "carree"],
      blurb: "La racine carrée, c'est l'inverse du carré : 9 carreaux → un côté de 3.",
      level0: "Un carré de côté 3 est rempli de 9 petits carreaux. La racine, c'est le chemin inverse : on te montre 9 carreaux et tu retrouves le côté : 3. Simple comme un puzzle !",
      level1: "La racine carrée d'un nombre a est le nombre positif qui, multiplié par lui-même, donne a.\n• Carrés parfaits : √81 = 9, √144 = 12, √25 = 5.\n• Règle : √(a × b) = √a × √b.\n• Piège : on ne coupe jamais une addition : √(a + b) n'est pas √a + √b.",
      formula: "√a × √a = a · √(a×b) = √a × √b",
      example: "√81 = 9 car 9 × 9 = 81. √(4 × 9) = √4 × √9 = 2 × 3 = 6.",
      brevet: true,
      points: [
        "√a : le nombre qui, au carré, donne a.",
        "Carrés parfaits à aimer : 4, 9, 16, 25, 36, 49, 64, 81, 100, 144.",
        "√(a×b) se coupe ; √(a+b) ne se coupe PAS.",
        "√a est toujours positif ou nul.",
      ],
    },
    {
      id: "calcul-litteral",
      subject: "maths",
      title: "Le calcul littéral",
      emoji: "📦",
      keywords: ["litteral", "distributivite", "factoriser", "developper"],
      blurb: "Des lettres qui cachent des nombres : développer et factoriser, deux gestes à maîtriser.",
      level0: "On remplace un nombre inconnu par une lettre-mystère : x. C'est une petite boîte qui attend sa valeur. Écrire « x + 3 », c'est dire « un nombre secret plus trois ». La boîte se remplira plus tard !",
      level1: "Le calcul littéral utilise des lettres pour désigner des nombres inconnus.\n• Distributivité (développer) : k × (a + b) = k×a + k×b.\n• Factoriser = l'inverse : ka + kb = k × (a + b) — on sort le facteur commun.\n• Identité importante : (a + b)(a − b) = a² − b².\n• On additionne les x ensemble (3x + 2x = 5x), mais 3x + 2 ne se simplifie pas !",
      formula: "k×(a+b) = ka+kb · (a+b)(a−b) = a²−b²",
      example: "3(x + 4) = 3x + 12. 4x + 8 = 4(x + 2).",
      brevet: true,
      points: [
        "Développer = distribuer la multiplication sur l'addition.",
        "Factoriser = remonter le facteur commun devant.",
        "On additionne les x avec les x, les nombres avec les nombres.",
        "(a+b)(a−b) : ça donne a² − b², une recette à retenir.",
      ],
    },
    {
      id: "equations",
      subject: "maths",
      title: "Résoudre une équation",
      emoji: "⚖️",
      keywords: ["equation", "equations", "produit nul"],
      blurb: "Une balance magique : tant qu'on fait pareil des deux côtés, on trouve x.",
      level0: "Une balance : à gauche x + 3 pépites, à droite 7 pépites, et la balance reste droite. Si tu retires 3 pépites des deux côtés, elle reste droite : x tout seul = 4 pépites ! C'est l'art du « fais pareil des deux côtés ».",
      level1: "Résoudre x + 3 = 7, c'est trouver la valeur de x qui garde la balance égale.\n• On peut ajouter, soustraire, multiplier ou diviser par le même nombre des deux côtés (jamais par 0 !).\n• La règle du produit nul : si A × B = 0, alors A = 0 ou B = 0. L'arme secrète du brevet !\n• Avec des fractions : tout au même dénominateur d'abord.",
      formula: "x + 3 = 7 → x = 4 · A×B = 0 ⟺ A = 0 ou B = 0",
      example: "2x − 4 = 6 → 2x = 10 → x = 5. Vérifie : 2×5 − 4 = 6 ✔",
      brevet: true,
      points: [
        "Tout ce qu'on fait à gauche, on le fait aussi à droite.",
        "Pour isoler x, on fait l'opération inverse (+ → −, × → ÷).",
        "Produit nul : si un produit vaut 0, un des facteurs est nul.",
        "Toujours vérifier en remplaçant x dans l'équation de départ.",
      ],
    },
    {
      id: "proportionnalite",
      subject: "maths",
      title: "La proportionnalité",
      emoji: "🧮",
      keywords: ["proportionnalite", "regle de trois", "coefficient"],
      blurb: "La règle d'or « fois pareil » : si on double les bonbons, le prix double aussi.",
      level0: "Un paquet de bonbons coûte 2 €. Deux paquets ? 4 € ! Le maximum de bonbons et le prix font toujours « fois pareil » : c'est la proportionnalité, l'amitié des nombres qui grandissent ensemble.",
      level1: "Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant TOUJOURS par le même nombre : le coefficient.\n• Dans un tableau, on vérifie en divisant : même résultat partout, sinon ce n'est pas proportionnel.\n• La règle de trois : passe par l'unité d'abord (combien pour 1 ?) puis multiplie.\n• Le produit en croix : a/b = c/d donne ad = bc.",
      formula: "règle de trois : « combien pour 1 », puis multiplie",
      example: "3 stylos coûtent 6 € → 1 stylo : 2 € → 7 stylos : 7 × 2 = 14 €.",
      brevet: true,
      points: [
        "Coefficient : la même multiplication pour tout le tableau.",
        "On vérifie par la division : toujours le même chiffre.",
        "Règle de trois : toujours passer par l'unité.",
        "Méfiance : les âges, les tailles… ne sont pas tout proportionnels !",
      ],
    },
    {
      id: "fonctions",
      subject: "maths",
      title: "Les fonctions",
      emoji: "🤖",
      keywords: ["fonctions", "fonction", "image", "antecedent"],
      blurb: "Une machine à nombres : on rentre x, elle triture, elle ressort f(x).",
      level0: "Une fonction est une machine à nombres : tu insères un nombre (le x), la machine tourne (elle multiplie par 2 puis ajoute 1), et elle crache un autre nombre. Ce qui sort s'appelle l'image ; ce qui entre, l'antécédent.",
      level1: "Une fonction associe à chaque nombre x un nombre unique f(x).\n• L'image de x c'est f(x) (ce qui sort de la machine).\n• Un antécédent : un nombre x qui donne une image donnée (on résout f(x) = …).\n• Sur le graphe : je lis les images à la verticale, les antécédents à l'horizontale.\n• Ex : si f(x) = 2x + 1, alors f(3) = 2×3 + 1 = 7.",
      formula: "f(x) = 2x + 1 → f(3) = 7",
      example: "Pour f(x) = 3x − 2 : l'image de 4 est f(4) = 3×4 − 2 = 10.",
      brevet: true,
      points: [
        "Image = ce qui SORT de la machine : f(x).",
        "Antécédent = ce qui ENTRE : x.",
        "Sur un graphe : x (à l'horizontale) → image (à la verticale).",
        "f(a) se calcule en remplaçant x par a partout.",
      ],
    },
    {
      id: "statistiques",
      subject: "maths",
      title: "Les statistiques",
      emoji: "📊",
      keywords: ["statistiques", "moyenne", "mediane", "étendue"],
      blurb: "Moyenne, médiane, étendue : trois outils pour résumer une liste de nombres.",
      level0: "Quand toute la classe a des notes, on aimerait UN seul chiffre pour résumer. La moyenne : on met tout dans une pile et on partage en parts égales. La médiane : le nombre pile au milieu après tri. L'étendue : l'écart entre la plus petite et la plus grande.",
      level1: "Pour décrire une série de nombres :\n• La moyenne : somme de toutes les valeurs ÷ nombre de valeurs.\n• La médiane : on trie la série, la valeur du milieu la coupe en deux groupes de même taille (si paire : moyenne des deux valeurs du milieu).\n• L'étendue : plus grande valeur − plus petite.\nPour des données par classes, on utilise les centres de l'class.",
      formula: "moyenne = somme ÷ effectif · médiane = valeur du milieu",
      example: "Notes 10 · 12 · 14 : moyenne = 36 ÷ 3 = 12. Étendue = 14 − 10 = 4. Médiane = 12.",
      brevet: true,
      points: [
        "Moyenne : on partage à parts égales.",
        "Médiane : on coupe la série triée en deux.",
        "Étendue = max − min (la dispersion).",
        "Pour la médiane, on trie TOUJOURS d'abord.",
      ],
    },
    {
      id: "probabilites",
      subject: "maths",
      title: "Les probabilités",
      emoji: "🎲",
      keywords: ["probabilites", "probabilite", "hasard", "issues"],
      blurb: "Le chance : quand on lance un dé, combien de chances sur combien ?",
      level0: "La probabilité, c'est la « calculette des jeux ». Sur une pièce, tu as 1 chance sur 2 de faire pile. Sur un dé, 1 chance sur 6 de faire le 4. Les probabilités comptent ces chances : entre 0 (jamais) et 1 (sûr à 100 %).",
      level1: "La probabilité = issues favorables ÷ issues possibles.\n• Issue : un résultat possible (une face du dé).\n• p est toujours entre 0 et 1.\n• Événement contraire : p(contraire) = 1 − p.\n• Attention « avec » ou « sans » remise : les chances peuvent changer !",
      formula: "p = issues favorables ÷ issues possibles · p(contraire) = 1 − p",
      example: "p(6) = 1÷6. p(pile) = 1÷2. Au dé, p(pair) = 3÷6 = 1÷2.",
      brevet: true,
      points: [
        "Une probabilité est toujours entre 0 et 1.",
        "Division : favorables ÷ possibles.",
        "Contraire : 1 − p.",
        "Bien lire « avec » ou « sans » remise.",
      ],
    },
    {
      id: "trigonometrie",
      subject: "maths",
      title: "La trigonométrie",
      emoji: "📏",
      keywords: ["trigonometrie", "trigonométrie", "cosinus", "sinus", "tangente"],
      blurb: "cos, sin, tan avec la formule magique SOH-CAH-TOA pour retrouver les côtés du triangle.",
      level0: "Dans un triangle avec un coin droit, pose ton triangle comme une échelle : l'hypoténuse la plus longue, le mur (le côté opposé), le sol (le côté adjacent). cos, sin et tan sont trois proportions entre ces côtés. La chanson SOH-CAH-TOA te dit laquelle !",
      level1: "Dans un triangle rectangle, pour un angle donné :\n• cos = adjacent ÷ hypoténuse (CAH)\n• sin = opposé ÷ hypoténuse (SOH)\n• tan = opposé ÷ adjacent (TOA)\nOn s'en sert pour trouver un côté (un angle + un côté donné) ou un angle (deux côtés, avec cos⁻¹, sin⁻¹, tan⁻¹), rien que dans un triangle rectangle.",
      formula: "SOH : sin = O/H · CAH : cos = A/H · TOA : tan = O/A",
      brevet: true,
      example: "Si cos(angle) = 0,8 et hypoténuse = 10 → adjacent = 0,8 × 10 = 8.",
      points: [
        "SOH-CAH-TOA : la chant magique de la trigo.",
        "Hypoténuse : le côté le plus long, en face de l'angle droit.",
        "Pour l'angle : on inverse la touche (cos⁻¹, sin⁻¹, tan⁻¹).",
        "Ça marche seulement dans un triangle RECTANGLE.",
      ],
    },
    {
      id: "volumes",
      subject: "maths",
      title: "Volumes et agrandissements",
      emoji: "🍦",
      keywords: ["volume", "volumes", "sphere", "cone", "agrandissement"],
      blurb: "Sphère, cône, pyramide et la règle magique : k, k², k³.",
      level0: "Le volume, c'est la place que ça prend, comme l'eau dans un seau. Et devine : si tu doubles le côté d'un cube, son volume devient 8 fois plus grand ! C'est la magie des trois dimensions.",
      level1: "Formules de volume à connaître :\n• Sphère : V = 4/3 × π × r³\n• Cône et pyramide : V = (aire de la base × h) ÷ 3\n• Cylindre et prisme : V = aire base × h\nAgrandissement de rapport k : longueurs × k, aires × k², volumes × k³.",
      formula: "Sphère : 4/3×π×r³ · Cône : (B×h) ÷ 3 · k → k² → k³",
      example: "Une sphère de rayon 3 : V ≈ 4/3 × π × 27 ≈ 113 cm³.",
      brevet: true,
      points: [
        "Volumes en unités cubes (cm³) — surtout pas cm² !",
        "Sphère et cône : les π dans les formules.",
        "Cône et pyramide : toujours ÷ 3.",
        "Agrandissement : longueurs × k, aires × k², volumes × k³.",
      ],
    },

    /* ================= SVT ================= */

    {
      id: "photosynthese",
      subject: "svt",
      title: "La photosynthèse",
      emoji: "🌱",
      keywords: ["photosynthese", "plante", "chlorophylle"],
      blurb: "Les plantes font leur petit-déjeuner au Soleil : avalent du CO₂ et sortent de l'oxygène.",
      level0: "Les plantes sont des petites cuisinières ! Elles mettent dans leur assiette de l'eau, du gaz (le CO₂) et la lumière du Soleil, et elles fabriquent leur propre sucre pour manger. En échange, elles relâchent de l'air bien frais pour nous. Merci les plantes !",
      level1: "La photosynthèse, c'est la recette secrète des plantes : dans leurs feuilles vertes (la chlorophylle), elles mélangent :\n• l'essuie (prise par les racines),\n• le CO₂ (le gaz dans l'air),\n• la lumière du Soleil.\n\nEt elles fabriquent : du sucre (leur nourriture, et un peu la nôtre dans les fruits !) et de l'oxygène (l'air qu'on respire). Sans plantes, pas de goûter et pas d'air !",
      formula: "Eau + CO₂ + lumière → sucre + oxygène",
      brevet: true,
      example: "Le chemin de la vie : 6 CO₂ + 6 H₂O + lumière → sucre + 6 O₂ (l'oxygène qu'on respire !).",
      points: [
        "Sans la lumière du Soleil, la plante s'arrête.",
        "Le vert des feuilles = la chlorophylle, la mini-usine.",
        "La plante avale le CO₂, nous expirons ce CO₂ : on est un duo !",
        "Le sucre fabriqué va dans les fruits et les légumes.",
      ],
    },
    {
      id: "cellule",
      subject: "svt",
      title: "La cellule et l'ADN",
      emoji: "🔬",
      keywords: ["cellule", "adn", "gene", "chromosome", "noyau"],
      blurb: "Le corps est fait de milliards de briques vivantes : les cellules, avec leur coffre ADN.",
      level0: "Ton corps est une immense maison construite avec des milliards de petits carrés habités : les cellules. Chaque cellule a un coffre-fort (le noyau) avec un grand livre de recettes : l'ADN. Chaque chapitre du livre s'appelle un gène.",
      level1: "Tout être vivant est formé de cellules (microscope obligatoire !).\n• La cellule : membrane, cytoplasme et noyau (sauf chez les bactéries).\n• Le noyau contient l'ADN, rangé en chromosomes.\n• Un gène = un morceau d'ADN qui porte une information : un caractère (couleur des yeux, groupe sanguin…).\n• Les cellules se multiplient par divisions (mitose) : des copies exactes.",
      formula: "ADN → chromosomes → gènes → caractères",
      brevet: true,
      example: "Le noyau est le chef, la membrane est la porte d'entrée, et les mitochondries sont les batteries de la cellule.",
      points: [
        "Cellule = unité du vivant (membrane + cytoplasme + noyau).",
        "L'ADN vit dans le noyau, sauf chez les bactéries.",
        "Un gène = un morceau d'ADN = un caractère.",
        "Les cancers viennent de gènes (mutations) qui déraillent.",
      ],
    },
    {
      id: "reproduction",
      subject: "svt",
      title: "Reproduction et puberté",
      emoji: "🧬",
      keywords: ["reproduction", "puberte", "spermatozoide", "ovule"],
      blurb: "Comment la vie se transmet : spermatozoïdes / ovules, et les changements de la puberté.",
      level0: "Pour faire un bébé, deux cellules spéciales se rencontrent : le spermatozoïde du papa et l'ovule de la maman. C'est la fécondation : l'instant zéro de toute vie humaine !",
      level1: "La reproduction humaine :\n• Fécondation : rencontre un ovule (femme) et un spermatozoïde (homme) dans les trompes ; la cellule-œuf s'installe dans l'utérus.\n• L'enfant reçoit 23 chromosomes de chaque parent (46 au total) : d'où la ressemblance !\n• La puberté (vers 10-15 ans) : le corps se transforme sous l'effet des hormones (voix mue, règles, pilosités).\n• L'éducation à la sexualité : respect et consentement avant tout.",
      formula: "Ovule + spermatozoïde → cellule-œuf → embryon → bébé",
      brevet: false,
      example: "Une goutte de pollen tombe sur le pistil : c'est la fécondation, la graine peut naître !",
      example: "Un vaccin, c'est un entraînement : l'armée du corps apprend à reconnaître le virus avant qu'il arrive.",
      points: [
        "Fécondation = ovule + spermatozoïde, dans la trompe.",
        "23 chromosomes de chaque parent : 46 au total.",
        "La puberté est une étape normale (hormones).",
        "Respect et consentement : la règle d'or.",
      ],
    },
    {
      id: "immunite",
      subject: "svt",
      title: "Immunité et vaccins",
      emoji: "🛡️",
      keywords: ["immunite", "vaccin", "anticorps", "microbe"],
      blurb: "Ton corps est un château : globules blancs, anticorps et le vaccin-entraînement.",
      level0: "Ton corps est un château. Quand un microbe méchant entre, les gardes (globules blancs) sortent leurs épées (anticorps) et attaquent. Le vaccin, c'est de l'entraînement : on montre aux gardes un microbe neutralisé pour qu'ils apprennent à le reconnaître avant la vraie arrivée !",
      level1: "Quand un microbe (virus, bactérie) entre dans le corps :\n• Le système immunitaire (globules blancs) fabrique des anticorps : des « clés » exactement adaptées au microbe.\n• Des cellules-mémoire gardent le souvenir : à la 2e rencontre, la défense est immédiate.\n• Vaccin = microbe affaibli ou inactif : il entraîne la mémoire sans rendre malade. Grâce aux vaccins, la variole a disparu, et on protège les plus fragiles.",
      formula: "microbe → anticorps → mémoire → protection",
      brevet: true,
      example: "Le T. rex et le moineau ont un ancêtre commun : on le voit dans leurs os et leur bec.",
      points: [
        "Les anticorps sont fabriqués par les globules blancs.",
        "La mémoire immunitaire protège de l'agent de la maladie.",
        "Vaccin = entraînement sans maladie.",
        "Vacciner beaucoup protège aussi les plus faibles (immunité collective).",
      ],
    },
    {
      id: "evolution",
      subject: "svt",
      title: "L'évolution des espèces",
      emoji: "🦖",
      keywords: ["evolution", "especes", "ancetre", "selection"],
      blurb: "Tous les vivants ont des ancêtres communs, et la sélection naturelle explique les transformations.",
      level0: "Il y a très, très longtemps, il y avait de premières formes de vie toutes apparentées. Comme des branches qui poussent sur un grand arbre, les espèces se sont transformées au fil des millions d'années. Darwin a découvert que c'est la nature qui fait « son tri » : les mieux adaptés continuent.",
      level1: "L'évolution en 3 idées :\n• Les espèces descendent d'ancêtres communs (l'arbre de la vie).\n• Les individus sont différents d'entre eux (variations génétiques).\n• La sélection naturelle (Darwin) : les mieux adaptés à leur milieu survivent plus et se reproduisent.\n• Les vestiges, preuves à l'appui, et l'ADN confirment les lien de parenté.",
      formula: "Ancêtre commun → branches → biodiversité",
      brevet: true,
      points: [
        "Les humains et les singes ont un ancêtre commun.",
        "La sélection naturelle : la nature « choisit » les mieux adaptés.",
        "Les fossiles racontent le passé.",
        "L'ADN est le grand livre des parentés.",
      ],
    },

    /* ================= PHYSIQUE-CHIMIE ================= */

    {
      id: "vitesse",
      subject: "physique",
      title: "La vitesse moyenne",
      emoji: "🚗",
      keywords: ["vitesse", "distance", "duree", "km/h"],
      blurb: "Quelle distance en quelle durée ? La célèbre formule v = d ÷ t.",
      level0: "La vitesse, c'est la distance parcourue pendant un temps. Si en 1 seconde tu avances de 2 mètres, ta vitesse est de 2 mètres par seconde. Si tu vas plus vite, tu fais plus de mètres dans la même seconde !",
      level1: "La vitesse moyenne se calcule en divisant la distance parcourue par la durée :\n\nVitesse = Distance ÷ Durée (v = d ÷ t).\nÀ l'envers : distance = vitesse × durée (d = v × t) et durée = distance ÷ vitesse.\nOn écrit km/h pour « kilomètres par heure » : à 60 km/h, on fait 60 km en 1 heure.\nAttention aux unités : convertis les minutes en heures (30 min = 0,5 h).",
      formula: "v = d ÷ t",
      example: "120 km parcourus en 2 h → v = 120 ÷ 2 = 60 km/h.",
      brevet: true,
      example: "Glace (solide) → rosée (liquide) → vapeur (gaz) : l'eau voyage et change d'état.",
      points: [
        "La formule magique : v = d ÷ t.",
        "km/h veut dire « kilomètres par heure ».",
        "d = v × t pour retrouver la distance.",
        "Convertis les unités : 30 minutes = 0,5 heure !",
      ],
    },
    {
      id: "etats-matiere",
      subject: "physique",
      title: "Les états de la matière",
      emoji: "🧊",
      keywords: ["etats", "solide", "liquide", "gaz", "fusion"],
      blurb: "Solide, liquide, gaz… et leurs changements : fondre, geler, bouillir, condenser.",
      level0: "La matière adore changer de maison ! Le glaçon redevient l'eau (fusion), l'eau devient vapeur (vaporation), et la vapeur redevient des gouttes (condensation). C'est la grande routine des saisons !",
      level1: "Trois états :\n• Solide : forme et volume propres (rien ne bouge).\n• Liquide : pas de forme propre, mais volume fixe.\n• Gaz : s'étend partout, volume libre.\nChangements : solide → liquide = fusion ; liquide → gaz = vaporisation ; gaz → liquide = condensation ; liquide → solide = solidification.\nChauffer ou refroidir, on les déclenché ; la masse, elle, ne change jamais.",
      formula: "solide ⟷ fusion ⟷ liquide ⟷ vaporisation ⟷ gaz",
      brevet: true,
      example: "L'eau = 2 atomes d'hydrogène + 1 atome d'oxygène, soit H₂O — comme 2 roues + 1 porte-étiquette !",
      points: [
        "Chauffer : solide → liquide → gaz. Refroidir : inverse.",
        "Fusion glace → eau : 0 °C · ébulle eau → vapeur : 100 °C.",
        "En changeant d'état, on ne perd jamais de masse.",
        "Gaz = grand désordre ; solide = parfait ordre.",
      ],
    },
    {
      id: "atomes",
      subject: "physique",
      title: "Atomes et molécules",
      emoji: "⚛️",
      keywords: ["atome", "molecule", "formule", "eau"],
      blurb: "Les briques toutes petites et leurs collions : H₂O, CO₂… la chimie du beau.",
      level0: "Imagine un lego géant : les pièces toutes petites s'appellent des atomes. On met 2 atomes d'hydrogène et 1 d'oxygène, et hop, une molécule d'eau : H₂O ! La chimie, c'est du lego écrit en symboles.",
      level1: "• Atome : la plus petite particule d'une espèce chimique (carbone C, oxygène O, hydrogène H, azote N, fer Fe…).\n• Molécule : un groupe d'au moins deux atomes liés.\n• La formule dit la recette : H₂O = 2H + 1O ; CO₂ = 1C + 2O.\n• Les atomes se trient, se marient, mais ne se créent ni ne se perdent jamais.",
      formula: "H₂O = 2H + O · CO₂ = C + 2O",
      brevet: true,
      points: [
        "Atome : la plus petite brique (C, O, H, N…).",
        "Molécule = au moins 2 atomes collés.",
        "Le petit chiffre dit combien d'atomes.",
        "Atomes toujours conservés : poids et briques restent.",
      ],
    },
    {
      id: "masse-volume",
      subject: "physique",
      title: "Masse, volume, masse volumique",
      emoji: "⚖️",
      keywords: ["masse", "volume", "masse volumique"],
      blurb: "ρ = m ÷ V : savoir si un objet coule sans le pesér (plus dense que l'eau = par terre).",
      level0: "La masse, c'est la quantité de matière ; le volume, la place. La masse volumique compare les deux : un fer de 20 cm³ pèse beaucoup plus qu'un morceau de liège du même volume. Résultat : plus dense que l'eau ? Allez, fond !",
      level1: "La masse volumique : la masse contenue dans un volume.\n• Formule : ρ = m ÷ V (en kg/m³ ou g/cm³).\n• La masse volumique de l'eau = 1 g/cm³, celle du fer ≈ 7,9 g/cm³.\n• Un objet plus dense que l'eau (ρ > 1 g/cm³) coule ; sinon il flotte.",
      formula: "ρ = m ÷ V",
      example: "20 cm³ de fer ≈ 158 g → ρ ≈ 7,9 g/cm³ → coule dans l'eau !",
      brevet: true,
      points: [
        "Masse (g, kg) / volume (mL, cm³).",
        "ρ = m ÷ V, en g/cm³ ou kg/m³.",
        "Plus dense que l'eau (ρ>1 g/cm³) → coule.",
        "En changeant d'état, la masse ne change pas.",
      ],
    },
    {
      id: "electricite",
      subject: "physique",
      title: "Électricité : la loi d'OHM",
      emoji: "⚡",
      keywords: ["ohm", "electricite", "intensite", "tension", "resistance"],
      blurb: "Intensité, tension, résistance : le trio qui tient l'élec : U = R × I.",
      level0: "Pense à l'eau dans un tuyau : la tension (U) c'est la force qui pousse ; l'intensité (I) la quantité qui coule ; la résistance (R) un étranglement. La loi d'Ohm réunit les trois : U va R × I. La formule magique du zinc !",
      level1: "Dans un circuit électrique :\n• L'intensité I (en Ampères) : la quantité d'électricité par seconde.\n• La tension U (en Volts) : la « pression » entre deux points.\n• La résistance R (en OHms) : ce qui freine le courant.\nLoi d'Ohm : U = R × I.\n• Danger : court-circuit (R presque 0 → I énorme). Toujours respecter les règles de sécurité.",
      formula: "U = R × I",
      example: "R = 10 Ω et I = 0,5 A → U = 10 × 0,5 = 5 V.",
      brevet: true,
      points: [
        "U en Volts · I en Ampères · R en Ohms.",
        "U = R × I : la règle d'Ohm à graver.",
        "Court-circuit : R ≈ 0 → courant géant → danger.",
        "Sécurité : jamais de doigts mouillés près des prises !",
      ],
    },
    {
      id: "lumiere-son",
      subject: "physique",
      title: "La lumière et le son",
      emoji: "🔦",
      keywords: ["lumiere", "son", "vitesse", "propagation"],
      blurb: "Pourquoi l'éclair avant le tonnerre : lumière rapide (300 000 km/s) contre son (340 m/s).",
      level0: "Course de super-vitesses : la lumière est un sprinter qui fait 300 000 km en 1 seconde (11 fois le tour de la Terre !), le son voyage comme un cycliste tout doux : 340 m par seconde. C'est pour ça qu'on voit l'éclair avant d'entendre le tonnerre !",
      level1: "La lumière : ≈ 300 000 km/s (soit 3 × 10⁸ m/s) : championne absolue.\nLe son : environ 340 m/s dans l'air.\n• Le son a besoin d'un support (air, eau, métal…) pour voyager ; la lumière, elle, gare nous dans le vide.\n• Relation : distance = vitesse × temps.",
      formula: "Lumière : 3×10⁸ m/s · Son : ≈ 340 m/s · d = v × t",
      example: "3 s entre éclair et tonnerre : l'orage est à ≈ 3 × 340 ≈ 1 km.",
      brevet: true,
      example: "Quand le feu prend, le bois + l'oxygène se transforment : cendres, jeux et gaz — c'est une transformation chimique.",
      points: [
        "Lumière : championne du sprint (300 000 km/s).",
        "Le son ne voyage pas dans le vide.",
        "distance = vitesse × temps.",
        "Éclair d'abord, tonnerre ensuite — c'est la vitesse !",
      ],
    },
    {
      id: "reaction-chimique",
      subject: "physique",
      title: "Les transformations chimiques",
      emoji: "📎",
      keywords: ["reaction", "chimique", "combustion", "reactifs"],
      blurb: "Réactifs → produits et la loi d'or : les atomes changent de place mais ne se perdent jamais.",
      level0: "Une transformation chimique, c'est une chanson présentée : les réactifs entrent en scène, et sortent des produits nouveaux. La règle d'or : les acteurs (les atomes) ne sont jamais perdus ni créés, la masse totale reste parfaitement identique !",
      level1: "Une réaction chimique réorganise les atomes :\n• Réactifs → produits (les formules à écrire).\n• Règle d'or : LES ATOMES SONT CONSERVÉS — la masse totale reste identique avant et après, et les formules équilibrees.\n• Exemple de combustion : carbone + dioxygène → dioxyde de carbone : C + O₂ → CO₂.",
      formula: "Réactifs → Produits · conservation de la masse",
      brevet: true,
      points: [
        "Réactifs → produits : on équilibre les formules.",
        "La masse se conserve exactement.",
        "La chimie, c'est réorganiser, jamais créer du rien.",
        "Un changement d'état (fondre, geler) n'est pas chimique : c'est un physique.",
      ],
    },

    /* ================= HISTOIRE-GÉO & EMC ================= */

    {
      id: "revolution",
      subject: "histoire",
      title: "La Révolution française",
      emoji: "🗼",
      keywords: ["revolution", "bastille", "louis", "1789"],
      blurb: "1789 : les gens en colère, la Bastille, la naissance des idées de liberté et d'égalité.",
      level0: "En 1789, en France, beaucoup de gens avaient faim et le roi décidait presque tout. Ils sont allés prendre des armes à la grande prison de la Bastille, le 14 juillet. Après ça, les règles ont changé : les hommes naissent libres et égaux ! C'est pour cela qu'on fête le 14 juillet !",
      level1: "En 1789, le roi Louis XVI a tout le pouvoir, mais le peuple souffre : le pain est rare et très cher. Le 14 juillet 1789, les Parisiens prennent la Bastille, une prison, pour se procurer des armes : la Révolution commence.\n\nEn août 1789, la Déclaration des droits de l'homme et du citoyen proclame : « Les hommes naissent et demeurent libres et égaux en droits ». Les privilèges de la noblesse sont abolis et, en 1792, la France devient une République.",
      formula: "14 juillet 1789 → prise de la Bastille",
      brevet: true,
      example: "14 juillet 1789 : le peuple prend la Bastille, les rois perdent le pouvoir absolu.",
      points: [
        "La date à retenir : le 14 juillet 1789.",
        "La Bastille : une prison à Paris.",
        "Le roi s'appelait Louis XVI.",
        "L'idée majeure : naître libres et égaux.",
      ],
    },
    {
      id: "ww1",
      subject: "histoire",
      title: "La Première Guerre mondiale",
      emoji: "🕊️",
      keywords: ["premiere guerre", "1914", "verdun", "armistice"],
      blurb: "1914-1918 : les tranchées, l'enfer de Verdun et l'armistice du 11 novembre.",
      level0: "Il y a plus de cent ans, les poilus (les soldats) vivaient sous terre, dans des galeries creusées dans la boue : les tranchées. Face à face, des mois et des années à souffrir. Le 11 novembre 1918, enfin, on pose les fusils : l'armistice !",
      level1: "La Première Guerre mondiale (1914-1918) est une « guerre totale » : toute la société est mobilisée (soldats, usines, civils).\n• Après la guerre de mouvement des débuts, le front se fige et devient une guerre de positions : les tranchées.\n• Verdun (1916) : l'enfer, des centaines de milliers de morts pour quelques kilomètres.\n• Bilan humain et matériel désastreux : environ 10 millions de morts.\n• 11 novembre 1918 : l'armistice est signé à Rethondes.",
      formula: "1914 → 1918 · Verdun 1916 · 11 nov. 1918",
      brevet: true,
      example: "1914-1918 en Europe : les tranchées crachent le sommeil, des millions de soldats se battent.",
      points: [
        "La guerre totale : toute la vie du pays s'engage.",
        "Les tranchées : la guerre de position.",
        "Verdun (1916) : symbole de l'enfer.",
        "11 novembre 1918 : l'armistice, date commémorée.",
      ],
    },
    {
      id: "ww2",
      subject: "histoire",
      title: "La Seconde Guerre mondiale",
      emoji: "🕊️",
      keywords: ["seconde guerre", "1945", "nazi", "shoah", "vichy", "resistance"],
      blurb: "1939-1945 : la guerre mondiale, Vichy, la Shoah, la Résistance, la libération.",
      level0: "La guerre encore plus immense : les dictatures contre les alliés. En France, le régime de Vichy a collaboré, mais beaucoup ont résisté et ont dit non. Au terme d'un terrible génocide des droits de l'homme, la paix revient enfin en 1945 : plus jamais ça !",
      level1: "La Seconde Guerre mondiale (1939-1945) : l'Allemagne nazie d'Hitler, l'Italie et le Japon (l'Axe) contre les alliés.\n• 1940 : la France est battue : l'occupation s'installe et le régime de Vichy (Pétain) collabore.\n• Une partie de la moitié extrême : la Shoah, l'assassinat organisé de 6 millions de Juifs et des Tsiganes d'Europe.\n• La Résistance s'organise, et De Gaulle lance l'appel du 18 juin 1940.\n• 6 juin 1944 : le Débarquement de Normandie. 8 mai 1945 : la victoire (en Europe).",
      formula: "1939 · occupation 1940 · 6 juin 1944 · 8 mai 1945",
      brevet: true,
      example: "1939-1945 : la bataille de Stalingrad retourne le cours de la Seconde Guerre mondiale.",
      example: "1947 – 1989 : USA et URSS se figent, le mur de Berlin s'écroule le 9 novembre 1989.",
      points: [
        "60 à 70 millions de morts au total (civils compris).",
        "La Shoah : le plus grand crime de l'histoire des droits.",
        "Vichy = collaboration ; Résistance = courage.",
        "8 mai 1945 : la fin de la guerre en Europe.",
      ],
    },
    {
      id: "guerrefroide",
      subject: "histoire",
      title: "La guerre froide (1947-1991)",
      emoji: "🌍",
      keywords: ["guerre froide", "berlin", "mur", "urss", "americains"],
      blurb: "États-Unis et URSS s'observent sans guerre directe : le mur de Berlin et le monde en deux blocs.",
      level0: "Après 1945, deux géants se disputent le monde : les États-Unis et l'URSS. Ils ne se battent pas vraiment en face (ce serait trop dangereux) : ils forment deux équipes qui s'observent. À Berlin, un mur se dresse en 1961 pour couper la ville… et il tombe en 1989 : tout le monde danse !",
      level1: "La guerre froide : États-Unis (libérales) contre URSS (communiste).\n• Les deux blocs : rivalité extrême sans guerre directe.\n• L'armement nucléaire, la course à l'espace, des guerres locales (Corée, Vietnam).\n• Le mur de Berlin (1961-1989) sépare la ville ; sa chute ettait le symbole de la fin.\n• En 1991, l'URSS s'effondre : la fin du monde bipolaire.",
      formula: "1947 : théorie du containment · 1961-1989 : mur de Berlin",
      brevet: true,
      example: "1870 : la 3ᵉ République naît, la France vote vraiment après de longs débats.",
      points: [
        "Peu de combats directs : rivalité par crises interposées.",
        "Le mur de Berlin (1961) : le mur du monde coupé en deux.",
        "Course nucléaire et course spatiale (l'espace droit).",
        "1991 : l'URSS s'effondre.",
      ],
    },
    {
      id: "republique",
      subject: "histoire",
      title: "Valeurs de la République · EMC",
      emoji: "🗳️",
      keywords: ["republique", "liberte", "egalite", "fraternite", "laicite"],
      blurb: "Liberté, Égalité, Fraternité : la devise de la France et la place du citoyen.",
      level0: "Sur les murs des mairies : trois grands mots. Liberté (je peux penser), Égalité (mêmes droits pour tous), Fraternité (on se lie et on s'entraide). Le citoyen, c'est toi : des droits, des devoirs, et le respect de tous.",
      level1: "La République française repose sur la devise : Liberté, Égalité, Fraternité.\n• Liberté : de penser, d'exprimer, de croire (dans le cadre de la loi).\n• Égalité : mêmes droits pour tous, sans discrimulations.\n• Fraternité : solidarité, entraide.\n• La laïcité : séparation Église / État, école neutre et respect des croyances de chacun.\n• Le citoyen : des droits (vote, être défendu) et des devoirs (respect des lois, impôts, solidarité).",
      formula: "Liberté · Égalité · Fraternité",
      brevet: true,
      example: "Trier tes déchets, économiser l'eau, préserver les forêts : chaque geste compte !",
      points: [
        "Liberté : penser et dire (en respectant la loi).",
        "Égalité : mêmes droits pour tous.",
        "Fraternité : la solidarité, le vivre-ensemble.",
        "Laïcité : l'école est neutre, chacun est respecté.",
      ],
    },
    {
      id: "durable",
      subject: "histoire",
      title: "Le développement durable",
      emoji: "♻️",
      keywords: ["durable", "developpement", "climat", "planete"],
      blurb: "Répondre aux besoins d'aujourd'hui sans détruire la planète de demain.",
      level0: "Comme on range ses jouets pour demain ! La Terre, l'eau, le climat, c'est notre maison à tous. Le développement durable : avoir de bonnes choses aujourd'hui, sans gâcher la planète pour les enfants de tes enfants.",
      level1: "Le développement durable combine 3 piliers :\n• Environnement : protéger l'eau, la biodiversité et le climat.\n• Économie : permettre de travailler et de vivre.\n• Le social : des conditions désignes pour tous, le plus équitable.\n\nLa croissance (etc): consommation d'énergie) presse l'environnement : d'où les transitions énergétiques (renouvelables : vent, soleil, eau) et les 3R — Réduire, Réutiliser, Recycler.",
      formula: "3 piliers : Environnement + Société + Économie",
      brevet: true,
      points: [
        "Les 3 piliers du développement durable.",
        "Les énergies renouvelables : vent, soleil, eau.",
        "Les 3R : Réduire, Réutiliser, Recycler.",
        "On peut agir au quotidien : tri, vélo, moins de gaspillage.",
      ],
    },

    /* ================= FRANÇAIS & ANGLAIS ================= */

    {
      id: "participe",
      subject: "francais",
      title: "Le participe passé",
      emoji: "✏️",
      keywords: ["participe", "accord", "avoir"],
      blurb: "Un bout de verbe qui s'habille selon ce qui est placé avant : féminin + e, pluriel + s.",
      level0: "Le participe passé est le « morceau fini » du verbe : manger devient mangé, tomber devient tombé. Petite règle avec « avoir » : il se colle comme un petit aimant à ce qui est posé avant le verbe. « Des pommes mangées » : comme « pommes » est une fille au pluriel, il porte un E et un S ! S'il n'y a rien avant, il ne bouge pas. Magique !",
      level1: "Le participe passé est la forme « finie » du verbe (manger → mangé, venir → venu, avoir → eu).\n\nAvec « avoir » : il s'accorde avec le complément d'objet direct (COD) seulement si celui-ci est placé AVANT le verbe.\n• « Elle a mangé une pomme. » → rien avant → invariable.\n• « Les pommes qu'elle a mangées. » → « pommes » est avant → mangées.\n\nAvec « être » : le participe s'accorde TOUJOURS avec le sujet (« Elles sont parties. »)",
      "example": "Les deux garçons ont couru (pas d'accord) · Les tartes qu'elle a confectionnées.",
      brevet: true,
      formula: "verbe en -ant : finir → finissant · dire → disant",
      example: "« Ses cheveux sont d'or » : une magnifique métaphore !",
      points: [
        "Avec avoir : accord seulement si l'objet est avant.",
        "Avec être : on s'accorde avec le sujet.",
        "Le participe en -é et les irréguliers (eu, été, venu…).",
        "Teste en cherchant « qui ? quoi ? » après le verbe.",
      ],
    },
    {
      id: "figures",
      subject: "francais",
      title: "Les figures de style",
      emoji: "🎭",
      keywords: ["figure", "metaphore", "comparaison", "personnification"],
      blurb: "Les outils de l'écrivain : comparer, exagérer, donner vie, répéter.",
      level0: "Les écrivains sculptent les mots pour faire des images ! « La mer est comme un miroir » : on compare (grâce au petit mot « comme »). Sans le que , c'est une métaphore. Et parfois l'objet devient vivant : « la ville dort ». L'hyperbole, elle, adore exagérer !",
      level1: "Les figures à reconnaître au brevet :\n• La comparaison : avec un outil (comme, tel que, ressemble à + un motif).\n• La métaphore : rapprochement sans outil.\n• La personnification : donne des actions/sentiments humains à des objets.\n• L'hyperbole : exagère à l'extrême (« je meurs de faim »).\n• L'oxymore : réunit deux mots opposés (« une obscure santé »).\n• L'anaphore : une répétition de la même structure pour frapper.",
      formula: "comme → comparaison · sans outil → la métaphore · objet vivant → personnification",
      brevet: true,
      example: "L'imparfait décrit, le passé simple raconte : les verbes ont chacun leur rôle.",
      points: [
        "La comparaison, c'est « comme ».",
        "Sans outil : métaphore.",
        "Personnification : l'objet devient vivant.",
        "Anaphore : la répétition pour marquer.",
      ],
    },
    {
      id: "recit",
      subject: "francais",
      title: "Le récit : narrateur et temps",
      emoji: "📖",
      keywords: ["recit", "narrateur", "passe simple"],
      blurb: "Qui raconte et comment ? Le narrateur, l'imparfait, le passé simple et le schéma narratif.",
      level0: "Chaque histoire est racontée par quelqu'un : le narrateur. Il peut être dedans (il dit « je ») ou dehors (il dit « il »). Et il y a les temps du passé : l'imparfait peint le décor (« il pleuvait ») et le passé simple fait avancer l'action (« soudain, il entra »). Une vraie peinture animée !",
      level1: "Pour analyser un récit :\n• Narrateur : externe (3e personne) ou interne (raconte à la 1re personne, « je »).\n• Les temps du récit : le passé simple pour les actions qui avancent, l'imparfait pour les descriptions et les habitudes.\n• Le schéma narratif : situation initiale →élément perturbateur →péripéties → résolution → situation finale.",
      formula: "imparfait = décor · passé simple = action",
      brevet: true,
      example: "She reads, he works, it rains ; pour le négatif : she doesn't read.",
      points: [
        "Imparfait / passé simple : le duo du récit.",
        "Le narrateur : dedans (je) ou dehors (il).",
        "Schéma narratif : 5 étapes.",
        "La résolution clôt les péripéties.",
      ],
    },
    {
      id: "present-simple",
      subject: "anglais",
      title: "Le présent simple en anglais",
      emoji: "🇬🇧",
      keywords: ["present simple", "anglais", "can"],
      blurb: "« I walk, he walks » : la règle du -s et les pièges bien cachés (do, does, be…).",
      level0: "Pour parler des habitudes en anglais, le verbe est très sage : il prend un petit s quand le sujet est « il » ou « elle » (he, she). I walk → he walks. Tu vois le s secrète ?",
      level1: "Le présent simple : habitudes, vérité générale.\n• I walk / he walks (le -s à la 3e personne du singulier !).\n• Questions / négations : avec do et does (Does he go ? He doesn't go.)\n• « to be » : am / is / are ; « have » donne has à la 3e personne.\n• always, often, never : placés avant le verbe.",
      formula: "he/she/it + verbe-s · question avec do/does",
      brevet: false,
      example: "She walks, he goes, it rains : pour le -s de la 3e personne, et Does she play ? / She doesn't play.",
      points: [
        "Le -s du he/she/it (le grand piège !).",
        "Do / does pour les questions.",
        "to be : am / is / are ; to have : has.",
        "always / sometimes / never avant le verbe.",
      ],
    },
    {
      id: "preterit",
      subject: "anglais",
      title: "Le prétérit : le passé en anglais",
      emoji: "🕒",
      keywords: ["preterit", "passe", "went", "did", "yesterday"],
      blurb: "Pour le passé : les +ed sages et les irréguliers à apprendre par cœur.",
      level0: "Pour raconter ce qui est passé, le robot des verbes ajoute souvent « ed » (play → played), mais certains verbes sont des amuseurs qui refusent : go devient went, et see devient saw. C'est le prétérit, l'ami des histoires d'hier !",
      level1: "Le prétérit (passé simple) :\n• Règle : le + ed (play → played).\n• Irréguliers incontournables : go → went, see → saw, be → was/were, have → had, do → did.\n• Question et négation : did + verbe (Did you go ? I didn't go).\n• Mots du passé : yesterday, last year, ago, in 2015…",
      formula: "+ ed · go → went · did + verbe",
      brevet: true,
      points: [
        "+ed pour les réguliers : played, walked.",
        "Irréguliers : go→went, see→saw, be→was/were.",
        "Questions : did + verbe base.",
        "Indices de passé : yesterday (hier), ago.",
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

  function botSay(text, chips) {
    const t = botThink();
    setTimeout(() => {
      t.remove();
      if (typeof text === "function") text = text();
      addMsg("bot", text);
      setChips(chips || []);
    }, 620 + Math.random() * 420);
  }

  const PRAISE = [
    "Bravo, le grand chef ! 🏅",
    "Oui ! Tu mérites une médaille d'or 💛",
    "Excellent, je suis fier de toi ! 🚀",
    "C'est ça ! Un pas de plus vers le 20/20 💯",
  ];

  const intro = "Bonjour ! Moi c'est le Professeur Hibou 🦉, ton prof IA : je connais TOUT le programme du collège et tout ce qui peut tomber au brevet. Dis-moi ta matière — ou tape directement un chapitre (ex : « pythagore », « les puissances », « les probas »). Je t'explique comme si tu avais 6 ans, et je peux te préparer une fiche de révision !";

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
      "\n\nC'est plus simple comme ça, non ? 🍪",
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
        "\n\nOn continue ? " + (t ? "J'ai bien " + t.emoji + " " + t.title + " et un autre chapitre." : ""),
      [
        { label: "🔀 Un chapitre de la même matière", onClick: () => topicChips(t.subject) },
        { label: "🌈 Changer de matière", onClick: () => startChat() },
      ]
    );
  }

  /* ==== Entrée texte libre ==== */

  function handleUser(text) {
    const t = norm(text);

    if (/(qui es tu|qui es-tu|t'es qui|tu es quoi)/.test(t)) {
      botSay("Moi c'est le Professeur Hibou 🦉, ton IA de révision : je connais par cœur le programme du collège et la mer du brevet. Pose-moi un chapitre, ou choisis une matière ci-dessous !", subjectChips());
      return;
    }

    // 1) Reconnaissance d'un chapitre — priorité absolue
    for (const topic of KB) {
      for (const kw of topic.keywords) {
        const nkw = norm(kw);
        if (t === nkw || t.includes(nkw)) {
          explainTopic(topic);
          return;
        }
      }
    }

    // 2) Matière
    const names = { maths: ["math", "maths", "calcul"], physique: ["physique", "chimie", "pc"], svt: ["svt", "sciences de la vie", "bio"], histoire: ["histoire", "geo", "géographie", "emc"], francais: ["francais", "français", "orthographe", "grammaire"], anglais: ["anglais", "english"] };
    for (const [key, list] of Object.entries(names)) {
      if (list.some((w) => t.includes(w))) { pickSubject(key); return; }
    }

    // 3) Mots de conversation
    if (/(salut|bonjour|coucou|hello|yo)/.test(t)) { botSay(intro, subjectChips()); return; }
    if (/(compris|ok|super|genial|cool|merci|entendu)/.test(t) && t.length < 25) {
      botSay("Excellente nouvelle 😊 ! On reparle d'un autre sujet ?", subjectChips());
      return;
    }

    // 4) Sinon
    botSay(
      () =>
        "Hmm, je n'ai pas reconnu « " + text.slice(0, 40) + " » 🤔. Voici tout ce que je connais par cœur (programme collège + brevet) :",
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
    const list = KB.filter((t) => !filter || filter === "all" || t.subject === filter);
    if (!list.length) {
      const e = el("div", "empty", "Aucune leçon pour cette matière pour l'instant 🤷");
      lessonsGrid.appendChild(e);
      return;
    }
    list.forEach((t) => {
      const card = el("div", "lesson-card");
      card.style.setProperty("--c", COLORS[t.subject]);
      card.dataset.subject = t.subject;

      const top = el("div", "lesson-top");
      top.appendChild(el("span", "lesson-emoji", t.emoji));
      const tag = el("span", "lesson-tag", SUBJECTS[t.subject].split(" ")[1]);
      top.appendChild(tag);
      card.appendChild(top);

      const titleRow = el("div", "lesson-title-row");
      titleRow.appendChild(el("h3", null, t.title));
      if (t.brevet) titleRow.appendChild(el("span", "lesson-brevet", "🎯 Au brevet"));
      card.appendChild(titleRow);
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

  function renderSubjectFilter(active) {
    subjectFilter.innerHTML = "";
    const mkBtn = (label, val) => {
      const b = el("button", "subj-btn", label);
      if (val === active) b.classList.add("active");
      b.dataset.filter = val;
      b.addEventListener("click", () => {
        document.querySelectorAll(".subj-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        renderLessons(val);
      });
      subjectFilter.appendChild(b);
    };
    mkBtn("🌈 Tous", "all");
    Object.entries(SUBJECTS).forEach(([k, v]) => mkBtn(v, k));
  }

  /* ============ FICHES DE RÉVISION ============ */

  const STOPWORDS = new Set(
    "the et ou est un une des le la les de du au aux dans pour sur avec pas plus comme on ont sont ne n a c d qu que quoi si sa se ses son leur leurs ce cet cette ces votre nos elles eux elle il ils elles nous vous chez vers avoir été être doit doivent peut peuvent bien mauvais très vraiment tout tous toute toutes chaque encore aussi et donc".split(/\s+/)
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
      .sort((a, b) => b[1] - a[1])
      .slice(0, n || 4)
      .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));
  }

  function extractDefinitions(sentences) {
    const out = [];
    for (const s of sentences) {
      if (/=|s'appelle|signifie|veut dire|désigne|est un|est une|est quand/.test(s) && out.length < 3) out.push(s);
    }
    if (!out.length) {
      const long = sentences.slice().sort((a, b) => b.length - a.length)[0];
      if (long) out.push(long);
    }
    return out.slice(0, 3);
  }

  function missWordQuiz(lines) {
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
    const f = {
      id: uid(),
      title: "Fiche · " + t.title,
      source: "teacher",
      subject: t.subject,
      keywords: t.keywords.slice(0, 4),
      summary: t.level1,
      formula: t.formula || "",
      points: t.points,
      definitions: [t.level1, t.level0],
      quiz: missWordQuiz([t.level1, t.example, t.formula || "", t.level0]),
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
    const title = (titleLine ? titleLine : lines[0] || "").slice(0, 60) || matiereInput.value.trim() || "Ma fiche de révision";

    const summary = definitions[0] || sentences.sort((a, b) => b.length - a.length)[0] || "Révise tes définitions ci-dessous !";
    const formula = sentences.find((s) => /[a-zA-Z]{1,3}(²|³)|sqrt|=\s*\d|km\/h|%/.test(s)) || "";

    const points = lines
      .filter((l) => l.length <= 90 && !/^(cours|chapitre|leçon|fiche|thème|programme)\b/i.test(l))
      .slice(0, 5);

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
      quiz: missWordQuiz([...definitions, ...points]),
      created: Date.now(),
    };
  }

  /* ============ STOCKAGE ============ */

  const LS_KEY = "revisio_fiches";

  function getFiches() {
    try {
      const arr = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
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
    } catch (e) { /* plein ou bloqué */ }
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
    const src = el("span", "fc-src", f.source === "teacher" ? "🤖 IA" : "✍️ Notes");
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

    if (f.formula) card.appendChild(el("div", "fc-formula", "🧮 " + f.formula));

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
      "Créée le " + ficheDate(f.created) + " (Réviso)",
      "",
      "🧠 RÉSUMÉ",
      f.summary,
      "",
      "🧮 FORMULE",
      f.formula || "",
      "",
      "⭐ POINTS",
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
Le côté opposé à l'angle droit s'appelle l'hypoténuse et c'est le côté le plus long.
La formule est : a² + b² = c²
Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.
Pour trouver un côté : c = racine carrée de (a² + b²)
Exemple : si a = 3 et b = 4 alors 3² + 4² = 9 + 16 = 25, donc c = 5.
Attention : le théorème marche uniquement si le triangle est rectangle.
Astuce : on l'utilise pour mesurer des hauteurs, monter une armoire.`;

  /* ============ ÉVÉNEMENTS ============ */

  function init() {
    renderSubjectFilter("all");
    renderLessons("all");
    renderFiches();
    startChat();

    chatForm.addEventListener("submit", (e) => { e.preventDefault(); submitChat(); });
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); submitChat(); }
    });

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

    document.querySelectorAll(".pill-nav a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const t = document.querySelector(link.getAttribute("href"));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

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
    document.querySelectorAll(".typing").forEach((n) => n.remove());
    chatBox.innerHTML = "";
    setChips([]);
    addMsg("user", "Salut ! Prêt à réviser 💪");
    botSay(intro, subjectChips());
  }

  function ficheFromTopic(t) {
    makeFicheFromTopic(t);
    showToast("Fiche « " + t.title + " » ajoutée à Mes fiches 🎉");
    botSay("Et voilà ! Ta fiche de révision pour « " + t.title + " » est prête : elle est rangée dans « 🗂️ Mes fiches ». Tu y trouveras un résumé, des points clés et un mini-quiz pour te tester !", [
      { label: "🔀 Un autre chapitre", onClick: () => topicChips(t.subject) },
      { label: "🌈 Changer de matière", onClick: () => startChat() },
    ]);
  }

  init();
})();