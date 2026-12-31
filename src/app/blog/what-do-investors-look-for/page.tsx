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

const post = getPost("what-do-investors-look-for")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/what-do-investors-look-for",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    "q": "What do investors look for in a startup?",
    "a": "Investors look for a strong team, a clear explanation of a real problem, evidence of demand, a market that can support a meaningful return and a specific fundraising ask. The startup also has to fit the investor's stage, sector, check size and current investing activity."
  },
  {
    "q": "What makes an investor agree to a first meeting?",
    "a": "An investor is more likely to agree to a first meeting when the opportunity fits what they're currently investing in and they can quickly understand the team, the evidence and the ask. A personal introduction from someone the investor trusts can also give them a reason to look."
  },
  {
    "q": "Can a pre-revenue startup get investor meetings?",
    "a": "Yes, some investors meet pre-revenue startups, depending on their stage focus and investment strategy. Without revenue, founders need to show other evidence, such as customer research, pilots or technical progress, and explain clearly why their team is right to build the company."
  },
  {
    "q": "Is there a minimum amount of traction needed to raise $1M?",
    "a": "There is no single traction requirement that every investor applies to a $1M round. Expectations vary by industry, stage and investor, so compare yourself with similar companies at your stage and target investors who invest at that stage."
  },
  {
    "q": "What do LPs look for in a first-time fund manager?",
    "a": "LPs look for a clear investment strategy, a believable edge in sourcing and selecting deals, relevant experience and a team they trust to operate the fund. First-time managers should explain their exact role in prior investments and how their fund's terms are structured."
  },
  {
    "q": "Does an investor meeting through Investor Signals mean the investor will invest?",
    "a": "No. An Investor Signals introduction means the investor read the materials and asked to meet. The investor makes their own decision about whether to invest, and Investor Signals does not guarantee that any raise will close."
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

export default function WhatDoInvestorsLookForPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/what-do-investors-look-for" },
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
                <B>What investors look for before taking a meeting is fit with what they invest in right now, a team they believe in, one clear story, evidence that the story is working and a specific ask.</B> For a founder raising $1M or more, that evidence is usually traction, or a convincing explanation of why the opportunity is real if the company is pre-revenue. For an emerging fund manager, it&apos;s a distinct strategy and a track record the LP can evaluate. A meeting itself is not a commitment to invest.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                I&apos;m Bryce Holloway, CEO of Investor Signals. For full transparency, we personally introduce founders and fund managers to investors, and the investors read the materials before they decide whether to meet. So this is the question we deal with every week.
              </p>
            </div>

            <Section label={"The first filter"} title={"Does this fit what the investor is investing in right now?"}>
              <P>Before an investor gets into the details of your business, they&apos;re checking whether you belong in their lane. What stage are you at? What sector? How much are you raising, and does that match the checks they write? Do they have capital to put to work this quarter?</P>
              <P>You can have a great company and still get a no because the answer to one of those questions is wrong. That doesn&apos;t mean the business is bad. It means you sent it to the wrong person.</P>
              <P>The way I see it, fit beats volume. Five conversations with investors who actually want to see what you&apos;re building are worth more than five hundred that don&apos;t go anywhere. And be careful about reading a lot into a calendar invite. Some investors will take a meeting out of curiosity when they aren&apos;t deploying. Ask early whether they&apos;re investing at your stage right now.</P>
              <P>Our network includes individual angels, family offices, funds and syndicates. Every investor joined by signed agreement and told us what they want to see, and each quarter we check in on who is deploying. You can do a version of this yourself. Look at who backed companies one stage ahead of you, see what those investors have done recently and read how they describe their own focus. Our guide on <Link href="/blog/how-to-find-investors-for-your-startup" className={linkCls}>how to find investors for your startup</Link> covers where to build that list.</P>
            </Section>

            <Section label={"The team"} title={"Why do investors care so much about the team?"}>
              <P>Investors want to understand why you and your cofounders are the people to build this. In a 2016 <a href="https://www.nber.org/papers/w22587" className={linkCls} target="_blank" rel="noopener noreferrer">NBER working paper on how venture capitalists make decisions</a>, researchers surveyed 885 institutional VCs at 681 firms. The VCs considered the management team more important than business characteristics such as product or technology. That&apos;s an older study of venture capital specifically, but it&apos;s a useful reminder of where to spend your time.</P>
              <P>Don&apos;t just list titles and logos. Tell the investor what you did before that matters here, what you&apos;ve learned from customers and who else on the team covers what you don&apos;t.</P>
              <P>If you&apos;re pre-revenue, the team and the way you present carry even more weight. You don&apos;t have the numbers to fall back on, so you need to paint a clear picture of why this is a good opportunity and why the investor is seeing it early. Honesty helps more than polish here. If there&apos;s a gap on the team, say so and explain how you plan to fill it.</P>
            </Section>

            <Section label={"The story"} title={"Can the investor understand the opportunity in one read?"}>
              <P>Leading with your strongest fact makes the rest of the deck easier to follow. If you&apos;re bootstrapped and generating revenue, say that up front. Don&apos;t bury it behind a long history of the company.</P>
              <P>And tell one story. Say you&apos;re running a services business, building your own software and planning a new product line. That can be a perfectly reasonable plan for the money, but three businesses in one deck can read like you haven&apos;t decided yet. Lead with the piece that has the biggest upside, then show how the other pieces support it or lower the risk.</P>
              <P>Some founders go through every feature, every integration and the whole roadmap. The investor wants to know who the customer is, why that customer needs this now and how this becomes a much bigger business. <a href="https://www.ycombinator.com/blog/this-brief-guide-is-a-summary-of-what-startup-founders-need-to-know-about-raising-the-seed-funds-critical-to-getting-their-company-off-the-ground" className={linkCls} target="_blank" rel="noopener noreferrer">Y Combinator&apos;s guide to seed fundraising</a> puts it similarly: investors want a compelling idea, confidence that the founders can carry it out and an opportunity that is real and large enough. It&apos;s not the design of the deck that makes the difference. It&apos;s whether someone who doesn&apos;t know your industry can repeat back what you do.</P>
              <P>Know your competition too. An investor who knows your category may know the other companies in it, so say who they are and why customers choose you.</P>
            </Section>

            <Section label={"The evidence"} title={"What traction do investors look for?"}>
              <P>The traction investors look for depends on your stage and the kind of business you&apos;re building. There&apos;s no single number that gets everyone a meeting. Y Combinator notes that for most founders, a compelling story isn&apos;t enough on its own: investors usually want to see an idea, a product and some customer adoption.</P>
              <P>Pick the evidence that best matches where you are today, and label clearly what&apos;s already happened versus what you expect to happen.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Where you are</th>
                      <th className="px-4 py-3.5 font-semibold">What to show</th>
                      <th className="px-4 py-3.5 font-semibold">How to present it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Pre-revenue company</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Customer research, pilots, technical progress, letters of intent</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Separate interest from signed commitments, and name the next milestone that would prove demand</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Early revenue</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Revenue, growth over time, repeat customers, retention</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Use actual figures and explain what drives growth</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Growth stage</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Revenue quality, margins, customer acquisition, cash burn</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Show how new capital changes those numbers</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">First-time fund</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Prior investments you were responsible for, pipeline, strategy</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Say exactly what your role was in each result</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Second or third fund</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Performance of existing funds, realizations, LP reporting</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Keep realized and unrealized results separate</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>Don&apos;t round a pilot up into a customer, and don&apos;t present a conversation as a commitment. If an investor finds one number that doesn&apos;t hold up, they&apos;ll question the rest.</P>
            </Section>

            <Section label={"The ask"} title={"Is your fundraising ask clear?"}>
              <P>Investors want to know how much you&apos;re raising, what the money will be used for and what you&apos;ll have achieved by the time it&apos;s spent. If your deck doesn&apos;t show how the money gets split, expect to get that question in the first meeting. Put the allocation on the slide.</P>
              <P>Be ready to explain the valuation too. As a simple hypothetical, if you&apos;re asking for $2 million for 10% of the company, you&apos;re implying a $20 million valuation after the investment. Be able to say why that&apos;s reasonable compared with similar raises.</P>
              <P>Also explain how an investor could eventually get their money back. That could be an acquisition by a specific type of buyer or another exit path. Naming the kinds of companies that might buy you is more useful than writing &quot;strategic acquisition&quot; and moving on.</P>
              <P>And think about whether you should raise equity at all. If you&apos;re profitable, debt or a strategic partner may make more sense. I&apos;ll tell a founder that on the first call if it&apos;s what I think.</P>
              <P>If you&apos;re weighing whether to raise on your own or get help, read about <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>what an investor introduction firm costs</Link> and <Link href="/blog/how-to-vet-a-fundraising-firm" className={linkCls}>how to vet a fundraising firm</Link>.</P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">Not sure which investors fit your raise? Book a call with us.</p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">Bring us your materials and tell us where the raise really stands. We will tell you the truth on the first call, including whether our network is a fit.</p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
            </Section>

            <Section label={"Different investors"} title={"What do different types of investors look for?"}>
              <P>Every investor has their own criteria, so treat this as a starting point for your research rather than a fixed set of rules.</P>
              <P>The <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/early-stage-investors" className={linkCls} target="_blank" rel="noopener noreferrer">SEC&apos;s overview of early-stage investors</a> describes angel investors as generally high-net-worth individuals who invest their own money directly in emerging businesses, and notes that angels often come together in syndicates.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Investor</th>
                      <th className="px-4 py-3.5 font-semibold">What to make clear to them</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Angel investors</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Why you understand the problem, what you&apos;ve done so far and how their experience could help</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Venture capital funds and syndicates</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">How large the opportunity can get, the team&apos;s ability to execute and whether the round fits the fund&apos;s stage and check size</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Family offices</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Why the opportunity fits their interests and time horizon, and how you think about risk</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Limited partners backing a fund</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Your strategy, your edge in finding deals, your track record, your team and the fund&apos;s terms</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>Family offices can have patient capital and room for opportunities that a fund mandate can&apos;t hold. Some care about the mission of the company as much as the return. Others are focused on a specific sector where the decision maker has experience. Find out which kind you&apos;re talking to before you assume.</P>
            </Section>

            <Section label={"Fund managers"} title={"What do LPs look for in an emerging fund manager?"}>
              <P>LPs are deciding whether to trust you with money you&apos;ll then invest on their behalf, so they look at you as a manager, not just at one deal. An LP audience is different from a founder audience. Don&apos;t hand them a startup-style pitch and hope it translates.</P>
              <P>Make these points easy to find:</P>
              <CheckList
                items={[
                  <><B>Strategy:</B> what you invest in, at what stage, in what size and what you won&apos;t invest in.</>,
                  <><B>Edge:</B> why you see deals or win deals that other managers don&apos;t.</>,
                  <><B>Track record:</B> which investments you made and what your role was. If you&apos;re raising a first fund, be precise about deals you led versus deals you supported.</>,
                  <><B>Team and operations:</B> who makes decisions, how you handle conflicts and how you report to LPs.</>,
                  <><B>Fund terms and status:</B> the target size, fees, timing and where the raise stands.</>,
                ]}
              />
              <P>The <a href="https://ilpa.org/due-diligence-questionnaire/" className={linkCls} target="_blank" rel="noopener noreferrer">Institutional Limited Partners Association&apos;s due diligence questionnaire</a> standardizes the key areas investors ask about when conducting diligence on fund managers. It&apos;s worth reading so you know what a later diligence process can cover.</P>
              <P>Timing matters a lot with LPs. A family office may like your strategy and still have finished allocating for the year. That&apos;s why we check in every quarter with the family offices and LPs in our network on what they&apos;re allocating to. For more on reaching them, see <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>how emerging fund managers find LPs</Link> and our <Link href="/for-fund-managers" className={linkCls}>LP introductions for fund managers</Link>.</P>
            </Section>

            <Section label={"If they pass"} title={"What should you do if investors won't take a meeting?"}>
              <P>Separate a fit problem from a story problem. If the investors who pass are outside your stage, sector or check size, change who you&apos;re approaching. If investors who are a good fit keep passing for the same reason, look at your materials or at the business itself.</P>
              <P>Ask for the reason when you can, but don&apos;t expect everyone to give one. When an investor in our network passes before a meeting, we tell you they passed and, where we can, why. One pass is one opinion. The same feedback from several well-matched investors is worth acting on.</P>
              <P>If you need more traction, it can be better to wait and hit the next milestone than to keep asking. Keep those investors posted on real progress in the meantime. Our guide on <Link href="/blog/how-long-does-it-take-to-raise-a-seed-round" className={linkCls}>how long it takes to raise a seed round</Link> helps you plan for that time, and <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>how to prepare for an investor meeting</Link> picks up once a meeting is booked.</P>
            </Section>

            <Section label={"Where we fit"} title={"How Investor Signals gets your raise in front of investors who fit"}>
              <P><B>Introduced, never blasted.</B> We learn your opportunity in one working session, then bring it to a handful of investors chosen for it. Nothing goes out in your name. The investors review the materials and decide whether they want to meet, and a meeting only gets booked once the investor has asked for it.</P>
              <P>We work with <Link href="/for-startups" className={linkCls}>founders raising $1M and up</Link>, from early stage through growth, and with fund managers raising a first, second or third fund. Before each meeting you get a briefing on the person across the table. For founders, we also rework the narrative and the deck and rehearse the hardest questions.</P>
              <P>It&apos;s one flat engagement fee, scoped on the first call and agreed before we start. No success fees, no percentage of your round and no equity. We don&apos;t guarantee that you&apos;ll raise. The decision is always the investor&apos;s. You can compare this with other approaches in <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>warm investor introductions vs. cold outreach</Link>, or read our <Link href="/faq" className={linkCls}>FAQ</Link>.</P>
              <P>If you want an honest read on whether your raise fits our network, <Link href="/request-an-introduction" className={linkCls}>request an introduction</Link>. Bring your materials and straight answers about where the raise stands.</P>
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
