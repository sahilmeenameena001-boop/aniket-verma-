// Single source of truth for all site copy.
// Facts about the advocate come from inex-ankit-verma-v1.json (verified/inferred blocks only).
// Explanatory legal content is general information, not claims about specific cases.

const LINKEDIN = 'https://www.linkedin.com/in/ankit-verma-719a4ba5';

export const site = {
  name: 'Ankit Verma',
  firm: 'Ankit Verma & Associates',
  short: 'Ankit Verma & Associates',
  role: 'Advocate',
  city: 'New Delhi',
  // Fill these in once confirmed by the client. Empty values are hidden on the site.
  phone: '',
  email: '',
  address: 'Chamber No. 3, Patiala House Court, New Delhi',
  formEndpoint: '', // e.g. a Formspree / Web3Forms URL
  linkedin: LINKEDIN,
  instagram: 'https://www.instagram.com/ankitvermaandassociates/',
  instagramHandle: 'ankitvermaandassociates',
  values: ['Clarity', 'Innovation', 'Responsiveness', 'Integrity'],
  forums: ['Supreme Court of India', 'Delhi High Court', 'Saket District Courts', 'Chief Metropolitan Magistrate Courts', 'District & Sessions Courts', 'Appellate Tribunals'],
  education: {
    degree: 'B.A. LL.B.',
    school: 'Chaudhary Charan Singh University',
    focus: 'Criminal Justice & Law Enforcement Administration',
    year: '2014',
  },
  experience: [
    {
      role: 'Advocate',
      org: 'North Delhi Municipal Corporation',
      text: 'Represented the North Delhi Municipal Corporation across criminal and civil petitions, company and insolvency matters and writ petitions before courts and tribunals.',
    },
    {
      role: 'Legal Intern',
      org: 'The Advocassie',
      text: 'Assisted on criminal, civil, company, insolvency and writ matters, preparing pleadings and supporting representation at each stage of a proceeding.',
    },
  ],
};

export const practices = [
  {
    slug: 'criminal-litigation',
    n: '01',
    title: 'Criminal Litigation',
    tag: 'Bail. Complaints. Quashing.',
    image: 'gavel-spotlight',
    short: 'Bail applications, criminal complaints and miscellaneous criminal proceedings before the Delhi High Court and Magistrate courts.',
    intro: [
      'Criminal proceedings move fast and the early steps carry the most weight. Ankit Verma appears in bail applications, criminal complaint cases and miscellaneous criminal proceedings before the Delhi High Court and the Chief Metropolitan Magistrate courts.',
      'The work is anchored in the new criminal codes, the Bharatiya Nyaya Sanhita, 2023, the Bharatiya Nagarik Suraksha Sanhita, 2023 and the Bharatiya Sakshya Adhiniyam, 2023, read alongside the older codes that still govern matters begun before they came into force.',
    ],
    covers: ['Regular & anticipatory bail', 'Criminal complaint cases', 'Quashing petitions before the High Court', 'Miscellaneous criminal applications', 'Trial representation & cross-examination', 'Criminal revisions & appeals'],
    statutes: ['Bharatiya Nyaya Sanhita, 2023', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'Bharatiya Sakshya Adhiniyam, 2023', 'Code of Criminal Procedure, 1973 (pending matters)'],
    steps: [
      ['Brief & risk review', 'Reading the FIR, complaint or summons with you and identifying immediate exposure, including arrest risk and deadlines.'],
      ['Urgent relief', 'Preparing and arguing bail or protection applications where liberty is at stake.'],
      ['Strategy on the record', 'Testing the prosecution case against the documents and deciding whether a quashing petition, discharge or trial defence fits best.'],
      ['Hearings & trial', 'Appearing through notice, status reports, arguments, evidence and cross-examination.'],
      ['Orders & remedies', 'Explaining the order in plain language and advising on revision or appeal where warranted.'],
    ],
    bring: ['Copy of the FIR, complaint or summons', 'Any notice received from the police', 'Your own written timeline of events', 'Documents, messages or records you rely on', 'Details of any earlier proceedings'],
    faqs: [
      ['What is the difference between regular and anticipatory bail?', 'Regular bail is sought after arrest. Anticipatory bail is sought by a person who apprehends arrest, so that they are released on bail if arrested. Which one applies depends on where the matter stands.'],
      ['Can a criminal case be quashed?', 'The High Court has inherent power to quash proceedings in limited situations, for instance where the allegations, even if accepted, disclose no offence, or where the dispute has been genuinely settled in a compoundable or largely private matter. Each case turns on its own record.'],
      ['Do the new criminal laws apply to my case?', 'The new codes took effect on 1 July 2024. Proceedings and investigations that began earlier can continue under the older codes in many respects. Which law governs is a question to check at the start.'],
    ],
  },
  {
    slug: 'cheque-bounce-ni-act',
    n: '02',
    title: 'Cheque Bounce & NI Act',
    tag: 'Section 138. Notices. Complaints.',
    image: 'chamber-desk',
    short: 'Complaints and defence under Section 138 of the Negotiable Instruments Act, including matters before the Chief Metropolitan Magistrate, South, Saket Court.',
    intro: [
      'A dishonoured cheque can become a criminal case within weeks, and the timelines under the Negotiable Instruments Act, 1881 are unforgiving on both sides. Ankit Verma appears in cheque bounce complaint cases, including proceedings before the Chief Metropolitan Magistrate, South, at Saket Court.',
      'Whether you hold the cheque or issued it, the outcome often depends on what was done in the first thirty days: the demand notice, the reply and the record of the underlying transaction.',
    ],
    covers: ['Statutory demand notices', 'Complaints under Section 138', 'Defence of drawers & directors', 'Interim compensation (Section 143A)', 'Settlement & compounding', 'Appeals & quashing petitions'],
    statutes: ['Negotiable Instruments Act, 1881 (Sections 138–148)', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'Code of Criminal Procedure, 1973 (pending matters)'],
    steps: [
      ['Check the timeline', 'Mapping the date of the cheque, its presentation, the bank memo, the notice and the reply against the statutory limits.'],
      ['Demand notice or reply', 'Drafting a precise demand notice, or a considered reply that preserves your defence.'],
      ['Complaint & summons', 'Filing the complaint before the competent court and taking it to summons, or appearing on summons for the accused.'],
      ['Evidence & settlement', 'Leading evidence on the debt and the presumption, while keeping settlement and compounding open where it serves you.'],
      ['Judgment & appeal', 'Advising on compensation, sentence, the Section 148 deposit and appellate options.'],
    ],
    bring: ['The cheque (or a copy) and the bank return memo', 'Loan, invoice or agreement behind the cheque', 'Demand notice and postal or courier proof', 'Any reply received or sent', 'Bank statements for the period'],
    faqs: [
      ['How long do I have to send a demand notice?', 'The notice must be sent within thirty days of receiving information from the bank that the cheque was returned unpaid. The drawer then has fifteen days to pay after receiving it.'],
      ['Is a cheque given as "security" exempt?', 'Not automatically. If a debt has become due when the cheque is presented and it is dishonoured, the Supreme Court has held that Section 138 can apply.'],
      ['Can the case be settled?', 'Yes. Offences under Section 138 are compoundable, and settlement is possible at any stage, subject to the court\'s approval and any costs it imposes.'],
    ],
  },
  {
    slug: 'civil-litigation',
    n: '03',
    title: 'Civil Litigation',
    tag: 'First Appeals. Contract Disputes.',
    image: 'law-library',
    short: 'Civil and miscellaneous litigation, including first appeals before District and Sessions Judges and Senior Civil Judges.',
    intro: [
      'Civil disputes are won on pleadings, limitation and evidence long before final arguments. Ankit Verma handles civil and miscellaneous litigation, including first appeals before District and Sessions Judges and Senior Civil Judges, and miscellaneous civil petitions before the High Court.',
      'Matters regularly involve the Code of Civil Procedure, 1908, the Limitation Act, 1963 and the Indian Contract Act, 1872, the backbone of most civil and commercial disputes.',
    ],
    covers: ['Civil suits & written statements', 'First appeals', 'Civil revisions', 'Miscellaneous petitions in the High Court', 'Injunctions & interim relief', 'Limitation & maintainability issues'],
    statutes: ['Code of Civil Procedure, 1908', 'Limitation Act, 1963', 'Indian Contract Act, 1872', 'Specific Relief Act, 1963'],
    steps: [
      ['Assessment', 'Reviewing documents, limitation and the correct court before anything is filed.'],
      ['Pleadings', 'Drafting a plaint, written statement or appeal memo that frames the dispute on your terms.'],
      ['Interim relief', 'Seeking or opposing injunctions and other urgent orders where needed.'],
      ['Evidence & arguments', 'Managing evidence, witnesses and final arguments.'],
      ['Decree & next steps', 'Execution of a favourable decree, or appeal and revision where the law allows.'],
    ],
    bring: ['Agreements, correspondence and invoices', 'Any legal notice sent or received', 'Copies of earlier pleadings and orders', 'A short timeline of the dispute', 'Title or ownership documents (property matters)'],
    faqs: [
      ['How long do I have to file a civil suit?', 'It depends on the kind of claim. The Limitation Act, 1963 sets different periods, commonly three years for many contract and money claims. Checking limitation early is essential.'],
      ['What is a first appeal?', 'A first appeal lies against a decree of a trial court and allows the appellate court to re-examine both facts and law.'],
      ['Can I get an interim injunction quickly?', 'Courts can grant urgent interim relief where there is a prima facie case, a balance of convenience and a risk of irreparable harm. A well-prepared application matters.'],
    ],
  },
  {
    slug: 'commercial-recovery',
    n: '04',
    title: 'Commercial Recovery',
    tag: 'Civil Suits. Contract Enforcement.',
    image: 'scales-desk',
    short: 'Recovery suits and civil revisions enforcing contracts and company law rights before Senior Civil Judges and District courts.',
    intro: [
      'Unpaid invoices and broken contracts strain any business. Ankit Verma represents clients in civil suits and civil revisions before Senior Civil Judges and District and Sessions Judges, enforcing contractual rights and company law obligations.',
      'The work draws on the Indian Contract Act, 1872, the Specific Relief Act, 1963 and the Companies Act, 2013, with the aim of a recovery that is enforceable, not merely a decree on paper.',
    ],
    covers: ['Money recovery suits', 'Summary suits', 'Specific performance', 'Contract enforcement', 'Civil revisions', 'Execution of decrees'],
    statutes: ['Indian Contract Act, 1872', 'Specific Relief Act, 1963', 'Companies Act, 2013', 'Code of Civil Procedure, 1908'],
    steps: [
      ['Audit the claim', 'Establishing what is owed, the documents that prove it and whether it is within limitation.'],
      ['Notice & negotiation', 'A firm legal notice that often opens a commercial settlement.'],
      ['Suit & attachment', 'Filing the suit and, where justified, seeking attachment or security before judgment.'],
      ['Trial', 'Proving the debt through documents and witnesses.'],
      ['Execution', 'Turning the decree into payment through execution proceedings.'],
    ],
    bring: ['Contract, purchase orders and invoices', 'Ledger extracts and account statements', 'Email and message trail on the dues', 'Any acknowledgement of debt', 'Details of the debtor\'s assets, if known'],
    faqs: [
      ['Should I send a legal notice first?', 'In most recovery matters, yes. A notice records the claim, may stop limitation arguments later and often prompts settlement.'],
      ['Does an acknowledgement extend limitation?', 'A written, signed acknowledgement of liability made before limitation expires can start a fresh period under Section 18 of the Limitation Act, 1963.'],
      ['What if the debtor has no visible assets?', 'Execution tools include attachment of bank accounts and property and examination of the judgment debtor. Assessing recoverability early saves cost.'],
    ],
  },
  {
    slug: 'insolvency-company-law',
    n: '05',
    title: 'Insolvency & Company Law',
    tag: 'Insolvency Petitions. Company Matters.',
    image: 'constitution',
    short: 'Insolvency petitions before appellate tribunals and company and insolvency petitions under the IBC and the Companies Act.',
    intro: [
      'Insolvency law has changed how creditors and companies negotiate. Ankit Verma handles insolvency petitions before appellate tribunals and appears in company and insolvency petitions, working with the Insolvency and Bankruptcy Code, 2016, the Companies Act, 2013 and the Code of Civil Procedure, 1908.',
      'For creditors it can be leverage; for promoters and directors it calls for early, careful advice.',
    ],
    covers: ['Insolvency applications (IBC)', 'Appeals before appellate tribunals', 'Company petitions', 'Creditor representation', 'Director & promoter advisory', 'Settlement & withdrawal'],
    statutes: ['Insolvency and Bankruptcy Code, 2016', 'Companies Act, 2013', 'Code of Civil Procedure, 1908'],
    steps: [
      ['Threshold check', 'Confirming default, the amount and whether the IBC route is the right one.'],
      ['Demand & documents', 'Preparing the statutory demand and records of the debt and default.'],
      ['Application or defence', 'Filing the application, or showing a pre-existing dispute or other defence.'],
      ['Tribunal hearings', 'Appearing through admission, objections and interim applications.'],
      ['Appeal', 'Appeals before the appellate tribunal where the order is open to challenge.'],
    ],
    bring: ['Agreements and invoices', 'Records of default and correspondence', 'Company master data and financials', 'Any demand notice and reply', 'Earlier orders in related matters'],
    faqs: [
      ['What is the minimum default for an IBC application against a company?', 'The threshold for initiating corporate insolvency was raised to one crore rupees by government notification in March 2020.'],
      ['Can an operational creditor\'s application be resisted?', 'A genuine pre-existing dispute, raised before the demand notice, is a recognised ground to resist admission of an operational creditor\'s application.'],
      ['Can insolvency proceedings be withdrawn after admission?', 'Withdrawal after admission is possible under Section 12A of the Code, with the approval of ninety per cent of the committee of creditors where it has been constituted.'],
    ],
  },
  {
    slug: 'writ-constitutional',
    n: '06',
    title: 'Writ & Constitutional Matters',
    tag: 'Writ Petitions. Constitutional Issues.',
    image: 'gavel-hand',
    short: 'Writ petitions (civil) before the Delhi High Court on constitutional rights and challenges to administrative action.',
    intro: [
      'When a public authority acts unlawfully, unfairly or not at all, the writ jurisdiction of the High Court is often the most direct remedy. Ankit Verma appears in writ petitions (civil) before the Delhi High Court, engaging with constitutional law questions under the Constitution of India.',
      'Experience representing a municipal body gives a working understanding of how public authorities decide, record and defend their actions.',
    ],
    covers: ['Writ petitions under Article 226', 'Challenges to administrative orders', 'Service & municipal matters', 'Fundamental rights issues', 'Counter-affidavits for authorities', 'Letters Patent & intra-court appeals'],
    statutes: ['Constitution of India (Articles 14, 21, 226, 227)', 'Delhi High Court Rules', 'Relevant municipal & service rules'],
    steps: [
      ['Maintainability', 'Checking jurisdiction, alternative remedies and delay before filing.'],
      ['Drafting', 'A petition that states the facts, the illegality and the precise relief sought.'],
      ['Notice', 'Serving the respondents and securing interim protection where needed.'],
      ['Pleadings', 'Counter-affidavits and rejoinders that keep the record tight.'],
      ['Hearing & judgment', 'Final arguments, judgment and compliance or appeal.'],
    ],
    bring: ['The order or action being challenged', 'Representations made to the authority', 'Rules, circulars or notifications relied on', 'Correspondence with the department', 'Identity and service records (service matters)'],
    faqs: [
      ['When can I file a writ petition?', 'Generally where a public authority has violated a legal or fundamental right and there is no equally effective alternative remedy. Delay can be fatal, so act early.'],
      ['Can a writ be filed against a private company?', 'Only in limited cases, where the body performs a public function or duty. Most private disputes belong in civil courts.'],
      ['How long does a writ petition take?', 'Timelines vary widely. Interim protection can be sought at the first hearing where urgency is shown.'],
    ],
  },
];

export const pillars = [
  {
    n: '01',
    title: 'Criminal & Cheque Bounce Litigation',
    text: 'Bail, criminal complaints, quashing petitions and Section 138 matters, argued with urgency and precision.',
    items: ['Regular & anticipatory bail', 'Criminal complaint cases', 'Quashing petitions', 'Section 138 complaints', 'Defence of drawers & directors', 'Criminal revisions & appeals'],
    href: '/practice-areas/criminal-litigation/',
  },
  {
    n: '02',
    title: 'Civil, Commercial & Recovery',
    text: 'Suits, first appeals and recovery actions that turn contracts and dues into enforceable outcomes.',
    items: ['Civil suits & first appeals', 'Money recovery suits', 'Contract enforcement', 'Injunctions & interim relief', 'Civil revisions', 'Execution of decrees'],
    href: '/practice-areas/civil-litigation/',
  },
  {
    n: '03',
    title: 'Insolvency, Company & Writ',
    text: 'IBC petitions, company matters and writ petitions before the Delhi High Court and appellate tribunals.',
    items: ['IBC applications', 'Appellate tribunal appeals', 'Company petitions', 'Writs under Article 226', 'Administrative challenges', 'Municipal & service matters'],
    href: '/practice-areas/insolvency-company-law/',
  },
];

export const homeFaqs = [
  ['Which courts does Ankit Verma appear before?', 'The practice covers the Supreme Court of India, the Delhi High Court, the Saket District Courts, Chief Metropolitan Magistrate courts, District and Sessions courts and appellate tribunals in insolvency matters.'],
  ['I received a cheque bounce notice. What should I do first?', 'Do not ignore it. You have fifteen days from receipt to pay or respond. Keep the notice and envelope, gather the records of the transaction and seek advice on whether a defence exists.'],
  ['Can you help with anticipatory bail?', 'Yes. Anticipatory bail applications are part of the criminal practice. Bring any FIR, complaint or police notice so the risk can be assessed quickly.'],
  ['Do you handle recovery of business dues?', 'Yes. Recovery suits, legal notices and execution proceedings for unpaid invoices and contractual dues form a core part of the practice.'],
  ['Can a company be taken to insolvency for unpaid dues?', 'Where the default meets the statutory threshold and there is no pre-existing dispute, an application under the Insolvency and Bankruptcy Code may be available. It is not always the right tool, and that is worth discussing first.'],
  ['What is a writ petition and when is it used?', 'A writ petition asks the High Court to correct unlawful action, or inaction, by a public authority. It is used for administrative, service and fundamental rights issues.'],
  ['Is my first conversation confidential?', 'Yes. Communications made for the purpose of seeking legal advice are protected, and every enquiry is treated as strictly confidential.'],
  ['How do I book a consultation?', `Use the enquiry form on the contact page or reach out on <a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a>. Share a short description of the matter and any urgent dates.`],
];

// Blog posts live in BLOG/*.md (from the dashboard) and are read by scripts/blog.mjs.
// Per-post details the Markdown doesn't carry: tag chips (the third is shown on cards as "§ …"),
// cover image, related practice areas (slugs) and display order (first = featured).
export const blogMeta = {
  'presumption-of-debt-under-section-138-of-the-ni-act': {
    order: 1,
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 139', 'Presumption of Debt'],
    image: 'chamber-desk',
    areas: ['cheque-bounce-ni-act', 'criminal-litigation'],
  },
  'supreme-court-reinforces-presumptions-in-cheque-dishonour-cases': {
    order: 2,
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 139', 'Burden of Proof'],
    image: 'gavel-hand',
    areas: ['cheque-bounce-ni-act', 'criminal-litigation'],
  },
  'understanding-limitation-extensions-for-section-138-ni-act-notices': {
    order: 3,
    tags: ['Delhi High Court', 'Negotiable Instruments Act', 'Section 138', 'Limitation'],
    image: 'gavel-spotlight',
    areas: ['cheque-bounce-ni-act', 'criminal-litigation'],
  },
  'examining-borrowers-rights-against-aggressive-bank-recovery-tactics': {
    order: 4,
    tags: ['Andhra Pradesh High Court', 'Constitution of India', 'Article 226', 'RBI Guidelines'],
    image: 'law-library',
    areas: ['writ-constitutional', 'commercial-recovery', 'civil-litigation'],
  },
  'supreme-court-s-guide-on-ibc-supremacy-over-state-laws': {
    order: 5,
    tags: ['Supreme Court of India', 'Insolvency and Bankruptcy Code', 'Section 238', 'Non-Obstante Clause'],
    image: 'scales-desk',
    areas: ['insolvency-company-law', 'commercial-recovery'],
  },
  'the-constitutional-validity-of-the-ibc-insights-from-swiss-ribbons-case': {
    order: 6,
    tags: ['Supreme Court of India', 'Insolvency and Bankruptcy Code', 'Article 14', 'Constitutional Validity'],
    image: 'constitution',
    areas: ['insolvency-company-law', 'writ-constitutional'],
  },
};

export const processSteps = [
  ['01', 'Filing & Registration', 'The matter is assessed, drafted and filed, with limitation and the right court checked at the outset.'],
  ['02', 'Notice', 'The court issues notice to the State, complainant or respondents, and interim relief is sought where urgent.'],
  ['03', 'Pleadings', 'Replies, counter-affidavits and status reports build the record on which the case will turn.'],
  ['04', 'Arguments', 'The matter is argued on facts and law, supported by precedent and the documents on file.'],
  ['05', 'Orders & Beyond', 'The order is explained plainly, followed by compliance, execution or appeal where warranted.'],
];

// About page timeline ("Our professional journey"), client copy. Images: public/images/tl-*.webp
export const journey = [
  {
    label: 'Independent litigation',
    title: 'Foundations in litigation',
    org: '',
    image: 'tl-1',
    body: [
      "The foundations of Ankit Verma's professional practice lie in litigation before the Delhi High Court and Delhi's district judiciary. His experience encompasses proceedings concerning personal liberty, criminal liability, civil rights, familial obligations and the enforcement of financial liabilities.",
      'These different areas of practice have provided the foundation for an understanding of the law informed by the circumstances and interests of those whose rights fall for judicial determination.',
    ],
  },
  {
    label: '2022 · Government appointment',
    title: 'Central Government Pleader',
    org: 'Delhi High Court',
    image: 'tl-2',
    body: [
      "The appointment as Central Government Pleader before the Delhi High Court in 2022 marked an important development in Ankit Verma's professional journey.",
      'Government representation introduced a further dimension to his litigation practice, bringing the responsibilities of public institutions, the exercise of administrative authority and the interpretation of statutory obligations within its professional ambit.',
    ],
  },
  {
    label: 'March 2022 · Institutional representation',
    title: 'North Delhi Municipal Corporation',
    org: 'Advocate',
    image: 'tl-3',
    body: [
      "Ankit Verma's professional association with the erstwhile North Delhi Municipal Corporation extended his institutional experience into the sphere of municipal administration.",
      'Operating at the intersection of statutory authority, urban regulation and private rights, municipal law presents a distinct set of legal considerations. This engagement added a further institutional perspective to his experience of litigation and public law.',
    ],
  },
  {
    label: 'March 2024 · Government appointment',
    title: 'Senior Panel Counsel',
    org: 'Union of India · Delhi High Court',
    image: 'tl-4',
    body: [
      "The appointment as Senior Panel Counsel for the Union of India marked a significant milestone in Ankit Verma's professional journey, building upon his earlier experience in government representation.",
      'The representation of the Union brings legal practice into the wider framework of public administration, constitutional principles and statutory responsibilities. This appointment reflects the evolution of his professional responsibilities and forms an important part of his institutional experience.',
    ],
  },
  {
    label: 'Present day · Independent practice',
    title: 'Ankit Verma & Associates',
    org: 'Founding Partner',
    image: 'tl-5',
    body: [
      'Ankit Verma & Associates brings together the different dimensions of a professional journey spanning a decade of legal practice.',
      'Our experience in government representation and independent litigation informs the character of the practice today. Across matters concerning public authority, personal liberty, civil rights and legal obligations, our approach is guided by an understanding of the circumstances underlying each dispute and the consequences of its resolution.',
      'As our practice continues to evolve, independence of judgment, depth of understanding and professional responsibility remain central to the work we undertake.',
    ],
  },
];
