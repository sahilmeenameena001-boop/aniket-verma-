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
      ['Is a cheque given as "security" exempt?', 'Not automatically. If a debt has become due when the cheque is presented and it is dishonoured, the Supreme Court has held that Section 138 can apply. See our insight on the security cheque trap.'],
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

export const articles = [
  {
    slug: 'the-security-cheque-trap',
    title: 'The "Security Cheque" Trap: Why a Signed Cheque Could Land You in Court',
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 138', 'Settled Law'],
    years: '2019 · 2021',
    image: 'chamber-desk',
    excerpt: 'Handing over a signed, post-dated cheque "only as security" feels like a formality. In law, it can become the foundation of a criminal complaint.',
    read: '8 min read',
    sections: [
      { id: 'executive-summary', h: 'Executive Summary', body: [
        'Lenders, landlords and suppliers routinely ask for a signed, often undated or blank, cheque "as security". Borrowers sign it believing it can never be presented unless something goes badly wrong.',
        'The Supreme Court has repeatedly held that the label "security" does not take a cheque outside Section 138 of the Negotiable Instruments Act, 1881. If a legally enforceable debt has become due when the cheque is presented, and the cheque is dishonoured, the drawer can face prosecution.',
      ]},
      { id: 'the-statutory-mechanism', h: 'The Statutory Mechanism: Five Gears of Section 138', body: [
        'An offence under Section 138 is complete only when every one of these steps is satisfied:',
      ], list: [
        ['A cheque drawn on an account', 'maintained by the drawer, issued in discharge of a legally enforceable debt or liability.'],
        ['Presentation within validity', 'the cheque is presented within three months of its date, or within its validity period.'],
        ['Dishonour', 'it is returned unpaid for insufficiency of funds or because it exceeds the arrangement with the bank.'],
        ['Demand notice', 'the payee sends a written demand within thirty days of learning of the dishonour.'],
        ['Failure to pay', 'the drawer does not pay within fifteen days of receiving the notice.'],
      ], ordered: true },
      { id: 'presumption', h: 'The Presumption of Liability (Section 139)', body: [
        'Once the drawer admits the signature, Section 139 presumes that the cheque was received for the discharge of a debt or liability. In Rangappa v. Sri Mohan (2010), the Supreme Court held that this presumption includes the existence of a legally enforceable debt.',
        'The presumption is rebuttable, and the accused need only raise a probable defence on a preponderance of probabilities. But the burden starts on the drawer, and that changes how these cases are fought.',
      ]},
      { id: 'blank-cheque', h: 'Busting the Blank Cheque Defence', body: [
        'A common defence is that the cheque was handed over blank and filled in later. In Bir Singh v. Mukesh Kumar (2019), the Supreme Court held that a signed blank cheque voluntarily handed over attracts the presumption, even if the details were filled in by someone else, unless the drawer proves it was not issued for a debt.',
      ]},
      { id: 'security-defence', h: 'Busting the Security Defence', body: [
        'In Sampelly Satyanarayana Rao v. Indian Renewable Energy Development Agency (2016), post-dated cheques given towards loan instalments were held to be for a debt that had become due on the dates of the cheques.',
        'In Sripati Singh v. State of Jharkhand (2021), the Court said in terms that a cheque issued as security is not a worthless piece of paper. If the loan is not repaid by the due date and no other arrangement is made, the cheque "matures" for presentation and Section 138 can follow.',
        'There is an important limit. Where no debt existed when the cheque was given, for example an advance for goods under a purchase order that was later cancelled, as in Indus Airways v. Magnum Aviation (2014), liability under Section 138 may not arise. The facts make the difference.',
      ]},
      { id: 'evolution', h: 'Jurisprudential Evolution', table: {
        head: ['Year', 'Case', 'Court', 'Principle'],
        rows: [
          ['2010', 'Rangappa v. Sri Mohan', 'Supreme Court', 'Presumption under Section 139 includes a legally enforceable debt'],
          ['2014', 'Indus Airways v. Magnum Aviation', 'Supreme Court', 'No liability where no debt existed when the cheque was given'],
          ['2019', 'Bir Singh v. Mukesh Kumar', 'Supreme Court', 'A signed blank cheque voluntarily given attracts the presumption'],
          ['2021', 'Sripati Singh v. State of Jharkhand', 'Supreme Court', 'A security cheque matures for presentation once the debt is due'],
        ],
      }},
      { id: 'ratio', h: 'Ratio Decidendi', ratio: 'A cheque labelled "security" is enforceable under Section 138 if, on the date of presentation, a legally enforceable debt has crystallised and remains unpaid. The label describes the purpose of issue, not immunity from prosecution.' },
      { id: 'impact', h: 'Impact on Commerce & Litigation', sub: [
        ['For creditors and lenders', 'Keep a clear written record of the loan or supply, the due dates and the terms on which the security cheque may be presented. Present it only when the debt is due.'],
        ['For borrowers and buyers', 'Avoid handing over blank signed cheques. If you must give security, record in writing what it secures and when it may be used, and ask for it back once the obligation ends.'],
      ]},
    ],
    faqs: [
      ['Can I ask the bank to stop payment on a security cheque?', 'A stop payment instruction does not by itself avoid Section 138. See our insight on the stop payment myth.'],
      ['What punishment does Section 138 carry?', 'Imprisonment of up to two years, a fine of up to twice the cheque amount, or both. Courts frequently direct compensation to the payee.'],
      ['Can I defend myself if the debt was already repaid?', 'Yes. Proof that the liability had been discharged before presentation is a recognised way to rebut the presumption.'],
      ['Is the case compoundable?', 'Yes. Section 138 offences can be settled and compounded, subject to the court\'s approval.'],
    ],
    takeaways: [
      ['Labels do not protect', 'A "security" cheque can found a criminal complaint once the debt is due.'],
      ['Blank is not safe', 'Signing a blank cheque and handing it over attracts the statutory presumption.'],
      ['Records decide cases', 'Written terms on why the cheque was given are the best defence and the best evidence.'],
      ['Act within time', 'Notice and reply deadlines are strict for both sides.'],
    ],
  },
  {
    slug: 'the-stop-payment-myth',
    title: 'The "Stop Payment" Myth: Why Calling Your Bank Won\'t Keep You Out of Court',
    tags: ['Supreme Court of India', 'Negotiable Instruments Act', 'Section 138', 'Criminal Liability'],
    years: '1998 · 1999',
    image: 'gavel-hand',
    excerpt: 'Telling the bank to stop payment, or closing the account before the cheque is presented, is a familiar tactic. The Supreme Court closed that door decades ago.',
    read: '6 min read',
    sections: [
      { id: 'executive-summary', h: 'Executive Summary', body: [
        'Section 138 speaks of a cheque returned for "insufficiency of funds" or because it "exceeds the amount arranged". Drawers once argued that a cheque returned for "payment stopped by drawer" or "account closed" fell outside those words.',
        'The Supreme Court rejected the argument. Dishonour caused by the drawer\'s own instruction or conduct can attract Section 138 just as surely as an empty account.',
      ]},
      { id: 'technicality', h: 'The Insufficient Funds Technicality', body: [
        'In Electronics Trade & Technology Development Corporation v. Indian Technologists & Engineers (1996), a two-judge bench took a narrow reading and held that a stop payment instruction did not attract Section 138. For a short period, the "stop payment" route looked like a shield.',
      ]},
      { id: 'modi-cements', h: 'Busting the Myth: Modi Cements', body: [
        'In Modi Cements Ltd. v. Kuchil Kumar Nandi (1998), a three-judge bench overruled that view. Once a cheque is issued, the drawer cannot escape liability merely by countermanding it. The presumption under Section 139 continues to operate, and the drawer must rebut it.',
        'Later decisions, including MMTC Ltd. v. Medchl Chemicals & Pharma (2002), recognised a narrow defence: the drawer may show that there were sufficient funds in the account and that payment was stopped for a genuine reason, such as there being no debt at all. That is a matter of proof at trial, not a technicality.',
      ]},
      { id: 'account-closed', h: 'Account Closed = Dishonour', body: [
        'In NEPC Micon Ltd. v. Magma Leasing Ltd. (1999), the Supreme Court held that a cheque returned with the remark "account closed" is a species of insufficiency of funds. Closing the account is, if anything, a stronger indication that the drawer never intended the cheque to be honoured.',
        'In Laxmi Dyechem v. State of Gujarat (2012), the Court extended the reasoning to returns for reasons such as a signature mismatch, where the drawer\'s act causes the dishonour.',
      ]},
      { id: 'ratio', h: 'Ratio Decidendi', ratio: 'Dishonour of a cheque because the drawer stopped payment or closed the account attracts Section 138. The drawer may still rebut the presumption of debt, but cannot avoid the offence by the manner of dishonour alone.' },
    ],
    faqs: [
      ['Is it ever lawful to stop payment?', 'Yes, a drawer may instruct the bank to stop payment. But if the cheque was given for a debt that is due, doing so does not avoid Section 138.'],
      ['What if I genuinely owed nothing?', 'Then the defence is on the merits: show, on a preponderance of probabilities, that no legally enforceable debt existed.'],
      ['Does closing the account help?', 'No. "Account closed" has been treated as dishonour for insufficiency of funds.'],
    ],
    takeaways: [
      ['Stop payment is not a shield', 'The reason recorded by the bank does not decide liability.'],
      ['Account closure counts', 'It is treated as insufficiency of funds.'],
      ['Merits matter', 'A real defence lies in disproving the debt, not in the bank memo.'],
    ],
  },
  {
    slug: 'the-jurisdiction-carousel',
    title: 'The Jurisdiction Carousel: Where Do You File a Bounced Cheque Case?',
    tags: ['Statutory Amendment', 'Negotiable Instruments Act', 'Section 142(2)', 'Territorial Jurisdiction'],
    years: '2014 · 2015',
    image: 'constitution',
    excerpt: 'Filing a cheque bounce complaint in the wrong city can cost years. Here is how the law on territorial jurisdiction moved, and where it settled.',
    read: '7 min read',
    sections: [
      { id: 'executive-summary', h: 'Executive Summary', body: [
        'For fifteen years, payees could choose from several courts in which to file a Section 138 complaint. A 2014 Supreme Court judgment narrowed that sharply. Within a year, Parliament amended the Act and settled the rule that applies today.',
      ]},
      { id: 'forum-shopping', h: 'The Era of Forum Shopping', body: [
        'In K. Bhaskaran v. Sankaran Vaidhyan Balan (1999), the Supreme Court identified five acts making up the offence: drawing the cheque, presenting it, its return unpaid, the demand notice and the failure to pay. A complaint could be filed wherever any one of them occurred.',
        'Payees used this to file in distant cities, for instance by sending the notice from a convenient place. In Harman Electronics v. National Panasonic (2009), the Court held that merely sending a notice from a place does not create jurisdiction there.',
      ]},
      { id: 'reversal', h: 'The 2014 Supreme Court Reversal', body: [
        'In Dashrath Rupsingh Rathod v. State of Maharashtra (2014), a three-judge bench held that the offence is committed where the cheque is dishonoured by the drawee bank. Only the court within whose jurisdiction the drawer\'s bank branch is located could try the complaint. Pending cases across the country had to be returned and refiled.',
      ]},
      { id: 'amendment', h: 'The 2015 Legislative Fix', body: [
        'Parliament responded with the Negotiable Instruments (Amendment) Act, 2015, effective from 15 June 2015. The new Section 142(2) provides:',
      ], list: [
        ['Cheque delivered for collection through an account', 'the complaint lies where the branch of the bank at which the payee maintains the account is situated.'],
        ['Cheque presented otherwise', 'the complaint lies where the branch of the drawee bank at which the drawer maintains the account is situated.'],
        ['Multiple cheques', 'Section 142A brings later complaints against the same drawer to the court where the first case is pending.'],
      ]},
      { id: 'current-rule', h: 'The Current Rule', body: [
        'In Bridgestone India v. Inderpal Singh (2016), the Supreme Court confirmed that the amended Section 142(2) governs, including for pending cases. For an account payee cheque, the complaint is filed where the payee\'s home branch is located, and a cheque deposited at any branch is deemed delivered to that home branch.',
      ]},
      { id: 'evolution', h: 'Timeline at a Glance', table: {
        head: ['Year', 'Development', 'Effect'],
        rows: [
          ['1999', 'K. Bhaskaran', 'Any of five places could have jurisdiction'],
          ['2009', 'Harman Electronics', 'Place of sending notice alone not enough'],
          ['2014', 'Dashrath Rupsingh Rathod', 'Only the drawee bank\'s location'],
          ['2015', 'NI (Amendment) Act', 'Payee\'s home branch for cheques collected through an account'],
          ['2016', 'Bridgestone India', 'Amendment applies to pending cases'],
        ],
      }},
      { id: 'ratio', h: 'Ratio Decidendi', ratio: 'For an account payee cheque delivered for collection, the court where the payee\'s home branch is located has jurisdiction under Section 142(2)(a), as amended in 2015.' },
    ],
    faqs: [
      ['I live in Delhi but my account is in another city. Where do I file?', 'Generally where the branch maintaining your account is located, not where you live or deposited the cheque.'],
      ['Can the accused seek transfer of the case?', 'Transfer can be sought in appropriate cases, but the statutory rule now favours the payee\'s home branch.'],
      ['What about older cases?', 'The amendment was applied to pending cases, and complaints were transferred accordingly.'],
    ],
    takeaways: [
      ['Check the home branch', 'Jurisdiction follows the payee\'s account branch for collected cheques.'],
      ['Notice location is irrelevant', 'Sending a notice from a city does not create jurisdiction there.'],
      ['Club related cheques', 'Section 142A keeps complaints against the same drawer together.'],
    ],
  },
];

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
