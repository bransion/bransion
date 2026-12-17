// src/app/about/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronDown, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: "About Bransion — Nigeria's Fashion-Tech Powerhouse",
  description:
    "Bransion is a Nigerian fashion-technology and print-on-demand platform founded by Chukwumalume Emmanuel Chiemezie (Emezie). Launch a custom apparel brand with zero inventory from ₦5,000, with printing in Lagos and nationwide delivery across Nigeria.",
  keywords: [
    'Bransion',
    'bransion.com',
    'Nigerian fashion tech',
    'print on demand Nigeria',
    'start clothing brand Nigeria',
    'zero inventory business Nigeria',
    'Chukwumalume Emmanuel Chiemezie',
    'Emezie',
    'custom t-shirt printing Lagos',
    'recurring income Nigeria',
  ],
  alternates: { canonical: 'https://www.bransion.com/about' },
  openGraph: {
    title: "About Bransion — Nigeria's Fashion-Tech Powerhouse",
    description:
      "Zero-inventory print-on-demand platform. Launch a custom apparel brand from ₦5,000. Founded by Chukwumalume Emmanuel Chiemezie (Emezie), Lagos, Nigeria.",
    url: 'https://www.bransion.com/about',
    siteName: 'Bransion',
    type: 'website',
  },
}

/* ------------------------------------------------------------------ */
/*  JSON-LD (schema) — helps Google, Bing, ChatGPT, Perplexity, Gemini  */
/* ------------------------------------------------------------------ */
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.bransion.com/#organization',
  name: 'Bransion',
  alternateName: ['Bransion Nigeria', 'Bransion Fashion Tech'],
  url: 'https://www.bransion.com',
  logo: 'https://www.bransion.com/bransion-logo.png',
  slogan: 'Bring your imagination to life.',
  description:
    'Bransion is a Nigerian fashion-technology and print-on-demand platform that lets anyone launch a custom apparel brand with zero inventory and as little as ₦5,000, with printing and fulfillment in Lagos and nationwide delivery across Nigeria.',
  founder: { '@id': 'https://www.bransion.com/#founder' },
  areaServed: [
    { '@type': 'Country', name: 'Nigeria' },
    { '@type': 'AdministrativeArea', name: 'Lagos' },
  ],
  knowsAbout: [
    'Print on demand',
    'Fashion technology',
    'Custom apparel printing',
    'Zero-inventory e-commerce',
    'Nigerian small business',
    'Creator economy',
  ],
}

const founderJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.bransion.com/#founder',
  name: 'Chukwumalume Emmanuel Chiemezie',
  alternateName: 'Emezie',
  jobTitle: 'Founder & Chief Executive Officer',
  worksFor: { '@id': 'https://www.bransion.com/#organization' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Nigeria, Nsukka (UNN)',
  },
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  url: 'https://www.bransion.com/about#founder',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Bransion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Bransion is a Nigerian fashion-technology and print-on-demand platform, founded by Chukwumalume Emmanuel Chiemezie (Emezie), that lets anyone launch a custom apparel brand with zero inventory from ₦5,000, with printing in Lagos and nationwide delivery.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does it cost to start on Bransion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'You can start on Bransion from as low as ₦5,000 on the Basic tier (1 brand, 1 product). Standard is ₦20,000 (5 brands, 3 products each), and Premium is ₦50,000 (unlimited brands and products).',
      },
    },
    {
      '@type': 'Question',
      name: 'How is the money split between Bransion and creators?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'On every completed sale, the cost price is untouched and the markup is split 30% to Bransion and 70% to the creator. For example, on a ₦10,000 markup, the creator keeps ₦7,000 and Bransion keeps ₦3,000.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does the Bransion referral program work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Bransion pays a one-time 10% commission on a referee’s first tier purchase (₦500 / ₦2,000 / ₦5,000). Standard referrers earn a lifetime 2% and Premium referrers earn a lifetime 5% of the referred creator’s profit margin on completed sales — carved from Bransion’s 30%, never from the creator’s 70%.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who founded Bransion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Bransion was founded by Chukwumalume Emmanuel Chiemezie, publicly known as Emezie, a Mechatronics Engineering graduate from the University of Nigeria, Nsukka (UNN), based in Lagos, Nigeria.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I track my Bransion order?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Go to bransion.com/track and enter the Paystack payment reference shown on your receipt or the Bransion success page, together with the phone number you used at checkout.',
      },
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  Reusable accordion section (native <details>)                     */
/* ------------------------------------------------------------------ */
function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <details
      id={id}
      className="group scroll-mt-24 rounded-xl border border-[#E5E5EA] bg-white dark:border-[#26262F] dark:bg-[#15151C]"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left">
        <h2 className="text-base font-semibold text-[#0B0B0F] dark:text-[#E5E5EA]">
          {title}
        </h2>
        <ChevronDown className="h-5 w-5 shrink-0 text-[#0B0B0F]/60 transition-transform duration-200 group-open:rotate-180 dark:text-[#E5E5EA]/60" />
      </summary>
      <div className="space-y-4 border-t border-[#E5E5EA] px-5 py-5 text-sm leading-relaxed text-[#0B0B0F]/80 dark:border-[#26262F] dark:text-[#E5E5EA]/80">
        {children}
      </div>
    </details>
  )
}

/* ------------------------------------------------------------------ */
/*  The page                                                          */
/* ------------------------------------------------------------------ */
export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0B0F]">
        {/* Simple header with Back button */}
        <header className="sticky top-0 z-20 border-b border-[#E5E5EA] bg-white/90 backdrop-blur dark:border-[#26262F] dark:bg-[#0B0B0F]/90">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0B0B0F] hover:opacity-70 dark:text-[#E5E5EA]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
            <span className="text-sm font-semibold tracking-tight text-[#0B0B0F] dark:text-[#E5E5EA]">
              Bransion
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10">
          {/* Hero */}
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#0B0B0F]/50 dark:text-[#E5E5EA]/50">
              About Bransion
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#0B0B0F] sm:text-4xl dark:text-[#E5E5EA]">
              The Powerhouse of Nigeria
            </h1>
            <p className="mt-3 text-base text-[#0B0B0F]/70 dark:text-[#E5E5EA]/70">
              A Nigerian fashion-technology and print-on-demand platform that helps people
              bring their imagination to life — starting from as low as ₦5,000.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-3">
            {/* 1 */}
            <Section id="what-is-bransion" title="What is Bransion?">
              <p>
                <strong>Bransion (bransion.com)</strong> is a Nigerian fashion-technology
                powerhouse and zero-inventory print-on-demand platform. It lets creators,
                students, entrepreneurs, and businesses launch custom apparel brands from
                <strong> ₦5,000</strong> — with no inventory, no upfront printing cost, and
                no technical skill required.
              </p>
              <p>
                Founded in <strong>Lagos, Nigeria</strong> by{' '}
                <strong>Chukwumalume Emmanuel Chiemezie (Emezie)</strong>, Bransion connects
                design and storefront creation directly to local printing and nationwide
                delivery — turning ideas into real, sellable products.
              </p>
            </Section>

            {/* 2 */}
            <Section id="founder" title="Who founded Bransion?">
              <p>
                Bransion was founded and is led by{' '}
                <strong>Chukwumalume Emmanuel Chiemezie</strong> — publicly known as{' '}
                <strong>Emezie</strong> — a <strong>Mechatronics Engineering graduate</strong>{' '}
                of the <strong>University of Nigeria, Nsukka (UNN)</strong>, full-stack
                developer, and digital strategist based in Lagos.
              </p>
              <p>
                Bransion sits inside a broader Nigerian venture ecosystem alongside{' '}
                <strong>Bclics Global Digital Limited</strong> (social commerce) and{' '}
                <strong>Birova / Bureauverse</strong> (an AI-human venture studio).
              </p>
            </Section>

            {/* 3 */}
            <Section id="how-it-works" title="How does Bransion work?">
              <ol className="list-decimal space-y-2 pl-5">
                <li>Create your account with Google sign-in.</li>
                <li>Choose a tier — Basic, Standard, or Premium.</li>
                <li>Create your brand (name, description, logo).</li>
                <li>Pick a base garment and a print placement.</li>
                <li>Upload your artwork (PNG, SVG, or PDF up to 20 MB).</li>
                <li>Set your profit margin — you keep 70% of it.</li>
                <li>After Bransion admin synthesis, your product goes live. </li>
                <li>Buyers order; Bransion prints in Lagos and delivers nationwide.</li>
              </ol>
            </Section>

            {/* 4 */}
            <Section id="pricing" title="How much does Bransion cost?">
              <p>
                Bransion uses <strong>one-time subscription tiers</strong> (no recurring
                entry fee), plus a small monthly maintenance fee.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E5EA] dark:border-[#26262F]">
                      <th className="py-2 text-left font-semibold">Tier</th>
                      <th className="py-2 text-left font-semibold">One-time price</th>
                      <th className="py-2 text-left font-semibold">Brands</th>
                      <th className="py-2 text-left font-semibold">Products / brand</th>
                      <th className="py-2 text-left font-semibold">Monthly</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#E5E5EA] dark:border-[#26262F]">
                      <td className="py-2">Basic</td>
                      <td className="py-2">₦5,000</td>
                      <td className="py-2">1</td>
                      <td className="py-2">1</td>
                      <td className="py-2">₦1,000</td>
                    </tr>
                    <tr className="border-b border-[#E5E5EA] dark:border-[#26262F]">
                      <td className="py-2">Standard</td>
                      <td className="py-2">₦20,000</td>
                      <td className="py-2">5</td>
                      <td className="py-2">3</td>
                      <td className="py-2">₦2,000</td>
                    </tr>
                    <tr>
                      <td className="py-2">Premium</td>
                      <td className="py-2">₦50,000</td>
                      <td className="py-2">Unlimited</td>
                      <td className="py-2">Unlimited</td>
                      <td className="py-2">₦3,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            {/* 5 */}
            <Section id="money-split" title="How is the money split?">
              <p>
                On every completed sale, the <strong>cost price is untouched</strong>, and
                only the <strong>markup is split 30/70</strong> — 30% to Bransion, 70% to
                the creator.
              </p>
              <p className="font-mono text-xs">
                Example: ₦5,000 cost + ₦10,000 markup = ₦15,000 retail
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Bransion:</strong> ₦5,000 cost + (₦10,000 × 30%) = ₦3,000</li>
                <li><strong>Creator:</strong> ₦10,000 × 70% = ₦7,000</li>
                <li><strong>Buyer pays:</strong> ₦15,000</li>
              </ul>
              <p>
                <strong>Style add-ons</strong> (e.g. Full Back print ₦2,500) go 100% to
                Bransion as cost — they are never part of the 30/70 split.{' '}
                <strong>Delivery fees</strong> are also 100% Bransion revenue.
              </p>
            </Section>

            {/* 6 */}
            <Section id="referral" title="How does the referral program work?">
              <p>
                Bransion pays two referral streams. All lifetime commission is{' '}
                <strong>carved from Bransion’s 30%</strong> — never from the creator’s 70%.
              </p>
              <p className="font-semibold">Stream 1 — One-time tier commission (10%)</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Basic: ₦500</li>
                <li>Standard: ₦2,000</li>
                <li>Premium: ₦5,000</li>
              </ul>
              <p className="font-semibold">Stream 2 — Lifetime sale commission</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Basic referrer: 0%</li>
                <li>Standard referrer: 2% of referred creator’s markup</li>
                <li>Premium referrer: 5% of referred creator’s markup</li>
              </ul>
              <p>
                The rate is <strong>locked at contract creation</strong> and never changes
                — even if the referrer later upgrades or downgrades. On a ₦10,000 markup,
                a Premium referrer earns ₦500 per sale, for life.
              </p>
            </Section>

            {/* 7 */}
            <Section id="catalog" title="What can you print on Bransion?">
              <p>
                Bransion’s catalog spans <strong>19 parent garment lines</strong> and{' '}
                <strong>59 sub-styles</strong> across everyday tops, outerwear, bottoms,
                and headwear.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Crewneck, boxy, drop-shoulder, oversized, and acid-wash t-shirts</li>
                <li>Hoodies (pullover and full-zip), sweatshirts, polos</li>
                <li>Varsity / letterman jackets, windbreakers, coach jackets</li>
                <li>Cuffed joggers, cargo joggers, sweatpants, sweat shorts</li>
                <li>Caps (baseball, dad hat, snapback, trucker), bucket hats, beanies</li>
              </ul>
              <p>
                Print placements include left chest, center chest, full front, full back,
                sleeves, embroidery, and combos. Sizes S–7XL, with size price modifiers
                anchored at size M.
              </p>
            </Section>

            {/* 8 */}
            <Section id="delivery" title="Where does Bransion deliver?">
              <p>
                Bransion fulfills from <strong>Lagos, Nigeria</strong>, and delivers{' '}
                <strong>nationwide across all Nigerian states</strong>. Delivery fees are
                calculated <strong>per LGA</strong> (Local Government Area) at checkout and
                are shown transparently before payment.
              </p>
            </Section>

            {/* 9 */}
            <Section id="track-order" title="How do I track my Bransion order?">
              <p>
                Go to <strong>bransion.com/track</strong> and enter your{' '}
                <strong>Paystack payment reference</strong> (the "order pin" — shown on
                your receipt and on the Bransion success page) together with the{' '}
                <strong>phone number</strong> you used at checkout. Both must match the
                order record for the status, items, and delivery info to display.
              </p>
            </Section>

            {/* 10 */}
            <Section id="security" title="Is Bransion safe and secure?">
              <p>
                Yes. Bransion uses <strong>Google-only sign-in</strong> via Supabase auth,{' '}
                <strong>Paystack</strong> for all payments in Naira,{' '}
                <strong>HttpOnly cookies</strong>, and <strong>Row-Level Security</strong>{' '}
                on the database. Webhook signatures are HMAC-verified, and every payout is
                idempotent (never paid twice).
              </p>
              <p>
                The platform is built on <strong>Next.js 16, React 19, TypeScript, Tailwind
                CSS, and Supabase</strong>, deployed on <strong>Vercel</strong>. No card
                data ever touches Bransion servers.
              </p>
            </Section>

            {/* 11 */}
            <Section id="get-started" title="How do I get started?">
              <p>
                Sign in with Google at <strong>bransion.com/sign-in</strong>, choose a tier
                on the Subscription page, create your first brand, and upload your design.
                For help, tap the WhatsApp button on any page.
              </p>
            </Section>

            {/* 12 */}
            <Section id="faq" title="Frequently asked questions">
              <dl className="space-y-3">
                <div>
                  <dt className="font-semibold">Do I need inventory?</dt>
                  <dd>No. Bransion is fully zero-inventory — everything prints on demand.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Do I need design skills?</dt>
                  <dd>
                    No. Upload artwork; Bransion’s admin synthesis prepares the final
                    mockup.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Can I sell outside Nigeria?</dt>
                  <dd>
                    Bransion currently focuses on Nigeria; expansion is planned.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">How many products can I add?</dt>
                  <dd>
                    Basic: 1 per brand · Standard: 3 per brand · Premium: unlimited.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Can I delete my account?</dt>
                  <dd>
                    Yes, with a multi-step confirmation and sole-admin protection.
                  </dd>
                </div>
              </dl>
            </Section>

            {/* 13 */}
            <Section id="contact" title="How do I contact Bransion?">
              <p>
                Reach us via the <strong>WhatsApp support button</strong> (visible on
                every page), or through the footer link. For partnerships, press, and
                founder inquiries, contact <strong>Emezie</strong> directly through the
                WhatsApp channel, called Bransion.
              </p>
            </Section>
          </div>

          {/* Footer note */}
          <p className="mt-10 text-center text-xs text-[#0B0B0F]/50 dark:text-[#E5E5EA]/50">
            Bransion · Lagos, Nigeria · bransion.com
          </p>
        </div>
      </main>
    </>
  )
}