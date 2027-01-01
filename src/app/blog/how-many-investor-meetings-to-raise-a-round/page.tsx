import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ArrowRight, Check } from "@/components/ui/icons";
import { getPost } from "@/lib/posts";
import { articleJsonLd as articleJsonLdFor, breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/site/JsonLd";

const post = getPost("how-many-investor-meetings-to-raise-a-round")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/how-many-investor-meetings-to-raise-a-round",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    "q": "How many investor meetings does it take to raise a round?",
    "a": "There is no fixed number. It depends on the amount remaining to raise, the check sizes of your target investors, whether you have a lead investor and how well those investors fit. Estimate the number of investors you need, then use your own conversion from first meetings to investments to plan how many more meetings to hold."
  },
  {
    "q": "How many investors do I need to raise $1 million?",
    "a": "Divide the amount you still need by the typical check size. As a hypothetical example, $1 million takes ten investors writing $100,000 each, or four investors writing $250,000 each. You will usually need to meet more investors than the number who ultimately invest."
  },
  {
    "q": "Do investors usually invest after the first meeting?",
    "a": "Rarely. Y Combinator's seed fundraising guide notes that investors seldom commit the first day they hear a pitch. Treat the first meeting as a chance to agree on a clear next step, such as a second meeting, a conversation with another decision maker or diligence."
  },
  {
    "q": "Does a follow-up meeting count as another investor?",
    "a": "No. Count distinct investors separately from total meetings. Several meetings with the same investor count as one investor in your pipeline, even though each meeting takes time."
  },
  {
    "q": "What should I do if investor meetings are not leading to funding?",
    "a": "Find the stage where conversations stop. If investors won't take first meetings, check your targeting and materials. If first meetings don't lead to second ones, revisit your story and evidence. If investors keep meeting without deciding, ask directly about their decision process and timeline."
  },
  {
    "q": "Does Investor Signals guarantee funding?",
    "a": "No. Investor Signals arranges personal, double opt-in investor introductions for one flat engagement fee, with no success fees and no equity. Investors decide for themselves whether to invest."
  }
];
const articleJsonLd = articleJsonLdFor(post);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function Section({ label, title, children }: { label?: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-navy/10 pt-10">
      <Reveal>
        {label && <p className="eyebrow mb-4">{label}</p>}
        <h2 className="mb-6 font-serif text-display-sm font-semibold text-navy">{title}</h2>
      </Reveal>
      <Reveal delay={80}>{children}</Reveal>
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 mt-10 font-serif text-[1.35rem] font-semibold leading-snug text-navy">{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-5 font-sans text-[1.0625rem] leading-[1.8] text-navy/75">{children}</p>;
}

function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-navy">{children}</strong>;
}

const linkCls =
  "text-navy underline decoration-gold-500/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-gold-600";

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="link-arrow group inline-flex items-center gap-2.5 font-sans text-[0.9375rem] font-semibold text-navy transition-colors duration-300 hover:text-navy-600"
    >
      <span className="link-quiet">{children}</span>
      <ArrowRight className="arrow-slide h-[0.8em] w-[0.8em] text-gold-600" />
    </Link>
  );
}

function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-5 space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 font-sans text-[1.0625rem] leading-[1.7] text-navy/75">
          <Check className="mt-[0.45em] h-[0.8em] w-[0.8em] shrink-0 text-gold-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function HowManyInvestorMeetingsPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/how-many-investor-meetings-to-raise-a-round" },
        ])}
      />

      <PageHero label={post.tag} title={post.title}>
        <p className="font-sans text-[0.875rem] text-navy/55">
          By the Investor Signals team · {formatDate(post.date)} · {post.readingTime}
        </p>
      </PageHero>

      <article>
        <div className="container-edge py-12 md:py-16">
          <div className="mx-auto max-w-[46rem]">
            {/* Direct answer callout for readers and answer engines */}
            <div
              className="hero-fade rounded-[3px] border border-navy/10 bg-paper-tint px-7 py-7 md:px-9 md:py-8"
              style={{ "--hf-delay": "480ms" } as React.CSSProperties}
            >
              <p className="eyebrow mb-3">Short answer</p>
              <p className="mb-4 font-sans text-[1.0625rem] leading-[1.8] text-navy">
                <B>There is no fixed number of investor meetings it takes to raise a round.</B> It depends on how much you&apos;re raising, how big a check each investor writes, whether you have a lead investor and how many of the people you meet actually fit. To plan a round of $1M or more, start with the number of investors who need to invest, then work backward using your own results from first meetings to follow-ups to commitments.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                I&apos;m Bryce Holloway, CEO of Investor Signals. For full transparency, we make direct personal introductions between founders, fund managers and investors. The way I see it, the number of meetings on your calendar tells you very little by itself. What matters is who you&apos;re meeting and whether those conversations are moving.
              </p>
            </div>

            <Section label={"The short version"} title={"Why there is no standard number of investor meetings"}>
              <P>You can hear very different answers to this question, and most of them skip the details that decide it. A founder raising from a lead investor who writes most of the round has a very different job from a founder piecing the same round together from small angel checks. A fund manager raising Fund I from LPs has a different process again.</P>
              <P>In <a href="https://www.ycombinator.com/blog/this-brief-guide-is-a-summary-of-what-startup-founders-need-to-know-about-raising-the-seed-funds-critical-to-getting-their-company-off-the-ground" className={linkCls} target="_blank" rel="noopener noreferrer">Y Combinator&apos;s guide to seed fundraising</a>, the author notes that VCs usually need more time and more meetings than angels, and that several partners may be involved in the final decision. YC also says investors seldom commit on the first day they hear a pitch.</P>
              <P>So count two things separately: how many different investors you meet, and how many meetings you have in total. If you meet the same VC firm three times, that&apos;s one investor and three meetings.</P>
            </Section>

            <Section label={"Do the math"} title={"How to estimate how many investors you need"}>
              <P>Start with the amount you still need to raise, not the headline size of the round. Then divide that amount by the check sizes of the investors you&apos;re targeting. The examples below are hypothetical and only show the arithmetic.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Hypothetical round</th>
                      <th className="px-4 py-3.5 font-semibold">Remaining to raise</th>
                      <th className="px-4 py-3.5 font-semibold">Check size assumed</th>
                      <th className="px-4 py-3.5 font-semibold">Investors needed to invest</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">$1M round, starting from zero</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$1M</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$100K</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">10</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">$2M round, with a $1M lead already committed</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$1M</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$250K</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">4</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">$2M round, with a $1M lead already committed</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$1M</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$100K</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">10</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">$3M round, starting from zero</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$3M</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">$500K</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">6</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>That&apos;s only the number of people who say yes and send the money. You&apos;ll need to meet more investors than that, because not every first meeting turns into a second meeting, and not every second meeting turns into an investment.</P>
              <P>Notice what the size of the checks does. If you&apos;re raising $2M and only talking to people who write small checks, you need a lot of yeses. Find out early who could lead the round and who only follows. Our guide on <Link href="/blog/how-to-find-investors-for-your-startup" className={linkCls}>how to find investors for your startup</Link> covers where to build that list.</P>
            </Section>

            <Section label={"Your own numbers"} title={"How to turn first meetings into a realistic plan"}>
              <P>I wouldn&apos;t plan your raise around someone else&apos;s average. Run your own process and measure it. Track every investor through the same stages.</P>
              <CheckList
                items={[
                  <><B>First meetings held:</B> the investor met with you for the first time.</>,
                  <><B>Follow-up meetings:</B> the investor agreed to another conversation or brought in a partner, a colleague or another decision maker.</>,
                  <><B>Diligence:</B> the investor is reviewing your financials, product, references or fund documents.</>,
                  <><B>Committed:</B> the investor has given you a clear commitment, which you should still label as verbal or signed.</>,
                  <><B>Received:</B> the funds have actually arrived.</>,
                  <><B>Passed or stalled:</B> the investor said no, or stopped responding.</>,
                ]}
              />
              <P>After your first group of meetings, look at how many investors moved from one stage to the next. Suppose, as a hypothetical example, you held 10 first meetings with a good fit, 4 investors took a second meeting and 1 committed. Those numbers are too small to predict anything with confidence, but they give you a starting point you can update. If those proportions held, you&apos;d need many more meetings than if half of your first meetings had led to commitments.</P>
              <P>Here&apos;s the formula you can use once you have enough conversations to see a pattern: <B>estimated first meetings still needed = investors still needed ÷ your observed share of first meetings that ended in an investment.</B> Label that estimate as an estimate. Early numbers swing a lot, and a lead investor joining can change the whole picture.</P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">Need more meetings with investors who fit? Book a call with us.</p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">Bring us your materials and tell us where the raise really stands. We will tell you the truth on the first call, including whether our network is a fit.</p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
            </Section>

            <Section label={"Fit"} title={"Why more investor meetings won't fix a bad list"}>
              <P>If most of your meetings are with investors who don&apos;t invest at your stage, in your sector or in your check size, adding more meetings just adds more nos. Before you book anyone, check that they&apos;re investing now and that the opportunity is in their lane.</P>
              <P>VCs are selective. A 2016 <a href="https://www.nber.org/papers/w22587" className={linkCls} target="_blank" rel="noopener noreferrer">NBER working paper on how venture capitalists make decisions</a> surveyed 885 institutional VCs at 681 firms and found that the management team carried more weight in their selection than business characteristics such as product or technology. It&apos;s an older study focused on venture capital, but it&apos;s a reminder that investors judge each opportunity on its own merits, as well as on whether it fits.</P>
              <P>Fit beats volume. Five conversations with investors who fit are worth more than five hundred that don&apos;t go anywhere. If you&apos;re choosing between doing this yourself and paying someone for volume, read <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>warm investor introductions vs. cold outreach</Link>.</P>
            </Section>

            <Section label={"Scheduling"} title={"How to schedule investor meetings during a raise"}>
              <P>Paul Graham, in <a href="https://www.paulgraham.com/fr.html" className={linkCls} target="_blank" rel="noopener noreferrer">How to Raise Money</a>, advises talking to investors in parallel rather than one after another, while giving more attention to the most promising ones. He also advises never leaving an investor meeting without asking what happens next.</P>
              <P>I&apos;d take that and run it simply. Group your first meetings into a reasonably tight period. Keep a few hours each week to review what you heard and fix the story. And at the end of every meeting, ask what the investor needs before they can decide, who else is involved and when they expect to get back to you.</P>
              <P>If you have cofounders, decide who owns fundraising. The rest of the team still has to run the company. For the calendar side of this, see <Link href="/blog/how-long-does-it-take-to-raise-a-seed-round" className={linkCls}>how long it takes to raise a seed round</Link>, and for what to bring into each conversation, see <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>how to prepare for an investor meeting</Link>.</P>
            </Section>

            <Section label={"Warning signs"} title={"What to do if you're taking meetings but not getting commitments"}>
              <P>Don&apos;t automatically add more meetings. Look at where the conversations stop.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">What you&apos;re seeing</th>
                      <th className="px-4 py-3.5 font-semibold">What it may mean</th>
                      <th className="px-4 py-3.5 font-semibold">What to change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Few investors agree to a first meeting</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Your targeting is off, or your materials don&apos;t make the opportunity clear</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Narrow the list to investors who fit and rewrite the opening of your deck</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">First meetings rarely lead to a second one</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">The story, the evidence or the ask isn&apos;t landing</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Review your notes for repeated questions and answer them earlier</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Investors keep asking for another meeting</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Interest may be real, or the investor may be curious without intending to invest</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Ask directly about their decision process and timeline</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Every investor follows, nobody leads</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You&apos;re mostly talking to investors who wait for a lead</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Spend more time finding investors who can lead</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">The same investors give the same objection</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">There&apos;s a recurring concern about the business or the terms</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Address the concern honestly, or reconsider the timing or size of the raise</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>Repeated questions are useful. If several investors ask you the same thing, stop treating it as a one-off and build the answer into your pitch. And treat actions as stronger evidence than compliments. As Paul Graham puts it in the same essay, judge where you stand by what investors do, not by what they say.</P>
            </Section>

            <Section label={"Fund managers"} title={"How many LP meetings does it take to raise a fund?"}>
              <P>For an emerging fund manager raising Fund I, II or III, the same math applies, with a few differences. Work out how much you need for your first close and for your final close, then compare those amounts with the commitments the LPs you&apos;re talking to actually make. Identify the LPs who can decide on their own and the ones who need an investment committee.</P>
              <P>LP diligence can involve a lot of detail beyond the first meeting. The Institutional Limited Partners Association publishes a <a href="https://ilpa.org/due-diligence-questionnaire/" className={linkCls} target="_blank" rel="noopener noreferrer">due diligence questionnaire</a> meant to standardize the key areas investors ask about when they review fund managers. Having your answers ready means a second meeting doesn&apos;t turn into weeks of digging up documents.</P>
              <P>Also ask whether the LP is still allocating this year. A polite meeting with someone who has finished allocating won&apos;t help your count. Read more about <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>how emerging fund managers find LPs</Link>.</P>
            </Section>

            <Section label={"Hiring help"} title={"When should you hire help to get investor meetings?"}>
              <P>Hiring help makes sense when the problem is access. Your materials are in decent shape, the investors who fit are responding well, and you simply don&apos;t know enough of them. It makes less sense if investors are already meeting you and consistently raising the same unresolved concern. Fix that first.</P>
              <P>Before you hire anyone, find out exactly what you&apos;re paying for. Some firms charge a flat fee, some charge a monthly retainer and some take a success fee. Compare them in <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>what an investor introduction firm costs</Link>, and use our list of questions for <Link href="/blog/how-to-vet-a-fundraising-firm" className={linkCls}>how to vet a fundraising firm</Link>. Walk away from anyone who promises that a certain number of meetings will get your round closed.</P>
            </Section>

            <Section label={"Where we fit"} title={"How Investor Signals helps you spend time on the right investor meetings"}>
              <P><B>Introduced, never blasted.</B> We learn your opportunity in one working session, then personally bring it to a handful of investors chosen for it. Nothing goes out in your name. Every introduction is double opt-in: you approve each investor, and the investor reviews the materials and decides whether to meet. A meeting only gets booked once the investor has asked for it.</P>
              <P>We work with <Link href="/for-startups" className={linkCls}>founders raising $1M and up</Link>, from early stage through growth, and with <Link href="/for-fund-managers" className={linkCls}>fund managers raising a first, second or third fund</Link>. Before each meeting you get a briefing on the person across the table. If an investor passes, we tell you and, where we can, why.</P>
              <P>It&apos;s one flat engagement fee, scoped on the first call and agreed before we start. No success fees, no percentage of your round and no equity. We don&apos;t guarantee that you&apos;ll raise. The decision is always the investor&apos;s. You can read more in our <Link href="/faq" className={linkCls}>FAQ</Link>.</P>
              <P>If you know roughly how many investors you still need and you want to meet ones who fit, <Link href="/request-an-introduction" className={linkCls}>request an introduction</Link>. Bring your materials and straight answers about where the raise stands.</P>
            </Section>

            <Section label="FAQ" title="Frequently asked questions">
              <div className="divide-y divide-navy/10 border-y border-navy/10">
                {FAQS.map((item) => (
                  <div key={item.q} className="py-6">
                    <h3 className="mb-2.5 font-serif text-[1.2rem] font-semibold leading-snug text-navy">
                      {item.q}
                    </h3>
                    <p className="font-sans text-[1.025rem] leading-[1.75] text-navy/75">{item.a}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <ArrowLink href="/request-an-introduction">Book a call to request an introduction</ArrowLink>
              </div>
              <p className="mt-6 font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
            </Section>

            <p className="mt-16 border-t border-navy/10 pt-8 font-sans text-[0.8125rem] leading-[1.7] text-navy/50">
              Investor Signals arranges introductions and is not a broker-dealer or investment adviser. Nothing
              here is investment or legal advice, and we do not guarantee that any raise will close. All investment
              decisions are made solely by the parties involved.
            </p>
          </div>
        </div>
      </article>

      <section className="border-t border-navy/10">
        <div className="container-edge py-14 md:py-16">
          <div className="mx-auto max-w-[46rem]">
            <Reveal>
              <p className="eyebrow mb-6">Keep reading</p>
              <ul className="space-y-3">
                {[
                  { href: "/for-startups", label: "Investor introductions for founders raising $1M and up" },
                  { href: "/for-fund-managers", label: "LP introductions for fund managers" },
                  { href: "/faq", label: "FAQ: how our investor introductions work" },
                  { href: "/blog/how-long-does-it-take-to-raise-a-seed-round", label: "How long does it take to raise a seed round? A timeline for a $1M+ round" },
                  { href: "/blog/how-to-find-investors-for-your-startup", label: "How to find investors for your startup: ways to raise $1M+ compared" },
                  { href: "/blog/how-to-vet-a-fundraising-firm", label: "How to vet a fundraising firm or investor introduction service: red flags and questions to ask" },
                  { href: "/blog/how-to-prepare-for-an-investor-meeting", label: "How to prepare for an investor meeting (founders raising $1M+)" },
                  { href: "/blog/how-emerging-fund-managers-find-lps", label: "How emerging fund managers find LPs and family offices (Fund I, II and III)" },
                  { href: "/blog/warm-investor-introductions-vs-cold-outreach", label: "Warm investor introductions vs. cold outreach: what actually gets meetings" },
                  { href: "/blog/investor-introduction-firm-cost", label: "What an investor introduction firm costs: flat fee vs. success fee vs. retainer" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-sans text-[1.0625rem] leading-[1.7] text-navy underline decoration-gold-500/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-gold-600"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <NewsletterCta />
      <ClosingCta />
    </>
  );
}
