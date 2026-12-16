import type { Route } from '@/lib/router';

export interface BlogSection {
  h2: string;
  paragraphs?: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  route: Route;
  title: string;
  metaTitle: string;
  description: string;
  datePublished: string;
  dateModified: string;
  readMinutes: number;
  category: string;
  intro: string[];
  sections: BlogSection[];
  faqs?: { q: string; a: string }[];
  relatedLinks: { to: Route; title: string; description: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'compound-interest-guide',
    route: '/blog/compound-interest-guide',
    title: 'The Complete Guide to Compound Interest',
    metaTitle: 'Compound Interest: The Complete Guide (2026) | FinCalc',
    description:
      'How compound interest works, why time beats timing, the rule of 72, and the five most common mistakes investors make. A complete, jargon-free guide.',
    datePublished: '2026-11-01',
    dateModified: '2026-12-10',
    readMinutes: 8,
    category: 'Investing',
    intro: [
      'Compound interest has been called the eighth wonder of the world, and for good reason: it is the mechanism that turns modest, consistent saving into serious wealth. Einstein reportedly called it the most powerful force in the universe — and while that quote is likely apocryphal, the math behind it is very real.',
      'This guide explains what compounding actually is, why starting early matters so much more than saving more, and the mistakes that quietly cost investors the most.',
    ],
    sections: [
      {
        h2: 'What is compound interest?',
        paragraphs: [
          'Simple interest pays only on your original deposit. Compound interest pays on your deposit plus every dollar of interest it has already earned. Your money earns returns, and then those returns earn returns.',
          'Put $10,000 in an account at 7% and in year one you earn $700 — same as simple interest. But in year two you earn $749, because the $700 from year one is now working too. By year ten, your annual interest is over $1,300. The curve steepens because the base keeps growing.',
        ],
      },
      {
        h2: 'The rule of 72',
        paragraphs: [
          'Want to know how fast money doubles without a calculator? Divide 72 by your annual return. At 7%, money doubles roughly every 10.3 years. At 3%, every 24 years. This is why the difference between a 1% and a 7% return is not "a bit more money" — it is a different life.',
          'The same rule works in reverse for inflation: at 3% inflation, your purchasing power halves in about 24 years. Cash under the mattress is a slow leak.',
        ],
      },
      {
        h2: 'Time in the market beats timing the market',
        list: [
          'Investor A invests $200/month from age 25 to 35, then stops. Total contributed: $24,000.',
          'Investor B invests $200/month from age 35 to 65. Total contributed: $72,000.',
          'At 7% annual return, at age 65: Investor A has about $317,000. Investor B has about $245,000.',
          'Ten extra years of compounding beat three times the money.',
        ],
        paragraphs: [
          'This is the single most counterintuitive fact in personal finance. The last decade of compounding does more work than the first three combined — which is why starting "one year late" is far more expensive than it feels.',
        ],
      },
      {
        h2: 'Five mistakes that quietly cost the most',
        list: [
          'Withdrawing early — pulling money out resets the compounding clock on everything you took.',
          'Paying high fees — a 1% annual fee over 40 years can eat over 25% of your final balance.',
          'Keeping long-term money in cash — savings accounts rarely beat inflation over decades.',
          'Chasing past performance — last year\u2019s hottest fund is rarely next year\u2019s.',
          'Interrupting during downturns — selling in a crash converts a temporary loss into a permanent one.',
        ],
      },
      {
        h2: 'How to start, practically',
        paragraphs: [
          'Open a tax-advantaged account (401(k), IRA, or your country\u2019s equivalent), pick a low-cost broad index fund — anything with an expense ratio under 0.2% — automate a monthly contribution, and stop looking at it. Compounding rewards boredom.',
          'Try the Compound Interest Calculator to model your own numbers, or the Investment Calculator to add a lump sum and different return scenarios.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is compound interest in simple terms?',
        a: 'Interest that is calculated on your original deposit plus all accumulated interest, so your balance grows faster and faster over time — growth on top of growth.',
      },
      {
        q: 'How do I calculate compound interest?',
        a: 'The formula is A = P(1 + r/n)^(nt), where P is your principal, r the annual rate, n the number of compounding periods per year, and t the number of years. Or skip the math and use our free compound interest calculator, which also models monthly contributions.',
      },
      {
        q: 'How much does $1,000 grow in 30 years at 7%?',
        a: 'About $7,600. With $100 added monthly, the same 30 years at 7% grows to roughly $122,000 — compounding plus contributions is where the real power is.',
      },
    ],
    relatedLinks: [
      { to: '/compound-interest', title: 'Compound Interest Calculator', description: 'Model contributions, frequency, and time with a year-by-year breakdown.' },
      { to: '/investment', title: 'Investment Calculator', description: 'Add a lump sum and monthly contributions at any expected return.' },
      { to: '/savings', title: 'Savings Calculator', description: 'Set a goal and find the monthly amount to get there.' },
    ],
  },
  {
    slug: 'fire-guide',
    route: '/blog/fire-guide',
    title: 'The FIRE Guide: Financial Independence, Retire Early',
    metaTitle: 'FIRE Guide: How Financial Independence Really Works (2026) | FinCalc',
    description:
      'The complete FIRE guide: your FIRE number, the 4% rule, Lean vs Fat vs Coast FIRE, realistic savings rates, and the tradeoffs nobody posts about.',
    datePublished: '2026-11-08',
    dateModified: '2026-12-12',
    readMinutes: 9,
    category: 'Retirement',
    intro: [
      'FIRE — Financial Independence, Retire Early — is the idea that if you save and invest aggressively enough, your portfolio can eventually pay your bills forever. Work becomes optional, sometimes decades before a traditional retirement age.',
      'The math is simple. The execution is not. This guide covers both: the numbers that drive FIRE, and the practical tradeoffs that most content leaves out.',
    ],
    sections: [
      {
        h2: 'Your FIRE number: the 25x rule',
        paragraphs: [
          'Your FIRE number is your annual spending divided by your safe withdrawal rate. At the classic 4% rate, that means saving 25 times your annual expenses. Spend $40,000 a year? Your number is $1,000,000. Spend $60,000? $1,500,000.',
          'Notice what drives the number: not your income — your spending. Every $1,000 of annual spending you cut reduces your target by $25,000, while also freeing up more money to invest. That double effect is why savings rate matters more than salary.',
        ],
      },
      {
        h2: 'Savings rate is the whole game',
        list: [
          'Save 10% of income → work roughly 51 years before independence.',
          'Save 25% → about 32 years.',
          'Save 50% → about 15 years.',
          'Save 70% → about 8.5 years.',
        ],
        paragraphs: [
          'These rough timelines (popularized by the Mr. Money Mustache "Shockingly Simple Math") assume a 5% real return and the 4% rule. The lesson: your retirement date is set almost entirely by the gap between what you earn and what you spend — not by picking better investments.',
        ],
      },
      {
        h2: 'The flavors of FIRE',
        list: [
          'Lean FIRE: covering bare-minimum expenses (~$25-40k/yr). Maximum freedom, thin margin for error.',
          'Fat FIRE: funding your current lifestyle with room for travel and hobbies ($70k+/yr). Requires a bigger portfolio or a longer timeline.',
          'Barista FIRE: a portfolio that covers part of your bills plus a low-stress part-time job for the rest.',
          'Coast FIRE: enough invested that growth alone funds retirement at 65 — you stop saving for retirement, but keep working to cover today\u2019s bills.',
        ],
      },
      {
        h2: 'The honest tradeoffs',
        paragraphs: [
          'FIRE math usually ignores health insurance before age 65 (in the US, this can cost $500-1,500/month), sequence-of-returns risk (a crash in your first five retired years does far more damage than one at year 20), and the psychological reality that humans are not built for forty years of leisure.',
          'Many who reach FIRE discover they do not want to stop working — they want control over what they work on. Framing the goal as "work becomes optional" rather than "never work again" is both more accurate and more achievable.',
        ],
      },
      {
        h2: 'Where to start this month',
        list: [
          'Calculate your real annual spending from last year\u2019s statements — not your guess.',
          'Find your number: spending ÷ 0.04 (or ÷ 0.035 for extra safety).',
          'Maximize tax-advantaged accounts before taxable ones.',
          'Automate investing on payday so saving is the default, not a monthly decision.',
          'Recheck once a year — not daily. Compounding needs time, not attention.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much money do I need for FIRE?',
        a: '25 times your annual expenses at a 4% withdrawal rate. Spending $45,000 a year means a FIRE number of $1,125,000. Use our free FIRE calculator to find your number and target date based on your savings rate and expected returns.',
      },
      {
        q: 'Is the 4% rule safe for early retirement?',
        a: 'For a 30-year retirement, yes — historically. For a 40-50 year early retirement, most research suggests 3.25-3.5% is safer, meaning a larger target (about 29-31x expenses). Flexibility to cut spending in down markets matters more than the exact starting rate.',
      },
      {
        q: 'How long does it take to reach FIRE?',
        a: 'It depends almost entirely on your savings rate: roughly 15 years at a 50% savings rate, 25 years at 35%, and 32 years at 25% — assuming a 5% real return. Higher income without lifestyle inflation accelerates every path.',
      },
    ],
    relatedLinks: [
      { to: '/fire', title: 'FIRE Calculator', description: 'Find your FIRE number and independence date from your spending and savings rate.' },
      { to: '/retirement', title: 'Retirement Calculator', description: 'Two-phase retirement projection with inflation-adjusted withdrawals.' },
      { to: '/blog/retirement-planning-guide', title: 'Retirement Planning Guide', description: 'The traditional-retirement companion to this guide.' },
    ],
  },
  {
    slug: 'retirement-planning-guide',
    route: '/blog/retirement-planning-guide',
    title: 'Retirement Planning: A Step-by-Step Guide',
    metaTitle: 'Retirement Planning Guide: Step-by-Step (2026) | FinCalc',
    description:
      'How much you need to retire, the order to invest in, the 4% rule explained, Social Security timing, and a decade-by-decade plan from your 20s to your 60s.',
    datePublished: '2026-11-15',
    dateModified: '2026-12-12',
    readMinutes: 10,
    category: 'Retirement',
    intro: [
      'Retirement planning fails most people not because the math is hard, but because it feels distant. This guide turns it into a sequence: one number to aim at, one order of operations to follow, and a checklist for each decade of your working life.',
    ],
    sections: [
      {
        h2: 'How much do you actually need?',
        paragraphs: [
          'Most retirees spend 70-80% of their working income — the "retirement smile" replaces commuting and saving with healthcare and travel. A practical target: plan on 80% of current spending, funded 25-30x over by your portfolio, topped up by Social Security or a pension.',
          'A $70,000/year lifestyle needs roughly $1.4-1.75M invested at a 4% withdrawal rate. If that sounds impossible, remember: Social Security covers a meaningful share for most retirees, and you do not need it all on day one — you need the trajectory.',
        ],
      },
      {
        h2: 'The order of operations',
        list: [
          '1. Employer 401(k) match — an instant 50-100% return. Never leave it.',
          '2. High-interest debt (anything above ~8%) — paying it off is a guaranteed return.',
          '3. Full emergency fund — 3-6 months of expenses in a high-yield savings account.',
          '4. Max IRA ($7,000 limit in 2025) — Roth for most people.',
          '5. Max 401(k) ($23,500 limit in 2025).',
          '6. Taxable brokerage for everything beyond.',
        ],
      },
      {
        h2: 'A decade-by-decade checklist',
        list: [
          '20s: automate contributions from your first paycheck; growth compounds longest here. Even $200/month matters enormously.',
          '30s: raise contributions with every raise; get term life insurance if anyone depends on you; start 529s if you have kids.',
          '40s: peak earning and peak spending years — guard against lifestyle creep; check you are on track for 3x income saved by 40, 6x by 50.',
          '50s: catch-up contributions open (+$7,500/yr in the 401(k)); run a real withdrawal-rate projection; start de-risking.',
          '60s: decide on Social Security timing; plan your withdrawal order (taxable → tax-deferred → Roth) with a tax professional.',
        ],
      },
      {
        h2: 'The 4% rule and its limits',
        paragraphs: [
          'The rule: withdraw 4% of your portfolio in year one of retirement, adjust for inflation yearly, and historical data says the money survives 30 years in nearly every market sequence. It is a planning heuristic, not physics.',
          'Its blind spots: early retirement (longer horizons favor 3.25-3.5%), the US-centric dataset, and current high valuations. Use it to size a target; revisit the actual rate every few years of retirement.',
        ],
      },
      {
        h2: 'Social Security timing',
        paragraphs: [
          'Claiming at 62 gives a permanently reduced check; waiting until 70 raises it by roughly 7-8% per year of delay. For married couples, the higher earner delaying often maximizes the survivor benefit — the most valuable insurance in the household.',
          'A practical middle path: if you retire before claiming, live on portfolio withdrawals in the gap years while your benefit grows.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much should I have saved for retirement by age?',
        a: 'Common benchmarks (in multiples of salary): 1x by 30, 3x by 40, 6x by 50, 8x by 60, and 10x by full retirement age. They assume steady saving from your 20s — falling behind at 40 usually means adjusting contributions, not panic.',
      },
      {
        q: 'Can I retire on $1 million?',
        a: 'At a 4% withdrawal rate, $1 million provides about $3,300/month, plus Social Security. For a homeowner with low fixed costs, that is often enough; for high-cost areas or a long early retirement, plan for more or a lower withdrawal rate.',
      },
      {
        q: 'What is the biggest retirement planning mistake?',
        a: 'Stopping contributions during market downturns — it converts temporary losses into permanent ones. The second: counting on Social Security alone (it replaces roughly 30-40% of a median earner\u2019s income, not 100%).',
      },
    ],
    relatedLinks: [
      { to: '/retirement', title: 'Retirement Calculator', description: 'Project your nest egg and test whether it lasts through age 90.' },
      { to: '/fire', title: 'FIRE Calculator', description: 'Aiming earlier? Find your independence date and target number.' },
      { to: '/investment', title: 'Investment Calculator', description: 'Model growth at conservative, moderate, and optimistic return rates.' },
    ],
  },
  {
    slug: 'mortgage-vs-renting',
    route: '/blog/mortgage-vs-renting',
    title: 'Buying vs Renting: The Real Math',
    metaTitle: 'Buying vs Renting a Home: The Real Math (2026) | FinCalc',
    description:
      'The true cost of owning vs renting: the 5% rule, break-even timelines, hidden costs of both, and how to decide which is right for your situation.',
    datePublished: '2026-11-22',
    dateModified: '2026-12-10',
    readMinutes: 8,
    category: 'Homebuying',
    intro: [
      '"Renting is throwing money away" is the most repeated — and most misleading — phrase in personal finance. Renting buys you shelter, flexibility, and freedom from a $400,000 concentrated bet. Buying builds forced savings and equity, but at a cost most buyers underestimate.',
      'Here is the honest math, without a side to pick.',
    ],
    sections: [
      {
        h2: 'What owning really costs',
        paragraphs: [
          'The mortgage payment is maybe 60-70% of the true monthly cost. Add property tax (0.5-2.5% of home value per year), insurance, maintenance (budget 1-2% of value annually), and often HOA dues and PMI below 20% down.',
          'A $400,000 home with 10% down might cost $2,600/month in principal, interest, tax, insurance and PMI — plus another $400-650/month in maintenance reserves. The "cheaper than rent" mortgage payment comparison usually isn\u2019t one.',
        ],
      },
      {
        h2: 'What renting really costs',
        paragraphs: [
          'Rent rises over time — historically 3-4% per year — and returns no equity. But it also carries zero maintenance, zero transaction costs, and no market risk on a six-figure asset.',
          'The hidden opportunity: the down payment. $80,000 invested at 7% instead of tied up in a house grows to over $600,000 in 30 years. A renter who actually invests the difference is often wealthier than a buyer — the catch is that most people spend the difference instead.',
        ],
      },
      {
        h2: 'The 5% rule (quick comparison)',
        paragraphs: [
          'A useful heuristic: the unrecoverable yearly cost of owning is roughly 5% of home value — 1% maintenance + 3% opportunity cost of the down payment + 1% property tax. A $400,000 home "costs" about $20,000/year, or $1,667/month, before any mortgage paydown.',
          'If similar rent is below that figure, renting is usually cheaper. Above it, buying tends to win. It is rough, but it cuts through most of the noise.',
        ],
      },
      {
        h2: 'When buying wins',
        list: [
          'You will stay at least 5-7 years — transaction costs (6-10% round trip) need that long to amortize.',
          'Rent in your area is high relative to prices (check the price-to-rent ratio).',
          'You value a fixed housing payment — a 30-year fixed loan is a powerful inflation hedge.',
          'You would genuinely save and invest the difference if you rented (be honest).',
        ],
      },
      {
        h2: 'When renting wins',
        list: [
          'You may move within 5 years.',
          'Your local rent is well below the cost of owning equivalent space.',
          'Your job or life plans are uncertain.',
          'Markets are heavily overvalued relative to rents.',
        ],
      },
      {
        h2: 'Run your own numbers',
        paragraphs: [
          'General rules only go so far — local prices, rent levels, and how long you will stay dominate the answer. Start with our Mortgage Calculator to see your true monthly cost including tax, insurance and PMI, then compare it to your rent plus what you would invest from the difference.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is renting really throwing money away?',
        a: 'No — it buys shelter, the same way buying food is not "throwing money away." Owning also has unrecoverable costs: interest, taxes, maintenance, and insurance that build no equity. The real question is which unrecoverable cost is lower in your market over your actual time horizon.',
      },
      {
        q: 'How many years do you need to stay for buying to pay off?',
        a: 'Typically 5-7 years. Buying and selling costs 6-10% of the home value in fees, so you need several years of appreciation and principal paydown to break even. Selling sooner usually loses money versus renting.',
      },
      {
        q: 'Is it better to rent and invest the difference?',
        a: 'In many high-price markets, yes — historically the invested difference outperforms home equity. It requires discipline to actually invest it, and you accept rising rents and no leverage. Homeownership wins more often where prices are moderate relative to rents.',
      },
    ],
    relatedLinks: [
      { to: '/mortgage', title: 'Mortgage Calculator', description: 'Your true monthly cost: principal, interest, tax, insurance, HOA and PMI.' },
      { to: '/net-worth', title: 'Net Worth Calculator', description: 'See how a home and its mortgage change your overall picture.' },
      { to: '/savings', title: 'Savings Calculator', description: 'Plan the down payment fund with a goal and deadline.' },
    ],
  },
  {
    slug: 'emergency-fund-guide',
    route: '/blog/emergency-fund-guide',
    title: 'The Emergency Fund Guide: How Much, Where, and How',
    metaTitle: 'Emergency Fund Guide: How Much You Need (2026) | FinCalc',
    description:
      'How big your emergency fund should be, where to keep it, the right order to build it, and how to get to one month of expenses fast. Practical and current.',
    datePublished: '2026-11-29',
    dateModified: '2026-12-08',
    readMinutes: 7,
    category: 'Savings',
    intro: [
      'An emergency fund is the foundation everything else sits on. Without one, every surprise bill goes on a credit card at 22% — which turns a $600 car repair into a multi-year expense. With one, surprises become inconveniences.',
      'Here is how much you actually need, where to put it, and how to build it without burning out.',
    ],
    sections: [
      {
        h2: 'How much: 3, 6, or 9 months?',
        paragraphs: [
          'The standard is 3-6 months of essential expenses — housing, food, utilities, insurance, transport, minimum debt payments. Not full salary. Calibrate:',
          'Closer to 3 months: dual income, stable W-2 jobs, strong demand for your skills, healthy insurance. Closer to 6+: single income or freelancer or commission-based, health conditions, owning a home or an older car, or a niche job market. Nine months or more if any two of those apply.',
        ],
      },
      {
        h2: 'Where to keep it (and where not to)',
        list: [
          'High-yield savings account (~4% APY): the default answer. Instant access, FDIC-insured, real interest.',
          'Money market fund: similar yields, held at a brokerage. Fine if you already use one.',
          'CDs / T-bills: slightly higher rates on money you are sure you will not touch early.',
          'NOT stocks or crypto: your emergency fund must be there when markets crash — exactly when jobs disappear.',
          'NOT your checking account: too easy to spend. One or two transfers of friction is the point.',
        ],
      },
      {
        h2: 'The right order to build it',
        paragraphs: [
          'If you have high-interest debt, a full 6-month fund while paying 22% interest is usually bad math. The sequence that works for most people:',
          'Starter fund of $1,000-2,000 first (stops the debt spiral). Then attack anything above 8% interest. Then build the full 3-6 month fund. Then direct the whole amount into investing.',
        ],
      },
      {
        h2: 'How to build it faster',
        list: [
          'Automate a transfer on payday — treat it like a bill, not a leftover.',
          'Start with $25/week. The habit matters more than the amount in month one.',
          'Put windfalls (tax refunds, bonuses, gifts) straight in — they typically cover a full month at once.',
          'Keep it at a separate bank. A little friction prevents a lot of raids.',
          'Track it as a goal in the Savings Calculator so progress stays visible.',
        ],
      },
      {
        h2: 'Refill rules',
        paragraphs: [
          'When you spend from the fund, refill it before resuming normal investing — the next emergency does not care that you just had one. And review the target once a year: a raise, a baby, or a mortgage all change what "three months of expenses" means.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much should a beginner emergency fund be?',
        a: 'Start with $1,000-2,000 as a starter fund, then build toward 3-6 months of essential expenses. The starter fund exists to stop small emergencies from becoming credit card debt while you pay down high-interest balances.',
      },
      {
        q: 'Should my emergency fund be in a high-yield savings account?',
        a: 'Yes. A high-yield savings account pays around 4% APY, is FDIC-insured, and lets you withdraw within a day. An emergency fund must be stable and accessible — never invested in stocks, where it could be down 30% precisely when you lose a job.',
      },
      {
        q: 'Can I invest my emergency fund instead?',
        a: 'Keep at least the first one to three months in cash. Beyond that, some people keep a "tier 2" buffer in very conservative assets. But the core fund exists to be boring — its job is not growth, it is being there on your worst day.',
      },
    ],
    relatedLinks: [
      { to: '/savings', title: 'Savings Calculator', description: 'Set your emergency fund target and find the monthly amount to get there.' },
      { to: '/debt-payoff', title: 'Debt Payoff Calculator', description: 'Compare snowball vs avalanche before building your full fund.' },
      { to: '/compound-interest', title: 'Compound Interest Calculator', description: 'See what compounding does to savings kept over longer horizons.' },
    ],
  },
];

export function getPost(route: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.route === route);
}
