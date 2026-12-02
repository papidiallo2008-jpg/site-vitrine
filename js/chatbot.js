(function () {
  // Adresse du Worker IA : à remplacer après le déploiement (voir LISEZMOI.txt).
  // Tant qu'elle contient "REMPLACER", le bot à mots-clés répond seul.
  const URL_IA = "https://ia-bts-sio.xxxxx.workers.dev";

  const connaissances = [
    { mots: ["bonjour", "salut", "hello", "coucou", "bonsoir"],
      rep: "Bonjour ! Je réponds à tes questions sur le BTS SIO. Tape « aide » pour voir tous les sujets que je connais." },
    { mots: ["merci", "super", "parfait", "genial"],
      rep: "Avec plaisir ! N’hésite pas si tu as une autre question sur le BTS SIO." },
    { mots: ["au revoir", "a bientot", "bye"],
      rep: "À bientôt, et bonne chance pour ton orientation !" },
    { mots: ["aide", "help", "sujets", "que sais tu", "que peux tu"],
      rep: "Je peux t’expliquer : ce qu’est le BTS SIO, la durée, SISR vs SLAM, les langages et outils, les matières, les épreuves et le dossier professionnel, l’admission, les stages et l’alternance, les métiers, la poursuite d’études, le salaire, le niveau en maths, la difficulté, le matériel, et la comparaison avec un BUT." },
    { mots: ["c est quoi le bts", "qu est ce que le bts", "definition", "signifie", "bts sio", "services informatiques", "presente"],
      rep: "Le BTS SIO (Services Informatiques aux Organisations) est un diplôme de niveau bac +2 qui forme aux métiers de l’informatique en entreprise. Il propose deux options : SISR (infrastructures, systèmes et réseaux) et SLAM (développement d’applications)." },
    { mots: ["duree", "combien de temps", "dure", "2 ans", "deux ans"],
      rep: "Le BTS SIO dure 2 ans, stages en entreprise inclus." },
    { mots: ["difference", "choisir", "lequel", "comparer", "quelle option", "conseil"],
      rep: "SISR, c’est pour ceux qui aiment les réseaux, les serveurs et la sécurité. SLAM, c’est pour ceux qui préfèrent programmer et créer des applications. Teste un peu les deux (tutos, simulateurs) pour voir ce qui te plaît. Regarde aussi le tableau comparatif de la page « Les options »." },
    { mots: ["sisr", "reseau", "serveur", "infrastructure", "administrateur"],
      rep: "SISR (Solutions d’Infrastructure, Systèmes et Réseaux) : tu installes, configures, sécurises et supervises des serveurs et des réseaux. Métiers : technicien réseaux, administrateur systèmes, technicien support, cybersécurité." },
    { mots: ["slam", "developp", "programm", "application", "logiciel"],
      rep: "SLAM (Solutions Logicielles et Applications Métiers) : tu apprends à concevoir, développer et maintenir des applications (web, bases de données, programmation). Métiers : développeur web, développeur d’applications, analyste programmeur." },
    { mots: ["langage", "php", "java", "python", "javascript", "sql", "html", "css", "code", "coder", "git", "framework"],
      rep: "En SLAM, on rencontre souvent HTML/CSS, JavaScript, PHP, SQL et Java, parfois Python ou C#, avec Git et des frameworks web. Les langages exacts dépendent de ton établissement." },
    { mots: ["outil", "windows server", "active directory", "linux", "debian", "virtualisation", "pare feu", "firewall", "supervision", "vmware", "proxmox", "virtualbox"],
      rep: "En SISR, on travaille souvent avec Windows Server et Active Directory, Linux (Debian…), la virtualisation, les pare-feu, la supervision et des outils de sécurité comme Fail2Ban. Les outils exacts varient selon l’établissement." },
    { mots: ["competence", "bloc", "referentiel"],
      rep: "Les compétences sont organisées en blocs : support et mise à disposition de services informatiques, puis administration des systèmes et réseaux (SISR) ou conception et développement d’applications (SLAM), et cybersécurité des services informatiques." },
    { mots: ["matiere", "cours", "programme", "enseignement", "veille", "cejm", "droit", "economie"],
      rep: "Tu étudies la culture générale et l’expression, l’anglais, les mathématiques pour l’informatique, l’économie-droit-management, et les enseignements professionnels (support, spécialité SISR ou SLAM, cybersécurité), avec de la veille technologique." },
    { mots: ["epreuve", "examen", "coefficient", "note", "diplome", "ccf", "oral", "ecrit"],
      rep: "L’examen combine des épreuves écrites (par exemple culture générale, mathématiques pour l’informatique, économie-droit-management), l’anglais, et des épreuves professionnelles orales ou pratiques (support, spécialité, cybersécurité). Selon ton statut, certaines sont passées en contrôle en cours de formation (CCF). Les numéros et coefficients changent selon la session : consulte le référentiel officiel sur siec.education.fr." },
    { mots: ["dossier", "portfolio", "realisation", "fiche"],
      rep: "Pour l’épreuve de spécialité, tu constitues un dossier professionnel avec des fiches descriptives de réalisations professionnelles, que tu présentes à l’oral. Il doit être déposé avant une date limite, généralement en avril. Commence à le remplir dès la première année !" },
    { mots: ["admission", "inscri", "parcoursup", "condition", "bac ", "candidat", "selection", "postuler"],
      rep: "On candidate via Parcoursup avec un bac (général, technologique STMG ou STI2D, ou professionnel comme Systèmes Numériques). La sélection se fait sur dossier, et l’option (SISR ou SLAM) se choisit en général dès la candidature. Vérifie les attendus de chaque établissement." },
    { mots: ["stage", "entreprise"],
      rep: "Le BTS SIO comprend des stages en entreprise sur les deux ans, avec au moins 10 semaines au total. Les stages doivent se faire dans le domaine de ton option (SISR ou SLAM) et alimentent ton dossier professionnel." },
    { mots: ["alternance", "apprentissage", "contrat"],
      rep: "Certains établissements proposent le BTS SIO en alternance : tu alternes cours et entreprise, avec un contrat et une rémunération. C’est à voir directement avec l’établissement et sur Parcoursup." },
    { mots: ["metier", "debouche", "travail", "emploi", "job", "recrut", "poste"],
      rep: "Après un BTS SIO : technicien support, technicien réseaux, administrateur systèmes, technicien cybersécurité (SISR) ou développeur, analyste programmeur, intégrateur (SLAM). Le secteur recrute beaucoup." },
    { mots: ["poursuite", "apres", "licence", "ecole", "bachelor", "ingenieur", "etude", "master"],
      rep: "Après le BTS, tu peux entrer dans la vie active ou poursuivre en licence professionnelle, bachelor, ou école d’ingénieurs selon ton projet. Certains passent même par une licence puis un master." },
    { mots: ["but ", "iut", "difference bts"],
      rep: "Le BUT informatique se prépare en 3 ans (bac +3) et reste plus théorique, alors que le BTS SIO dure 2 ans et est très professionnalisant. Le BTS est un bon choix si tu veux un diplôme court et concret, avec possibilité de poursuivre ensuite." },
    { mots: ["salaire", "paye", "gagne", "remuneration", "argent"],
      rep: "Le salaire dépend du poste, de l’entreprise et de la région. Consulte l’ONISEP ou l’APEC pour des chiffres à jour." },
    { mots: ["maths", "mathematiques", "niveau", "nul", "faible"],
      rep: "Il y a des mathématiques pour l’informatique (logique, algorithmique, bases utiles en informatique), mais pas besoin d’être un génie : l’essentiel est d’être curieux et régulier." },
    { mots: ["difficile", "dur ", "facile", "reussir", "taux"],
      rep: "Le BTS SIO demande du travail régulier, surtout pour le dossier professionnel et les projets, mais il est tout à fait accessible si tu t’intéresses à l’informatique. La pratique personnelle (tutos, labs, projets) aide beaucoup." },
    { mots: [" pc ", "ordinateur", "materiel", "portable", "equipement"],
      rep: "Un ordinateur portable correct est utile pour s’entraîner à la maison (virtualisation, développement). Demande à ton établissement ce qu’il recommande avant d’acheter quoi que ce soit." },
    { mots: ["anglais", "langue"],
      rep: "L’anglais fait partie des matières évaluées et reste très utile en informatique (documentation, outils, offres d’emploi)." }
  ];

  const parDefaut = "Je n’ai pas bien compris. Tape « aide » pour voir les sujets que je connais, ou essaie : options, langages, épreuves, admission, stages, métiers.";
  const suggestions = ["C’est quoi le BTS SIO ?", "SISR ou SLAM ?", "Langages et outils", "Épreuves", "Admission", "Débouchés"];

  function normaliser(t) {
    return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, " ");
  }

  function repondre(question) {
    const q = " " + normaliser(question) + " ";
    let meilleur = null, score = 0;
    connaissances.forEach(c => {
      const s = c.mots.filter(m => q.includes(m)).length;
      if (s > score) { score = s; meilleur = c; }
    });
    return meilleur ? meilleur.rep : parDefaut;
  }

  const bouton = document.createElement("button");
  bouton.id = "chat-bouton";
  bouton.setAttribute("aria-label", "Ouvrir l’assistant");
  bouton.textContent = "💬";

  const fenetre = document.createElement("div");
  fenetre.id = "chat-fenetre";
  fenetre.innerHTML =
    '<div id="chat-entete"><span>🤖 Assistant BTS SIO</span><button id="chat-fermer" aria-label="Fermer">✕</button></div>' +
    '<div id="chat-messages"></div>' +
    '<div id="chat-suggestions"></div>' +
    '<div id="chat-note">Réponses indicatives : vérifie auprès de ton établissement.</div>' +
    '<form id="chat-form"><input id="chat-saisie" type="text" placeholder="Pose ta question…" autocomplete="off"><button type="submit">Envoyer</button></form>';

  document.body.appendChild(fenetre);
  document.body.appendChild(bouton);

  const zone = document.getElementById("chat-messages");
  const saisie = document.getElementById("chat-saisie");

  function ajouter(texte, qui) {
    const d = document.createElement("div");
    d.className = "msg " + qui;
    d.textContent = texte;
    zone.appendChild(d);
    zone.scrollTop = zone.scrollHeight;
    return d;
  }

  const historique = [];

  async function poser(question) {
    ajouter(question, "moi");
    const attente = ajouter("…", "bot");
    let texte = null;

    if (URL_IA.indexOf("REMPLACER") === -1) {
      try {
        const r = await fetch(URL_IA, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historique.concat([{ role: "user", content: question }]) })
        });
        if (!r.ok) throw new Error("erreur " + r.status);
        const d = await r.json();
        texte = d.reponse || null;
        if (texte) {
          historique.push({ role: "user", content: question }, { role: "assistant", content: texte });
          if (historique.length > 10) historique.splice(0, 2);
        }
      } catch (e) {
        texte = null;
      }
    }

    if (!texte) {
      await new Promise(res => setTimeout(res, 400));
      texte = repondre(question);
    }
    attente.textContent = texte;
    zone.scrollTop = zone.scrollHeight;
  }

  suggestions.forEach(s => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s;
    b.addEventListener("click", () => poser(s));
    document.getElementById("chat-suggestions").appendChild(b);
  });

  document.getElementById("chat-form").addEventListener("submit", e => {
    e.preventDefault();
    const t = saisie.value.trim();
    if (!t) return;
    saisie.value = "";
    poser(t);
  });

  let accueilAffiche = false;
  function basculer() {
    fenetre.classList.toggle("ouvert");
    if (fenetre.classList.contains("ouvert")) {
      if (!accueilAffiche) {
        ajouter("Bonjour ! Je suis l’assistant du site. Pose-moi tes questions sur le BTS SIO, ou tape « aide ».", "bot");
        accueilAffiche = true;
      }
      saisie.focus();
    }
  }
  bouton.addEventListener("click", basculer);
  document.getElementById("chat-fermer").addEventListener("click", basculer);
})();
