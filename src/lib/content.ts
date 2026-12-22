/**
 * All public copy and business facts live here, so the team can edit the site
 * without touching layout code.
 *
 * Rule for figures: only publish what BasaPhambili has confirmed. Anything that
 * is still unknown stays `null` and is either hidden or shown as "to be confirmed".
 */

export const site = {
  name: "BasaPhambili",
  tagline: "Connecting Skilled Hands with Trusted Opportunities.",
  description:
    "BasaPhambili verifies practical skills. Zimbabwean artisans show their work, get assessed and carry a QR-coded ID that customers and employers can check.",
};

/** Fill these in and they appear in the footer. While null, they are not rendered. */
export const contact: { email: string | null; phone: string | null; location: string } = {
  email: null, // e.g. "hello@example.com"
  phone: null, // e.g. "+263 ..."
  location: "Zimbabwe",
};

/** Add a full URL to make a link appear in the footer. */
export const socials: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
  { label: "X", href: null },
  { label: "WhatsApp", href: null },
];

export const nav = [
  { label: "Story", id: "story" },
  { label: "Verification", id: "verification" },
  { label: "Impact", id: "impact" },
  { label: "Investment", id: "investment" },
] as const;

export const gaps = [
  {
    title: "No formal recognition",
    body: "Years of practice count for little on paper when there is no certificate to show for them.",
  },
  {
    title: "Work that stays out of reach",
    body: "Employers ask for qualifications first, so capable people are turned away before they can show what they do.",
  },
  {
    title: "Customers left guessing",
    body: "People who need a welder or a plumber have no easy way to check who can really do the job.",
  },
  {
    title: "Few routes to a qualification",
    body: "Skills learned informally seldom lead to formal training, however good the work is.",
  },
];

export const stages = [
  {
    number: "01",
    title: "Show it",
    body: "Artisans submit video demonstrations of their practical abilities.",
  },
  {
    number: "02",
    title: "Assess it",
    body: "BasaPhambili reviews the evidence and conducts practical assessments.",
  },
  {
    number: "03",
    title: "Verify it",
    body: "Approved artisans receive a verified profile, a unique ID and a QR-coded card.",
  },
];

export const journey = [
  { title: "Join", body: "Create an account and an artisan profile." },
  { title: "Demonstrate", body: "Submit evidence of your practical skills." },
  { title: "Get assessed", body: "The verification team evaluates your evidence." },
  { title: "Receive your ID", body: "Approved artisans get a QR-coded ID to carry." },
  { title: "Get opportunities", body: "Customers and employers can find and contact you." },
];

/** Confirmed by BasaPhambili. */
export const traction = {
  monthsOperating: 4,
  monthlyProfitUsd: 900,
};

/**
 * Not yet confirmed. Replace null with a real figure and it is added to the
 * traction section. Do not estimate.
 */
export const pendingMetrics: { label: string; value: number | null }[] = [
  { label: "Registered artisans", value: null },
  { label: "Verified artisans", value: null },
  { label: "Customers served", value: null },
];

export const communities = [
  { key: "women", title: "Women in trades" },
  { key: "rural", title: "Rural youth" },
  { key: "disability", title: "People with disabilities" },
  { key: "informal", title: "Young people with informal skills" },
  { key: "pathways", title: "Pathways to formal qualifications" },
] as const;

export const investment = {
  amount: "US$1,000,000",
  /**
   * `allocation` is a percentage of the raise. Leave null until the budget is
   * approved: the site then shows "Allocation to be confirmed" for that line.
   */
  uses: [
    {
      title: "Technology and platform scaling",
      body: "Profiles, evidence uploads, QR checks and the artisan marketplace.",
      allocation: null,
    },
    {
      title: "Verification hubs",
      body: "More places where artisans can be assessed in person.",
      allocation: null,
    },
    {
      title: "Assessor recruitment and training",
      body: "More trained people to judge work fairly and consistently.",
      allocation: null,
    },
    {
      title: "Marketing and user acquisition",
      body: "Reaching artisans, customers and employers.",
      allocation: null,
    },
    {
      title: "Rural outreach and partnerships",
      body: "Working with employers, contractors and vocational institutions.",
      allocation: null,
    },
  ] as { title: string; body: string; allocation: number | null }[],
};
