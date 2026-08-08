import { 
  Article, 
  DailyFact, 
  MythItem, 
  QuizQuestion, 
  CommunityPost, 
  ResearchQuestion, 
  UserProfile, 
  OrgInsightData, 
  AdminStats 
} from '../types';

export const mockUserProfile: UserProfile = {
  firstName: 'Amahle',
  surname: 'Dlamini',
  email: 'amahle.dlamini@university.ac.za',
  knowledgeScore: 72,
  topicsExploredCount: 4,
  mythStreak: 6,
  bestStreak: 12,
  researchQuestionsAnswered: 3,
  articlesReadCount: 8,
  recentlyExploredCategories: ['Menstruation', 'Contraception', 'Puberty', 'Reproductive Health']
};

export const mockDailyFact: DailyFact = {
  id: 'fact-1',
  title: 'Hormonal Fluctuations',
  fact: 'The menstrual cycle is controlled by changing levels of hormones including estrogen and progesterone, which regulate ovulation and the lining of the uterus.',
  source: 'World Health Organization (WHO) Reproductive Health Guidelines, 2024',
  category: 'Menstruation',
  relatedArticleId: 'art-1'
};

export const mockArticles: Article[] = [
  {
    id: 'art-1',
    title: 'Understanding Your Menstrual Cycle: Phases, Hormones & Health Markers',
    category: 'Menstruation',
    summary: 'A comprehensive guide to the follicular, ovulatory, and luteal phases of menstruation and why menstrual health is a vital sign.',
    overview: 'The menstrual cycle is far more than just "getting a period." It is a complex monthly physiological process orchestrated by the endocrine system, serving as an essential biological marker of overall hormonal health.',
    content: `
      ### The Four Main Phases of the Menstrual Cycle
      
      The average menstrual cycle spans 21 to 35 days and consists of four main phases:

      1. **Menstrual Phase (Days 1–5):** Begins on the first day of bright red menstrual bleeding. Estrogen and progesterone levels drop, triggering the shedding of the endometrial lining.
      2. **Follicular Phase (Days 1–13):** The pituitary gland releases Follicle Stimulating Hormone (FSH), stimulating ovarian follicles to mature. Estrogen rises, building a thick new uterine lining.
      3. **Ovulatory Phase (Day 14 approx.):** A sudden surge in Luteinizing Hormone (LH) causes the mature ovarian follicle to release an egg (ovum) into the fallopian tube.
      4. **Luteal Phase (Days 15–28):** The ruptured follicle transforms into the corpus luteum, producing progesterone to prepare the uterus for potential implantation. If fertilization does not occur, hormone levels fall, leading back to Day 1.

      ### Menstruation as a Vital Sign
      
      Medical research increasingly recognizes the menstrual cycle as a "fifth vital sign." Changes in cycle length, heavy bleeding (menorrhagia), severe pelvic pain (dysmenorrhea), or missed cycles (amenorrhea) can provide early indicators of conditions like Polycystic Ovary Syndrome (PCOS), thyroid dysfunction, or endometriosis.
    `,
    keyTakeaways: [
      'The menstrual cycle averages 21–35 days and is regulated by FSH, LH, Estrogen, and Progesterone.',
      'Ovulation typically occurs around the middle of the cycle, followed by the progesterone-rich luteal phase.',
      'Tracking cycle length and symptoms helps identify hormonal imbalances early.'
    ],
    readingTimeMinutes: 7,
    author: 'EVE Research Team',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'August 2, 2026',
    sources: [
      { title: 'ACOG Committee Opinion No. 651: Menstruation in Girls and Adolescents as a Vital Sign', publication: 'Obstetrics & Gynecology, 2015 (Reaffirmed 2023)' },
      { title: 'Physiology of the Menstrual Cycle', publication: 'Endotext, National Institutes of Health (NIH), 2024' }
    ],
    featured: true
  },
  {
    id: 'art-2',
    title: 'Navigating Contraceptive Methods: Mechanism, Efficacy & Myths',
    category: 'Contraception',
    summary: 'Comparing hormonal, non-hormonal, barrier, and long-acting reversible contraception (LARC) to empower informed bodily choices.',
    overview: 'Choosing a contraceptive method is a personal decision that balances reproductive autonomy, lifestyle, efficacy, and individual health profiles.',
    content: `
      ### Categories of Modern Contraception
      
      - **Long-Acting Reversible Contraception (LARC):** Intrauterine Devices (IUDs - Copper and Hormonal) and Subdermal Implants. Over 99% effective with typical use because they do not rely on daily user adherence.
      - **Hormonal Methods:** Combined oral contraceptive pills, progestin-only pills, contraceptive patches, and vaginal rings. They work primarily by inhibiting ovulation and thickening cervical mucus.
      - **Barrier Methods:** Male/female condoms and diaphragms. Condoms are the *only* contraceptive method that provides dual protection against both pregnancy and Sexually Transmitted Infections (STIs).
      - **Emergency Contraception:** Levonorgestrel pills or Copper IUDs inserted within 120 hours of unprotected sex. They prevent or delay ovulation and do NOT interrupt an established pregnancy.

      ### Busting Common Misconceptions
      
      Research confirms that modern hormonal contraception does not cause permanent infertility. Fertility typically returns promptly after stopping barrier methods or oral pills, though LARC removal returns fertility immediately to baseline.
    `,
    keyTakeaways: [
      'LARCs (IUDs and implants) provide over 99% contraceptive efficacy without requiring daily action.',
      'Condoms are essential for STI prevention regardless of hormonal birth control usage.',
      'Emergency contraception prevents ovulation and is not an abortifacient.'
    ],
    readingTimeMinutes: 6,
    author: 'EVE Student Research Collective',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'July 28, 2026',
    sources: [
      { title: 'Family Planning: A Global Handbook for Providers', publication: 'WHO & Johns Hopkins Bloomberg School of Public Health, 2022' }
    ],
    featured: true
  },
  {
    id: 'art-3',
    title: 'Puberty & Body Changes: Endocrine Signals & Emotional Well-Being',
    category: 'Puberty',
    summary: 'Understanding the biological triggering of gonadotropin-releasing hormone (GnRH) and the physiological stages of puberty.',
    overview: 'Puberty is the neuroendocrine process through which a child’s body matures into a sexually mature adult capable of reproduction.',
    content: `
      ### The Neuroendocrine Trigger
      
      Puberty begins when the hypothalamus starts secreting pulsed pulses of Gonadotropin-Releasing Hormone (GnRH). This signals the pituitary gland to produce LH and FSH, which in turn stimulate the ovaries to produce estrogen or the testes to produce testosterone.

      ### Secondary Sexual Characteristics & Tanner Stages
      
      Development follows predictable milestones known as Tanner Stages:
      1. **Thelarche:** Breast bud development (typically between ages 8 and 13).
      2. **Adrenarche / Pubarche:** Development of pubic and axillary hair driven by adrenal androgen production.
      3. **Growth Spurt:** Peak height velocity usually precedes menarche.
      4. **Menarche:** First menstrual period, occurring on average 2–3 years after initial breast development.
    `,
    keyTakeaways: [
      'Puberty is initiated by GnRH pulses from the hypothalamus.',
      'Menarche typically occurs 2 to 3 years after the onset of breast bud maturation.',
      'Variations in puberty timing (ages 8–14) are normal and influenced by genetics, nutrition, and environment.'
    ],
    readingTimeMinutes: 5,
    author: 'EVE Research Team',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'June 15, 2026',
    sources: [
      { title: 'Endocrinology of Puberty', publication: 'Pediatric Clinics of North America, 2023' }
    ]
  },
  {
    id: 'art-4',
    title: 'Postpartum Physiology: Recovery, Fourth Trimester & Mental Health',
    category: 'Childbirth & Postpartum',
    summary: 'An evidence-based overview of uterine involution, lochia, hormonal shifts, and identifying perinatal mood disorders.',
    overview: 'The postpartum period, often referred to as the "fourth trimester," encompasses the 12 weeks following childbirth when maternal physiological systems return to non-pregnant states.',
    content: `
      ### Physiological Recovery
      
      - **Uterine Involution:** The uterus contracts back to pre-pregnancy size over 6 weeks, assisted by oxytocin released during breastfeeding.
      - **Lochia:** Postpartum vaginal discharge progressing from Lochia Rubra (red) to Serosa (pinkish) and Alba (yellowish-white).
      - **Lactogenesis:** Prolactin drives milk production while oxytocin initiates the let-down reflex.

      ### Distinguishing Baby Blues from Postpartum Depression (PPD)
      
      - **Baby Blues:** Affects up to 80% of new parents, characterized by mild mood swings resolving within 10–14 days.
      - **Postpartum Depression (PPD):** Affects 10–15% of birth givers, persisting beyond 2 weeks with severe anxiety, sadness, and fatigue. Clinical intervention and mental health support are crucial.
    `,
    keyTakeaways: [
      'Uterine involution takes approximately 6 weeks post-delivery.',
      'Lochia is normal healing discharge that changes color across postpartum weeks.',
      'PPD is a medical condition distinct from temporary baby blues and responds well to professional support.'
    ],
    readingTimeMinutes: 8,
    author: 'EVE Perinatal Health Working Group',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'May 20, 2026',
    sources: [
      { title: 'Postpartum Care Basics', publication: 'ACOG Clinical Practice Guideline No. 5, 2024' }
    ]
  },
  {
    id: 'art-5',
    title: 'The Menopause Transition: Perimenopause, Symptoms & Hormone Therapy',
    category: 'Menopause',
    summary: 'Decoding vasomotor symptoms, estrogen decline, bone density preservation, and modern Menopausal Hormone Therapy (MHT).',
    overview: 'Menopause is clinically defined as 12 consecutive months without a menstrual period. The perimenopausal transition can begin 4 to 8 years prior.',
    content: `
      ### Perimenopause Physiology
      
      As ovarian follicle count diminishes, estrogen levels fluctuate unpredictably rather than simply declining uniformly. This leads to irregular cycle lengths, vasomotor symptoms (hot flashes, night sweats), sleep disruption, and brain fog.

      ### Health Considerations & Therapies
      
      - **Bone Health:** Estrogen decline accelerates bone resorption. Adequate calcium, Vitamin D, and weight-bearing exercise are essential.
      - **Menopausal Hormone Therapy (MHT):** Modern MHT uses body-identical transdermal estrogen and natural progesterone, proving highly effective for symptom relief when initiated under age 60 or within 10 years of menopause onset.
    `,
    keyTakeaways: [
      'Menopause is 12 consecutive months of amenorrhea.',
      'Perimenopause involves fluctuating estrogen levels causing hot flashes and cycle irregularity.',
      'Modern MHT is safe and effective for many individuals when customized to personal health history.'
    ],
    readingTimeMinutes: 7,
    author: 'EVE Research Team',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'April 10, 2026',
    sources: [
      { title: 'The 2023 Nonhormone Therapy Position Statement', publication: 'The Menopause Society (NAMS), 2023' }
    ]
  },
  {
    id: 'art-6',
    title: 'Inclusive Menstrual & Gender-Affirming Reproductive Care',
    category: 'Reproductive Health',
    summary: 'Addressing menstruation and reproductive health in transgender, non-binary, and intersex individuals.',
    overview: 'Menstruation and reproductive anatomy are biological realities that affect people of diverse gender identities, including transgender men, non-binary, intersex, and genderfluid individuals.',
    content: `
      ### Gender Identity & Bodily Autonomy
      
      Not all women menstruate, and not all people who menstruate are women. Inclusive language in reproductive health ensures that every individual receives respectful, dignified, and clinically accurate care.

      ### Testosterone Therapy & Menstruation
      
      For transgender men undergoing gender-affirming hormone therapy (GAHT) with testosterone, menstruation typically ceases (amenorrhea) within 3 to 6 months. However, testosterone alone is NOT a reliable contraceptive, and pregnancy can still occur if ovarian function persists.
    `,
    keyTakeaways: [
      'Reproductive health care must be accessible and inclusive of all gender identities.',
      'Exogenous testosterone suppresses menstruation but is not guaranteed contraception.',
      'Targeted inclusive resources foster psychological safety and prevent healthcare avoidance.'
    ],
    readingTimeMinutes: 6,
    author: 'EVE Unbound Research Unit',
    verificationStatus: 'PUBLISHED',
    publishedDate: 'July 1, 2026',
    sources: [
      { title: 'WPATH Standards of Care Version 8', publication: 'World Professional Association for Transgender Health, 2022' }
    ]
  }
];

export const mockMyths: MythItem[] = [
  {
    id: 'myth-1',
    statement: 'Exercising during your period is unsafe and damages reproductive organs.',
    isTrue: false,
    explanation: 'Physical activity is generally safe during menstruation and may help relieve symptoms such as painful menstrual cramps and mood shifts through endorphin release.',
    why: 'Gentle to moderate exercise increases blood circulation and stimulates the release of endorphins—the body’s natural painkillers—which reduce pelvic congestion and prostaglandin-induced cramping.',
    source: 'American College of Obstetricians and Gynecologists (ACOG) Exercise Guidelines, 2024',
    category: 'Menstruation'
  },
  {
    id: 'myth-2',
    statement: 'You cannot get pregnant during your menstrual period.',
    isTrue: false,
    explanation: 'While pregnancy risk during menstruation is low, sperm can survive inside the female reproductive tract for up to 5 days, making conception possible if ovulation happens early.',
    why: 'In individuals with shorter or irregular cycles, ovulation can occur shortly after bleeding stops. Surviving sperm from intercourse during period days can fertilize the egg.',
    source: 'World Health Organization (WHO) Family Planning Guidance',
    category: 'Menstruation'
  },
  {
    id: 'myth-3',
    statement: 'Hormonal birth control pills cause permanent infertility after stopping.',
    isTrue: false,
    explanation: 'Hormonal contraceptives suppress ovulation temporarily while taken; once discontinued, regular menstrual cycles and baseline fertility resume.',
    why: 'Multiple large cohort studies demonstrate that post-contraceptive conception rates match age-adjusted baseline fertility rates within 3 to 12 months of stopping pills or LARCs.',
    source: 'Human Reproduction & BMJ Reproductive Health Studies',
    category: 'Contraception'
  },
  {
    id: 'myth-4',
    statement: 'Irregular periods during perimenopause are always a sign of disease.',
    isTrue: false,
    explanation: 'Cycle irregularity is a natural hallmark of perimenopause as ovarian estrogen and progesterone production naturally fluctuates.',
    why: 'Anovulatory cycles (cycles without ovulation) become common in the 40s due to declining follicle pools, causing longer, shorter, or lighter/heavier periods before permanent cessation.',
    source: 'The Menopause Society (NAMS) Clinical Manual',
    category: 'Menopause'
  },
  {
    id: 'myth-5',
    statement: 'Emergency contraception (the morning-after pill) causes an abortion.',
    isTrue: false,
    explanation: 'Emergency contraceptive pills work by preventing or delaying ovulation. They do not disrupt or terminate an established pregnancy.',
    why: 'Levonorgestrel and Ulipristal acetate block the LH surge needed for follicle rupture. International medical consensus confirms emergency contraception is non-abortifacient.',
    source: 'International Federation of Gynecology and Obstetrics (FIGO)',
    category: 'Contraception'
  },
  {
    id: 'myth-6',
    statement: 'Severe, debilitating menstrual pain that keeps you home is just a "normal" part of being a woman.',
    isTrue: false,
    explanation: 'Severe pain (dysmenorrhea) that disrupts daily activities is not normal and should be evaluated for underlying conditions like endometriosis or adenomyosis.',
    why: 'While mild uterine cramping is common, pain that resists over-the-counter pain relievers or causes severe nausea/fainting warrants clinical investigation.',
    source: 'Endometriosis UK & Royal College of Obstetricians and Gynaecologists',
    category: 'Reproductive Health'
  }
];

export const mockQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which hormone triggers the release of an egg from the ovarian follicle during ovulation?',
    category: 'Menstruation',
    options: ['Luteinizing Hormone (LH)', 'Progesterone', 'Prolactin', 'Oxytocin'],
    correctIndex: 0,
    explanation: 'A sharp surge in Luteinizing Hormone (LH) from the pituitary gland induces follicle rupture and ovulation around Day 14 of a standard cycle.'
  },
  {
    id: 'q2',
    question: 'How long can healthy sperm remain viable inside the female reproductive tract?',
    category: 'Contraception',
    options: ['24 hours max', 'Up to 5 days', '12 hours', '10 days'],
    correctIndex: 1,
    explanation: 'Under fertile cervical mucus conditions, sperm can remain viable for up to 5 days awaiting ovulation.'
  },
  {
    id: 'q3',
    question: 'Which contraceptive method protects against both unplanned pregnancy AND Sexually Transmitted Infections (STIs)?',
    category: 'Contraception',
    options: ['Hormonal IUD', 'Birth Control Pill', 'External/Internal Condoms', 'Contraceptive Implant'],
    correctIndex: 2,
    explanation: 'Condoms are barrier contraceptives that physically block bodily fluids, providing dual protection against pregnancy and STIs.'
  },
  {
    id: 'q4',
    question: 'What is the primary biological cause of hot flashes during perimenopause?',
    category: 'Menopause',
    options: ['Fluctuating and declining estrogen levels affecting the brain thermoregulatory center', 'Excess progestin accumulation', 'High blood sugar levels', 'Increased thyroid hormone secretion'],
    correctIndex: 0,
    explanation: 'Fluctuating estrogen levels disrupt the hypothalamus (the body’s thermostat), causing exaggerated heat-dissipation responses.'
  },
  {
    id: 'q5',
    question: 'What is "lochia" during the postpartum period?',
    category: 'Childbirth & Postpartum',
    options: ['A mood disorder', 'Normal postpartum vaginal discharge as the uterine lining heals', 'A type of breast swelling', 'A post-birth surgical suture'],
    correctIndex: 1,
    explanation: 'Lochia is normal vaginal discharge consisting of blood, mucus, and uterine tissue following childbirth.'
  },
  {
    id: 'q6',
    question: 'What medical term describes severe, painful menstrual cramping?',
    category: 'Reproductive Health',
    options: ['Amenorrhea', 'Dysmenorrhea', 'Menarche', 'Luteinization'],
    correctIndex: 1,
    explanation: 'Dysmenorrhea refers to painful cramps caused by excessive prostaglandin activity in uterine smooth muscle.'
  },
  {
    id: 'q7',
    question: 'On average, how many years after initial breast bud development does menarche (first period) occur?',
    category: 'Puberty',
    options: ['1 month', '2 to 3 years', '5 to 7 years', '10 years'],
    correctIndex: 1,
    explanation: 'Menarche typically occurs approximately 2 to 3 years following thelarche (breast bud onset).'
  },
  {
    id: 'q8',
    question: 'Which statement accurately describes emergency contraceptive pills?',
    category: 'Contraception',
    options: [
      'They cause an abortion if pregnancy is already established',
      'They delay or inhibit ovulation before release of the egg',
      'They protect against STIs for 30 days',
      'They must be taken within 1 hour of intercourse'
    ],
    correctIndex: 1,
    explanation: 'Emergency contraceptive pills delay or inhibit ovulation so no egg is present for sperm fertilization.'
  }
];

export const mockCommunityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    channelId: 'menstruation',
    authorName: 'Anonymous Willow',
    timestamp: '2 hours ago',
    title: 'First-day cramps vs workout plans',
    content: 'Does anyone else find their cramps noticeably stronger on the first day? I used to skip gym entirely, but reading EVE’s article on light movement helped me try low-impact yoga today and it actually reduced the tension!',
    likes: 14,
    repliesCount: 3,
    replies: [
      {
        id: 'rep-1',
        authorName: 'Anonymous Clover',
        timestamp: '1 hour ago',
        content: 'Yes! Gentle pelvic stretches and warm tea on day 1 work wonders for me.',
        likes: 5
      },
      {
        id: 'rep-2',
        authorName: 'Anonymous Fern',
        timestamp: '45 mins ago',
        content: 'Heat pads combined with slow walking helped me so much during my last exam week.',
        likes: 3
      }
    ]
  },
  {
    id: 'post-2',
    channelId: 'menstruation',
    authorName: 'EVE Research Unit',
    timestamp: '1 day ago',
    content: 'EVE Research Question: Before joining EVE, where did you usually get most of your information about menstruation?',
    likes: 28,
    repliesCount: 12,
    isResearchQuestion: true,
    researchQuestionData: {
      questionId: 'rq-1',
      questionText: 'Before joining EVE, where did you usually get most of your information about menstruation?',
      options: ['School curriculum', 'Family / Relatives', 'Friends & Peers', 'Social Media', 'Healthcare provider', 'Other']
    }
  },
  {
    id: 'post-3',
    channelId: 'contraception',
    authorName: 'Anonymous Sage',
    timestamp: '4 hours ago',
    content: 'Switched to a copper IUD 3 months ago after trying 2 pill brands. The first month had heavier spotting, but now it feels so freeing not worrying about daily alarms.',
    likes: 19,
    repliesCount: 4
  },
  {
    id: 'post-4',
    channelId: 'unbound',
    authorName: 'Anonymous Rowan',
    timestamp: '3 hours ago',
    content: 'Grateful for this Unbound space. As a non-binary person who menstruates, walking into general stores for period products often feels uncomfortable. EVE having a dedicated, gender-inclusive space means so much.',
    likes: 31,
    repliesCount: 6,
    replies: [
      {
        id: 'rep-3',
        authorName: 'Anonymous Birch',
        timestamp: '2 hours ago',
        content: '100% agreed! Safe, non-gendered language around body cycles makes education far more accessible.',
        likes: 9
      }
    ]
  },
  {
    id: 'post-5',
    channelId: 'puberty',
    authorName: 'Anonymous Maple',
    timestamp: '5 hours ago',
    content: 'My younger sibling asked me about body changes today. So glad EVE has clear Tanner Stage guides so I could explain puberty neutrally and without shame!',
    likes: 11,
    repliesCount: 2
  },
  {
    id: 'post-6',
    channelId: 'menopause',
    authorName: 'Anonymous Cedar',
    timestamp: 'Yesterday',
    content: 'Navigating night sweats in my late 40s was so confusing until I read about perimenopause estrogen spikes. Knowledge really does calm the anxiety.',
    likes: 22,
    repliesCount: 5
  }
];

export const mockResearchQuestionnaire: ResearchQuestion[] = [
  {
    id: 'rq-1',
    title: 'Primary Information Sources',
    category: 'Menstruation',
    type: 'multiple_choice',
    questionText: 'Before joining EVE, where did you usually get most of your information about reproductive health?',
    options: ['School curriculum', 'Family / Relatives', 'Friends & Peers', 'Social Media', 'Healthcare provider', 'Internet search / Blogs']
  },
  {
    id: 'rq-2',
    title: 'Perceived Knowledge Level',
    category: 'Contraception',
    type: 'scale',
    questionText: 'On a scale of 1 to 5, how confident do you feel in explaining how emergency contraception works?',
    scaleMin: 1,
    scaleMax: 5,
    scaleMinLabel: 'Not confident at all',
    scaleMaxLabel: 'Extremely confident'
  },
  {
    id: 'rq-3',
    title: 'Prevalent Misconceptions',
    category: 'Menstruation',
    type: 'boolean',
    questionText: 'Did you previously believe that exercising during menstruation causes physical organ harm?',
    options: ['Yes, I believed this myth', 'No, I knew it was safe']
  },
  {
    id: 'rq-4',
    title: 'Educational Need Priorities',
    category: 'Reproductive Health',
    type: 'multiple_choice',
    questionText: 'Which reproductive life stage topic do you feel is LEAST covered in standard school or community education?',
    options: ['Puberty & Body Changes', 'Menstrual Cycle Physiology', 'Contraceptive Efficacy', 'Postpartum & Fourth Trimester', 'Perimenopause & Menopause', 'Gender-Inclusive Reproductive Health']
  },
  {
    id: 'rq-5',
    title: 'Healthcare Experience Reflection',
    category: 'Reproductive Health',
    type: 'text',
    questionText: '(Optional) What is one barrier you have faced when seeking reproductive health information or care in your community?'
  }
];

export const mockOrgInsightData: OrgInsightData = {
  totalParticipants: 1248,
  avgKnowledgeScore: 64,
  mostRequestedTopic: 'Contraception & LARCs',
  topKnowledgeGap: 'Menstrual Cycle Physiology & Hormones',
  knowledgeImprovementPct: 27,
  knowledgeGapsByTopic: [
    { topic: 'Menstrual Physiology', gapScore: 42, sampleSize: 1248 },
    { topic: 'Contraceptive Mechanics', gapScore: 38, sampleSize: 1190 },
    { topic: 'Perimenopause Markers', gapScore: 56, sampleSize: 840 },
    { topic: 'Postpartum Involution', gapScore: 49, sampleSize: 910 },
    { topic: 'Puberty Neuroendocrinology', gapScore: 28, sampleSize: 1050 },
    { topic: 'Gender-Inclusive Health', gapScore: 51, sampleSize: 780 }
  ],
  commonMisconceptions: [
    { misconception: 'Exercise is unsafe during menstruation', incorrectPct: 62, category: 'Menstruation' },
    { misconception: 'Emergency contraception causes abortion', incorrectPct: 58, category: 'Contraception' },
    { misconception: 'Pills cause permanent infertility', incorrectPct: 49, category: 'Contraception' },
    { misconception: 'Perimenopause symptoms mean disease', incorrectPct: 41, category: 'Menopause' }
  ],
  mostRequestedTopics: [
    { topic: 'Contraception & LARCs', interestPct: 34 },
    { topic: 'Polycystic Ovary Syndrome (PCOS) & Endometriosis', interestPct: 28 },
    { topic: 'Postpartum Mental Health', interestPct: 18 },
    { topic: 'Perimenopause HRT', interestPct: 12 },
    { topic: 'Puberty & Body Positivity', interestPct: 8 }
  ],
  informationSources: [
    { source: 'Social Media / TikTok / IG', percentage: 41 },
    { source: 'Friends & Peers', percentage: 26 },
    { source: 'School Curriculum', percentage: 14 },
    { source: 'Family / Parents', percentage: 12 },
    { source: 'Healthcare Provider', percentage: 7 }
  ],
  prePostImprovement: {
    preScore: 52,
    postScore: 79,
    improvementPct: 27
  },
  lowSampleCategory: {
    topic: 'Adolescent Endometriosis Markers in Rural Districts',
    sampleSize: 8,
    threshold: 15
  }
};

export const mockAdminStats: AdminStats = {
  researchQuestionsCount: 60,
  eligibleResponsesCount: 1248,
  articlesUnderReviewCount: 7,
  publishedArticlesCount: 34,
  flaggedPostsCount: 5
};

export const mockAdminArticleQueue = [
  { id: 'art-q1', title: 'Endometriosis Diagnostics & Laparoscopy', researcher: 'EVE Student Unit B', status: 'UNDER_REVIEW', date: 'Aug 5, 2026' },
  { id: 'art-q2', title: 'Anemia & Iron Requirements in Menstruation', researcher: 'EVE Volunteer K. Naidoo', status: 'DRAFT', date: 'Aug 4, 2026' },
  { id: 'art-q3', title: 'Non-Hormonal Contraceptive Innovations', researcher: 'EVE Research Team', status: 'VERIFIED', date: 'Aug 3, 2026' },
  { id: 'art-q4', title: 'Perinatal Anxiety Screening Tools', researcher: 'EVE Volunteer M. Siphokazi', status: 'PUBLISHED', date: 'Jul 30, 2026' }
];

export const mockFlaggedPosts = [
  { id: 'flag-1', postContent: 'Take this unverified herbal mixture to immediately stop period pain forever...', author: 'User_883', reason: 'Misinformation', timestamp: '3 hours ago' },
  { id: 'flag-2', postContent: 'Insulting response regarding contraceptive choices...', author: 'User_412', reason: 'Profanity/abuse', timestamp: '1 day ago' }
];
