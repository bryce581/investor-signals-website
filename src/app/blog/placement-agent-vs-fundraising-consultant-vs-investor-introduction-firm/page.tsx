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

const post = getPost("placement-agent-vs-fundraising-consultant-vs-investor-introduction-firm")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/placement-agent-vs-fundraising-consultant-vs-investor-introduction-firm",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    "q": "What's the difference between a placement agent, a fundraising consultant and an investor introduction firm?",
    "a": "A placement agent markets a private offering and helps place securities with investors, usually for a fee tied to the capital raised. A fundraising consultant advises on strategy, materials and preparation. An investor introduction firm introduces founders or fund managers to investors who may fit their raise."
  },
  {
    "q": "Do I need to hire a firm to raise $1 million?",
    "a": "No. You can raise $1 million or more through your own network and other channels. Hiring help makes sense when you have a specific gap, such as unclear materials, too few investors who fit, or a need for a registered firm to help place the offering."
  },
  {
    "q": "When should an emerging fund manager use a placement agent?",
    "a": "A placement agent can make sense for a fund manager who wants a registered firm to market the fund, particularly to institutional LPs, if the agent is willing to take on a fund of that size and stage. Emerging managers can also use a consultant for preparation or an introduction firm for personal LP introductions."
  },
  {
    "q": "Can a fundraising consultant make investor introductions?",
    "a": "Some fundraising consultants do, and some only provide advice. Ask what each proposal includes. The SEC considers a firm's actual activities and compensation when determining whether it needs to register as a broker, so review any arrangement with your own counsel."
  },
  {
    "q": "Can I use more than one type of fundraising firm?",
    "a": "Yes, if the contracts allow it. Check for exclusivity and for clauses that give a firm credit for investors brought in by someone else. A common sequence is to prepare your materials first and then start meeting investors."
  },
  {
    "q": "How does Investor Signals charge for investor introductions?",
    "a": "Investor Signals charges one flat engagement fee, agreed before starting, with no success fees and no equity. Introductions are personal and double opt-in. Investor Signals does not guarantee funding, because each investor makes their own decision."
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

export default function PlacementAgentComparisonPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/placement-agent-vs-fundraising-consultant-vs-investor-introduction-firm" },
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
                <B>Hire for the part of the raise you&apos;re actually stuck on.</B> For a $1M+ raise, consider a placement agent if you want a registered firm to market and help place your securities, a fundraising consultant if you need to fix your story and materials, and an investor introduction firm if you&apos;re ready and need to meet more investors who fit. If your own network is already producing good investor meetings, you may not need to hire anyone yet.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                I&apos;m Bryce Holloway, CEO of Investor Signals. For full transparency, we&apos;re an investor introduction firm, so I have a point of view here. I&apos;ll still tell you where each option makes sense, because we&apos;d rather you call us when we&apos;re the right fit.
              </p>
            </div>

            <Section label={"The diagnosis"} title={"What kind of fundraising help do you need?"}>
              <P>These three labels overlap. Some consultants also make introductions, and some introduction firms help with your deck. Before you compare firms, look at where your raise is getting stuck.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Where your raise stands</th>
                      <th className="px-4 py-3.5 font-semibold">What I&apos;d consider first</th>
                      <th className="px-4 py-3.5 font-semibold">What usually won&apos;t fix it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">You already know plenty of investors who fit, and they&apos;re taking meetings</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Raise on your own</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Paying someone to reach more of the same people</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Investors are meeting you, but they don&apos;t understand the business or the ask</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">A fundraising consultant, or fix the materials yourself first</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Adding more meetings before the story is clear</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Your materials are ready, and the investors who fit like what they see, but you&apos;ve run out of people to talk to</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">An investor introduction firm</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Another rewrite of a deck that already works</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">You want an outside firm to market the offering and take part in placing the securities</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">A registered placement agent</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Hiring a consultant or introduction firm and expecting it to run the transaction</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>If you&apos;re not sure which row you&apos;re in, look at your last few conversations. Did investors ask to meet again? Did they ask the same question you couldn&apos;t answer? Or are you mostly waiting to hear back from first emails? Those answers tell you a lot more than the name on a firm&apos;s website.</P>
            </Section>

            <Section label={"Side by side"} title={"Placement agent vs. fundraising consultant vs. investor introduction firm"}>
              <P>The table below describes how these firms commonly work. Individual firms differ, so judge each one by its written proposal.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold"></th>
                      <th className="px-4 py-3.5 font-semibold">Placement agent</th>
                      <th className="px-4 py-3.5 font-semibold">Fundraising consultant</th>
                      <th className="px-4 py-3.5 font-semibold">Investor introduction firm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Main job</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Markets a private offering to investors and helps place the securities</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Advises on positioning, materials, preparation and the fundraising process</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Makes direct introductions to investors who may fit the raise</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Common payment</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Typically a percentage of the capital raised, sometimes with a retainer</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Usually a project fee or monthly retainer, sometimes plus a success fee</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Varies. Investor Signals charges one flat engagement fee, with no success fees and no equity</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Role in the transaction</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Can participate in soliciting investors and executing the transaction, within its registration</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Depends on the consultant. Ask where the work stops</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Investor Signals does not solicit, recommend or negotiate investments</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Best fit</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Larger or complex raises, including funds seeking institutional LPs</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Founders and fund managers who need help getting ready</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Founders and fund managers who are ready but lack access to investors who fit</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Main tradeoff</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">The cost grows with the amount raised, and the contract may limit who else you work with</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Advice alone doesn&apos;t get you in front of new investors</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You still run the meetings and handle the terms yourself</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            <Section label={"Placement agents"} title={"When does a placement agent make sense?"}>
              <P>A placement agent makes sense when you want someone to take an active role in selling the offering, and the size and type of your raise are ones that agent wants to take on. For example, a fund manager targeting large institutional LPs may want a firm that already works with those institutions.</P>
              <P>The SEC&apos;s <a href="https://www.sec.gov/about/divisions-offices/division-trading-markets/division-trading-markets-compliance-guides/guide-broker-dealer-registration" className={linkCls} target="_blank" rel="noopener noreferrer">Guide to Broker-Dealer Registration</a> names people who act as &quot;placement agents&quot; for private placements among those who may need to register as brokers. It also says that selling securities in a private placement under Regulation D doesn&apos;t exempt the placement agent from broker-dealer registration.</P>
              <P>Before you sign with a placement agent, ask whether its investors match the size and stage of your raise. Ask who at the firm will actually work on it. Then read the terms on exclusivity, and check whether you&apos;d still owe a fee for investors you find yourself or for money that comes in after the engagement ends.</P>
              <P>The fee structure matters too. When a firm earns a percentage only if the deal closes, that firm and the founder can want slightly different things near the end. The firm earns its commission when the deal closes. If the terms on offer are worse than you wanted, you may be better off walking away. That doesn&apos;t make placement agents a bad choice. It means you should stay involved in every decision about your terms. We compare these incentives in <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>what an investor introduction firm costs</Link>.</P>
            </Section>

            <Section label={"Fundraising consultants"} title={"When should you hire a fundraising consultant?"}>
              <P>Hire a fundraising consultant when the problem is your preparation. Maybe people keep misreading what your company does. Maybe your financial model doesn&apos;t hold up to questions, or you&apos;re raising your first fund and your materials still read like a startup deck.</P>
              <P>A good consultant can help you settle on one story, clean up the deck and rehearse the hard questions. That&apos;s useful, and sometimes it&apos;s all you need. You can also do a lot of this work yourself with our guide on <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>how to prepare for an investor meeting</Link>.</P>
              <P>The question to ask a consultant is simple: when your work is done, what exactly do I have? Get the deliverables in writing. If the proposal mentions access to investors, ask whether that means personal introductions, a list of names or emails sent on your behalf. Those are very different services.</P>
              <P>If investors are already telling you your story is clear and your only problem is finding more of them, a consultant won&apos;t fix that on its own.</P>
            </Section>

            <Section label={"Introduction firms"} title={"When is an investor introduction firm the right choice?"}>
              <P>An investor introduction firm fits when you&apos;re ready to talk to investors and need to meet more of the right ones. You keep control of the conversation, and the firm gets you into the room.</P>
              <P><a href="https://www.ycombinator.com/blog/this-brief-guide-is-a-summary-of-what-startup-founders-need-to-know-about-raising-the-seed-funds-critical-to-getting-their-company-off-the-ground" className={linkCls} target="_blank" rel="noopener noreferrer">Y Combinator&apos;s guide to seed fundraising</a> says that, aside from events like demo day, the best way to meet a venture capitalist or an angel is a warm introduction. Start with your own network. If that network has run dry, an introduction firm can extend it.</P>
              <P>Not every firm that sells &quot;introductions&quot; works the same way. Some run outreach campaigns and call the replies introductions. Others present your opportunity personally to investors they know. Ask whether anything goes out in your name and whether the investor agrees to meet before the meeting is booked. Our comparison of <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>warm investor introductions vs. cold outreach</Link> goes into the difference.</P>
              <P>Introduction firms are also a poor fit if what you want is the highest possible volume of meetings, or if you need someone else to market the offering and negotiate the deal for you.</P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">Need to meet more investors who fit? Book a call with us.</p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">Bring us your materials and tell us where the raise really stands. We will tell you the truth on the first call, including whether our network is a fit.</p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
            </Section>

            <Section label={"Fund managers"} title={"Which option fits an emerging fund manager?"}>
              <P>If you&apos;re raising a first, second or third fund, the same choice applies, but you&apos;re talking to LPs. Their questions are about your strategy, your team, your track record and your fund terms.</P>
              <P>Start by writing down which LPs you want. If you need large institutional allocators and have a placement agent willing to take on your fund, it&apos;s worth comparing that proposal with the alternatives. If your target LPs are mostly family offices and individuals, personal introductions may be enough. If you&apos;re still working out how to explain the fund, spend time on preparation first, either with a consultant or on your own.</P>
              <P>Whatever you choose, have your diligence materials ready before LPs start taking meetings. The <a href="https://ilpa.org/due-diligence-questionnaire/" className={linkCls} target="_blank" rel="noopener noreferrer">ILPA Due Diligence Questionnaire</a> is a standardized set of questions that investors use during diligence on fund managers, and it&apos;s a useful checklist for getting ready. For more on reaching allocators, read <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>how emerging fund managers find LPs</Link>.</P>
            </Section>

            <Section label={"The rules"} title={"How do you check what a fundraising firm is allowed to do?"}>
              <P>Look at what the firm does and how it gets paid, not just what it calls itself. The SEC guide says it looks at the activities a person or business actually performs to determine whether it&apos;s a broker. It lists finding investors for issuers, &quot;even in a &apos;consultant&apos; capacity,&quot; as an activity that may require registration. Among the questions it raises are whether the person participates in solicitation, negotiation or execution of a transaction, and whether compensation depends on the outcome or size of the deal.</P>
              <P>If a firm tells you it&apos;s a registered broker, check the firm and the individual on FINRA&apos;s <a href="https://www.finra.org/investors/investing/working-with-investment-professional/about-brokercheck" className={linkCls} target="_blank" rel="noopener noreferrer">BrokerCheck</a>, a free tool for researching brokers and brokerage firms. If it tells you it isn&apos;t a broker, ask exactly what it will and won&apos;t do during your raise. Have your own counsel review the arrangement. This is general information, not legal advice.</P>
            </Section>

            <Section label={"Before you decide"} title={"How to compare proposals from different fundraising firms"}>
              <P>Put every proposal next to the others and write down the same few things for each one.</P>
              <CheckList
                items={[
                  <><B>The work:</B> what the firm delivers, and who personally does it.</>,
                  <><B>The investors:</B> which types of investors the firm can reach, and whether those investors are investing in your stage and sector now.</>,
                  <><B>The approach:</B> who contacts investors, how, and whether you approve each investor first.</>,
                  <><B>The total cost:</B> every fee, retainer, expense, success fee, equity or carry request, and exactly what triggers each one.</>,
                  <><B>The restrictions:</B> exclusivity, how long the contract lasts, how you can end it and any fees that continue afterward.</>,
                  <><B>The promises:</B> what is committed in writing, and confirmation that nobody is guaranteeing funding.</>,
                ]}
              />
              <P>You can combine options, but do it in order. Get ready first, then meet investors. If you hire more than one firm at the same time, check that neither contract gives that firm exclusivity or claims credit for investors the other one brings in. Once you have a shortlist, use our guide on <Link href="/blog/how-to-vet-a-fundraising-firm" className={linkCls}>how to vet a fundraising firm</Link> before you sign.</P>
            </Section>

            <Section label={"Raising on your own"} title={"Should you just raise the money yourself?"}>
              <P>Sometimes, yes. If you know enough investors who fit, and you have the time to reach them and prepare for each meeting, raising on your own saves you the fee. Other routes include accelerators, platforms and direct outreach, which we cover in <Link href="/blog/how-to-find-investors-for-your-startup" className={linkCls}>how to find investors for your startup</Link>.</P>
              <P>The cost of doing it yourself is your time and the length of the process. Think about how many of the investors you still need are people you can reach today. If the answer is very few, waiting has a cost too. Our <Link href="/blog/how-long-does-it-take-to-raise-a-seed-round" className={linkCls}>fundraising timeline guide</Link> helps you plan around that.</P>
            </Section>

            <Section label={"Where we fit"} title={"How Investor Signals works with founders and fund managers"}>
              <P>We make direct, personal investor introductions. <B>Introduced, never blasted.</B> We start with one working session on your raise, then bring the opportunity to a handful of investors chosen for it. Nothing goes out in your name.</P>
              <P>Every introduction is double opt-in. You approve each investor, and that investor reviews your materials and decides whether to meet. A meeting only gets booked once the investor has asked for it. Before the meeting, you get a briefing on the person you&apos;re meeting.</P>
              <P>We work with <Link href="/for-startups" className={linkCls}>founders raising $1M and up</Link> and with <Link href="/for-fund-managers" className={linkCls}>fund managers raising a first, second or third fund</Link>. We also help founders rework their narrative and deck and help fund managers sharpen their story for LPs.</P>
              <P>It&apos;s one flat engagement fee, agreed before we start. No success fees, no percentage of your round and no equity. We&apos;re not a broker-dealer. We don&apos;t solicit, recommend or negotiate investments, and we don&apos;t guarantee that you&apos;ll raise. The decision is always the investor&apos;s. More answers are in our <Link href="/faq" className={linkCls}>FAQ</Link>.</P>
              <P>If you&apos;re stuck between these options, <Link href="/request-an-introduction" className={linkCls}>book a call with us</Link>. Tell us where the raise stands and we&apos;ll give you an honest answer about whether our network fits.</P>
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
