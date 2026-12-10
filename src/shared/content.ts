import { formatCredits, formatCreditUsd, formatUsdFromCents, PACKS, PLANS, quoteStill, quoteVideo } from "./economy";
import { SHOWCASE_CAST, SHOWCASE_FILM, SHOWCASE_STILL } from "./showcase-film";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const faqIntro = {
  home: "Plain answers about how Nr8tr prices clips, holds credits, and fits next to a normal edit workflow.",
  pricing: "Billing rules for plans, packs, refunds, and who owns the files you generate.",
};

const shotStill = (index: number) => {
  const shot = SHOWCASE_FILM.shots[index];
  return { src: shot.still, alt: shot.alt, width: SHOWCASE_STILL.width, height: SHOWCASE_STILL.height };
};

export const homeFaq: FaqItem[] = [
  {
    id: "need-ai",
    question: "Do I need to know AI tools already?",
    answer:
      "No. You write a scene in normal words, edit a shot list, and press generate. Nr8tr shows the credit price before each still or clip runs. You learn by doing one take at a time.",
    image: shotStill(0),
  },
  {
    id: "credits-work",
    question: "How do credits work?",
    answer:
      "One credit is worth five cents. Nr8tr holds the quoted amount when a job starts, charges it when a file finishes, and returns the hold if the provider fails. Plan credits expire at the end of your paid month. Pack credits do not expire.",
    image: shotStill(2),
  },
  {
    id: "see-price",
    question: "When do I see the price?",
    answer:
      "Before you spend. Every still and every clip shows its credit cost on the shot card and in the studio. Changing resolution or duration changes the quote. There is no surprise charge after the fact.",
    image: shotStill(0),
  },
  {
    id: "dislike-clip",
    question: "What if I do not like the clip?",
    answer:
      "A finished file stays charged, the same way a reshoot costs a new take on a real set. Tweak the prompt, change references, or try another shot at a new quoted price. Failed jobs before delivery return the hold.",
    image: shotStill(1),
  },
  {
    id: "full-editor",
    question: "Is Nr8tr a full movie editor?",
    answer:
      "Nr8tr plans shots and generates stills and short clips. It does not replace dialogue editing, scoring, or a full timeline NLE. Export your takes and cut them in the editor you already use.",
    image: shotStill(3),
  },
  {
    id: "free-credits",
    question: "How do the 15 free credits work?",
    answer:
      "New accounts get 15 credits after email verification, once. Free includes one draft video clip per day at the catalog quote. Verify email before the first generation. Upgrade anytime for monthly credits and packs.",
    image: {
      src: SHOWCASE_FILM.refs[0].src,
      alt: SHOWCASE_FILM.refs[0].alt,
      width: SHOWCASE_CAST.width,
      height: SHOWCASE_CAST.height,
    },
  },
  {
    id: "reference-images",
    question: "What are reference images for?",
    answer:
      "Pin faces, wardrobe, or locations so the look stays consistent across shots. Upload up to eight images per reference and attach them only on the shots you choose. Nr8tr uses them on generation, not as a public gallery.",
    image: {
      src: SHOWCASE_FILM.refs[1].src,
      alt: SHOWCASE_FILM.refs[1].alt,
      width: SHOWCASE_STILL.width,
      height: SHOWCASE_STILL.height,
    },
  },
  {
    id: "preview-studio",
    question: "Is this site different from the full studio?",
    answer:
      "This marketing site shows pricing and a preview. The studio is where you save projects, buy credits, and roll takes. On GitHub Pages you may see a preview studio link. Sign up on the hosted app for billing and saved work.",
    image: shotStill(3),
  },
  {
    id: "generation-fails",
    question: "What happens when a generation fails?",
    answer:
      "The credit hold goes back to the buckets it came from. You are not charged for a file that never arrived. A provider error is not the same as a take you simply want to redo.",
    image: shotStill(2),
  },
];

export const pricingFaqItems: FaqItem[] = [
  {
    id: "plan-expiry",
    question: "When do monthly credits expire?",
    answer:
      "Plan credits expire at the end of the paid period. A failed renewal grants nothing. Unused plan credits do not roll into the next month.",
  },
  {
    id: "packs-expire",
    question: "Do packs expire?",
    answer:
      "No. Pack credits stay until you spend them. You need a paid plan to buy a pack. The 1,000 credit pack is locked for the first 24 hours of a new account.",
  },
  {
    id: "spend-order",
    question: "Which credits are spent first?",
    answer:
      "Plan credits go first, then other credits that expire soonest, then packs. That way a monthly grant is used before a pack sits behind it.",
  },
  {
    id: "job-fails",
    question: "What if a job fails?",
    answer:
      "The credit hold is returned. A finished file you simply dislike stays charged. Make another take at a new quoted price.",
  },
  {
    id: "cash-refund",
    question: "Can I get a cash refund?",
    answer:
      "Duplicate or mistaken charges can be refunded within 7 days, and only for credits that are still unspent. Those credits are removed in the same step. Cancel keeps the plan until the period ends.",
  },
  {
    id: "ownership",
    question: "Who owns the pictures?",
    answer:
      "Rights follow the provider that made the file. Nr8tr does not grant a separate commercial-use license. Mock files are samples for trying the product.",
  },
];

export const stillQuote = quoteStill();
export const draftQuote = quoteVideo("480p", 5);
export const finishQuote = quoteVideo("720p", 5);

export const creditExamples = [
  {
    label: "One still",
    detail: "A reference-capable frame at the catalog still price.",
    credits: formatCredits(stillQuote.millicredits),
    dollars: formatCreditUsd(stillQuote.millicredits),
  },
  {
    label: "5 second draft",
    detail: "480p video. This is the default generate button.",
    credits: formatCredits(draftQuote.millicredits),
    dollars: formatCreditUsd(draftQuote.millicredits),
  },
  {
    label: "5 second finish",
    detail: "720p video. You choose this on purpose. It is a higher quote.",
    credits: formatCredits(finishQuote.millicredits),
    dollars: formatCreditUsd(finishQuote.millicredits),
  },
];

export const planCards = (["starter", "maker", "studio"] as const).map((id) => {
  const plan = PLANS[id];
  return {
    ...plan,
    price: formatUsdFromCents(plan.priceCents),
    highlight: id === "maker",
    highlightLabel: "Fits a finished short",
  };
});

export const packCards = (Object.keys(PACKS) as (keyof typeof PACKS)[]).map((id) => {
  const pack = PACKS[id];
  return {
    ...pack,
    price: formatUsdFromCents(pack.priceCents),
    note: pack.minAccountAgeMs > 0 ? "Available 24 hours after the account is created." : "Face value. No auto-refill.",
  };
});

export const landing = {
  kicker: "AI short film studio",
  title: "You describe it. You see the price. You get the clip.",
  lede: "Turn a few sentences into a shot plan and short motion takes. Every still and clip shows its credit cost before you spend.",
  proof: "15 credits free · price shown before generate · refunds on failed jobs",
  limit:
    "No dialogue or score. Clips default to 5 seconds at 480p. 720p is a separate quote. A failed job returns the hold.",
  pipeline: [
    { n: "01 / BRIEF", title: "Write the premise.", body: "Two lines set tone, pacing, and visual world." },
    { n: "02 / CAST LOCK", title: "Pin faces and locations.", body: "Reference frames hold character continuity across cuts." },
    { n: "03 / SHOT LIST", title: "Call lens and motion.", body: "Set framing and camera movement before a credit moves." },
    { n: "04 / ROLL & CUT", title: "Approve takes, export the reel.", body: "Failed runs refund automatically. Download an MP4 cut or a shot pack." },
  ],
};

export const examplePrompts = [
  SHOWCASE_FILM.brief,
  SHOWCASE_FILM.shots[0].prompt,
  "A rooftop radio operator waits for a red flare over a quiet harbour at dawn.",
];

export const studioEmptySteps = [
  "Plan the film from one paragraph.",
  "Generate a still frame and check the look.",
  "Roll a priced video take when the frame feels right.",
];

export const steps = [
  {
    n: "01",
    title: "Describe your scene",
    body: "A short paragraph is enough. Nr8tr suggests scenes and shots you can edit, each with a clear duration and framing.",
  },
  {
    n: "02",
    title: "Add reference images",
    body: "Pin characters and places so the look stays consistent. Up to eight images per reference, used only on the shots you choose.",
  },
  {
    n: "03",
    title: "Approve the price",
    body: "Every still and clip shows its credit cost before the job runs. Credits are held first, then charged or returned if something fails.",
  },
];

export const legal = {
  terms: [
    "Nr8tr is a planning and generation desk. You write a brief, edit a shot list, and approve a credit price before a still or a clip is made.",
    "You must give a real email and keep your password private. One person, one account. Verified email is required before any generation.",
    "Credits are a prepaid unit with a face value of $0.05. Plan credits expire at the end of the paid period. Pack credits do not expire. Free accounts receive 15 credits once, after email verification.",
    "A quote is the most you will be charged for that job. If the provider settles lower, the difference is returned. If the provider or Nr8tr fails the job, the hold is returned. A completed file stays charged.",
    "Output rights follow the provider that rendered the file. Nr8tr does not promise that a file is cleared for commercial use, and it does not promise a finished film with dialogue, music, and a cut.",
    "Do not upload images you do not have rights to use. Do not ask for content that is illegal. We may freeze generation and publishing if a card payment is disputed.",
    "Drive and Dropbox publish on every plan when you ask. YouTube, X, and TikTok publish on Maker and Studio. None of them change the credit price.",
    "These terms are the product rules for this app. They are not a substitute for advice from your own lawyer.",
  ],
  privacy: [
    "We store the email and password hash you use to sign in, a session cookie, and whether the email is verified.",
    "We store projects, shot lists, reference images you upload, and files the generator writes. Uploads are limited in size and type.",
    "Billing uses Stripe. Nr8tr stores the Stripe customer id and the credit ledger. Card numbers stay with Stripe.",
    "If you connect a publishing tool, that request is sent only when you press the button, and only to the integration you configured.",
    "We do not sell personal information. Server logs avoid provider tokens and signed media URLs.",
    "You can stop using the account at any time. Cash refunds of unspent credits follow the refund page.",
  ],
  refunds: [
    "A job that fails before a file is delivered returns the reserved credits to the buckets they came from. If those plan credits have already expired, the return is a short 24 hour promo so a provider failure is not a silent loss.",
    "A file that rendered and you do not like stays charged. Order another take. Each take has its own quote.",
    "Cancel in the customer portal. The plan remains until the period ends, then the remaining plan credits expire. Pack credits stay.",
    "Cash refunds are for duplicate or mistaken charges within 7 days, and only for credits that are still unspent. The refund and the credit removal happen together.",
    "A chargeback freezes new generation and publishing until it is resolved.",
  ],
};
