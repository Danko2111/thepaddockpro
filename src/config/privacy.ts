import { site, fullAddress } from "./site";

/**
 * Privacy policy copy, rendered by /privacy. Written against what the site
 * actually does: the quote form (emailed through Resend, bot-checked by
 * Cloudflare Turnstile, rate-limited by IP), hosting on Vercel, self-hosted
 * fonts and no analytics. If any of that changes, change this too, and move
 * `updated` forward.
 *
 * ⛔ TODO have the client (or their lawyer) confirm the retention period and
 * the legal name in site.ts before launch.
 */
export const privacyUpdated = "November 22, 2026";

type Block = string | { list: string[] };

export const privacySections: { heading: string; body: Block[] }[] = [
  {
    heading: "Who we are",
    body: [
      `${site.legalName} (${site.legalName === site.name ? "" : `"${site.name}", `}"we", "us") is a vehicle wrap, paint protection film, window tint and ceramic coating shop at ${fullAddress}. This policy explains what personal information this website collects, why we collect it, and what we do with it.`,
      "We are a private business in British Columbia, so how we handle your personal information is governed by BC's Personal Information Protection Act (PIPA). We only collect what we need to answer your enquiry and do the work you ask us to do.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "When you send a quote request, we collect what you enter in the form:",
      {
        list: [
          "Your name and email address",
          "Your phone number and company name, if you give them",
          "The services you're interested in, your vehicle, and how many vehicles",
          "Your message, and how you heard about us if you tell us",
          "Any photos you attach",
        ],
      },
      "Photos can show more than the car, such as a licence plate, your driveway or your street. Crop out anything you'd rather not send.",
      "To keep the form free of spam, your IP address and basic information about your browser are checked when you submit it (see Cloudflare below), and your IP address is briefly held in memory to limit repeated submissions. Like any website, our host also keeps short-lived technical logs of requests to the site.",
      "We don't use analytics, advertising trackers or marketing cookies.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use what you send us to reply to your enquiry, prepare a quote, book and carry out the work, and contact you about your vehicle. When you send the form, we also email you a copy of what you sent so you know it arrived.",
      "We don't sell your information, rent it, or add you to a mailing list.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We use a small number of service providers to run this website. They handle your information only to provide their service to us:",
      {
        list: [
          "Resend, which delivers the quote request to our inbox and your confirmation email to you",
          "Cloudflare, whose Turnstile check on the quote form tells people apart from bots",
          "Vercel, which hosts this website",
        ],
      },
      "These providers are based in the United States, so your information may be stored or processed outside Canada and may be accessible to authorities there under US law.",
      "We may also disclose information where the law requires it. We don't share it with anyone else.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "This website doesn't set cookies of its own. Cloudflare's Turnstile check on the quote form may use a cookie or your browser's storage, strictly to confirm you're a person.",
      "Links to Google Maps, Google reviews and our social media pages take you to those services, and their own privacy policies apply once you're there.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiries for as long as we need them to respond and quote. If you book work with us, your details become part of our customer records and are kept as long as we need them for the job, any warranty on it, and the business records the law requires us to keep. You can ask us to delete an enquiry at any time.",
    ],
  },
  {
    heading: "Keeping it safe",
    body: [
      "The site is served over an encrypted connection, enquiries go only to our shop inbox, and access to them is limited to the people who need it to deal with your request. No method of sending or storing information is completely secure, but we take reasonable steps to protect what you send us.",
    ],
  },
  {
    heading: "Your choices and rights",
    body: [
      "You can ask to see the personal information we hold about you, ask us to correct it, or withdraw your consent to us using it. Withdrawing consent may mean we can't quote or do the work. We'll respond within 30 days, as BC law requires.",
      "If you're not satisfied with how we've handled your request, you can contact the Office of the Information and Privacy Commissioner for British Columbia at oipc.bc.ca.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If we change how we handle personal information, we'll update this page and the date at the top.",
    ],
  },
];
