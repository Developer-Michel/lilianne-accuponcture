import { formatPracticeAddress, practiceAddresses } from "@/lib/practice-addresses";
import { siteImages } from "@/lib/site-images.mjs";
import { BUSINESS_EMAIL, BUSINESS_PHONE_DISPLAY } from "@/lib/links";

export type Locale = "en" | "fr";

export const translations = {
  en: {
    metaTitle: "Acupuncture in Valleyfield | Lilianne Dorais",
    metaDescription:
      "Acupuncture in Salaberry-de-Valleyfield with Lilianne Dorais. Personalized private and social sessions in French and English. Call 450 374-8635.",
    metaKeywords: [
      "acupuncture Valleyfield",
      "acupuncture Salaberry-de-Valleyfield",
      "acupuncturist Valleyfield",
      "private acupuncture",
      "social acupuncture",
      "Lilianne Dorais",
      "acupuncture Quebec",
    ],
    brandSubtitle: "ACUPUNCTURE",
    logoAlt: "Lilianne Dorais acupuncture logo",
    nav: [
      "Acupuncture",

      "My approach",
      "Conditions treated",
      "Services & Pricing",
      "Infos",
    ],
    more: "More",
    book: "Book an appointment",
    learnMore: "Learn more",
    discover: "Discover acupuncture",
    menu: "Open navigation",
    close: "Close",
    skip: "Skip to content",
    heroEyebrow: "A LITTLE STILLNESS. A NEW BALANCE.",
    heroTitle: "Acupuncture in",
    heroTitle2: "Valleyfield.",
    heroDescription:
      "Thoughtful acupuncture. Individual care. A quiet space to restore your balance, at your own pace.",
    heroFootnote: "Rooted in tradition. Centered on you.",
    heroImageAlt:
      "Soft sunlight on olive leaves and a ceramic vase",
    imageNote: "ROOM TO BREATHE, SPACE TO BE.",
    scroll: "TAKE A MOMENT. EXPLORE.",
    values: [
      "A whole-person approach",
      "Care that listens",
      "A calmer kind of well-being",
    ],
    introEyebrow: "ANCIENT WISDOM, PERSONAL CARE",
    introTitle: "A gentle practice.",
    introItalic: "A deeper connection.",
    introBody:
      "Sometimes, feeling better begins with slowing down. Rooted in traditional Chinese medicine, acupuncture uses very fine needles at specific points on the body as part of an individualized approach to care.",
    introBody2:
      "Here, your story comes first. Together, we make space to understand how you feel, what you need, and what well-being means to you.",
    introLink: "Learn more about acupuncture",
    acupunctureInfo: {
      eyebrow: "UNDERSTANDING ACUPUNCTURE",
      title: "Acupuncture, in detail",
      description:
        "Learn what acupuncture involves, what a session is like, how treatment plans are made, and what to know about benefits and safety.",
      backLink: "Back to acupuncture overview",
      sections: [
        {
          heading: "What is acupuncture?",
          paragraphs: [
            "Acupuncture is a health-care practice in which a trained practitioner places very fine, sterile, single-use needles at selected points on the body. The points and approach are chosen after discussing your health history, current concerns, and goals.",
            "In traditional Chinese medicine, acupuncture is understood through a system of points and patterns of balance. Contemporary research also studies how needling may influence the nervous system, pain processing, and other body responses. These perspectives use different frameworks, and no single explanation accounts for every person’s experience.",
          ],
        },
        {
          heading: "What happens during a session?",
          paragraphs: [
            "A first appointment begins with a conversation about your health history, symptoms, medications, lifestyle, and what you hope to address. Your practitioner explains the proposed approach, answers your questions, and asks for your consent before treatment. You can ask to pause or stop at any time.",
            "During treatment, fine needles are placed at selected points and may remain in place while you rest. Sensations vary: some people notice very little, while others feel a brief pinch, warmth, tingling, or heaviness. Let your practitioner know if anything feels uncomfortable.",
            "At this clinic, allow about 1 hour to 1 hour 15 minutes for a first appointment, including a health assessment and treatment. Follow-up appointments are about 45 to 50 minutes. Social acupuncture sessions are about 30 to 60 minutes, depending on individual needs.",
          ],
        },
        {
          heading: "What may acupuncture help with?",
          paragraphs: [
            "People seek acupuncture for concerns such as pain, muscle tension, headaches, stress, sleep difficulties, and general well-being. Research findings and clinical recommendations vary by condition, and acupuncture does not help everyone in the same way. A conversation with your practitioner can help clarify whether it may be appropriate for your situation and what realistic goals might look like.",
            "Acupuncture may complement other health care, but it does not replace medical assessment, prescribed treatment, or urgent care. Speak with a health professional about new, severe, or worsening symptoms.",
          ],
        },
        {
          heading: "How are treatment plans made?",
          paragraphs: [
            "There is no standard number of sessions for everyone. The recommended frequency and duration depend on the nature and history of the concern, your health and lifestyle, your goals, and how you respond. For a recent or acute concern, appointments may be closer together at first and then spaced out as things change. Longer-standing concerns may call for follow-up over a longer period.",
            "Your progress and plan are reviewed together over time. You can discuss what feels helpful, raise concerns, and revisit the frequency of visits. Results and timelines cannot be guaranteed.",
          ],
        },
        {
          heading: "Safety, hygiene, and possible effects",
          paragraphs: [
            "All needles used here are sterile, single-use, and discarded after treatment. Equipment and surfaces are cleaned and disinfected between appointments.",
            "Temporary effects can include mild soreness, a small bruise, slight bleeding, tiredness, or light-headedness. More serious complications are uncommon when acupuncture is provided with appropriate training and sterile technique, but risks are not zero. Tell your practitioner about relevant health conditions, pregnancy, bleeding concerns, and medications such as blood thinners before treatment.",
          ],
        },
        {
          heading: "How can I prepare?",
          paragraphs: [
            "Wear comfortable clothing that can be adjusted easily, and consider having a light meal before your appointment. Bring a list of your medications and any health information that may be useful. You are welcome to ask questions before, during, or after the session and to share any changes in how you feel.",
          ],
        },
      ],
    },
    treatmentAlt:
      "Lilianne Dorais placing acupuncture needles during a back treatment",
    benefitsEyebrow: "SUPPORT FOR YOUR EVERYDAY",
    benefitsTitle: "Common reasons to consult",
    benefitsDescriptionBeforeContact:
      "If your condition isn’t listed here, don’t hesitate to ",
    benefitsContact: "contact me",
    benefitsDescriptionAfterContact: " and we can discuss it.",
    benefits: [
      {
        icon: "activity" as const,
        title: "Pain and tension",
        description:
          "Muscle, joint, or injury-related pain, spasms, and cramps: to soothe inflammation, reduce deep tension, support circulation, and aid recovery.",
      },
      {
        icon: "leaf" as const,
        title: "Stress and anxiety",
        description:
          "Encouraging relaxation, regulating the nervous system, and supporting you through periods of stress, nervousness, or emotional overload.",
      },
      {
        icon: "moon" as const,
        title: "Sleep disorders",
        description:
          "Encouraging more restorative sleep and helping with difficulty falling asleep, waking during the night, restless sleep, and nightmares.",
      },
      {
        icon: "battery" as const,
        title: "Fatigue",
        description:
          "Persistent fatigue, low energy, or physical and mental exhaustion.",
      },
      {
        icon: "brain" as const,
        title: "Headaches and migraines",
        description:
          "Tension headaches, recurring migraines, or pressure behind the eyes: to help reduce the intensity and frequency of everyday episodes.",
      },
      {
        icon: "utensils" as const,
        title: "Digestive issues",
        description:
          "Bloating, reflux, nausea, slow digestion, irregular bowel movements, constipation, or diarrhea.",
      },
      {
        icon: "flower" as const,
        title: "Hormonal imbalances",
        description:
          "Painful periods, PMS, irregular cycles, hot flashes, night sweats, and mood changes related to hormonal fluctuations or menopause.",
      },
      {
        icon: "biohazard" as const,
        title: "Long COVID",
        description:
          "Persistent exhaustion, post-exertional fatigue, brain fog, shortness of breath, widespread pain, headaches, and sleep problems.",
      },
      {
        icon: "baby" as const,
        title: "Pregnancy",
        description:
          "Nausea, lower back pain, fatigue, and preparation for childbirth. Gentle, safe support through every stage of maternity.",
      },
      {
        icon: "ribbon" as const,
        title: "Support during cancer treatment",
        description:
          "Nausea, fatigue, pain, neuropathy, hot flashes, dry mouth, and sleep or digestive problems related to treatment, alongside medical care.",
      },
      {
        icon: "wind" as const,
        title: "Seasonal allergies and immune system support",
        description:
          "Congestion, sneezing, eye irritation, sinus infections, recurring colds, or reduced immune resistance.",
      },
      {
        icon: "cigarette-off" as const,
        title: "Smoking cessation support",
        description:
          "Support when quitting smoking: easing cravings, nervousness, irritability, sleep problems, and increased appetite, while encouraging relaxation.",
      },
    ],
    benefitsMore: "And more..",
    medicalNote:
      "Acupuncture may complement, but does not replace, medical care. Suitability and outcomes vary for each person.",
    practitionerEyebrow: "MEET LILIANNE",
    practitionerTitle: "Someone who listens.",
    practitionerItalic: "Care that sees you.",
    practitionerBody:
      "This is a practice built around you, not a one-size-fits-all treatment. Each visit begins with a conversation, making room for your questions, your comfort, and the things that matter to you.",
    practitionerBody2:
      "A thoughtful, collaborative approach. An unhurried environment. And care that meets you where you are.",
    portraitAlt: "Lilianne Dorais, acupuncturist in Valleyfield, seated beside plants",
    shareImageAlt: "Portrait of Lilianne Dorais, acupuncturist in Salaberry-de-Valleyfield",
    hoursLocationsEyebrow: "LOCATION & AVAILABILITY",
    hoursLocationsTitle: "Hours & locations",
    locationAddressLabel: "ADDRESS",
    locationHoursLabel: "HOURS",
    locationBookingLabel: "BOOKING",
    locationMapLink: "View on Google Maps",
    locationGoogleProfileLink: "View Lilianne’s Google Business Profile",
    locationBookingOnlinePrefix: "Book online via ",
    locationBookingOnlineLink: "Go Rendez-vous",
    locationBookingOnlineMiddle: " or ",
    locationBookingContactLink: "contact me directly",
    locationBookingOnlineSuffix: ".",
    locationBookingDirectPrefix:
      "To book an appointment, please contact them directly at ",
    locationBookingDirectSuffix: ".",
    practiceLocations: [
      {
        id: "samiya",
        name: "Samiya Centre Bien-être",
        address: formatPracticeAddress(practiceAddresses.samiya),
        addressDetails: practiceAddresses.samiya,
        mapsUrl:
          "https://www.google.com/maps?geocode=KReXG1luT8lMMbg6sfYsaR1e&daddr=120+Rue+de+Grande-%C3%8Ele,+Salaberry-de-Valleyfield,+QC+J6S+3M6",
        hours: [
          "Wednesday · 10:30 a.m. to 5:00 p.m.",
          "Friday · 3:30 p.m. to 7:30 p.m.",
          "Saturday · 11:00 a.m. to 4:00 p.m. (social acupuncture)",
        ],
        phone: "",
        booking: "online",
      },
      {
        id: "action-sport",
        name: "Action Sport Physio",
        address: formatPracticeAddress(practiceAddresses.actionSport),
        addressDetails: practiceAddresses.actionSport,
        mapsUrl:
          "https://www.google.com/maps?geocode=KYlaofEsUMlMMSk4cqZIo2-A&daddr=1020+Bd+Monseigneur-Langlois+%23210,+Salaberry-de-Valleyfield,+QC+J6S+0M2",
        hours: [
          "Monday · 9:30 a.m. to 6:30 p.m.",
          "Thursday · 12:00 p.m. to 6:00 p.m.",
          "Friday · 9:00 a.m. to 2:00 p.m.",
        ],
        phone: "(450) 373-0111",
        booking: "direct",
      },
      {
        id: "ovpac",
        name: "OVPAC",
        address: formatPracticeAddress(practiceAddresses.ovpac),
        addressDetails: practiceAddresses.ovpac,
        mapsUrl:
          "https://www.google.com/maps?geocode=KQfu8I7UUclMMV0_8uVHC2te&daddr=320+Chem.+Larocque,+Salaberry-de-Valleyfield,+QC+J6T+4S2",
        hours: [
          "Tuesday · 10:00 a.m. to 1:30 p.m. & 2:30 p.m. to 5:30 p.m. (social acupuncture)",
        ],
        phone: "",
        booking: "online",
      },
    ],
    servicesEyebrow: "",
    servicesTitle: "Services & pricing",
    serviceOfferings: [
      {
        id: "private-acupuncture",
        title: "Private acupuncture",
        description:
          "Individual care in a calm setting, tailored to your needs.",
        image: siteImages.private,
        imageAlt: "An acupuncturist providing a private acupuncture treatment",
        priceGroups: [
          {
            title: "Regular rates",
            prices: [
              ["First appointment", "$110"],
              ["Follow-up", "$90"],
            ],
          },
          {
            title: "OVPAC members",
            prices: [
              ["First appointment", "$85"],
              ["Follow-up", "$65"],
            ],
          },
        ],
      },
      {
        id: "social-acupuncture",
        title: "Social acupuncture",
        description: "Acupuncture offered in a shared, welcoming space.",
        image: siteImages.social,
        imageAlt: "A social acupuncture session in a shared treatment space",
        priceGroups: [
          {
            title: "Regular rate",
            prices: [["Session", "$40"]],
          },
          {
            title: "OVPAC members",
            prices: [["Session", "$40"]],
          },
        ],
      },
    ],
    serviceDiscountNote:
      "The $25 OVPAC member discount is already included in the member rates shown.",
    serviceReceiptNote: "A receipt will be provided for insurance claims.",
    pauseTop: "YOU DON’T HAVE TO DO MORE.",
    pauseTitle: "Sometimes, you just",
    pauseItalic: "need to be.",
    faqTitle: "You might be wondering.",
    faqContactPrompt:
      "1. If you have any other questions, please don’t hesitate to contact me.",
    faqs: [
      [
        "Does acupuncture hurt?",
        "Acupuncture needles are very fine. You may feel a brief pinch, warmth, or a mild tingling sensation. Tell your practitioner if anything feels uncomfortable; your comfort and consent guide every step.",
      ],
      [
        "What happens at my first appointment?",
        "We start by discussing your health history, concerns, and goals. Your practitioner explains the proposed treatment and answers your questions. Treatment only begins with your consent.",
      ],
      [
        "How long does a treatment last?",
        "An initial visit usually allows 60–90 minutes, and follow-up appointments typically allow 45–60 minutes. Exact durations will be confirmed when appointments become available.",
      ],
      [
        "How should I prepare?",
        "Wear comfortable, loose-fitting clothing, eat a light meal beforehand, and bring a list of medications and relevant health information. Tell your practitioner if you are pregnant or have any medical conditions.",
      ],
      [
        "How many sessions will I need?",
        "There is no single answer. The number and frequency of sessions depend on your goals, health history, and response to treatment. We review the plan together without promising a specific outcome.",
      ],
      [
        "Is acupuncture covered by insurance?",
        "Coverage varies by insurer, location, and practitioner credentials. Please check your plan directly and confirm the practitioner’s registration and receipt availability before booking.",
      ],
      [
        "What is the appointment cancellation policy?",
        "For any cancellation made less than 24 hours before the appointment, or any absence without notice, a fee of $45 will be charged for private acupuncture treatments and $20 for social acupuncture treatments.",
      ],
    ] as const,
    contactEyebrow: "YOUR NEXT CHAPTER",
    contactTitle: "A little time.",
    contactItalic: "Just for you.",
    contactBody:
      "Have a question, or ready to take the first step? Start a conversation. There is no pressure to have it all figured out.",
    contactLabels: ["VISIT", "GET IN TOUCH", "OPENING HOURS"],
    contactDetails: [
      "120 Rue de Grande-Île, Salaberry-de-Valleyfield, QC J6S 3M6",
      `Phone: ${BUSINESS_PHONE_DISPLAY} · Email: ${BUSINESS_EMAIL}`,
      "By appointment · hours to be confirmed",
    ],
    name: "Your name",
    email: "Email address",
    message: "What brings you here?",
    namePlaceholder: "First and last name",
    emailPlaceholder: "you@example.com",
    formAction: "Send message",
    formSending: "Sending...",
    formSuccess: "Your message has been sent. Thank you.",
    formError:
      "Your message could not be sent. Please try again or email lilianne.dorais.ac@hotmail.com directly.",
    footerLine: "Member of the Ordre des acupuncteurs du Québec.",
    homeLabel: "Lilianne Acupuncture — home",
    footerNavLabel: "Footer navigation",
    privacy: "Privacy",
    copyright: "All rights reserved.",
    privacyTitle: "Your privacy matters",
    privacyBody:
      "When you submit this form, your name, email address, and message are sent to the practice by email using Resend. Do not include sensitive health information. Contact the practice for details about how your information is handled.",
    footerNote: "Salaberry-de-Valleyfield",
  },
  fr: {
    metaTitle: "Acupuncture à Valleyfield | Lilianne Dorais",
    metaDescription:
      "Acupuncture à Salaberry-de-Valleyfield avec Lilianne Dorais. Soins personnalisés en privé ou en groupe, en français et en anglais. 450 374-8635.",
    metaKeywords: [
      "acupuncture Valleyfield",
      "acupuncture Salaberry-de-Valleyfield",
      "acupuncteure Valleyfield",
      "acupuncture privée",
      "acupuncture sociale",
      "Lilianne Dorais",
      "acupuncture Québec",
    ],
    brandSubtitle: "ACUPUNCTURE",
    logoAlt: "Logo de Lilianne Dorais, acupuncture",
    nav: [
      "L’acupuncture",
      "Mon approche",
      "Conditions traitées",
      "Services & Tarifs",
      "Infos",
    ],
    more: "Plus",
    book: "Prendre rendez-vous",
    learnMore: "En savoir plus",
    discover: "Découvrir l’acupuncture",
    menu: "Ouvrir la navigation",
    close: "Fermer",
    skip: "Aller au contenu",
    heroEyebrow: "UN PEU DE CALME. UN NOUVEL ÉQUILIBRE.",
    heroTitle: "Acupuncture à",
    heroTitle2: "Valleyfield",
    heroDescription:
      "Des soins personnalisés, adaptés à votre réalité, dans la douceur et la bienveillance",
    heroFootnote: "Ancrés dans la tradition. Centrés sur vous.",
    heroImageAlt:
      "Lumière douce sur des feuilles d’olivier et un vase en céramique",
    imageNote: "UN SOUFFLE. UN ESPACE POUR SOI.",
    scroll: "PRENEZ UN INSTANT. EXPLOREZ.",
    values: [
      "Une approche globale",
      "Des soins à votre écoute",
      "Un bien-être tout en douceur",
    ],
    introEyebrow: "SAGESSE ANCESTRALE, SOINS PERSONNALISÉS",
    introTitle: "Qu’est-ce que",
    introItalic: "l’acupuncture ?",
    introBody:
      "Issue d’un savoir-faire millénaire, l’acupuncture consiste à stimuler des points précis du corps afin d’encourager ses mécanismes naturels de guérison. Pour y parvenir, j'utilise principalement de fines aiguilles, complétées au besoin par d'autres approches comme le tuina, les ventouses ou la moxibustion. À la fois apaisante et régulatrice, cette discipline soulage la douleur et soutient l'équilibre global de l'organisme en agissant sur les systèmes nerveux, endocrinien et immunitaire.",
    introBody2: "",
    introLink: "En savoir plus sur l’acupuncture",
    acupunctureInfo: {
      eyebrow: "COMPRENDRE L’ACUPUNCTURE",
      title: "L’acupuncture en détail",
      description:
        "Découvrez en quoi consiste l’acupuncture, le déroulement d’une séance, la planification des traitements ainsi que les bienfaits possibles et les précautions à connaître.",
      backLink: "Retour à l’aperçu de l’acupuncture",
      sections: [
        {
          heading: "Qu’est-ce que l’acupuncture ?",
          paragraphs: [
            "L’acupuncture est une pratique de soins qui consiste à insérer de très fines aiguilles stériles et à usage unique à des points précis du corps. Le choix des points et l’approche sont déterminés après une discussion sur votre santé, vos préoccupations et vos objectifs.",
            "En médecine traditionnelle chinoise, l’acupuncture est comprise à partir d’un système de points et d’équilibres. La recherche contemporaine étudie également la façon dont la stimulation par les aiguilles pourrait influencer le système nerveux, le traitement de la douleur et d’autres réponses du corps. Ces perspectives reposent sur des cadres différents; une explication unique ne rend pas compte de l’expérience de chaque personne.",
          ],
        },
        {
          heading: "Comment se déroule une séance ?",
          paragraphs: [
            "Un premier rendez-vous commence par une discussion sur vos antécédents de santé, vos symptômes, vos médicaments, vos habitudes de vie et ce que vous souhaitez aborder. Votre acupuncteure vous explique l’approche proposée, répond à vos questions et obtient votre consentement avant le traitement. Vous pouvez demander une pause ou l’arrêt du traitement à tout moment.",
            "Pendant le traitement, de fines aiguilles sont insérées aux points choisis et peuvent rester en place pendant que vous vous reposez. Les sensations varient : certaines personnes ressentent peu de choses, tandis que d’autres perçoivent un léger pincement, de la chaleur, des picotements ou une lourdeur. Avisez votre acupuncteure si vous ressentez un inconfort.",
            "À la clinique, prévoyez environ 1 h à 1 h 15 pour un premier rendez-vous, incluant le bilan de santé et le traitement. Les rendez-vous de suivi durent environ 45 à 50 minutes. Les séances d’acupuncture sociale durent environ 30 à 60 minutes, selon les besoins individuels.",
          ],
        },
        {
          heading: "Pour quels motifs consulte-t-on en acupuncture ?",
          paragraphs: [
            "Les personnes consultent notamment pour des douleurs, des tensions musculaires, des maux de tête, du stress, des difficultés de sommeil ou pour soutenir leur bien-être général. Les résultats de recherche et les recommandations cliniques varient selon le problème, et l’acupuncture n’a pas le même effet chez tout le monde. Une discussion avec votre acupuncteure peut aider à déterminer si cette approche convient à votre situation et à établir des objectifs réalistes.",
            "L’acupuncture peut compléter d’autres soins, mais ne remplace ni une évaluation médicale, ni un traitement prescrit, ni des soins urgents. Consultez un professionnel de la santé pour des symptômes nouveaux, importants ou qui s’aggravent.",
          ],
        },
        {
          heading: "Comment le plan de traitement est-il établi ?",
          paragraphs: [
            "Il n’existe pas de nombre de séances standard qui convienne à tout le monde. La fréquence et la durée du suivi dépendent de la nature et de l’ancienneté du problème, de votre santé et de vos habitudes de vie, de vos objectifs et de votre réponse au traitement. Pour un problème récent ou aigu, les rendez-vous peuvent être rapprochés au départ, puis espacés selon l’évolution. Un problème de longue durée peut nécessiter un suivi sur une plus longue période.",
            "Votre évolution et votre plan sont réévalués ensemble au fil des rencontres. Vous pouvez discuter de ce qui vous aide, exprimer vos préoccupations et revoir la fréquence des séances. Les résultats et les délais ne peuvent pas être garantis.",
          ],
        },
        {
          heading: "Sécurité, hygiène et effets possibles",
          paragraphs: [
            "Toutes les aiguilles utilisées à la clinique sont stériles, à usage unique et jetées après le traitement. Le matériel et les surfaces sont nettoyés et désinfectés entre les rendez-vous.",
            "Des effets temporaires peuvent inclure une légère sensibilité, un petit bleu, un léger saignement, de la fatigue ou une sensation de tête légère. Les complications plus sérieuses sont peu fréquentes lorsque le traitement est effectué par une personne formée et avec du matériel stérile, mais le risque n’est pas nul. Avant le traitement, informez votre acupuncteure de tout problème de santé pertinent, d’une grossesse, de troubles de coagulation ou de médicaments comme les anticoagulants.",
          ],
        },
        {
          heading: "Comment vous préparer ?",
          paragraphs: [
            "Portez des vêtements confortables et faciles à ajuster, et prenez un repas léger avant le rendez-vous. Apportez la liste de vos médicaments et toute information utile sur votre santé. Vous pouvez poser vos questions avant, pendant ou après la séance et faire part de tout changement dans votre état.",
          ],
        },
      ],
    },
    treatmentAlt:
      "Lilianne Dorais posant des aiguilles d’acupuncture lors d’un soin du dos",
    benefitsEyebrow: "UN SOUTIEN AU QUOTIDIEN",
    benefitsTitle: "Raisons fréquentes de consulter",
    benefitsDescriptionBeforeContact:
      "Si votre condition ne s’y retrouve pas, n’hésitez pas à me ",
    benefitsContact: "contacter",
    benefitsDescriptionAfterContact: " et nous pourrons en discuter.",
    benefits: [
      {
        icon: "activity" as const,
        title: "Douleurs et tensions",
        description:
          "Douleurs musculaires, articulaires ou liées à une blessure, spasmes et crampes : pour calmer l’inflammation, réduire les tensions profondes, favoriser la circulation et soutenir la récupération.",
      },
      {
        icon: "leaf" as const,
        title: "Stress et anxiété",
        description:
          "Favoriser la détente, réguler le système nerveux et accompagner les périodes de stress, de nervosité ou de surcharge émotionnelle.",
      },
      {
        icon: "moon" as const,
        title: "Troubles du sommeil",
        description:
          "Favoriser un sommeil plus réparateur et accompagner les difficultés d’endormissement, les réveils nocturnes, le sommeil agité et les cauchemars.",
      },
      {
        icon: "battery" as const,
        title: "Fatigue",
        description:
          "Fatigue persistante, baisse d’énergie ou épuisement physique et mental.",
      },
      {
        icon: "brain" as const,
        title: "Maux de tête et migraines",
        description:
          "Céphalées de tension, migraines récurrentes ou pression derrière les yeux : pour diminuer l’intensité et la fréquence des crises au quotidien.",
      },
      {
        icon: "utensils" as const,
        title: "Troubles digestifs",
        description:
          "Ballonnements, reflux, nausée, digestion lente, transit irrégulier, constipation ou diarrhée.",
      },
      {
        icon: "flower" as const,
        title: "Déséquilibres hormonaux",
        description:
          "Règles douloureuses, SPM, cycles irréguliers, bouffées de chaleur, sueurs nocturnes et changements d’humeur liés aux fluctuations hormonales ou à la ménopause.",
      },
      {
        icon: "biohazard" as const,
        title: "COVID longue",
        description:
          "Épuisement persistant, fatigue post-effort, brouillard mental, essoufflement, douleurs diffuses, maux de tête et troubles du sommeil.",
      },
      {
        icon: "baby" as const,
        title: "Grossesse",
        description:
          "Nausées, douleurs lombaires, fatigue et préparation à l’accouchement. Un accompagnement doux et sécuritaire à chaque étape de la maternité.",
      },
      {
        icon: "ribbon" as const,
        title: "Soutien lors de traitements oncologiques",
        description:
          "Nausées, fatigue, douleurs, neuropathies, bouffées de chaleur, sécheresse buccale et troubles du sommeil ou digestifs liés aux traitements, en complément du suivi médical.",
      },
      {
        icon: "wind" as const,
        title: "Allergies saisonnières et soutien du système immunitaire",
        description:
          "Congestion, éternuements, irritation des yeux, sinusites ou rhumes à répétition et baisse de résistance immunitaire.",
      },
      {
        icon: "cigarette-off" as const,
        title: "Soutien à l’arrêt tabagique",
        description:
          "Accompagnement lors de l’arrêt du tabac : apaiser les envies de fumer, la nervosité, l’irritabilité, les troubles du sommeil et les fringales, tout en favorisant la détente.",
      },
    ],
    benefitsMore: "Et plus encore..",
    medicalNote: "",
    practitionerEyebrow: "RENCONTREZ LILIANNE",
    practitionerTitle: "Au cœur de ma pratique",
    practitionerItalic: "Une vision globale",
    practitionerBody:
      "En tant que membre de l’Ordre des acupuncteurs du Québec, j’adopte une approche attentive qui relie le bien-être physique et émotionnel. Plutôt que de concentrer le traitement sur une seule partie du corps, je prends le temps, lors de chaque séance, d'observer comment vous fonctionnez dans votre globalité. Cette vue d'ensemble me permet de mieux comprendre ce qui déclenche vos inconforts et de vous apporter un soulagement durable au quotidien.",
    practitionerBody2: "",
    portraitAlt:
      "Lilianne Dorais, acupuncteure à Valleyfield, assise près de plantes",
    shareImageAlt: "Portrait de Lilianne Dorais, acupuncteure à Salaberry-de-Valleyfield",
    hoursLocationsEyebrow: "LIEUX & DISPONIBILITÉS",
    hoursLocationsTitle: "Horaire & lieux de pratique",
    locationAddressLabel: "ADRESSE",
    locationHoursLabel: "HORAIRES",
    locationBookingLabel: "RENDEZ-VOUS",
    locationMapLink: "Voir sur Google Maps",
    locationGoogleProfileLink: "Voir la fiche Google de Lilianne",
    locationBookingOnlinePrefix: "Réservez en ligne via ",
    locationBookingOnlineLink: "Go Rendez-vous",
    locationBookingOnlineMiddle: " ou ",
    locationBookingContactLink: "contactez-moi directement",
    locationBookingOnlineSuffix: ".",
    locationBookingDirectPrefix:
      "Pour prendre rendez-vous, veuillez contacter Action Sport directement au ",
    locationBookingDirectSuffix: ".",
    practiceLocations: [
      {
        id: "samiya",
        name: "Samiya Centre Bien-être",
        address: formatPracticeAddress(practiceAddresses.samiya),
        addressDetails: practiceAddresses.samiya,
        mapsUrl:
          "https://www.google.com/maps?geocode=KReXG1luT8lMMbg6sfYsaR1e&daddr=120+Rue+de+Grande-%C3%8Ele,+Salaberry-de-Valleyfield,+QC+J6S+3M6",
        hours: [
          "Mercredi · 10h30 à 17h00",
          "Vendredi · 15h30 à 19h30",
          "Samedi · 11h00 à 16h00 (acupuncture sociale)",
        ],
        phone: "",
        booking: "online",
      },
      {
        id: "action-sport",
        name: "Action Sport Physio",
        address: formatPracticeAddress(practiceAddresses.actionSport),
        addressDetails: practiceAddresses.actionSport,
        mapsUrl:
          "https://www.google.com/maps?geocode=KYlaofEsUMlMMSk4cqZIo2-A&daddr=1020+Bd+Monseigneur-Langlois+%23210,+Salaberry-de-Valleyfield,+QC+J6S+0M2",
        hours: [
          "Lundi · 9h30 à 18h30",
          "Jeudi · 12h00 à 18h00",
          "Vendredi · 9h00 à 14h00",
        ],
        phone: "(450) 373-0111",
        booking: "direct",
      },
      {
        id: "ovpac",
        name: "OVPAC",
        address: formatPracticeAddress(practiceAddresses.ovpac),
        addressDetails: practiceAddresses.ovpac,
        mapsUrl:
          "https://www.google.com/maps?geocode=KQfu8I7UUclMMV0_8uVHC2te&daddr=320+Chem.+Larocque,+Salaberry-de-Valleyfield,+QC+J6T+4S2",
        hours: ["Mardi · 10h00 à 13h30 et 14h30 à 17h30 (acupuncture sociale)"],
        phone: "",
        booking: "online",
      },
    ],
    servicesEyebrow: "",
    servicesTitle: "Services et tarifs",
    serviceOfferings: [
      {
        id: "acupuncture-privee",
        title: "Acupuncture privée",
        description:
          "Un accompagnement individuel dans un espace calme, adapté à vos besoins.",
        image: siteImages.private,
        imageAlt: "Une acupuncteure offrant un traitement d’acupuncture privée",
        priceGroups: [
          {
            title: "Tarifs réguliers",
            prices: [
              ["Premier rendez-vous", "110 $"],
              ["Suivi", "90 $"],
            ],
          },
          {
            title: "Membres OVPAC",
            prices: [
              ["Premier rendez-vous", "85 $"],
              ["Suivi", "65 $"],
            ],
          },
        ],
      },
      {
        id: "acupuncture-sociale",
        title: "Acupuncture sociale",
        description:
          "Des séances d’acupuncture dans un espace partagé et accueillant.",
        image: siteImages.social,
        imageAlt: "Une séance d’acupuncture sociale dans un espace partagé",
        priceGroups: [
          {
            title: "Tarif régulier",
            prices: [["Séance", "40 $"]],
          },
          {
            title: "Membres OVPAC",
            prices: [["Séance", "40 $"]],
          },
        ],
      },
    ],
    serviceDiscountNote:
      "Le rabais de 25 $ pour les membres OVPAC est déjà inclus dans les tarifs indiqués.",
    serviceReceiptNote: "Un reçu vous sera remis pour vos assurances.",
    pauseTop: "VOUS N’AVEZ PAS À EN FAIRE PLUS.",
    pauseTitle: "Parfois, il suffit",
    pauseItalic: "simplement d’être.",
    faqTitle: "Les questions fréquentes",
    faqContactPrompt:
      "Si vous avez toute autre question, n’hésitez pas à me contacter.",
    faqs: [
      [
        "Comment préparer mon rendez-vous ?",
        "Portez des vêtements confortables et faciles à ajuster, comme un pantalon ample ou un short, puisque certains points peuvent se situer au niveau des genoux et des coudes. Prenez un repas léger avant la séance et apportez la liste de vos médicaments et vos informations de santé utiles.",
      ],
      [
        "Quelle est la durée d'un traitement ?",
        "Prévoyez environ 1 h à 1 h 15 pour un premier rendez-vous, qui comprend un bilan de santé complet, une discussion sur vos besoins et votre condition, ainsi que le traitement d’acupuncture. Les rendez-vous de suivi sont d’environ 45 à 50 minutes et permettent de faire le point sur votre évolution et d’adapter le traitement au besoin. Les séances d’acupuncture sociale sont d’environ 30 à 60 minutes, selon vos besoins individuels.",
      ],
      [
        "Combien de séances sont nécessaires ?",
        "Le nombre de traitements varie selon plusieurs facteurs, notamment la nature et l’ancienneté de la problématique, son évolution, les habitudes de vie ainsi que la réponse de chaque personne aux traitements. Lors d’un inconfort aigu, les séances peuvent être plus rapprochées au départ, puis s’espacer progressivement à mesure que la situation évolue. Pour les problématiques plus chroniques, un suivi sur une plus longue période peut être nécessaire. La fréquence et le nombre de séances sont réévalués au fil des rencontres, selon vos besoins et votre progression. Nous pourrons discuter ensemble de la fréquence et du suivi qui conviendraient le mieux à votre situation lors de votre premier rendez-vous.",
      ],
      [
        "Les traitements sont-ils couverts par les assurances ?",
        "Plusieurs assurances privées couvrent les soins d’acupuncture. Un reçu vous sera remis après chaque séance. N’hésitez pas à vérifier auprès de votre assureur les modalités de remboursement de votre couverture.",
      ],
      [
        "L'acupuncture est-elle douloureuse ?",
        "Les aiguilles sont très fines. Certaines personnes ne les sentent pas, tandis que d’autres peuvent ressentir un léger pincement, une sensation de chaleur ou une légère lourdeur. Ces sensations sont tout à fait normales et se dissipent rapidement.",
      ],
      [
        "Les dossiers CNESST et SAAQ sont-ils acceptés ?",
        {
          text: "Oui, mais seulement chez ",
          linkText: "Action Sport Physio",
          href: "https://actionsportphysio.com/fr/clinique-physiotherapie-valleyfield#",
          phoneText: "Vous devez les contacter directement au ",
          phoneDisplay: "(450) 373-0111",
          phoneHref: "tel:+14503730111",
        },
      ],
      [
        "Doit-on y croire pour voir des résultats ?",
        "Non, il n'est pas nécessaire de croire en l'acupuncture pour en ressentir les effets. Chaque personne réagit différemment aux traitements, et les résultats ne dépendent pas de vos croyances ou de vos attentes. La stimulation des aiguilles entraîne des réponses physiologiques dans le corps, notamment au niveau du système nerveux, pouvant contribuer à la modulation de la douleur et à différentes réponses de l'organisme.",
      ],
      [
        "Quelles mesures d'hygiène sont appliquées durant les traitements ?",
        "Les soins sont effectués dans le respect des normes d'hygiène et de sécurité. Toutes les aiguilles sont stériles, à usage unique et jetées après chaque traitement. Le matériel et les surfaces sont également nettoyés et désinfectés entre chaque rendez-vous afin de vous offrir un environnement propre et sécuritaire.",
      ],
      [
        "Quelle est la politique d'annulation de rendez-vous ?",
        "Pour toute annulation effectuée moins de 24 heures avant le rendez-vous ou toute absence sans préavis, des frais de 45 $ seront exigés pour les traitements d’acupuncture privée et de 20 $ pour les traitements d’acupuncture sociale.",
      ],
    ] as const,
    contactEyebrow: "UN NOUVEAU CHAPITRE",
    contactTitle: "Un peu de temps.",
    contactItalic: "Rien que pour vous.",
    contactBody:
      "Une question ou l’envie de faire le premier pas ? Commençons par un échange. Vous n’avez pas besoin d’avoir toutes les réponses.",
    contactLabels: ["NOUS TROUVER", "NOUS CONTACTER", "HORAIRES"],
    contactDetails: [
      "120 Rue de Grande-Île, Salaberry-de-Valleyfield, QC J6S 3M6",
      `Téléphone : ${BUSINESS_PHONE_DISPLAY} · Courriel : ${BUSINESS_EMAIL}`,
      "Sur rendez-vous · horaires à confirmer",
    ],
    name: "Votre nom",
    email: "Adresse courriel",
    message: "Comment pouvons-nous vous aider ?",
    namePlaceholder: "Prénom et nom",
    emailPlaceholder: "vous@exemple.fr",
    formAction: "Envoyer le message",
    formSending: "Envoi en cours...",
    formSuccess: "Votre message a été envoyé. Merci.",
    formError:
      "Votre message n’a pas pu être envoyé. Réessayez ou écrivez directement à lilianne.dorais.ac@hotmail.com.",
    footerLine: "Membre de l’Ordre des acupuncteurs du Québec.",
    homeLabel: "Lilianne Acupuncture — accueil",
    footerNavLabel: "Navigation de pied de page",
    privacy: "Confidentialité",
    copyright: "Tous droits réservés.",
    privacyTitle: "Votre vie privée compte",
    privacyBody:
      "Lorsque vous soumettez ce formulaire, votre nom, votre adresse courriel et votre message sont envoyés au cabinet par courriel avec Resend. N’incluez pas de renseignements sensibles sur votre santé. Contactez le cabinet pour en savoir plus sur le traitement de vos renseignements.",
    footerNote: "Salaberry-de-Valleyfield",
  },
};
export type Copy = (typeof translations)[Locale];
