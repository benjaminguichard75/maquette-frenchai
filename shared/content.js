/* French AI Talents: shared mock content (FR/EN). Placeholder figures and photos. */
window.FAT = window.FAT || {};

FAT.whatsapp = "https://chat.whatsapp.com/JEJNisSPWdyDvLOvmOpsVT";
FAT.email = "contact@frenchaitalents.fr";
FAT.socials = {
  linkedin: "https://www.linkedin.com/company/frenchaitalents-asso",
  instagram: "#",
  discord: "https://discord.gg/9vdTQ8GDNb",
  youtube: "#",
  spotify: "#",
};

FAT.ui = {
  fr: {
    nav_home: "Accueil", nav_events: "Événements", nav_podcast: "Podcast", nav_about: "L'asso",
    nav_join: "Rejoindre", nav_contact: "Contact",
    cta_join: "Rejoindre le WhatsApp", cta_join_short: "Rejoindre", cta_free: "C'est gratuit",
    upcoming: "À venir", past: "Déjà vécus", next_event: "Prochain événement", all: "Tous",
    see_event: "Voir l'événement", see_all: "Tout voir", see_events: "Voir les événements",
    tbc: "Date à confirmer", place_tbc: "Lieu à confirmer", free: "Gratuit",
    when: "Quand", where: "Où", price: "Prix", level: "Niveau", time: "Horaire", spots: "Places",
    program: "Programme", bring: "À prévoir", participants: "participants", calendar: "Calendrier",
    team: "L'équipe", faq: "Questions fréquentes", partners: "Ils nous soutiennent",
    testimonials: "Ils en parlent", listen: "Écouter", episode: "Épisode", minutes: "min",
    contact_title: "Écris-nous", form_name: "Ton nom", form_email: "Ton e-mail", form_subject: "Sujet",
    form_msg: "Ton message", form_send: "Envoyer", form_thanks: "Merci ! On te répond très vite.",
    subjects: ["Question générale", "Proposer un événement", "Intervenir au podcast", "Partenariat / sponsoring", "Presse"],
    back: "Retour", other_events: "D'autres événements", members: "membres", events: "événements",
    episodes: "épisodes", founded: "année de création", days: "jours", in_days: "dans",
    rights: "Tous droits réservés", legal: "Mentions légales", privacy: "Confidentialité",
    made_in: "Fait avec ♥ à Paris", menu: "Menu", close: "Fermer", photos: "Photos",
    register: "Je participe", register_note: "Les inscriptions se font sur le groupe WhatsApp.",
    gallery: "Galerie", mission: "Notre mission", values: "Nos valeurs", history: "Notre histoire",
    you: "Et toi ?", you_role: "On cherche des bénévoles motivés", follow: "Suis-nous",
    newsletter: "La newsletter", newsletter_txt: "Un e-mail par mois : les prochains événements, les meilleures actus IA.",
    newsletter_ph: "ton@email.fr", subscribe: "S'abonner", scan: "Scanne pour rejoindre",
    whatsapp_group: "Groupe WhatsApp", months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    weekdays: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"], mid_dec: "Mi-décembre",
  },
  en: {
    nav_home: "Home", nav_events: "Events", nav_podcast: "Podcast", nav_about: "About",
    nav_join: "Join", nav_contact: "Contact",
    cta_join: "Join the WhatsApp", cta_join_short: "Join", cta_free: "It's free",
    upcoming: "Upcoming", past: "Past events", next_event: "Next event", all: "All",
    see_event: "See event", see_all: "See all", see_events: "See events",
    tbc: "Date TBC", place_tbc: "Venue TBC", free: "Free",
    when: "When", where: "Where", price: "Price", level: "Level", time: "Time", spots: "Spots",
    program: "Schedule", bring: "What to bring", participants: "attendees", calendar: "Calendar",
    team: "The team", faq: "FAQ", partners: "They support us",
    testimonials: "What members say", listen: "Listen", episode: "Episode", minutes: "min",
    contact_title: "Write to us", form_name: "Your name", form_email: "Your email", form_subject: "Subject",
    form_msg: "Your message", form_send: "Send", form_thanks: "Thanks! We'll get back to you soon.",
    subjects: ["General question", "Suggest an event", "Speak on the podcast", "Partnership / sponsoring", "Press"],
    back: "Back", other_events: "More events", members: "members", events: "events",
    episodes: "episodes", founded: "founded", days: "days", in_days: "in",
    rights: "All rights reserved", legal: "Legal notice", privacy: "Privacy",
    made_in: "Made with ♥ in Paris", menu: "Menu", close: "Close", photos: "Photos",
    register: "I'm in", register_note: "Sign-ups happen in the WhatsApp group.",
    gallery: "Gallery", mission: "Our mission", values: "Our values", history: "Our story",
    you: "And you?", you_role: "We're looking for volunteers", follow: "Follow us",
    newsletter: "Newsletter", newsletter_txt: "One email a month: upcoming events and the best AI news.",
    newsletter_ph: "you@email.com", subscribe: "Subscribe", scan: "Scan to join",
    whatsapp_group: "WhatsApp group", months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], mid_dec: "Mid-December",
  },
};

FAT.types = {
  afterwork: { fr: "Afterwork", en: "Afterwork", emoji: "🥂", color: "#E4572E" },
  run: { fr: "Run club", en: "Run club", emoji: "🏃", color: "#2E86AB" },
  climb: { fr: "Escalade", en: "Climbing", emoji: "🧗", color: "#F2A541" },
  padel: { fr: "Padel", en: "Padel", emoji: "🎾", color: "#1B998B" },
  podcast: { fr: "Podcast live", en: "Live podcast", emoji: "🎙️", color: "#8E44AD" },
};

FAT.formats = [
  { type: "afterwork", photo: "bar", freq: { fr: "Chaque mois", en: "Every month" }, text: { fr: "Un bar, des passionnés, des conversations qui débordent. Le meilleur réseau de Paris se fait un verre à la main.", en: "A bar, enthusiasts, conversations that run late. The best network in Paris is built with a drink in hand." } },
  { type: "run", photo: "runners", freq: { fr: "Un dimanche sur deux", en: "Every other Sunday" }, text: { fr: "5 à 10 km dans Paris, tous niveaux. On court, on parle IA, on finit au café.", en: "5 to 10 km across Paris, all levels. We run, talk AI, and end up at a café." } },
  { type: "climb", photo: "bouldering", freq: { fr: "Chaque trimestre", en: "Every quarter" }, text: { fr: "Du bloc en salle, encadré, pour débutants comme grimpeurs confirmés.", en: "Indoor bouldering with coaches, for beginners and seasoned climbers." } },
  { type: "padel", photo: "padelBalls", freq: { fr: "Nouveau !", en: "New!" }, text: { fr: "Notre dernière idée : des matchs de padel en double, débutants bienvenus. Premier tournoi mi-décembre.", en: "Our latest idea: doubles padel matches, beginners welcome. First tournament mid-December." } },
  { type: "podcast", photo: "mic", freq: { fr: "Chaque mois", en: "Every month" }, text: { fr: "Un fondateur ou une dirigeante répond à vos questions, enregistré en public.", en: "A founder or executive answers your questions, recorded in front of an audience." } },
];

FAT.events = [
  {
    id: "rewind-2026", type: "afterwork", status: "past", date: "2026-12-17", photo: "rewind", videos: ["rewind1", "rewind2", "rewind3", "rewind4"],
    title: { fr: "Rewind 2026", en: "Rewind 2026" },
    short: { fr: "Les fails et les wins de l'année, avec We Are Founders.", en: "The year's fails and wins, with We Are Founders." },
    place: { fr: "Kafé HEXA, Paris", en: "Kafé HEXA, Paris" }, time: "19:00 – 23:00", level: { fr: "Ouvert à tous", en: "Open to all" },
    people: { fr: "Environ 30", en: "About 30" },
    desc: { fr: "We Are Founders × French AI Talents : le dernier afterwork de 2026. Chacun a raconté son année telle qu'elle s'est vraiment passée, les réussites, les échecs et ce qu'on en a appris, sur des post-it collés au mur, avant un temps de networking. Pas de pitch, pas de mode LinkedIn.", en: "We Are Founders × French AI Talents: the last afterwork of 2026. Everyone shared their year as it really went, the wins, the fails and the lessons, on post-its stuck to the wall, followed by networking. No pitch, no LinkedIn mode." },
  },
  {
    id: "escalade-novembre", type: "climb", status: "past", date: "2026-11-22", photo: "bouldering", photo2: "climbOutdoor", attendees: 34,
    title: { fr: "Bloc & IA", en: "Bouldering & AI" },
    short: { fr: "34 grimpeurs, 0 chute grave, 1000 discussions.", en: "34 climbers, 0 bad falls, 1,000 conversations." },
    place: { fr: "Salle de bloc, Paris 13e", en: "Bouldering gym, Paris 13th" }, time: "14:00 – 17:00", level: { fr: "Débutants bienvenus", en: "Beginners welcome" },
    desc: { fr: "Notre première sortie escalade : une initiation au bloc pour les débutants, des voies libres pour les autres, et un goûter pour finir.", en: "Our first climbing session: a bouldering intro for beginners, free climbing for the rest, and snacks to finish." },
  },
  {
    id: "afterwork-octobre", type: "afterwork", status: "past", date: "2026-10-16", photo: "party", photo2: "meetup", attendees: 80,
    title: { fr: "Afterwork d'automne", en: "Autumn Afterwork" },
    short: { fr: "80 passionnés, une terrasse, la tête dans les LLM.", en: "80 enthusiasts, one terrace, heads full of LLMs." },
    place: { fr: "Bar, Paris 10e", en: "Bar, Paris 10th" }, time: "19:00 – 23:00", level: { fr: "Ouvert à tous", en: "Open to all" },
    desc: { fr: "Notre plus gros afterwork à ce jour, avec une table ronde surprise sur l'IA dans les métiers créatifs.", en: "Our biggest afterwork so far, with a surprise round table on AI in creative jobs." },
  },
  {
    id: "run-trocadero", type: "run", status: "past", date: "2026-10-04", photo: "eiffelBlue", photo2: "runnerLegs", attendees: 25,
    title: { fr: "Run Trocadéro – Tour Eiffel", en: "Trocadéro – Eiffel Tower run" },
    short: { fr: "6 km au pied de la Dame de fer.", en: "6 km at the foot of the Iron Lady." },
    place: { fr: "Trocadéro, Paris 16e", en: "Trocadéro, Paris 16th" }, time: "09:30 – 11:00", level: { fr: "Tous niveaux", en: "All levels" },
    desc: { fr: "Un run au lever du soleil entre le Trocadéro et le Champ-de-Mars.", en: "A sunrise run between Trocadéro and the Champ-de-Mars." },
  },
  {
    id: "afterwork-septembre", type: "afterwork", status: "past", date: "2026-09-18", photo: "meetup", photo2: "bar", attendees: 60,
    title: { fr: "Afterwork de rentrée", en: "Back-to-school Afterwork" },
    short: { fr: "La rentrée, version passionnés d'IA.", en: "Back to school, AI-enthusiast style." },
    place: { fr: "Rooftop, Paris 2e", en: "Rooftop, Paris 2nd" }, time: "19:00 – 23:00", level: { fr: "Ouvert à tous", en: "Open to all" },
    desc: { fr: "60 membres réunis sur un rooftop pour lancer la saison.", en: "60 members on a rooftop to kick off the season." },
  },
  {
    id: "run-seine", type: "run", status: "past", date: "2026-09-06", photo: "runnerLegs", photo2: "pontAlex", attendees: 18,
    title: { fr: "Run des quais de Seine", en: "Seine riverbank run" },
    short: { fr: "Le tout premier run club.", en: "Our very first run club." },
    place: { fr: "Pont Alexandre III", en: "Pont Alexandre III" }, time: "10:00 – 11:30", level: { fr: "Tous niveaux", en: "All levels" },
    desc: { fr: "18 coureurs pour le premier run club, de Concorde à Bercy.", en: "18 runners for the first run club, from Concorde to Bercy." },
  },
  {
    id: "lancement", type: "afterwork", status: "past", date: "2026-06-26", photo: "confetti", photo2: "crowd", attendees: 120,
    title: { fr: "Soirée de lancement", en: "Launch party" },
    short: { fr: "Là où tout a commencé.", en: "Where it all began." },
    place: { fr: "Péniche, quai de la Gare", en: "Barge, Quai de la Gare" }, time: "19:00 – 00:00", level: { fr: "Ouvert à tous", en: "Open to all" },
    desc: { fr: "120 personnes sur une péniche pour la naissance de l'association.", en: "120 people on a barge for the birth of the association." },
  },
];

FAT.team = [
  { name: "Lou-Anne Lombart", role: { fr: "Présidente", en: "President" }, bio: { fr: "Porte la vision et les partenariats stratégiques.", en: "Leads the vision and strategic partnerships." }, linkedin: "https://www.linkedin.com/in/lou-anne-lombart-1769261b3/" },
  { name: "Quentin Bosseboeuf", role: { fr: "Vice-président", en: "Vice-president" }, bio: { fr: "Anime la communauté et organise les rencontres.", en: "Runs the community and organises meetups." }, linkedin: "https://www.linkedin.com/in/quentin-bosseboeuf-581b37222/" },
  { name: "Omar Zinelabidine", role: { fr: "Responsable partenariats", en: "Partnerships lead" }, bio: { fr: "Construit les liens avec les entreprises et les institutions.", en: "Builds ties with companies and institutions." }, linkedin: "https://www.linkedin.com/in/omar-zinelabidine-756700131/" },
  { name: "Benjamin Guichard", role: { fr: "Développement communauté", en: "Community growth" }, bio: { fr: "Fait grandir la communauté, en ligne et en vrai.", en: "Grows the community, online and offline." }, linkedin: "#" },
];

FAT.faq = [
  { q: { fr: "C'est payant ?", en: "Does it cost anything?" }, a: { fr: "Non. L'adhésion est gratuite, et la plupart des événements aussi. Pour certaines activités (padel, escalade), on négocie les meilleurs tarifs.", en: "No. Membership is free, and so are most events. For some activities (padel, climbing), we negotiate the best rates." } },
  { q: { fr: "Faut-il être expert en IA ?", en: "Do I need to be an AI expert?" }, a: { fr: "Pas du tout. Il suffit d'être curieux. On accueille des chercheurs comme des gens qui ont ouvert ChatGPT pour la première fois la semaine dernière.", en: "Not at all. Curiosity is enough. We welcome researchers as well as people who opened ChatGPT for the first time last week." } },
  { q: { fr: "Comment rejoindre l'association ?", en: "How do I join?" }, a: { fr: "Rejoins le groupe WhatsApp : c'est là que tout se passe, des annonces aux inscriptions.", en: "Join the WhatsApp group: everything happens there, from announcements to sign-ups." } },
  { q: { fr: "Où ont lieu les événements ?", en: "Where do events take place?" }, a: { fr: "À Paris pour l'instant, dans des bars, des salles de sport, sur des terrains de padel ou chez nos partenaires. D'autres villes arrivent bientôt.", en: "In Paris for now: bars, gyms, padel courts or at partners' offices. Other cities are coming soon." } },
  { q: { fr: "Je peux proposer un événement ?", en: "Can I suggest an event?" }, a: { fr: "Avec plaisir ! Écris-nous via le formulaire de contact ou directement sur le WhatsApp.", en: "Please do! Write to us through the contact form or directly on WhatsApp." } },
  { q: { fr: "Mon entreprise peut devenir partenaire ?", en: "Can my company become a partner?" }, a: { fr: "Oui : accueillir un événement, intervenir au podcast, offrir des Golden Tickets… Contacte-nous.", en: "Yes: host an event, speak on the podcast, offer Golden Tickets… Get in touch." } },
];

FAT.steps = [
  { title: { fr: "Rejoins le WhatsApp", en: "Join the WhatsApp" }, text: { fr: "Un clic, c'est gratuit et sans engagement.", en: "One click, free and no strings attached." } },
  { title: { fr: "Présente-toi", en: "Say hi" }, text: { fr: "Ton prénom, ce que tu fais, ce qui te passionne dans l'IA.", en: "Your name, what you do, what excites you about AI." } },
  { title: { fr: "Viens au prochain event", en: "Come to the next event" }, text: { fr: "Run, afterwork, padel… choisis ton terrain.", en: "Run, afterwork, padel… pick your playground." } },
];
