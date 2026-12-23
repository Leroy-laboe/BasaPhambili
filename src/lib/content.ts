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

/** `id` is the section the link goes to. */
export const nav = [
  { label: "Home", id: "top" },
  { label: "How it works", id: "how-it-works" },
  { label: "Impact", id: "impact" },
  { label: "Investment", id: "investment" },
  { label: "About", id: "about" },
] as const;

export const gaps = [
  { title: "No formal recognition", body: "Many skilled people can do the work, but don’t have certificates to prove it." },
  {
    title: "Work that stays out of reach",
    body: "Without a way to verify their skills, artisans miss out on good opportunities.",
  },
  { title: "Customers left guessing", body: "It’s hard to know who is skilled, reliable and trustworthy." },
  {
    title: "Few routes to a qualification",
    body: "Formal training can be costly, time consuming and not always accessible.",
  },
];

export const stages = [
  { number: "01", title: "Show it", body: "Artisans share real work or a short demonstration of their skills." },
  { number: "02", title: "Assess it", body: "Our team reviews the work using practical criteria." },
  { number: "03", title: "Verify it", body: "Approved artisans receive a verified profile and a unique ID." },
];

/** The video itself goes in `public/videos`. */
export const film = {
  eyebrow: "See it in action",
  title: "Watch skilled hands at work.",
  body: "Meet one of our artisans on the job. This is the kind of skill BasaPhambili exists to make visible.",
  /** Read out by screen readers. Describe what the video shows. */
  videoLabel: "Video: a BasaPhambili artisan welding a steel frame",
};

export const journey = [
  { title: "Join", body: "Create your artisan profile." },
  { title: "Demonstrate", body: "Submit a short video of your work." },
  { title: "Get assessed", body: "Our team reviews and verifies your skills." },
  { title: "Receive your ID", body: "Get a verified ID with a unique QR code." },
  { title: "Get opportunities", body: "Be discovered by customers and employers." },
];

/** Confirmed by BasaPhambili. */
export const traction = {
  monthsOperating: 4,
  monthlyProfitUsd: 160,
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
  amountUsd: 1_000_000,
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
