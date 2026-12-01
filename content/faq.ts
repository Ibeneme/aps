import type { Locale } from "@/lib/i18n/config";

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

/** General FAQ (rendered on /faq with FAQPage schema; first items reused on the home page). */
export const faq: Record<Locale, FaqGroup[]> = {
  en: [
    {
      id: "getting-started",
      title: "Getting started",
      items: [
        { q: "What types of psychological testing do you offer?", a: "We provide assessments for ADHD, autism, learning differences such as dyslexia, mood concerns like anxiety and depression, cognitive functioning, MMPI-3 personality testing and pre-surgical clearance — for children, teens and adults." },
        { q: "How soon can I get an appointment?", a: "We typically offer appointments within 1–3 weeks. Pre-surgical and high-priority evaluations can often be scheduled sooner — contact us to discuss your timeline." },
        { q: "Do you work with both children and adults?", a: "Yes. We serve people across the lifespan, from young children and adolescents to adults and seniors." },
        { q: "Do you offer telehealth evaluations?", a: "Yes. Many assessments — including parts of ADHD, autism screening and pre-surgical evaluations — can be done through secure telehealth. Some comprehensive testing must be completed in person." },
      ],
    },
    {
      id: "process",
      title: "The evaluation process",
      items: [
        { q: "How long does an evaluation take?", a: "Most evaluations are completed in 1–3 sessions depending on the type and complexity. Comprehensive testing usually totals 8–12 hours, including interviews, testing and a feedback meeting." },
        { q: "What should I bring to my first appointment?", a: "Bring previous evaluations, school records, medical history and a list of current medications. For children, recent report cards or teacher feedback are very helpful." },
        { q: "How do I prepare my child?", a: "Keep it simple and positive — for example: \"We're going to meet a friendly specialist to play some games and learn how your brain learns best.\" A good night's sleep and a balanced meal beforehand help too." },
        { q: "What is the difference between neuropsychological and psychoeducational testing?", a: "Neuropsychological testing looks at brain-based skills like memory, attention, processing speed and executive function. Psychoeducational testing focuses on learning abilities and academic skills, identifying learning differences or giftedness." },
      ],
    },
    {
      id: "results",
      title: "Reports, fees & insurance",
      items: [
        { q: "Are your reports accepted by schools, surgeons and employers?", a: "Yes. Our reports are comprehensive and professionally written, and they are widely accepted by schools (for IEPs and 504 plans), surgical teams and employers." },
        { q: "Do you accept insurance?", a: "We are currently out-of-network. We provide superbills you can submit for possible reimbursement, and many patients find their plan covers part of a psychological evaluation." },
        { q: "How much does an evaluation cost?", a: "Most testing services are $200–$250 per hour (usually 8–12 hours in total). MMPI-3 sessions are $250, and pre-surgical evaluations start at $1,200. Each service page lists exactly what's included." },
      ],
    },
  ],
  fr: [
    {
      id: "getting-started",
      title: "Pour commencer",
      items: [
        { q: "Quels types d'évaluations proposez-vous ?", a: "Nous évaluons le TDAH, l'autisme, les troubles des apprentissages comme la dyslexie, l'anxiété et la dépression, le fonctionnement cognitif, la personnalité (MMPI-3) et réalisons des évaluations préopératoires — pour enfants, adolescents et adultes." },
        { q: "Dans quels délais puis-je obtenir un rendez-vous ?", a: "Nous proposons généralement un rendez-vous sous 1 à 3 semaines. Les évaluations préopératoires ou prioritaires peuvent souvent être programmées plus tôt." },
        { q: "Recevez-vous les enfants comme les adultes ?", a: "Oui. Nous accompagnons tous les âges, des jeunes enfants aux adolescents, adultes et seniors." },
        { q: "Proposez-vous des évaluations en téléconsultation ?", a: "Oui. De nombreuses évaluations — dont une partie du bilan TDAH, le dépistage de l'autisme et l'évaluation préopératoire — peuvent se faire en téléconsultation sécurisée. Certains tests complets nécessitent une présence au cabinet." },
      ],
    },
    {
      id: "process",
      title: "Le déroulement",
      items: [
        { q: "Combien de temps dure une évaluation ?", a: "La plupart des évaluations se font en 1 à 3 séances selon leur nature. Un bilan complet représente généralement 8 à 12 heures au total, entretiens, tests et restitution compris." },
        { q: "Que dois-je apporter au premier rendez-vous ?", a: "Apportez les évaluations précédentes, les dossiers scolaires, vos antécédents médicaux et la liste de vos traitements. Pour un enfant, ses derniers bulletins ou les retours des enseignants sont très utiles." },
        { q: "Comment préparer mon enfant ?", a: "Restez simple et positif, par exemple : « Nous allons voir une spécialiste gentille pour faire des jeux et découvrir comment ton cerveau apprend le mieux. » Une bonne nuit de sommeil et un repas équilibré aident aussi." },
        { q: "Quelle différence entre bilan neuropsychologique et psychopédagogique ?", a: "Le bilan neuropsychologique examine la mémoire, l'attention, la vitesse de traitement et les fonctions exécutives. Le bilan psychopédagogique se concentre sur les capacités d'apprentissage et les compétences scolaires." },
      ],
    },
    {
      id: "results",
      title: "Rapports, tarifs et assurance",
      items: [
        { q: "Vos rapports sont-ils acceptés par les écoles, chirurgiens et employeurs ?", a: "Oui. Nos rapports, complets et rédigés de manière professionnelle, sont largement acceptés par les écoles (IEP et plans 504), les équipes chirurgicales et les employeurs." },
        { q: "Acceptez-vous les assurances ?", a: "Nous sommes actuellement hors réseau. Nous fournissons une facture détaillée (superbill) que vous pouvez soumettre pour un éventuel remboursement ; de nombreux patients obtiennent une prise en charge partielle." },
        { q: "Combien coûte une évaluation ?", a: "La plupart des évaluations coûtent de 200 à 250 $ de l'heure (8 à 12 heures au total en général). Une séance MMPI-3 coûte 250 $ et l'évaluation préopératoire débute à 1 200 $." },
      ],
    },
  ],
  es: [
    {
      id: "getting-started",
      title: "Primeros pasos",
      items: [
        { q: "¿Qué tipos de evaluaciones ofrecen?", a: "Evaluamos TDAH, autismo, diferencias de aprendizaje como la dislexia, ansiedad y depresión, funcionamiento cognitivo, personalidad (MMPI-3) y realizamos evaluaciones prequirúrgicas para niños, adolescentes y adultos." },
        { q: "¿Qué tan pronto puedo obtener una cita?", a: "Normalmente ofrecemos citas en 1 a 3 semanas. Las evaluaciones prequirúrgicas o prioritarias a menudo pueden programarse antes." },
        { q: "¿Atienden a niños y adultos?", a: "Sí. Atendemos a todas las edades, desde niños pequeños y adolescentes hasta adultos y personas mayores." },
        { q: "¿Ofrecen evaluaciones por telesalud?", a: "Sí. Muchas evaluaciones —incluidas partes de la de TDAH, la detección de autismo y la prequirúrgica— pueden hacerse por telesalud segura. Algunas pruebas completas requieren asistir en persona." },
      ],
    },
    {
      id: "process",
      title: "El proceso de evaluación",
      items: [
        { q: "¿Cuánto dura una evaluación?", a: "La mayoría se completa en 1 a 3 sesiones según el tipo. Una evaluación completa suele sumar entre 8 y 12 horas, incluidas entrevistas, pruebas y reunión de resultados." },
        { q: "¿Qué debo llevar a mi primera cita?", a: "Traiga evaluaciones previas, expedientes escolares, historial médico y la lista de medicamentos actuales. Para niños, las boletas recientes o comentarios de maestros son muy útiles." },
        { q: "¿Cómo preparo a mi hijo?", a: "Hable de forma sencilla y positiva, por ejemplo: «Vamos a conocer a una especialista amable para jugar y descubrir cómo aprende mejor tu cerebro». Dormir bien y comer de forma equilibrada también ayuda." },
        { q: "¿Qué diferencia hay entre una evaluación neuropsicológica y una psicoeducativa?", a: "La neuropsicológica examina memoria, atención, velocidad de procesamiento y funciones ejecutivas. La psicoeducativa se centra en las capacidades de aprendizaje y habilidades académicas." },
      ],
    },
    {
      id: "results",
      title: "Informes, tarifas y seguro",
      items: [
        { q: "¿Aceptan sus informes las escuelas, cirujanos y empleadores?", a: "Sí. Nuestros informes son completos y profesionales, y son ampliamente aceptados por escuelas (IEP y planes 504), equipos quirúrgicos y empleadores." },
        { q: "¿Aceptan seguro médico?", a: "Actualmente estamos fuera de la red. Le entregamos un superbill para solicitar un posible reembolso; muchos pacientes reciben cobertura parcial de su plan." },
        { q: "¿Cuánto cuesta una evaluación?", a: "La mayoría de las evaluaciones cuestan entre $200 y $250 por hora (por lo general de 8 a 12 horas en total). Las sesiones de MMPI-3 cuestan $250 y las evaluaciones prequirúrgicas comienzan en $1,200." },
      ],
    },
  ],
};

export function flatFaq(locale: Locale): FaqItem[] {
  return faq[locale].flatMap((g) => g.items);
}
