import type { ServiceDefinition } from "./types";

/**
 * Localized service content (en / fr / es).
 * Rates mirror the published price list; update them here in one place.
 */
const RATE_TESTING = "$200–$250";
const RATE_MMPI = "$250";
const RATE_SURGICAL = "$1,200";

export const services: ServiceDefinition[] = [
  /* ─────────────────────────────── ADHD ─────────────────────────────── */
  {
    slug: "adhd",
    serviceType: "ADHD Assessment",
    copy: {
      en: {
        name: "ADHD Testing",
        short: "Comprehensive evaluation of focus, attention and executive function.",
        metaTitle: "ADHD Testing for Kids & Adults in Dallas & Houston",
        metaDescription:
          "Clear, compassionate ADHD evaluations for kids, teens and adults in Dallas and Houston — real answers and a practical plan for school, work and home.",
        summary:
          "ARIAD provides ADHD evaluations for children, teens and adults in Dallas and Houston, TX: a clinical interview, focused standardized activities, and a feedback meeting with a written report that supports 504 plans, IEPs and workplace accommodations.",
        hero: {
          eyebrow: "ADHD testing · Dallas & Houston",
          title: "Turn everyday frustration",
          accent: "into clear direction.",
          lead:
            "Welcoming, easy-to-understand ADHD testing for kids, teenagers and adults. Get the real answers — and the tools — you need to thrive.",
        },
        intro: {
          label: "Our philosophy",
          title: "Testing isn't about labels. It's about understanding.",
          paragraphs: [
            "At ARIAD, we look past the surface to learn how your brain naturally works — so you can secure school accommodations and workplace support with complete confidence.",
          ],
        },
        pillars: {
          label: "Why families trust us",
          title: "Four things we do differently",
          items: [
            { title: "Compassionate clinicians", body: "Licensed specialists who know how to help children and adults feel safe and heard." },
            { title: "Built around you", body: "Questions and activities tailored to your age, lifestyle, challenges and goals." },
            { title: "Local school know-how", body: "We know what Dallas-area schools look for when approving accommodations." },
            { title: "Crystal-clear reports", body: "An easy-to-read document listing your exact next steps for school, work and therapy." },
          ],
        },
        process: {
          label: "The simple process",
          title: "What to expect during your visit",
          note: "No hidden steps · Fully confidential",
          steps: [
            { title: "A friendly conversation", body: "We talk about daily life, history, and the specific things that feel challenging for you or your child." },
            { title: "Simple, focused activities", body: "Puzzles, memory games and standard focus tasks — no pass or fail, just a clear picture of how attention works for you." },
            { title: "Your personalized action plan", body: "We explain results in plain language and leave you with a clear roadmap for school, work and home." },
          ],
        },
        highlights: {
          label: "Life after testing",
          title: "How getting answers changes everything",
          items: [
            { title: "Understand your brain", body: "Arrange routines, schoolwork and workspaces to match how your mind works best." },
            { title: "School and work support", body: "Documentation for 504 plans, IEPs and helpful workplace adjustments." },
            { title: "Relief and peace of mind", body: "Let go of years of self-doubt with a clear explanation of what's been going on." },
            { title: "Practical daily strategies", body: "Proven habits and tools to stay organized, finish tasks and feel confident." },
          ],
        },
        cta: {
          title: "Ready to find the answers you deserve?",
          body: "You don't have to navigate this alone. Schedule a welcoming, stress-free evaluation today.",
          button: "Schedule an ADHD assessment",
        },
        offers: ["Comprehensive ADHD evaluation", "ADHD testing for children & teens", "Adult ADHD assessment"],
        audience: "Children, adolescents and adults seeking clarity on attention and focus.",
      },
      fr: {
        name: "Évaluation du TDAH",
        short: "Évaluation complète de l'attention, de la concentration et des fonctions exécutives.",
        metaTitle: "Évaluation TDAH enfants et adultes — Dallas, Houston",
        metaDescription:
          "Évaluations du TDAH bienveillantes pour enfants, ados et adultes à Dallas et Houston : des réponses claires et un plan pour l'école et le travail.",
        summary:
          "ARIAD réalise des évaluations du TDAH pour enfants, adolescents et adultes à Dallas et Houston (Texas) : entretien clinique, activités standardisées et rendez-vous de restitution avec un rapport écrit utile pour les aménagements scolaires (504, IEP) et professionnels.",
        hero: {
          eyebrow: "Évaluation TDAH · Dallas et Houston",
          title: "Transformez la frustration du quotidien",
          accent: "en direction claire.",
          lead:
            "Une évaluation du TDAH accueillante et facile à comprendre pour les enfants, les adolescents et les adultes. Obtenez de vraies réponses — et les outils pour avancer.",
        },
        intro: {
          label: "Notre approche",
          title: "Évaluer, ce n'est pas étiqueter. C'est comprendre.",
          paragraphs: [
            "Chez ARIAD, nous regardons au-delà des apparences pour comprendre comment votre cerveau fonctionne naturellement — afin d'obtenir sereinement des aménagements à l'école comme au travail.",
          ],
        },
        pillars: {
          label: "Pourquoi les familles nous font confiance",
          title: "Quatre choses que nous faisons différemment",
          items: [
            { title: "Des cliniciens bienveillants", body: "Des spécialistes diplômés qui savent mettre enfants et adultes en confiance." },
            { title: "Pensé pour vous", body: "Des questions et des activités adaptées à votre âge, votre mode de vie et vos objectifs." },
            { title: "Connaissance des écoles locales", body: "Nous savons ce que les écoles de la région de Dallas attendent pour accorder des aménagements." },
            { title: "Des rapports limpides", body: "Un document facile à lire qui précise vos prochaines étapes à l'école, au travail et en thérapie." },
          ],
        },
        process: {
          label: "Un parcours simple",
          title: "Comment se déroule votre rendez-vous",
          note: "Aucune étape cachée · Entièrement confidentiel",
          steps: [
            { title: "Une conversation détendue", body: "Nous parlons du quotidien, de votre histoire et de ce qui pose problème pour vous ou votre enfant." },
            { title: "Des activités simples et ciblées", body: "Puzzles, jeux de mémoire et tâches d'attention — ni réussite ni échec, simplement une image claire de votre fonctionnement." },
            { title: "Votre plan d'action personnalisé", body: "Nous expliquons les résultats simplement et vous repartez avec une feuille de route pour l'école, le travail et la maison." },
          ],
        },
        highlights: {
          label: "Après l'évaluation",
          title: "Ce que des réponses claires changent",
          items: [
            { title: "Comprendre votre cerveau", body: "Organisez routines, devoirs et espace de travail selon votre façon de fonctionner." },
            { title: "Soutien à l'école et au travail", body: "Les documents nécessaires pour les plans 504, les IEP et les aménagements professionnels." },
            { title: "Soulagement et sérénité", body: "Laissez derrière vous des années de doute grâce à une explication claire." },
            { title: "Des stratégies concrètes", body: "Des habitudes et outils éprouvés pour rester organisé et gagner en confiance." },
          ],
        },
        cta: {
          title: "Prêt à obtenir les réponses que vous méritez ?",
          body: "Vous n'avez pas à avancer seul. Planifiez dès aujourd'hui une évaluation sereine et bienveillante.",
          button: "Planifier une évaluation TDAH",
        },
        offers: ["Évaluation complète du TDAH", "Évaluation du TDAH chez l'enfant et l'adolescent", "Évaluation du TDAH chez l'adulte"],
        audience: "Enfants, adolescents et adultes qui souhaitent comprendre leur attention et leur concentration.",
      },
      es: {
        name: "Evaluación de TDAH",
        short: "Evaluación completa de la atención, la concentración y las funciones ejecutivas.",
        metaTitle: "Evaluación de TDAH para niños y adultos en Dallas",
        metaDescription:
          "Evaluaciones de TDAH claras y cercanas para niños, adolescentes y adultos en Dallas y Houston, con un plan práctico para la escuela y el trabajo.",
        summary:
          "ARIAD realiza evaluaciones de TDAH para niños, adolescentes y adultos en Dallas y Houston, Texas: entrevista clínica, actividades estandarizadas y una reunión de resultados con un informe escrito que respalda planes 504, IEP y adaptaciones laborales.",
        hero: {
          eyebrow: "Evaluación de TDAH · Dallas y Houston",
          title: "Convierta la frustración diaria",
          accent: "en un rumbo claro.",
          lead:
            "Evaluaciones de TDAH acogedoras y fáciles de entender para niños, adolescentes y adultos. Obtenga respuestas reales y las herramientas que necesita para salir adelante.",
        },
        intro: {
          label: "Nuestra filosofía",
          title: "Evaluar no es etiquetar. Es comprender.",
          paragraphs: [
            "En ARIAD miramos más allá de la superficie para entender cómo funciona su mente de forma natural, para que pueda solicitar adaptaciones escolares y laborales con total confianza.",
          ],
        },
        pillars: {
          label: "Por qué confían en nosotros",
          title: "Cuatro cosas que hacemos diferente",
          items: [
            { title: "Clínicos cercanos", body: "Especialistas con licencia que saben hacer sentir seguros y escuchados a niños y adultos." },
            { title: "Hecho a su medida", body: "Preguntas y actividades adaptadas a su edad, estilo de vida, desafíos y metas." },
            { title: "Conocemos las escuelas locales", body: "Sabemos lo que las escuelas del área de Dallas piden para aprobar adaptaciones." },
            { title: "Informes muy claros", body: "Un documento fácil de leer con sus próximos pasos para la escuela, el trabajo y la terapia." },
          ],
        },
        process: {
          label: "Un proceso sencillo",
          title: "Qué esperar en su visita",
          note: "Sin pasos ocultos · Totalmente confidencial",
          steps: [
            { title: "Una conversación tranquila", body: "Hablamos de la vida diaria, la historia y lo que le resulta difícil a usted o a su hijo." },
            { title: "Actividades sencillas y enfocadas", body: "Rompecabezas, juegos de memoria y tareas de atención: no se aprueba ni se reprueba, solo buscamos una imagen clara." },
            { title: "Su plan de acción personalizado", body: "Explicamos los resultados con palabras sencillas y se lleva una hoja de ruta para la escuela, el trabajo y el hogar." },
          ],
        },
        highlights: {
          label: "Después de la evaluación",
          title: "Lo que cambia al tener respuestas",
          items: [
            { title: "Entienda su mente", body: "Organice rutinas, tareas y espacios de trabajo según cómo funciona mejor." },
            { title: "Apoyo escolar y laboral", body: "Documentación para planes 504, IEP y adaptaciones en el trabajo." },
            { title: "Alivio y tranquilidad", body: "Deje atrás años de dudas con una explicación clara de lo que ocurre." },
            { title: "Estrategias prácticas", body: "Hábitos y herramientas probadas para organizarse, terminar tareas y ganar confianza." },
          ],
        },
        cta: {
          title: "¿Listo para obtener las respuestas que merece?",
          body: "No tiene que recorrer este camino solo. Agende hoy una evaluación tranquila y sin estrés.",
          button: "Agendar evaluación de TDAH",
        },
        offers: ["Evaluación integral de TDAH", "Evaluación de TDAH para niños y adolescentes", "Evaluación de TDAH en adultos"],
        audience: "Niños, adolescentes y adultos que buscan claridad sobre la atención y la concentración.",
      },
    },
  },

  /* ─────────────────────────────── AUTISM ─────────────────────────────── */
  {
    slug: "asd",
    serviceType: "Autism Spectrum Disorder Assessment",
    copy: {
      en: {
        name: "Autism (ASD) Testing",
        short: "Specialized, neurodiversity-affirming autism assessments.",
        metaTitle: "Autism (ASD) Testing for Children & Teens in Dallas",
        metaDescription:
          "Compassionate, neurodiversity-affirming autism (ASD) evaluations in Dallas. Play-based assessment, clear results and a roadmap for school and community support.",
        summary:
          "ARIAD offers neurodiversity-affirming autism (ASD) assessments for children, teens and families in Dallas. Evaluations take about 8–12 hours in total at $200–$250 per hour and include a parent intake, play-based observation and a feedback meeting with an actionable guide.",
        hero: {
          eyebrow: "Autism evaluations · Dallas",
          title: "Clear answers.",
          accent: "Gentle guidance.",
          lead:
            "Discover how your child experiences the world. Comprehensive, deeply compassionate autism assessments for children, teenagers and families across Dallas.",
        },
        intro: {
          label: "A better perspective",
          title: "An assessment is the key to new doors.",
          paragraphs: [
            "We don't view autism as a problem to solve. We see it as a unique blueprint for how a person thinks, learns and communicates.",
            "The right answer brings real peace of mind — and the exact tools to help your child flourish at school and in life.",
          ],
        },
        pillars: {
          label: "Why families choose us",
          title: "Three core pillars of our care",
          items: [
            { title: "Unhurried, whole-person care", body: "Careful observation plus your family's story, so we understand growth, strengths and struggles." },
            { title: "Trusted local guides", body: "Reliable answers from an experienced team serving Dallas, Highland Park and Oak Lawn." },
            { title: "A space built for your child", body: "We adapt our room and approach so your child feels safe, calm and relaxed all day." },
          ],
        },
        process: {
          label: "What to expect",
          title: "A gentle, supportive experience",
          note: "Confidential · Personalized approach",
          steps: [
            { title: "Learning your story", body: "A warm, open conversation about your concerns, milestones and everyday moments." },
            { title: "Play and interaction", body: "Structured play, puzzles and natural conversation in a safe, stress-free space." },
            { title: "The roadmap meeting", body: "We review a complete, easy-to-read guide so you know how to get support at school and beyond." },
          ],
        },
        highlights: {
          label: "The advantages",
          title: "How our support changes your family's path",
          items: [
            { title: "Quick, flexible scheduling", body: "Waiting for answers is stressful — flexible slots help you get seen sooner." },
            { title: "A team approach", body: "We gladly collaborate with teachers and other key people so everyone stays aligned." },
            { title: "Deeply local insight", body: "We know public and private school accommodation requirements across Dallas." },
          ],
        },
        pricing: {
          label: "Transparent pricing",
          title: "Honest rates with no surprises.",
          body: "Sessions combine thoughtful activities, observation and detailed guidance. We spell out the hours clearly so you can plan with confidence.",
          note: "Assessments usually take 8–12 hours in total, depending on age and needs.",
          packageName: "Full assessment package",
          amount: RATE_TESTING,
          unit: "per hour",
          includesLabel: "Everything included",
          includes: ["Initial conversation & parent intake", "Play-based activities & observation", "Feedback meeting & actionable guide"],
        },
        cta: {
          title: "Begin your child's journey with clarity.",
          body: "Our team is ready to help you understand your child's unique learning and development path.",
          button: "Schedule your session",
        },
        offers: ["Autism assessment for children", "Autism assessment for teens", "Parent feedback & school roadmap"],
        audience: "Children, teenagers and families seeking clarity about autism.",
      },
      fr: {
        name: "Évaluation de l'autisme (TSA)",
        short: "Évaluations spécialisées de l'autisme, respectueuses de la neurodiversité.",
        metaTitle: "Évaluation de l'autisme (TSA) enfant et ado à Dallas",
        metaDescription:
          "Évaluations de l'autisme (TSA) bienveillantes et neuro-affirmatives à Dallas : bilan par le jeu, résultats clairs et feuille de route scolaire.",
        summary:
          "ARIAD propose à Dallas des évaluations de l'autisme (TSA) respectueuses de la neurodiversité pour enfants, adolescents et familles : environ 8 à 12 heures au total, de 200 à 250 $ de l'heure, avec entretien parental, observation par le jeu et restitution accompagnée d'un guide concret.",
        hero: {
          eyebrow: "Évaluation de l'autisme · Dallas",
          title: "Des réponses claires.",
          accent: "Un accompagnement doux.",
          lead:
            "Découvrez comment votre enfant perçoit le monde. Des évaluations de l'autisme complètes et profondément bienveillantes pour enfants, adolescents et familles à Dallas.",
        },
        intro: {
          label: "Un autre regard",
          title: "Une évaluation ouvre de nouvelles portes.",
          paragraphs: [
            "Nous ne voyons pas l'autisme comme un problème à résoudre, mais comme une manière unique de penser, d'apprendre et de communiquer.",
            "La bonne réponse apporte une vraie sérénité — et les outils concrets pour aider votre enfant à s'épanouir, à l'école comme dans la vie.",
          ],
        },
        pillars: {
          label: "Pourquoi les familles nous choisissent",
          title: "Les trois piliers de notre accompagnement",
          items: [
            { title: "Un suivi global, sans précipitation", body: "Observation attentive et récit familial pour comprendre forces, besoins et développement." },
            { title: "Une équipe locale de confiance", body: "Des réponses fiables par une équipe expérimentée à Dallas, Highland Park et Oak Lawn." },
            { title: "Un espace pensé pour votre enfant", body: "Nous adaptons la pièce et notre approche pour qu'il se sente en sécurité et détendu." },
          ],
        },
        process: {
          label: "Déroulement",
          title: "Une expérience douce et rassurante",
          note: "Confidentiel · Approche personnalisée",
          steps: [
            { title: "Comprendre votre histoire", body: "Une conversation chaleureuse sur vos questions, les étapes de développement et le quotidien." },
            { title: "Jeu et interaction", body: "Jeu structuré, puzzles et échanges naturels dans un cadre sûr et sans pression." },
            { title: "La réunion « feuille de route »", body: "Nous parcourons ensemble un guide clair pour obtenir du soutien à l'école et au-delà." },
          ],
        },
        highlights: {
          label: "Les avantages",
          title: "Ce que notre accompagnement change pour votre famille",
          items: [
            { title: "Des rendez-vous rapides et flexibles", body: "Attendre des réponses est éprouvant : nos créneaux flexibles vous permettent d'être reçus plus tôt." },
            { title: "Un travail d'équipe", body: "Nous collaborons volontiers avec les enseignants et les proches pour que tous avancent ensemble." },
            { title: "Une connaissance fine du terrain", body: "Nous connaissons les exigences des écoles publiques et privées de Dallas en matière d'aménagements." },
          ],
        },
        pricing: {
          label: "Tarifs transparents",
          title: "Des tarifs honnêtes, sans surprise.",
          body: "Les séances associent activités, observation et conseils détaillés. Nous indiquons clairement le nombre d'heures pour que vous puissiez vous organiser.",
          note: "Une évaluation dure généralement de 8 à 12 heures au total, selon l'âge et les besoins.",
          packageName: "Évaluation complète",
          amount: RATE_TESTING,
          unit: "de l'heure",
          includesLabel: "Tout est inclus",
          includes: ["Premier échange et entretien parental", "Activités ludiques et observation", "Rendez-vous de restitution et guide pratique"],
        },
        cta: {
          title: "Commencez le parcours de votre enfant en toute clarté.",
          body: "Notre équipe est prête à vous aider à comprendre le développement et la façon d'apprendre de votre enfant.",
          button: "Planifier une séance",
        },
        offers: ["Évaluation de l'autisme chez l'enfant", "Évaluation de l'autisme chez l'adolescent", "Restitution parentale et feuille de route scolaire"],
        audience: "Enfants, adolescents et familles qui souhaitent comprendre l'autisme.",
      },
      es: {
        name: "Evaluación de autismo (TEA)",
        short: "Evaluaciones especializadas de autismo, con enfoque neuroafirmativo.",
        metaTitle: "Evaluación de autismo (TEA) para niños en Dallas",
        metaDescription:
          "Evaluaciones de autismo (TEA) cercanas y neuroafirmativas en Dallas: evaluación basada en el juego, resultados claros y una guía para el apoyo escolar y comunitario.",
        summary:
          "ARIAD ofrece en Dallas evaluaciones de autismo (TEA) con enfoque neuroafirmativo para niños, adolescentes y familias. Duran entre 8 y 12 horas en total, a $200–$250 por hora, e incluyen entrevista con los padres, observación mediante el juego y una reunión de resultados con una guía práctica.",
        hero: {
          eyebrow: "Evaluación de autismo · Dallas",
          title: "Respuestas claras.",
          accent: "Guía cercana.",
          lead:
            "Descubra cómo su hijo vive el mundo. Evaluaciones de autismo completas y profundamente humanas para niños, adolescentes y familias en Dallas.",
        },
        intro: {
          label: "Otra mirada",
          title: "Una evaluación abre nuevas puertas.",
          paragraphs: [
            "No vemos el autismo como un problema que resolver, sino como una forma única de pensar, aprender y comunicarse.",
            "La respuesta correcta trae tranquilidad y las herramientas exactas para que su hijo florezca en la escuela y en la vida.",
          ],
        },
        pillars: {
          label: "Por qué nos eligen",
          title: "Tres pilares de nuestra atención",
          items: [
            { title: "Atención integral y sin prisas", body: "Observación cuidadosa y la historia de su familia para entender fortalezas y desafíos." },
            { title: "Guías locales de confianza", body: "Respuestas fiables de un equipo con experiencia en Dallas, Highland Park y Oak Lawn." },
            { title: "Un espacio para su hijo", body: "Adaptamos el espacio y el enfoque para que su hijo se sienta seguro y tranquilo." },
          ],
        },
        process: {
          label: "Qué esperar",
          title: "Una experiencia amable y de apoyo",
          note: "Confidencial · Enfoque personalizado",
          steps: [
            { title: "Conocer su historia", body: "Una conversación cálida sobre sus inquietudes, los hitos del desarrollo y el día a día." },
            { title: "Juego e interacción", body: "Juego estructurado, rompecabezas y conversación natural en un espacio seguro y sin estrés." },
            { title: "La reunión de la hoja de ruta", body: "Revisamos una guía completa y clara para obtener apoyo en la escuela y la comunidad." },
          ],
        },
        highlights: {
          label: "Las ventajas",
          title: "Cómo nuestro apoyo cambia el camino de su familia",
          items: [
            { title: "Citas rápidas y flexibles", body: "Esperar respuestas es estresante: nuestros horarios flexibles le ayudan a ser atendido antes." },
            { title: "Trabajo en equipo", body: "Colaboramos con maestros y personas clave para que todos sigan el mismo plan." },
            { title: "Conocimiento local", body: "Conocemos los requisitos de adaptaciones en escuelas públicas y privadas de Dallas." },
          ],
        },
        pricing: {
          label: "Precios transparentes",
          title: "Tarifas honestas, sin sorpresas.",
          body: "Las sesiones combinan actividades, observación y orientación detallada. Le indicamos las horas con claridad para que pueda planificar con confianza.",
          note: "Las evaluaciones suelen requerir entre 8 y 12 horas en total, según la edad y las necesidades.",
          packageName: "Evaluación completa",
          amount: RATE_TESTING,
          unit: "por hora",
          includesLabel: "Todo incluido",
          includes: ["Conversación inicial y entrevista con los padres", "Actividades de juego y observación", "Reunión de resultados y guía práctica"],
        },
        cta: {
          title: "Comience el camino de su hijo con claridad.",
          body: "Nuestro equipo está listo para ayudarle a comprender el desarrollo y la forma de aprender de su hijo.",
          button: "Agendar una sesión",
        },
        offers: ["Evaluación de autismo infantil", "Evaluación de autismo en adolescentes", "Resultados para padres y guía escolar"],
        audience: "Niños, adolescentes y familias que buscan claridad sobre el autismo.",
      },
    },
  },

  /* ─────────────────────────── PSYCHOEDUCATIONAL ─────────────────────────── */
  {
    slug: "psychoed",
    serviceType: "Psychoeducational Assessment",
    copy: {
      en: {
        name: "Psychoeducational Testing",
        short: "Expert testing for dyslexia, learning differences and academic needs.",
        metaTitle: "Psychoeducational & Dyslexia Testing in Dallas",
        metaDescription:
          "Psychoeducational testing in Dallas for all ages: understand learning strengths, dyslexia and processing differences, with school-ready recommendations.",
        summary:
          "ARIAD's psychoeducational evaluations in Dallas identify learning strengths, dyslexia, dyscalculia and processing differences for children, teens and adults. Evaluations take about 8–12 hours at $200–$250 per hour and include practical recommendations for school support.",
        hero: {
          eyebrow: "Learning support · Dallas",
          title: "See how you learn best.",
          accent: "Then build on it.",
          lead:
            "Welcoming, thoughtful psychoeducational evaluations that bring clarity and practical help to learners of every age.",
        },
        intro: {
          label: "What it is",
          title: "What is a psychoeducational evaluation?",
          paragraphs: [
            "It helps children, teens and adults understand their unique learning style, strengths and areas for growth.",
            "Whether you're navigating reading challenges, focus differences or simply want clarity on how to thrive at school, our local team supports families across Uptown, Lakewood and Highland Park.",
          ],
        },
        pillars: {
          label: "Why families choose us",
          title: "Trusted partners in learning growth",
          items: [
            { title: "Experienced local team", body: "Practical insight into the learning needs of Dallas families and schools." },
            { title: "Personalized guidance", body: "Support plans shaped around your unique story and experiences." },
            { title: "Serving local communities", body: "Convenient support across Dallas, Uptown, Lakewood, Highland Park and nearby." },
            { title: "Safe, supportive space", body: "Every session happens in a warm, confidential setting where you feel heard." },
          ],
        },
        process: {
          label: "The simple path",
          title: "Our supportive learning journey",
          note: "Personalized · Confidential · Supportive",
          steps: [
            { title: "Learning your story", body: "A relaxed conversation about school background and where support is needed." },
            { title: "Interactive activities", body: "Reading exercises, puzzles and everyday tasks that show how you learn best." },
            { title: "Results and next steps", body: "A clear guide with practical ideas for school support and daily strategies." },
          ],
        },
        highlights: {
          label: "Common experiences",
          title: "Reasons families seek learning support",
          items: [
            { title: "Reading & writing challenges", body: "Struggling to read, write or take in information at school or work." },
            { title: "Focus and organization", body: "Difficulty concentrating, staying organized or finishing tasks." },
            { title: "Emotional & learning balance", body: "Challenges that affect confidence, motivation or daily learning." },
            { title: "Effort without results", body: "When hard work doesn't match outcomes, we bring clarity and next steps." },
          ],
        },
        pricing: {
          label: "Transparent pricing",
          title: "Straightforward pricing, no surprise terms.",
          body: "Evaluations include thoughtful activities, observation and clear guidance. Time commitments are explained up front.",
          note: "Evaluations usually take 8–12 hours in total, depending on individual needs.",
          packageName: "Full evaluation package",
          amount: RATE_TESTING,
          unit: "per hour",
          includesLabel: "Everything included",
          includes: ["Initial conversation & background review", "Interactive learning activities", "Feedback meeting & practical guide"],
        },
        cta: {
          title: "Gain clarity on your learning journey.",
          body: "We'll help you understand learning strengths and create positive next steps.",
          button: "Schedule a learning evaluation",
        },
        offers: ["Dyslexia & reading evaluation", "Learning differences assessment", "School accommodation recommendations"],
        audience: "Students of all ages and their families.",
      },
      fr: {
        name: "Bilan psychopédagogique",
        short: "Bilans spécialisés pour la dyslexie, les troubles et besoins d'apprentissage.",
        metaTitle: "Bilan psychopédagogique et dyslexie à Dallas",
        metaDescription:
          "Bilans psychopédagogiques à Dallas pour tous les âges : forces d'apprentissage, dyslexie et différences de traitement, avec recommandations scolaires.",
        summary:
          "Les bilans psychopédagogiques d'ARIAD à Dallas identifient les forces d'apprentissage, la dyslexie, la dyscalculie et les différences de traitement chez l'enfant, l'adolescent et l'adulte. Ils durent environ 8 à 12 heures, de 200 à 250 $ de l'heure, avec des recommandations concrètes pour l'école.",
        hero: {
          eyebrow: "Soutien aux apprentissages · Dallas",
          title: "Découvrez comment vous apprenez le mieux.",
          accent: "Puis appuyez-vous dessus.",
          lead:
            "Des bilans psychopédagogiques accueillants et réfléchis, pour apporter clarté et aide concrète à tous les âges.",
        },
        intro: {
          label: "De quoi s'agit-il",
          title: "Qu'est-ce qu'un bilan psychopédagogique ?",
          paragraphs: [
            "Il aide enfants, adolescents et adultes à comprendre leur style d'apprentissage, leurs forces et leurs axes de progrès.",
            "Difficultés de lecture, différences d'attention ou simple besoin d'y voir clair : notre équipe accompagne les familles d'Uptown, Lakewood et Highland Park.",
          ],
        },
        pillars: {
          label: "Pourquoi les familles nous choisissent",
          title: "Des partenaires de confiance pour progresser",
          items: [
            { title: "Une équipe locale expérimentée", body: "Une connaissance concrète des besoins des familles et des écoles de Dallas." },
            { title: "Un accompagnement personnalisé", body: "Des plans construits à partir de votre histoire et de votre vécu." },
            { title: "Au service des quartiers", body: "Un soutien accessible à Dallas, Uptown, Lakewood, Highland Park et alentours." },
            { title: "Un cadre sûr et bienveillant", body: "Chaque séance se déroule dans un lieu chaleureux et confidentiel." },
          ],
        },
        process: {
          label: "Un parcours simple",
          title: "Notre démarche d'accompagnement",
          note: "Personnalisé · Confidentiel · Bienveillant",
          steps: [
            { title: "Comprendre votre histoire", body: "Un échange détendu sur le parcours scolaire et les besoins de soutien." },
            { title: "Activités interactives", body: "Exercices de lecture, puzzles et tâches du quotidien pour voir comment vous apprenez." },
            { title: "Résultats et prochaines étapes", body: "Un guide clair avec des idées concrètes pour l'école et le quotidien." },
          ],
        },
        highlights: {
          label: "Situations fréquentes",
          title: "Pourquoi les familles consultent",
          items: [
            { title: "Lecture et écriture difficiles", body: "Des difficultés à lire, écrire ou assimiler l'information." },
            { title: "Attention et organisation", body: "Du mal à se concentrer, à s'organiser ou à terminer ses tâches." },
            { title: "Équilibre émotionnel", body: "Des difficultés qui pèsent sur la confiance et la motivation." },
            { title: "Des efforts sans résultats", body: "Quand le travail fourni ne se reflète pas dans les notes, nous apportons des réponses." },
          ],
        },
        pricing: {
          label: "Tarifs transparents",
          title: "Des tarifs simples, sans conditions cachées.",
          body: "Les bilans comprennent activités, observation et conseils clairs. Le temps nécessaire est expliqué dès le départ.",
          note: "Un bilan dure généralement de 8 à 12 heures au total, selon les besoins.",
          packageName: "Bilan complet",
          amount: RATE_TESTING,
          unit: "de l'heure",
          includesLabel: "Tout est inclus",
          includes: ["Premier échange et analyse du parcours", "Activités d'apprentissage interactives", "Restitution et guide pratique"],
        },
        cta: {
          title: "Voyez plus clair dans votre parcours d'apprentissage.",
          body: "Nous vous aidons à comprendre vos forces et à définir des prochaines étapes positives.",
          button: "Planifier un bilan",
        },
        offers: ["Bilan de dyslexie et de lecture", "Évaluation des troubles des apprentissages", "Recommandations d'aménagements scolaires"],
        audience: "Élèves et étudiants de tout âge et leurs familles.",
      },
      es: {
        name: "Evaluación psicoeducativa",
        short: "Evaluaciones expertas de dislexia, diferencias de aprendizaje y necesidades académicas.",
        metaTitle: "Evaluación psicoeducativa y de dislexia en Dallas",
        metaDescription:
          "Evaluaciones psicoeducativas en Dallas para todas las edades: fortalezas de aprendizaje, dislexia y diferencias de procesamiento, con recomendaciones.",
        summary:
          "Las evaluaciones psicoeducativas de ARIAD en Dallas identifican fortalezas de aprendizaje, dislexia, discalculia y diferencias de procesamiento en niños, adolescentes y adultos. Duran entre 8 y 12 horas, a $200–$250 por hora, e incluyen recomendaciones prácticas para el apoyo escolar.",
        hero: {
          eyebrow: "Apoyo al aprendizaje · Dallas",
          title: "Descubra cómo aprende mejor.",
          accent: "Y construya sobre eso.",
          lead:
            "Evaluaciones psicoeducativas cálidas y cuidadosas que aportan claridad y ayuda práctica a estudiantes de todas las edades.",
        },
        intro: {
          label: "Qué es",
          title: "¿Qué es una evaluación psicoeducativa?",
          paragraphs: [
            "Ayuda a niños, adolescentes y adultos a entender su estilo de aprendizaje, sus fortalezas y sus áreas de crecimiento.",
            "Ya sea por dificultades de lectura, diferencias de atención o para saber cómo salir adelante en la escuela, nuestro equipo apoya a familias de Uptown, Lakewood y Highland Park.",
          ],
        },
        pillars: {
          label: "Por qué nos eligen",
          title: "Aliados de confianza en el aprendizaje",
          items: [
            { title: "Equipo local con experiencia", body: "Conocimiento práctico de las necesidades de familias y escuelas de Dallas." },
            { title: "Orientación personalizada", body: "Planes de apoyo creados a partir de su historia y experiencias." },
            { title: "Cerca de su comunidad", body: "Apoyo accesible en Dallas, Uptown, Lakewood, Highland Park y alrededores." },
            { title: "Un espacio seguro", body: "Cada sesión ocurre en un ambiente cálido y confidencial donde se siente escuchado." },
          ],
        },
        process: {
          label: "Un camino sencillo",
          title: "Nuestro proceso de apoyo",
          note: "Personalizado · Confidencial · Cercano",
          steps: [
            { title: "Conocer su historia", body: "Una conversación tranquila sobre su trayectoria escolar y sus necesidades." },
            { title: "Actividades interactivas", body: "Ejercicios de lectura, rompecabezas y tareas cotidianas que muestran cómo aprende." },
            { title: "Resultados y próximos pasos", body: "Una guía clara con ideas prácticas para la escuela y el día a día." },
          ],
        },
        highlights: {
          label: "Experiencias comunes",
          title: "Por qué las familias buscan apoyo",
          items: [
            { title: "Dificultades de lectura y escritura", body: "Problemas para leer, escribir o asimilar información." },
            { title: "Atención y organización", body: "Dificultad para concentrarse, organizarse o terminar tareas." },
            { title: "Equilibrio emocional", body: "Retos que afectan la confianza, la motivación o el aprendizaje diario." },
            { title: "Esfuerzo sin resultados", body: "Cuando el esfuerzo no se refleja en los resultados, aportamos claridad." },
          ],
        },
        pricing: {
          label: "Precios transparentes",
          title: "Precios claros, sin letra pequeña.",
          body: "Las evaluaciones incluyen actividades, observación y orientación clara. Explicamos el tiempo necesario desde el principio.",
          note: "Las evaluaciones suelen requerir entre 8 y 12 horas en total, según cada caso.",
          packageName: "Evaluación completa",
          amount: RATE_TESTING,
          unit: "por hora",
          includesLabel: "Todo incluido",
          includes: ["Conversación inicial y revisión de antecedentes", "Actividades de aprendizaje interactivas", "Reunión de resultados y guía práctica"],
        },
        cta: {
          title: "Gane claridad en su camino de aprendizaje.",
          body: "Le ayudamos a entender sus fortalezas y a definir próximos pasos positivos.",
          button: "Agendar una evaluación",
        },
        offers: ["Evaluación de dislexia y lectura", "Evaluación de diferencias de aprendizaje", "Recomendaciones de adaptaciones escolares"],
        audience: "Estudiantes de todas las edades y sus familias.",
      },
    },
  },

  /* ─────────────────────────── NEUROPSYCHOLOGICAL ─────────────────────────── */
  {
    slug: "neuro",
    serviceType: "Neuropsychological Evaluation",
    copy: {
      en: {
        name: "Neuropsychological Evaluations",
        short: "In-depth assessment of memory, attention and thinking skills.",
        metaTitle: "Neuropsychological Testing in Dallas: Memory & Focus",
        metaDescription:
          "Neuropsychological evaluations in Dallas for memory, attention, processing and executive function — with a clear summary and practical strategies.",
        summary:
          "ARIAD's neuropsychological evaluations in Dallas assess memory, attention, processing speed and executive function for children, teens and adults. They take roughly 8–12 hours at $200–$250 per hour and end with a clear summary and practical strategies.",
        hero: {
          eyebrow: "Neuropsychology · Dallas",
          title: "Better understanding.",
          accent: "A clearer path forward.",
          lead:
            "Explore how you or your child thinks, focuses and learns — with welcoming, thoughtful evaluations for all ages across Dallas.",
        },
        intro: {
          label: "Our approach",
          title: "Understanding how we think and learn.",
          paragraphs: [
            "Our evaluations give children, teens and adults clearer insight into their thinking style, strengths and growth areas.",
            "Whether you want better focus strategies, learning insights or more confidence at school and work, we support families across Uptown, Oak Lawn, Lakewood and Highland Park.",
          ],
        },
        pillars: {
          label: "Why families choose us",
          title: "Trusted partners in cognitive clarity",
          items: [
            { title: "Experienced local team", body: "Practical insight into how people learn and thrive in Dallas communities." },
            { title: "Personalized sessions", body: "Every step adapted to your experiences and goals." },
            { title: "Dallas-native insight", body: "Locally relevant guidance for school and everyday life." },
            { title: "Safe, supportive space", body: "A warm, confidential environment where you feel respected." },
          ],
        },
        process: {
          label: "The process",
          title: "Three clear steps",
          note: "Personalized · Warm · Confidential",
          steps: [
            { title: "Initial conversation", body: "Relaxed time to discuss routines and where you want more clarity." },
            { title: "Interactive activities", body: "Engaging puzzles and real-world tasks that reveal thinking patterns and focus." },
            { title: "Results & next steps", body: "An easy-to-understand summary with practical strategies for school, work or home." },
          ],
        },
        highlights: {
          label: "What we explore",
          title: "Areas an evaluation can clarify",
          items: [
            { title: "Focus & attention", body: "Patterns around concentration, organization and finishing daily tasks." },
            { title: "Memory & thinking style", body: "How information is remembered, processed and used every day." },
            { title: "Learning differences", body: "Learning styles that inform school, college or workplace adjustments." },
            { title: "Overall balance", body: "The link between focus, emotional energy and daily performance." },
          ],
        },
        pricing: {
          label: "Transparent pricing",
          title: "Clear hourly rates.",
          body: "Evaluations include conversation, structured activities and a detailed summary — explained up front.",
          note: "Most evaluations take roughly 8–12 hours in total.",
          packageName: "Full evaluation package",
          amount: RATE_TESTING,
          unit: "per hour",
          includesLabel: "Everything included",
          includes: ["Initial conversation & history review", "Cognitive activities & observation", "Feedback meeting & written summary"],
        },
        cta: {
          title: "Find a clearer path forward.",
          body: "Reach out to schedule an evaluation with our Dallas team.",
          button: "Schedule an evaluation",
        },
        offers: ["Comprehensive neuropsychological evaluation", "Memory & attention assessment", "Executive function assessment"],
        audience: "Children, teens and adults with questions about memory, attention or thinking skills.",
      },
      fr: {
        name: "Bilan neuropsychologique",
        short: "Évaluation approfondie de la mémoire, de l'attention et des fonctions cognitives.",
        metaTitle: "Bilan neuropsychologique à Dallas : mémoire, attention",
        metaDescription:
          "Bilans neuropsychologiques à Dallas : mémoire, attention, vitesse de traitement et fonctions exécutives, avec synthèse claire et stratégies concrètes.",
        summary:
          "Les bilans neuropsychologiques d'ARIAD à Dallas évaluent la mémoire, l'attention, la vitesse de traitement et les fonctions exécutives chez l'enfant, l'adolescent et l'adulte. Ils durent environ 8 à 12 heures, de 200 à 250 $ de l'heure, et se concluent par une synthèse claire.",
        hero: {
          eyebrow: "Neuropsychologie · Dallas",
          title: "Mieux comprendre.",
          accent: "Avancer plus sereinement.",
          lead:
            "Explorez la façon dont vous ou votre enfant pensez, vous concentrez et apprenez, grâce à des bilans accueillants pour tous les âges à Dallas.",
        },
        intro: {
          label: "Notre approche",
          title: "Comprendre comment nous pensons et apprenons.",
          paragraphs: [
            "Nos bilans offrent aux enfants, adolescents et adultes une vision plus claire de leur fonctionnement, de leurs forces et de leurs axes de progrès.",
            "Stratégies d'attention, compréhension de son style d'apprentissage ou confiance retrouvée : nous accompagnons les familles d'Uptown, Oak Lawn, Lakewood et Highland Park.",
          ],
        },
        pillars: {
          label: "Pourquoi les familles nous choisissent",
          title: "Des partenaires de confiance",
          items: [
            { title: "Une équipe locale expérimentée", body: "Une connaissance concrète de la façon dont chacun apprend et s'épanouit." },
            { title: "Des séances personnalisées", body: "Chaque étape est adaptée à votre parcours et à vos objectifs." },
            { title: "Ancrés à Dallas", body: "Des conseils pertinents pour l'école et la vie quotidienne." },
            { title: "Un cadre sûr", body: "Un environnement chaleureux et confidentiel, dans le respect de chacun." },
          ],
        },
        process: {
          label: "Le déroulement",
          title: "Trois étapes claires",
          note: "Personnalisé · Chaleureux · Confidentiel",
          steps: [
            { title: "Premier échange", body: "Un moment détendu pour parler du quotidien et de ce que vous souhaitez éclaircir." },
            { title: "Activités interactives", body: "Puzzles et tâches concrètes qui révèlent les modes de pensée et l'attention." },
            { title: "Résultats et suite", body: "Une synthèse claire avec des stratégies pour l'école, le travail ou la maison." },
          ],
        },
        highlights: {
          label: "Ce que nous explorons",
          title: "Ce qu'un bilan peut éclairer",
          items: [
            { title: "Attention et concentration", body: "La concentration, l'organisation et la gestion des tâches quotidiennes." },
            { title: "Mémoire et mode de pensée", body: "Comment l'information est mémorisée, traitée et utilisée." },
            { title: "Différences d'apprentissage", body: "Des repères pour adapter l'école, les études ou le travail." },
            { title: "Équilibre global", body: "Le lien entre attention, énergie émotionnelle et performance." },
          ],
        },
        pricing: {
          label: "Tarifs transparents",
          title: "Un tarif horaire clair.",
          body: "Le bilan comprend un entretien, des activités structurées et une synthèse détaillée, le tout expliqué à l'avance.",
          note: "La plupart des bilans durent environ 8 à 12 heures au total.",
          packageName: "Bilan complet",
          amount: RATE_TESTING,
          unit: "de l'heure",
          includesLabel: "Tout est inclus",
          includes: ["Premier échange et anamnèse", "Activités cognitives et observation", "Restitution et synthèse écrite"],
        },
        cta: {
          title: "Trouvez une voie plus claire.",
          body: "Contactez notre équipe de Dallas pour planifier un bilan.",
          button: "Planifier un bilan",
        },
        offers: ["Bilan neuropsychologique complet", "Évaluation de la mémoire et de l'attention", "Évaluation des fonctions exécutives"],
        audience: "Enfants, adolescents et adultes qui s'interrogent sur leur mémoire, leur attention ou leur cognition.",
      },
      es: {
        name: "Evaluación neuropsicológica",
        short: "Evaluación a fondo de la memoria, la atención y las habilidades de pensamiento.",
        metaTitle: "Evaluación neuropsicológica en Dallas: memoria y atención",
        metaDescription:
          "Evaluaciones neuropsicológicas en Dallas sobre memoria, atención, velocidad de procesamiento y funciones ejecutivas, con un resumen claro y estrategias prácticas.",
        summary:
          "Las evaluaciones neuropsicológicas de ARIAD en Dallas valoran la memoria, la atención, la velocidad de procesamiento y las funciones ejecutivas en niños, adolescentes y adultos. Duran aproximadamente 8 a 12 horas, a $200–$250 por hora, y terminan con un resumen claro.",
        hero: {
          eyebrow: "Neuropsicología · Dallas",
          title: "Comprender mejor.",
          accent: "Un camino más claro.",
          lead:
            "Explore cómo usted o su hijo piensa, se concentra y aprende, con evaluaciones cálidas para todas las edades en Dallas.",
        },
        intro: {
          label: "Nuestro enfoque",
          title: "Entender cómo pensamos y aprendemos.",
          paragraphs: [
            "Nuestras evaluaciones dan a niños, adolescentes y adultos una visión más clara de su forma de pensar, sus fortalezas y sus áreas de crecimiento.",
            "Si busca mejores estrategias de atención, entender su estilo de aprendizaje o más confianza, apoyamos a familias de Uptown, Oak Lawn, Lakewood y Highland Park.",
          ],
        },
        pillars: {
          label: "Por qué nos eligen",
          title: "Aliados de confianza",
          items: [
            { title: "Equipo local con experiencia", body: "Conocimiento práctico de cómo aprenden y prosperan las personas en Dallas." },
            { title: "Sesiones personalizadas", body: "Cada paso se adapta a sus experiencias y metas." },
            { title: "Raíces en Dallas", body: "Orientación relevante para la escuela y la vida diaria." },
            { title: "Un espacio seguro", body: "Un ambiente cálido y confidencial donde se siente respetado." },
          ],
        },
        process: {
          label: "El proceso",
          title: "Tres pasos claros",
          note: "Personalizado · Cálido · Confidencial",
          steps: [
            { title: "Conversación inicial", body: "Un momento tranquilo para hablar de rutinas y de lo que quiere aclarar." },
            { title: "Actividades interactivas", body: "Rompecabezas y tareas reales que muestran patrones de pensamiento y atención." },
            { title: "Resultados y próximos pasos", body: "Un resumen fácil de entender con estrategias para la escuela, el trabajo o el hogar." },
          ],
        },
        highlights: {
          label: "Lo que exploramos",
          title: "Áreas que una evaluación puede aclarar",
          items: [
            { title: "Atención y concentración", body: "Patrones de concentración, organización y cumplimiento de tareas." },
            { title: "Memoria y forma de pensar", body: "Cómo se recuerda, procesa y usa la información a diario." },
            { title: "Diferencias de aprendizaje", body: "Estilos de aprendizaje que orientan adaptaciones escolares o laborales." },
            { title: "Equilibrio general", body: "La relación entre atención, energía emocional y rendimiento diario." },
          ],
        },
        pricing: {
          label: "Precios transparentes",
          title: "Tarifas por hora claras.",
          body: "La evaluación incluye conversación, actividades estructuradas y un resumen detallado, explicado desde el inicio.",
          note: "La mayoría de las evaluaciones requieren entre 8 y 12 horas en total.",
          packageName: "Evaluación completa",
          amount: RATE_TESTING,
          unit: "por hora",
          includesLabel: "Todo incluido",
          includes: ["Conversación inicial y revisión de antecedentes", "Actividades cognitivas y observación", "Reunión de resultados y resumen escrito"],
        },
        cta: {
          title: "Encuentre un camino más claro.",
          body: "Contacte a nuestro equipo en Dallas para agendar una evaluación.",
          button: "Agendar una evaluación",
        },
        offers: ["Evaluación neuropsicológica integral", "Evaluación de memoria y atención", "Evaluación de funciones ejecutivas"],
        audience: "Niños, adolescentes y adultos con dudas sobre memoria, atención o pensamiento.",
      },
    },
  },

  /* ─────────────────────────── PSYCHOLOGICAL ASSESSMENTS ─────────────────────────── */
  {
    slug: "assessments",
    serviceType: "Psychological Assessment",
    copy: {
      en: {
        name: "Psychological Assessments",
        short: "Broad evaluations of emotional, behavioral and cognitive health.",
        metaTitle: "Psychological Assessments in Dallas for All Ages",
        metaDescription:
          "Psychological assessments in Dallas for anxiety, depression, behavior and cognitive concerns — personalized, strengths-based and practical.",
        summary:
          "ARIAD's psychological assessments in Dallas evaluate emotional, behavioral and cognitive concerns such as anxiety, depression and focus difficulties. They take about 8–12 hours at $200–$250 per hour and include an interview, structured activities and a feedback meeting with practical recommendations.",
        hero: {
          eyebrow: "Psychological assessments · Dallas",
          title: "Clearer understanding.",
          accent: "Practical guidance.",
          lead:
            "Gain helpful insight into how you or your child thinks, feels and copes — through thoughtful assessments designed to bring clarity and positive next steps.",
        },
        intro: {
          label: "Our approach",
          title: "What is a psychological assessment?",
          paragraphs: [
            "Through conversation and structured activities, we explore thinking styles, emotional patterns, focus and how you or your child navigates the world.",
            "We focus on strengths and practical growth, giving individuals and families across Uptown, Oak Lawn and Lakewood clearer direction and useful strategies.",
          ],
        },
        pillars: {
          label: "Why families choose us",
          title: "Supportive guidance for the Dallas community",
          items: [
            { title: "Experienced local guides", body: "Practical insight tailored to the real-life needs of Dallas families and individuals." },
            { title: "Fully personalized", body: "Every session adapts to your story and goals — no one-size-fits-all." },
            { title: "Context of local life", body: "We understand the realities facing families in Highland Park, Plano and Richardson." },
          ],
        },
        process: {
          label: "The process",
          title: "Your assessment journey",
          note: "Supportive & confidential",
          steps: [
            { title: "Initial conversation", body: "An open discussion about experiences, routines and where you'd like more clarity." },
            { title: "Interactive exploration", body: "Engaging activities and thoughtful questions about thinking, mood and focus." },
            { title: "Results & next steps", body: "A clear summary with practical strategies for school, work, home or daily life." },
          ],
        },
        callout: {
          label: "Dallas context",
          title: "Support for families in a busy world",
          body: "Life in Dallas moves quickly. Whether you're navigating school pressures, work demands, focus challenges or simply want better balance, an assessment offers practical clarity across Oak Lawn, Deep Ellum and the Park Cities.",
        },
        pricing: {
          label: "Session rates",
          title: "Honest hourly rates, fully transparent.",
          body: "Assessments include conversation, activities and clear guidance. We explain everything up front so you can plan with confidence.",
          note: "Assessments generally take 8–12 hours in total, depending on individual needs.",
          packageName: "Standard assessment",
          amount: RATE_TESTING,
          unit: "per hour",
          includesLabel: "All-inclusive",
          includes: ["Initial conversation & background review", "Interactive activities & exploration", "Feedback meeting & practical guide"],
        },
        cta: {
          title: "Begin your path to clarity.",
          body: "Our team is here to help you gain helpful insight and practical strategies.",
          button: "Schedule an assessment",
        },
        offers: ["Comprehensive psychological evaluation", "Mood & anxiety assessment", "Behavioral assessment"],
        audience: "Children, teens and adults seeking clarity about emotional, behavioral or cognitive concerns.",
      },
      fr: {
        name: "Évaluations psychologiques",
        short: "Évaluations globales de la santé émotionnelle, comportementale et cognitive.",
        metaTitle: "Évaluation psychologique à Dallas, à tout âge",
        metaDescription:
          "Évaluations psychologiques à Dallas : anxiété, dépression, comportement et cognition. Une approche personnalisée, centrée sur les forces.",
        summary:
          "Les évaluations psychologiques d'ARIAD à Dallas portent sur les difficultés émotionnelles, comportementales et cognitives (anxiété, dépression, attention). Elles durent environ 8 à 12 heures, de 200 à 250 $ de l'heure, et comprennent entretien, activités structurées et restitution.",
        hero: {
          eyebrow: "Évaluations psychologiques · Dallas",
          title: "Mieux comprendre.",
          accent: "Des repères concrets.",
          lead:
            "Comprenez mieux comment vous ou votre enfant pensez, ressentez et faites face, grâce à des évaluations réfléchies qui ouvrent des perspectives positives.",
        },
        intro: {
          label: "Notre approche",
          title: "Qu'est-ce qu'une évaluation psychologique ?",
          paragraphs: [
            "À travers l'échange et des activités structurées, nous explorons les modes de pensée, les émotions, l'attention et la façon d'appréhender le monde.",
            "Nous misons sur les forces et le progrès concret, pour donner aux familles d'Uptown, Oak Lawn et Lakewood une direction plus claire.",
          ],
        },
        pillars: {
          label: "Pourquoi les familles nous choisissent",
          title: "Un accompagnement de proximité",
          items: [
            { title: "Des guides locaux expérimentés", body: "Une approche concrète, adaptée aux besoins réels des familles de Dallas." },
            { title: "Entièrement personnalisé", body: "Chaque séance s'adapte à votre histoire — jamais de solution toute faite." },
            { title: "La réalité du quotidien", body: "Nous connaissons le quotidien des familles de Highland Park, Plano et Richardson." },
          ],
        },
        process: {
          label: "Le déroulement",
          title: "Votre parcours d'évaluation",
          note: "Bienveillant et confidentiel",
          steps: [
            { title: "Premier échange", body: "Une discussion ouverte sur votre vécu, vos routines et vos questions." },
            { title: "Exploration interactive", body: "Des activités et des questions sur la pensée, l'humeur et l'attention." },
            { title: "Résultats et suite", body: "Une synthèse claire et des stratégies pour l'école, le travail ou la maison." },
          ],
        },
        callout: {
          label: "Vivre à Dallas",
          title: "Un soutien pour les familles très occupées",
          body: "À Dallas, tout va vite. Pression scolaire, exigences professionnelles, difficultés d'attention ou besoin d'équilibre : une évaluation apporte des repères concrets, d'Oak Lawn à Deep Ellum et aux Park Cities.",
        },
        pricing: {
          label: "Tarifs",
          title: "Un tarif horaire honnête et transparent.",
          body: "L'évaluation comprend échanges, activités et conseils clairs, expliqués dès le départ.",
          note: "Une évaluation dure généralement de 8 à 12 heures au total.",
          packageName: "Évaluation standard",
          amount: RATE_TESTING,
          unit: "de l'heure",
          includesLabel: "Tout compris",
          includes: ["Premier échange et analyse du parcours", "Activités interactives", "Restitution et guide pratique"],
        },
        cta: {
          title: "Commencez votre chemin vers plus de clarté.",
          body: "Notre équipe vous aide à mieux comprendre et à trouver des stratégies concrètes.",
          button: "Planifier une évaluation",
        },
        offers: ["Évaluation psychologique complète", "Évaluation de l'humeur et de l'anxiété", "Évaluation comportementale"],
        audience: "Enfants, adolescents et adultes souhaitant y voir plus clair sur le plan émotionnel, comportemental ou cognitif.",
      },
      es: {
        name: "Evaluaciones psicológicas",
        short: "Evaluaciones amplias de la salud emocional, conductual y cognitiva.",
        metaTitle: "Evaluación psicológica en Dallas para todas las edades",
        metaDescription:
          "Evaluaciones psicológicas integrales en Dallas para ansiedad, depresión, conducta y aspectos cognitivos, con un enfoque personalizado y próximos pasos prácticos.",
        summary:
          "Las evaluaciones psicológicas de ARIAD en Dallas abordan inquietudes emocionales, conductuales y cognitivas como ansiedad, depresión o dificultades de atención. Duran aproximadamente 8 a 12 horas, a $200–$250 por hora, e incluyen entrevista, actividades estructuradas y reunión de resultados.",
        hero: {
          eyebrow: "Evaluaciones psicológicas · Dallas",
          title: "Comprensión más clara.",
          accent: "Orientación práctica.",
          lead:
            "Conozca mejor cómo usted o su hijo piensa, siente y afronta los retos, con evaluaciones cuidadosas que aportan claridad y próximos pasos positivos.",
        },
        intro: {
          label: "Nuestro enfoque",
          title: "¿Qué es una evaluación psicológica?",
          paragraphs: [
            "A través de la conversación y actividades estructuradas exploramos estilos de pensamiento, emociones, atención y la forma de afrontar el mundo.",
            "Nos enfocamos en las fortalezas y el crecimiento práctico, dando a familias de Uptown, Oak Lawn y Lakewood una dirección más clara.",
          ],
        },
        pillars: {
          label: "Por qué nos eligen",
          title: "Apoyo cercano para la comunidad de Dallas",
          items: [
            { title: "Guías locales con experiencia", body: "Orientación práctica adaptada a las necesidades reales de las familias." },
            { title: "Totalmente personalizado", body: "Cada sesión se adapta a su historia y metas, sin fórmulas genéricas." },
            { title: "Conocemos la vida local", body: "Entendemos la realidad de las familias de Highland Park, Plano y Richardson." },
          ],
        },
        process: {
          label: "El proceso",
          title: "Su camino de evaluación",
          note: "Cercano y confidencial",
          steps: [
            { title: "Conversación inicial", body: "Una charla abierta sobre experiencias, rutinas y lo que desea aclarar." },
            { title: "Exploración interactiva", body: "Actividades y preguntas sobre pensamiento, estado de ánimo y atención." },
            { title: "Resultados y próximos pasos", body: "Un resumen claro con estrategias para la escuela, el trabajo o el hogar." },
          ],
        },
        callout: {
          label: "La vida en Dallas",
          title: "Apoyo para familias con poco tiempo",
          body: "En Dallas todo va rápido. Presión escolar, exigencias laborales, dificultades de atención o la búsqueda de equilibrio: una evaluación aporta claridad práctica desde Oak Lawn hasta Deep Ellum y los Park Cities.",
        },
        pricing: {
          label: "Tarifas",
          title: "Tarifas por hora honestas y transparentes.",
          body: "La evaluación incluye conversación, actividades y orientación clara, explicadas desde el principio.",
          note: "Las evaluaciones suelen requerir entre 8 y 12 horas en total.",
          packageName: "Evaluación estándar",
          amount: RATE_TESTING,
          unit: "por hora",
          includesLabel: "Todo incluido",
          includes: ["Conversación inicial y revisión de antecedentes", "Actividades interactivas", "Reunión de resultados y guía práctica"],
        },
        cta: {
          title: "Comience su camino hacia la claridad.",
          body: "Nuestro equipo le ayuda a comprender mejor y a encontrar estrategias prácticas.",
          button: "Agendar una evaluación",
        },
        offers: ["Evaluación psicológica integral", "Evaluación de ánimo y ansiedad", "Evaluación conductual"],
        audience: "Niños, adolescentes y adultos que buscan claridad emocional, conductual o cognitiva.",
      },
    },
  },

  /* ─────────────────────────────── MMPI-3 ─────────────────────────────── */
  {
    slug: "mmpi",
    serviceType: "MMPI-3 Personality Assessment",
    copy: {
      en: {
        name: "MMPI-3 Testing",
        short: "Standardized personality assessment for individuals and high-responsibility roles.",
        metaTitle: "MMPI-3 Personality Testing in Dallas, TX",
        metaDescription:
          "MMPI-3 personality assessments in Dallas for individuals, professionals and high-responsibility roles, with clear, practical feedback and complete confidentiality.",
        summary:
          "ARIAD administers MMPI-3 personality assessments in Dallas for individuals and organizations, including high-responsibility and security roles. The standard rate is $250 per session and includes clear, confidential feedback.",
        hero: {
          eyebrow: "MMPI-3 · Dallas, TX",
          title: "MMPI-3 assessments",
          accent: "for people who carry responsibility.",
          lead:
            "Thoughtful, structured sessions that help individuals and professionals gain clearer insight into their focus, strengths and daily performance.",
        },
        intro: {
          label: "Our approach",
          title: "Why choose ARIAD for MMPI-3 assessments?",
          paragraphs: [
            "We deliver MMPI-3 assessments in a supportive, professional setting — for individuals seeking personal insight and organizations supporting their teams.",
            "We understand the demands of high-responsibility roles, and our feedback helps people feel more prepared and confident in their daily work.",
          ],
        },
        pillars: {
          label: "Session benefits",
          title: "Support for professionals and teams",
          items: [
            { title: "Thoughtful insight process", body: "A structured, respectful approach to mapping focus, decision-making and strengths." },
            { title: "Clear, practical summaries", body: "Straightforward feedback with next steps tailored to your goals." },
            { title: "Fully private & secure", body: "Your information is handled with the highest level of confidentiality." },
          ],
        },
        highlights: {
          label: "Who we support",
          title: "Built for demanding roles",
          items: [
            { title: "Professional roles", body: "Support tailored for high-responsibility positions." },
            { title: "Security & safety teams", body: "Practical insight for demanding, high-pressure work." },
          ],
        },
        callout: {
          label: "Team solutions",
          title: "Coordinated scheduling for organizations",
          body: "We coordinate with organizations, security teams and individuals across Uptown, North Dallas and surrounding areas for smooth scheduling and practical support.",
        },
        pricing: {
          label: "Transparent investment",
          title: "One clear session rate.",
          body: "Includes administration of the MMPI-3, scoring and a confidential feedback conversation.",
          note: "Group scheduling is available for organizations.",
          packageName: "Standard session rate",
          amount: RATE_MMPI,
          unit: "per session",
          includesLabel: "Included",
          includes: ["MMPI-3 administration", "Professional scoring & interpretation", "Confidential feedback"],
        },
        faq: [
          { q: "How does the process work?", a: "We start with a relaxed conversation, followed by the structured MMPI-3 in a supportive setting at our Dallas office." },
          { q: "Who leads these sessions?", a: "Our experienced team guides every session with care and professionalism under licensed supervision." },
          { q: "Do you support organizations?", a: "Yes. We work with people in high-responsibility positions and coordinate group or individual sessions for organizations." },
        ],
        cta: {
          title: "Schedule your MMPI-3 assessment.",
          body: "We help individuals and teams gain clearer insight and practical support.",
          button: "Schedule a session",
        },
        offers: ["Individual MMPI-3 assessment", "MMPI-3 for high-responsibility roles", "Organizational group scheduling"],
        audience: "Individuals, professionals and organizations.",
      },
      fr: {
        name: "Test MMPI-3",
        short: "Évaluation standardisée de la personnalité pour particuliers et postes à responsabilité.",
        metaTitle: "Test de personnalité MMPI-3 à Dallas (Texas)",
        metaDescription:
          "Évaluations de la personnalité MMPI-3 à Dallas pour particuliers, professionnels et postes à haute responsabilité, avec un retour clair, concret et confidentiel.",
        summary:
          "ARIAD réalise à Dallas des évaluations de la personnalité MMPI-3 pour particuliers et organisations, y compris pour des postes de sécurité et à haute responsabilité. Le tarif standard est de 250 $ par séance, retour confidentiel inclus.",
        hero: {
          eyebrow: "MMPI-3 · Dallas, Texas",
          title: "Évaluations MMPI-3",
          accent: "pour celles et ceux qui portent des responsabilités.",
          lead:
            "Des séances structurées et bienveillantes pour mieux comprendre sa concentration, ses forces et sa performance au quotidien.",
        },
        intro: {
          label: "Notre approche",
          title: "Pourquoi choisir ARIAD pour le MMPI-3 ?",
          paragraphs: [
            "Nous administrons le MMPI-3 dans un cadre professionnel et rassurant, pour les particuliers comme pour les organisations qui soutiennent leurs équipes.",
            "Nous connaissons les exigences des postes à responsabilité ; nos retours aident chacun à se sentir mieux préparé et plus confiant.",
          ],
        },
        pillars: {
          label: "Les bénéfices",
          title: "Un appui pour les professionnels et les équipes",
          items: [
            { title: "Une démarche réfléchie", body: "Une approche structurée et respectueuse de l'attention, des décisions et des forces." },
            { title: "Des synthèses claires", body: "Un retour direct avec des pistes adaptées à vos objectifs." },
            { title: "Confidentialité totale", body: "Vos informations sont traitées avec le plus grand soin." },
          ],
        },
        highlights: {
          label: "Qui nous accompagnons",
          title: "Pensé pour les postes exigeants",
          items: [
            { title: "Postes à responsabilité", body: "Un accompagnement adapté aux fonctions de haut niveau." },
            { title: "Équipes de sécurité", body: "Des repères concrets pour des métiers sous pression." },
          ],
        },
        callout: {
          label: "Solutions pour les équipes",
          title: "Une planification coordonnée pour les organisations",
          body: "Nous nous coordonnons avec les organisations, les équipes de sécurité et les particuliers d'Uptown, de North Dallas et des environs pour une organisation fluide.",
        },
        pricing: {
          label: "Investissement transparent",
          title: "Un tarif unique et clair.",
          body: "Comprend la passation du MMPI-3, la cotation et un échange de restitution confidentiel.",
          note: "Des sessions de groupe sont possibles pour les organisations.",
          packageName: "Tarif standard",
          amount: RATE_MMPI,
          unit: "par séance",
          includesLabel: "Inclus",
          includes: ["Passation du MMPI-3", "Cotation et interprétation professionnelles", "Restitution confidentielle"],
        },
        faq: [
          { q: "Comment se déroule la séance ?", a: "Nous commençons par un échange détendu, puis vous passez le MMPI-3 dans un cadre rassurant à notre cabinet de Dallas." },
          { q: "Qui anime les séances ?", a: "Notre équipe expérimentée, sous supervision d'un psychologue diplômé, accompagne chaque séance avec soin." },
          { q: "Travaillez-vous avec des organisations ?", a: "Oui. Nous accompagnons des personnes à forte responsabilité et organisons des séances individuelles ou de groupe." },
        ],
        cta: {
          title: "Planifiez votre évaluation MMPI-3.",
          body: "Nous aidons particuliers et équipes à mieux se comprendre et à avancer concrètement.",
          button: "Planifier une séance",
        },
        offers: ["Évaluation MMPI-3 individuelle", "MMPI-3 pour postes à responsabilité", "Sessions de groupe pour organisations"],
        audience: "Particuliers, professionnels et organisations.",
      },
      es: {
        name: "Prueba MMPI-3",
        short: "Evaluación estandarizada de la personalidad para personas y puestos de alta responsabilidad.",
        metaTitle: "Prueba de personalidad MMPI-3 en Dallas, TX",
        metaDescription:
          "Evaluaciones de personalidad MMPI-3 en Dallas para personas, profesionales y puestos de alta responsabilidad, con resultados claros, prácticos y confidenciales.",
        summary:
          "ARIAD aplica evaluaciones de personalidad MMPI-3 en Dallas para personas y organizaciones, incluidos puestos de seguridad y de alta responsabilidad. La tarifa estándar es de $250 por sesión e incluye una retroalimentación confidencial.",
        hero: {
          eyebrow: "MMPI-3 · Dallas, TX",
          title: "Evaluaciones MMPI-3",
          accent: "para quienes llevan grandes responsabilidades.",
          lead:
            "Sesiones estructuradas y cercanas que ayudan a personas y profesionales a entender mejor su enfoque, sus fortalezas y su desempeño diario.",
        },
        intro: {
          label: "Nuestro enfoque",
          title: "¿Por qué elegir ARIAD para el MMPI-3?",
          paragraphs: [
            "Aplicamos el MMPI-3 en un entorno profesional y de apoyo, tanto para personas que buscan autoconocimiento como para organizaciones que apoyan a sus equipos.",
            "Entendemos las exigencias de los puestos de alta responsabilidad, y nuestra retroalimentación ayuda a sentirse más preparado y seguro.",
          ],
        },
        pillars: {
          label: "Beneficios",
          title: "Apoyo para profesionales y equipos",
          items: [
            { title: "Un proceso cuidadoso", body: "Un enfoque estructurado y respetuoso sobre atención, decisiones y fortalezas." },
            { title: "Resúmenes claros", body: "Retroalimentación directa con próximos pasos según sus metas." },
            { title: "Privado y seguro", body: "Su información se maneja con la máxima confidencialidad." },
          ],
        },
        highlights: {
          label: "A quién apoyamos",
          title: "Pensado para puestos exigentes",
          items: [
            { title: "Puestos profesionales", body: "Apoyo adaptado a cargos de alta responsabilidad." },
            { title: "Equipos de seguridad", body: "Información práctica para trabajos de alta presión." },
          ],
        },
        callout: {
          label: "Soluciones para equipos",
          title: "Coordinación para organizaciones",
          body: "Coordinamos con organizaciones, equipos de seguridad y personas en Uptown, North Dallas y alrededores para una programación ágil.",
        },
        pricing: {
          label: "Inversión transparente",
          title: "Una tarifa clara por sesión.",
          body: "Incluye la aplicación del MMPI-3, la puntuación y una conversación de resultados confidencial.",
          note: "Hay programación grupal disponible para organizaciones.",
          packageName: "Tarifa estándar",
          amount: RATE_MMPI,
          unit: "por sesión",
          includesLabel: "Incluye",
          includes: ["Aplicación del MMPI-3", "Puntuación e interpretación profesional", "Retroalimentación confidencial"],
        },
        faq: [
          { q: "¿Cómo funciona el proceso?", a: "Empezamos con una conversación tranquila y luego se aplica el MMPI-3 en un entorno de apoyo en nuestra oficina de Dallas." },
          { q: "¿Quién dirige las sesiones?", a: "Nuestro equipo con experiencia guía cada sesión con cuidado y profesionalismo, bajo supervisión con licencia." },
          { q: "¿Trabajan con organizaciones?", a: "Sí. Apoyamos a personas en puestos de alta responsabilidad y coordinamos sesiones individuales o grupales." },
        ],
        cta: {
          title: "Agende su evaluación MMPI-3.",
          body: "Ayudamos a personas y equipos a obtener claridad y apoyo práctico.",
          button: "Agendar una sesión",
        },
        offers: ["Evaluación MMPI-3 individual", "MMPI-3 para puestos de alta responsabilidad", "Programación grupal para organizaciones"],
        audience: "Personas, profesionales y organizaciones.",
      },
    },
  },

  /* ─────────────────────────── PRE-SURGICAL ─────────────────────────── */
  {
    slug: "pre-surgical",
    serviceType: "Pre-Surgical Psychological Evaluation",
    copy: {
      en: {
        name: "Pre-Surgical Clearance",
        short: "Psychological clearance for bariatric, spine and other major procedures.",
        metaTitle: "Pre-Surgical Psych Evaluation: Bariatric & Spine, Dallas",
        metaDescription:
          "Pre-surgical psychological clearance in Dallas for bariatric surgery, spinal cord stimulators and spine surgery. In person or telehealth, from $1,200.",
        summary:
          "ARIAD provides pre-surgical psychological clearance evaluations in Dallas (in person and by telehealth) for bariatric surgery, spinal cord stimulators, pain pumps, spine surgery and other major procedures. Evaluations start at $1,200, usually take 1–3 sessions, and include a written report for the surgical team.",
        hero: {
          eyebrow: "Medical clearance · Dallas",
          title: "Pre-surgical psychological",
          accent: "clearance evaluations.",
          lead:
            "Expert evaluations that determine surgical readiness, identify potential risks and support the best possible outcomes for bariatric, spinal and other major procedures.",
        },
        intro: {
          label: "Our approach",
          title: "Supporting successful surgical outcomes.",
          paragraphs: [
            "Evaluations are conducted or directly supervised by licensed psychologists with expertise in pain management and medical psychology.",
            "We help surgical teams determine readiness, identify potential challenges and build support plans that improve long-term success.",
          ],
        },
        pillars: {
          label: "Why patients choose us",
          title: "Trusted medical psychology partners",
          items: [
            { title: "Licensed experts", body: "Performed or supervised by licensed psychologists trained in surgical psychology." },
            { title: "Comprehensive reports", body: "Clear, detailed reports delivered promptly to you and your surgical team." },
            { title: "Patient-centered care", body: "A compassionate approach focused on your comfort and long-term success." },
            { title: "In person or telehealth", body: "Convenient options for patients across Texas." },
          ],
        },
        process: {
          label: "What to expect",
          title: "Our pre-surgical evaluation process",
          note: "Confidential · Evidence-based · Collaborative",
          steps: [
            { title: "Initial consultation", body: "A thorough, compassionate interview about history, expectations and relevant factors." },
            { title: "Comprehensive assessment", body: "Standardized testing and clinical evaluation of readiness, coping and risk factors." },
            { title: "Results & recommendations", body: "A detailed report with clearance status, recommendations and post-surgical support guidance." },
          ],
        },
        highlights: {
          label: "Procedures we evaluate",
          title: "Clearance for major procedures",
          items: [
            { title: "Bariatric surgery", body: "Assessment of readiness to optimize outcomes for weight-loss surgery." },
            { title: "Spinal cord stimulator & pain pump", body: "Evaluation for spinal procedures and implantable pain-management devices." },
            { title: "Spine surgery", body: "Pre-operative assessment to identify risks and support recovery." },
            { title: "Other major surgeries", body: "Organ transplant, amputation, gender-affirming and other complex procedures." },
          ],
        },
        pricing: {
          label: "Transparent pricing",
          title: "Clear fees, no hidden costs.",
          body: "Includes a clinical interview, standardized testing when needed and a comprehensive written report.",
          note: "Most evaluations are completed in 1–3 sessions depending on the procedure.",
          packageName: "Standard evaluation",
          prefix: "From",
          amount: RATE_SURGICAL,
          unit: "per evaluation",
          includesLabel: "What's included",
          includes: ["Clinical interview & history review", "Comprehensive written report", "Feedback session with recommendations"],
        },
        cta: {
          title: "Prepare with confidence. Move forward with clarity.",
          body: "Get a professional pre-surgical evaluation from licensed psychologists in Dallas — in person or by telehealth.",
          button: "Book a pre-surgical evaluation",
        },
        offers: ["Bariatric surgery psychological evaluation", "Spinal cord stimulator clearance", "Spine surgery clearance", "Transplant and complex procedure evaluation"],
        audience: "Adults preparing for bariatric, spinal or other major surgery, and their surgical teams.",
      },
      fr: {
        name: "Évaluation préopératoire",
        short: "Avis psychologique avant chirurgie bariatrique, du rachis ou autre intervention majeure.",
        metaTitle: "Évaluation préopératoire bariatrique et rachis, Dallas",
        metaDescription:
          "Évaluation psychologique préopératoire à Dallas : chirurgie bariatrique, neurostimulation, rachis. En cabinet ou à distance, dès 1 200 $.",
        summary:
          "ARIAD réalise à Dallas (en cabinet ou en téléconsultation) des évaluations psychologiques préopératoires pour la chirurgie bariatrique, la neurostimulation médullaire, les pompes antidouleur, la chirurgie du rachis et d'autres interventions majeures. À partir de 1 200 $, en 1 à 3 séances, avec un rapport écrit.",
        hero: {
          eyebrow: "Avis médical · Dallas",
          title: "Évaluations psychologiques",
          accent: "préopératoires.",
          lead:
            "Des évaluations expertes pour déterminer la préparation à l'intervention, repérer les risques et favoriser les meilleurs résultats en chirurgie bariatrique, rachidienne et autres.",
        },
        intro: {
          label: "Notre approche",
          title: "Favoriser la réussite de l'intervention.",
          paragraphs: [
            "Les évaluations sont réalisées ou supervisées directement par des psychologues diplômés, spécialistes de la douleur et de la psychologie médicale.",
            "Nous aidons les équipes chirurgicales à évaluer la préparation, à anticiper les difficultés et à bâtir un plan de soutien durable.",
          ],
        },
        pillars: {
          label: "Pourquoi nos patients nous choisissent",
          title: "Des partenaires de confiance en psychologie médicale",
          items: [
            { title: "Des experts diplômés", body: "Évaluations réalisées ou supervisées par des psychologues formés à la chirurgie." },
            { title: "Des rapports complets", body: "Des rapports clairs et détaillés, transmis rapidement à vous et à votre équipe." },
            { title: "Centré sur le patient", body: "Une approche bienveillante axée sur votre confort et votre réussite." },
            { title: "En cabinet ou à distance", body: "Des options pratiques pour les patients de tout le Texas." },
          ],
        },
        process: {
          label: "Déroulement",
          title: "Notre processus d'évaluation préopératoire",
          note: "Confidentiel · Fondé sur des données probantes · Collaboratif",
          steps: [
            { title: "Consultation initiale", body: "Un entretien approfondi et bienveillant sur vos antécédents et vos attentes." },
            { title: "Évaluation complète", body: "Tests standardisés et évaluation clinique de la préparation et des facteurs de risque." },
            { title: "Résultats et recommandations", body: "Un rapport détaillé avec avis, recommandations et conseils pour l'après-opération." },
          ],
        },
        highlights: {
          label: "Interventions concernées",
          title: "Avis pour les interventions majeures",
          items: [
            { title: "Chirurgie bariatrique", body: "Évaluation de la préparation pour optimiser les résultats." },
            { title: "Neurostimulateur et pompe antidouleur", body: "Évaluation avant implantation de dispositifs de gestion de la douleur." },
            { title: "Chirurgie du rachis", body: "Bilan préopératoire pour identifier les risques et soutenir la récupération." },
            { title: "Autres chirurgies majeures", body: "Greffe d'organe, amputation, chirurgie d'affirmation de genre et autres." },
          ],
        },
        pricing: {
          label: "Tarifs transparents",
          title: "Des honoraires clairs, sans frais cachés.",
          body: "Comprend un entretien clinique, des tests standardisés si nécessaire et un rapport écrit complet.",
          note: "La plupart des évaluations se font en 1 à 3 séances selon l'intervention.",
          packageName: "Évaluation standard",
          prefix: "À partir de",
          amount: RATE_SURGICAL,
          unit: "par évaluation",
          includesLabel: "Ce qui est inclus",
          includes: ["Entretien clinique et antécédents", "Rapport écrit complet", "Restitution avec recommandations"],
        },
        cta: {
          title: "Préparez-vous en confiance. Avancez sereinement.",
          body: "Une évaluation préopératoire par des psychologues diplômés à Dallas, en cabinet ou en téléconsultation.",
          button: "Réserver une évaluation",
        },
        offers: ["Évaluation psychologique avant chirurgie bariatrique", "Avis avant neurostimulation médullaire", "Avis avant chirurgie du rachis", "Évaluation avant greffe ou intervention complexe"],
        audience: "Adultes préparant une chirurgie bariatrique, du rachis ou une autre intervention majeure, et leurs équipes chirurgicales.",
      },
      es: {
        name: "Evaluación prequirúrgica",
        short: "Autorización psicológica para cirugía bariátrica, de columna y otros procedimientos mayores.",
        metaTitle: "Evaluación prequirúrgica bariátrica y de columna, Dallas",
        metaDescription:
          "Evaluación psicológica prequirúrgica en Dallas para cirugía bariátrica, estimuladores medulares y columna. Presencial o telesalud, desde $1,200.",
        summary:
          "ARIAD realiza en Dallas (presencial o por telesalud) evaluaciones psicológicas prequirúrgicas para cirugía bariátrica, estimuladores de médula espinal, bombas de dolor, cirugía de columna y otros procedimientos mayores. Desde $1,200, normalmente en 1 a 3 sesiones, con informe escrito para el equipo quirúrgico.",
        hero: {
          eyebrow: "Autorización médica · Dallas",
          title: "Evaluaciones psicológicas",
          accent: "prequirúrgicas.",
          lead:
            "Evaluaciones expertas que determinan la preparación quirúrgica, identifican riesgos y favorecen los mejores resultados en cirugías bariátricas, de columna y otras.",
        },
        intro: {
          label: "Nuestro enfoque",
          title: "Apoyamos resultados quirúrgicos exitosos.",
          paragraphs: [
            "Las evaluaciones las realizan o supervisan directamente psicólogos con licencia, expertos en manejo del dolor y psicología médica.",
            "Ayudamos a los equipos quirúrgicos a valorar la preparación, anticipar dificultades y crear planes de apoyo a largo plazo.",
          ],
        },
        pillars: {
          label: "Por qué nos eligen",
          title: "Aliados de confianza en psicología médica",
          items: [
            { title: "Expertos con licencia", body: "Realizadas o supervisadas por psicólogos formados en psicología quirúrgica." },
            { title: "Informes completos", body: "Informes claros y detallados, enviados a tiempo a usted y a su equipo." },
            { title: "Atención centrada en el paciente", body: "Un enfoque humano centrado en su comodidad y su éxito." },
            { title: "Presencial o telesalud", body: "Opciones convenientes para pacientes en todo Texas." },
          ],
        },
        process: {
          label: "Qué esperar",
          title: "Nuestro proceso de evaluación prequirúrgica",
          note: "Confidencial · Basado en evidencia · Colaborativo",
          steps: [
            { title: "Consulta inicial", body: "Una entrevista completa y empática sobre su historia y expectativas." },
            { title: "Evaluación integral", body: "Pruebas estandarizadas y evaluación clínica de preparación, afrontamiento y riesgos." },
            { title: "Resultados y recomendaciones", body: "Un informe detallado con el dictamen, recomendaciones y apoyo posquirúrgico." },
          ],
        },
        highlights: {
          label: "Procedimientos que evaluamos",
          title: "Autorización para procedimientos mayores",
          items: [
            { title: "Cirugía bariátrica", body: "Evaluación de la preparación para optimizar los resultados." },
            { title: "Estimulador medular y bomba de dolor", body: "Evaluación antes de implantar dispositivos para el manejo del dolor." },
            { title: "Cirugía de columna", body: "Evaluación preoperatoria para identificar riesgos y apoyar la recuperación." },
            { title: "Otras cirugías mayores", body: "Trasplantes, amputaciones, cirugía de afirmación de género y otras." },
          ],
        },
        pricing: {
          label: "Precios transparentes",
          title: "Honorarios claros, sin costos ocultos.",
          body: "Incluye entrevista clínica, pruebas estandarizadas cuando se requieren y un informe escrito completo.",
          note: "La mayoría de las evaluaciones se completan en 1 a 3 sesiones según el procedimiento.",
          packageName: "Evaluación estándar",
          prefix: "Desde",
          amount: RATE_SURGICAL,
          unit: "por evaluación",
          includesLabel: "Qué incluye",
          includes: ["Entrevista clínica y revisión de historia", "Informe escrito completo", "Sesión de resultados con recomendaciones"],
        },
        cta: {
          title: "Prepárese con confianza. Avance con claridad.",
          body: "Obtenga una evaluación prequirúrgica profesional con psicólogos con licencia en Dallas, presencial o por telesalud.",
          button: "Reservar evaluación prequirúrgica",
        },
        offers: ["Evaluación psicológica para cirugía bariátrica", "Autorización para estimulador medular", "Autorización para cirugía de columna", "Evaluación para trasplantes y procedimientos complejos"],
        audience: "Adultos que se preparan para cirugía bariátrica, de columna u otra cirugía mayor, y sus equipos quirúrgicos.",
      },
    },
  },

  /* ─────────────────────────── ADDITIONAL SERVICES ─────────────────────────── */
  {
    slug: "additional",
    serviceType: "Parent Guidance and School Advocacy",
    copy: {
      en: {
        name: "Additional Services",
        short: "Parent guidance, school advocacy and documentation support.",
        metaTitle: "Parent Coaching & School Advocacy in Dallas",
        metaDescription:
          "Parent coaching, school advocacy, accommodation paperwork and family planning support in Dallas — practical help that turns insight into everyday progress.",
        summary:
          "Beyond testing, ARIAD offers parent and family guidance ($150/hour), school advocacy ($150–$200/hour), documentation and forms support ($150 per document) and strategic family planning ($175–$200/hour). Services begin with a 50-minute initial conversation.",
        hero: {
          eyebrow: "Beyond sessions",
          title: "Practical support",
          accent: "that makes a difference.",
          lead:
            "Compassionate guidance and advocacy that turns understanding into real-world progress for families and children.",
        },
        intro: {
          label: "Real support for real life",
          title: "We don't stop at insight.",
          paragraphs: ["We help families and schools turn understanding into practical, daily success."],
        },
        pillars: {
          label: "How we help",
          title: "Support that follows through",
          items: [
            { title: "At home", body: "Coaching, routines and communication tools for parents and caregivers." },
            { title: "At school", body: "Record reviews, meeting prep and accommodation advocacy." },
            { title: "On paper", body: "Forms, letters and documentation completed professionally." },
          ],
        },
        packages: {
          label: "Services & rates",
          title: "Choose the support you need",
          lead: "Transparent rates for every type of support.",
          items: [
            { tag: "Family support", title: "Parent & family guidance", body: "Practical coaching for parents and caregivers — strategies, communication tools and confidence to support your child's growth.", rate: "$150", unit: "per hour", features: ["Custom strategies", "Progress tracking", "Home implementation support"] },
            { tag: "School advocacy", title: "School advocacy & support", body: "Guidance through the school process, record review and meeting preparation to secure the right classroom support.", rate: "$150–$200", unit: "per hour", features: ["School plan review", "Meeting preparation", "Rights navigation"] },
            { tag: "Documentation", title: "Documentation & forms", body: "Professional help preparing school forms, accommodation letters and required documentation.", rate: "$150", unit: "per document", features: ["School forms", "Workplace support letters", "Official paperwork"] },
            { tag: "Planning", title: "Strategic family planning", body: "Consultations that help families, schools or teams create coordinated plans that work in real life.", rate: "$175–$200", unit: "per hour", features: ["Team coordination", "Practical alignment", "Long-term support"] },
          ],
          intake: { title: "Initial conversation", body: "A 50-minute meeting to understand your needs and goals. Full support begins after this step." },
        },
        cta: {
          title: "Ready to move forward?",
          body: "Let's create a clear, practical plan tailored to your family's needs.",
          button: "Schedule a consultation",
        },
        offers: ["Parent & family guidance", "School advocacy", "Documentation & forms support", "Strategic family planning"],
        audience: "Parents, caregivers, schools and families.",
      },
      fr: {
        name: "Services complémentaires",
        short: "Guidance parentale, défense des droits scolaires et aide administrative.",
        metaTitle: "Guidance parentale et accompagnement scolaire à Dallas",
        metaDescription:
          "Coaching parental, accompagnement scolaire, dossiers d'aménagement et planification familiale à Dallas : une aide concrète pour avancer au quotidien.",
        summary:
          "Au-delà des bilans, ARIAD propose guidance parentale et familiale (150 $/h), accompagnement scolaire (150–200 $/h), aide aux documents et formulaires (150 $ par document) et planification familiale (175–200 $/h). Tout commence par un premier échange de 50 minutes.",
        hero: {
          eyebrow: "Au-delà des séances",
          title: "Un soutien concret",
          accent: "qui fait la différence.",
          lead:
            "Un accompagnement bienveillant qui transforme la compréhension en progrès réels pour les familles et les enfants.",
        },
        intro: {
          label: "Un soutien pour la vraie vie",
          title: "Nous ne nous arrêtons pas au diagnostic.",
          paragraphs: ["Nous aidons familles et écoles à transformer la compréhension en réussite au quotidien."],
        },
        pillars: {
          label: "Comment nous aidons",
          title: "Un soutien qui va jusqu'au bout",
          items: [
            { title: "À la maison", body: "Coaching, routines et outils de communication pour les parents." },
            { title: "À l'école", body: "Analyse des dossiers, préparation des réunions et demandes d'aménagements." },
            { title: "Sur le papier", body: "Formulaires, courriers et documents rédigés avec rigueur." },
          ],
        },
        packages: {
          label: "Services et tarifs",
          title: "Choisissez l'aide dont vous avez besoin",
          lead: "Des tarifs transparents pour chaque type de soutien.",
          items: [
            { tag: "Soutien familial", title: "Guidance parentale et familiale", body: "Un coaching concret pour les parents : stratégies, outils de communication et confiance pour accompagner votre enfant.", rate: "$150", unit: "de l'heure", features: ["Stratégies sur mesure", "Suivi des progrès", "Mise en place à la maison"] },
            { tag: "Accompagnement scolaire", title: "Défense et soutien scolaire", body: "Un guide dans les démarches scolaires, l'analyse des dossiers et la préparation des réunions.", rate: "$150–$200", unit: "de l'heure", features: ["Analyse du plan scolaire", "Préparation des réunions", "Connaissance de vos droits"] },
            { tag: "Documents", title: "Documents et formulaires", body: "Une aide professionnelle pour les formulaires scolaires, courriers d'aménagement et pièces requises.", rate: "$150", unit: "par document", features: ["Formulaires scolaires", "Courriers pour l'employeur", "Documents officiels"] },
            { tag: "Planification", title: "Planification familiale", body: "Des consultations pour bâtir avec familles, écoles ou équipes des plans coordonnés et réalistes.", rate: "$175–$200", unit: "de l'heure", features: ["Coordination d'équipe", "Alignement concret", "Soutien dans la durée"] },
          ],
          intake: { title: "Premier échange", body: "Un rendez-vous de 50 minutes pour comprendre vos besoins. L'accompagnement complet commence ensuite." },
        },
        cta: {
          title: "Prêt à avancer ?",
          body: "Construisons ensemble un plan clair et concret, adapté à votre famille.",
          button: "Planifier une consultation",
        },
        offers: ["Guidance parentale et familiale", "Accompagnement scolaire", "Aide aux documents et formulaires", "Planification familiale"],
        audience: "Parents, aidants, écoles et familles.",
      },
      es: {
        name: "Servicios adicionales",
        short: "Orientación para padres, apoyo escolar y documentación.",
        metaTitle: "Orientación para padres y apoyo escolar en Dallas",
        metaDescription:
          "Orientación para padres, defensa escolar, documentación de adaptaciones y planificación familiar en Dallas: ayuda práctica para avanzar en el día a día.",
        summary:
          "Además de las evaluaciones, ARIAD ofrece orientación para padres y familias ($150/hora), apoyo y defensa escolar ($150–$200/hora), apoyo con documentos y formularios ($150 por documento) y planificación familiar ($175–$200/hora). Todo comienza con una conversación inicial de 50 minutos.",
        hero: {
          eyebrow: "Más allá de las sesiones",
          title: "Apoyo práctico",
          accent: "que marca la diferencia.",
          lead:
            "Orientación y acompañamiento que convierten la comprensión en avances reales para familias y niños.",
        },
        intro: {
          label: "Apoyo para la vida real",
          title: "No nos quedamos en el diagnóstico.",
          paragraphs: ["Ayudamos a familias y escuelas a convertir la comprensión en logros diarios."],
        },
        pillars: {
          label: "Cómo ayudamos",
          title: "Un apoyo que llega hasta el final",
          items: [
            { title: "En casa", body: "Orientación, rutinas y herramientas de comunicación para padres y cuidadores." },
            { title: "En la escuela", body: "Revisión de expedientes, preparación de reuniones y gestión de adaptaciones." },
            { title: "En papel", body: "Formularios, cartas y documentación elaborados con rigor." },
          ],
        },
        packages: {
          label: "Servicios y tarifas",
          title: "Elija el apoyo que necesita",
          lead: "Tarifas transparentes para cada tipo de apoyo.",
          items: [
            { tag: "Apoyo familiar", title: "Orientación para padres y familias", body: "Acompañamiento práctico para padres y cuidadores: estrategias, comunicación y confianza para apoyar a su hijo.", rate: "$150", unit: "por hora", features: ["Estrategias a medida", "Seguimiento del progreso", "Aplicación en casa"] },
            { tag: "Defensa escolar", title: "Apoyo y defensa escolar", body: "Guía en los procesos escolares, revisión de expedientes y preparación de reuniones.", rate: "$150–$200", unit: "por hora", features: ["Revisión del plan escolar", "Preparación de reuniones", "Orientación sobre derechos"] },
            { tag: "Documentación", title: "Documentos y formularios", body: "Ayuda profesional con formularios escolares, cartas de adaptaciones y documentación requerida.", rate: "$150", unit: "por documento", features: ["Formularios escolares", "Cartas para el trabajo", "Documentos oficiales"] },
            { tag: "Planificación", title: "Planificación familiar estratégica", body: "Consultas para que familias, escuelas o equipos creen planes coordinados que funcionen.", rate: "$175–$200", unit: "por hora", features: ["Coordinación de equipo", "Alineación práctica", "Apoyo a largo plazo"] },
          ],
          intake: { title: "Conversación inicial", body: "Una reunión de 50 minutos para entender sus necesidades y metas. El apoyo completo comienza después." },
        },
        cta: {
          title: "¿Listo para avanzar?",
          body: "Creemos juntos un plan claro y práctico para las necesidades de su familia.",
          button: "Agendar una consulta",
        },
        offers: ["Orientación para padres y familias", "Defensa escolar", "Apoyo con documentos y formularios", "Planificación familiar estratégica"],
        audience: "Padres, cuidadores, escuelas y familias.",
      },
    },
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string): ServiceDefinition | undefined {
  return services.find((s) => s.slug === slug);
}
