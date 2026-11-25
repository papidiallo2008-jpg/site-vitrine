(function () {
  const connaissances = [
    { mots: ["bonjour", "salut", "hello", "coucou", "bonsoir"],
      rep: "Bonjour ! Je réponds à tes questions sur le BTS SIO : options, admission, stage, débouchés… Que veux-tu savoir ?" },
    { mots: ["merci", "super", "parfait"],
      rep: "Avec plaisir ! N’hésite pas si tu as une autre question sur le BTS SIO." },
    { mots: ["au revoir", "a bientot", "bye"],
      rep: "À bientôt, et bonne chance pour ton orientation !" },
    { mots: ["c est quoi", "definition", "signifie", "bts sio", "services informatiques", "presente"],
      rep: "Le BTS SIO (Services Informatiques aux Organisations) est un diplôme de niveau bac +2 qui forme aux métiers de l’informatique en entreprise. Il propose deux options : SISR (réseaux et systèmes) et SLAM (développement)." },
    { mots: ["duree", "combien de temps", "dure", "2 ans", "deux ans"],
      rep: "Le BTS SIO dure 2 ans. La première année est commune, puis tu te spécialises dans l’option choisie." },
    { mots: ["difference", "choisir", "lequel", "comparer", "option"],
      rep: "SISR, c’est pour ceux qui aiment les réseaux, les serveurs et la sécurité. SLAM, c’est pour ceux qui préfèrent programmer et créer des applications. Regarde le tableau comparatif sur la page « Les options »." },
    { mots: ["sisr", "reseau", "serveur", "systeme", "securite", "cyber"],
      rep: "SISR (Solutions d’Infrastructure, Systèmes et Réseaux) : tu installes, configures et sécurises des serveurs et des réseaux. Métiers : technicien réseaux, administrateur systèmes, support, cybersécurité." },
    { mots: ["slam", "developp", "programm", "code", "coder", "application", "php", "java"],
      rep: "SLAM (Solutions Logicielles et Applications Métiers) : tu apprends à concevoir et développer des applications (web, bases de données, programmation). Métiers : développeur web, développeur d’applications, analyste programmeur." },
    { mots: ["admission", "inscri", "parcoursup", "condition", "bac ", "dossier", "candidat"],
      rep: "On candidate via Parcoursup, avec un bac (général, technologique STMG ou STI2D, ou professionnel comme Systèmes Numériques). La sélection se fait sur dossier. Vérifie les attendus de chaque établissement." },
    { mots: ["stage", "entreprise", "alternance"],
      rep: "Le BTS SIO comprend des stages en entreprise sur les deux ans (10 semaines minimum). Certains établissements proposent aussi l’alternance. Renseigne-toi auprès de l’établissement visé." },
    { mots: ["matiere", "cours", "programme", "epreuve", "examen", "anglais", "math"],
      rep: "Tu étudies la culture générale, l’anglais, les mathématiques pour l’informatique, l’économie-droit-management, et des enseignements professionnels (support, développement ou administration réseau, cybersécurité). Pas besoin d’être un génie en maths !" },
    { mots: ["metier", "debouche", "travail", "emploi", "job", "recrut"],
      rep: "Après un BTS SIO : technicien support, technicien réseaux, administrateur systèmes (SISR) ou développeur, analyste programmeur (SLAM). Le secteur recrute beaucoup." },
    { mots: ["poursuite", "apres", "licence", "ecole", "bachelor", "ingenieur", "etude"],
      rep: "Après le BTS, tu peux entrer dans la vie active ou poursuivre en licence professionnelle, bachelor, ou école d’ingénieurs selon ton projet." },
    { mots: ["salaire", "paye", "gagne", "remuneration"],
      rep: "Le salaire dépend du poste, de l’entreprise et de la région. Consulte l’ONISEP ou l’APEC pour des chiffres à jour." }
  ];

  const parDefaut = "Je n’ai pas bien compris. Essaie de me demander : la durée, les options (SISR / SLAM), l’admission, les stages, les matières, les métiers ou la poursuite d’études.";
  const suggestions = ["C’est quoi le BTS SIO ?", "SISR ou SLAM ?", "Admission", "Débouchés"];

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

  // Construction de l'interface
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
  }

  function poser(question) {
    ajouter(question, "moi");
    setTimeout(() => ajouter(repondre(question), "bot"), 400);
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
        ajouter("Bonjour ! Je suis l’assistant du site. Pose-moi tes questions sur le BTS SIO.", "bot");
        accueilAffiche = true;
      }
      saisie.focus();
    }
  }
  bouton.addEventListener("click", basculer);
  document.getElementById("chat-fermer").addEventListener("click", basculer);
})();
