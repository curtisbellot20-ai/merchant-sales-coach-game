export const PILLARS = [
  {
    id: 'industry-dna',
    order: 1,
    name: 'Industry DNA',
    icon: '🧬',
    color: 'green',
    description: 'Understand how card processing actually works, and where your money comes from.',
  },
  {
    id: 'prospecting',
    order: 2,
    name: 'Prospecting Mastery',
    icon: '🚶',
    color: 'blue',
    description: 'The numbers game — doors, conversations, appointments, closes.',
  },
  {
    id: 'discovery',
    order: 3,
    name: 'Discovery & Needs Analysis',
    icon: '🔍',
    color: 'purple',
    description: 'Ask the right questions before you ever pitch a solution.',
  },
  {
    id: 'objections',
    order: 4,
    name: 'Objection Handling',
    icon: '🫡',
    color: 'amber',
    description: 'Turn the five most common objections into open doors.',
  },
  {
    id: 'closing',
    order: 5,
    name: 'Closing & Presenting',
    icon: '🎯',
    color: 'red',
    description: 'Present the numbers, anchor the savings, and make signing easy.',
  },
  {
    id: 'residuals',
    order: 6,
    name: 'Residuals & Retention',
    icon: '💰',
    color: 'green',
    description: 'Build a book of business that pays you for years, not months.',
  },
];

export const LESSONS = {
  'industry-dna': [
    {
      title: 'The 4 Players in Every Transaction',
      kicker: 'Slide 1 of 5',
      body: [
        'Every card swipe involves four parties, and understanding each one is the foundation of everything you sell.',
        '**Card Network** (Visa, Mastercard, Amex, Discover) — sets interchange rates and moves data between banks.',
        '**Issuing Bank** — the customer’s bank. Issued the card and collects interchange for the risk they take on.',
        '**Processor** — moves the transaction, settles funds, and adds their own markup on top of interchange.',
        '**Agent (you)** — sources the merchant relationship and earns a residual from the spread the processor builds in.',
      ],
      highlight: { label: 'Key takeaway', value: 'You don’t control interchange. You control the markup — and the merchant relationship.' },
    },
    {
      title: 'Interchange vs Markup',
      kicker: 'Slide 2 of 5',
      body: [
        'Interchange is set by the card networks and paid to the issuing bank. It is the same no matter which processor a merchant uses.',
        'Markup is what the processor (and you) add on top of interchange. This is the ONLY part of the bill that can be lowered by switching processors.',
        'When a merchant says "my rate is too high," what they usually mean is their markup is too high — not interchange.',
        'This is why "we’ll beat your rate" pitches built on interchange alone are dishonest. The real conversation is about markup and junk fees.',
      ],
      highlight: { label: 'Rule of thumb', value: 'Interchange ≈ 1.5%–2.5% depending on card type. Everything above that is markup and fees.' },
    },
    {
      title: 'Basis Points Explained',
      kicker: 'Slide 3 of 5',
      body: [
        'A basis point (bps) is 1/100th of 1%. 100 bps = 1.00%.',
        'Processing markups are usually quoted in basis points because the numbers are small but the dollar impact is large at volume.',
        'Formula: Dollar markup = Volume × (basis points ÷ 10,000)',
        'Example: $25,000/month volume at 40 bps markup = $25,000 × 0.004 = $100/month in markup.',
      ],
      highlight: { label: 'Try it', value: 'Use the calculator below to convert any volume + bps into a dollar figure.' },
      calculator: 'bps',
    },
    {
      title: 'The 3 Pricing Models',
      kicker: 'Slide 4 of 5',
      body: [
        '**Tiered Pricing** — transactions get bucketed into Qualified / Mid-Qualified / Non-Qualified tiers, each with a different rate. Nearly every business gets downgraded into higher tiers than they expect. Easiest to hide markup in.',
        '**Interchange-Plus** — merchant pays true interchange plus a fixed, disclosed markup (e.g. interchange + 25 bps). Most transparent model, favored by analytical owners.',
        '**Flat Rate** (Square, Stripe, PayPal) — one flat percentage (usually 2.6%–2.9%) regardless of card type. Simple but expensive at real volume — you’re overpaying on every low-interchange transaction (debit, in-person).',
        'Jadapay’s Wholesale Rates product is Interchange-Plus at ~20-25 bps — one of the most transparent offers in the market.',
      ],
    },
    {
      title: 'How Your Residual Is Built — The Compound Math',
      kicker: 'Slide 5 of 5',
      body: [
        'Your residual is a split of the markup a merchant generates every single month, for as long as they process.',
        'Formula: Residual = Merchants × Average Volume × (Margin bps ÷ 10,000) × Split %',
        'Example: 30 merchants × $12,000 avg volume × 25 bps margin × 50% split = $450/month, every month, without doing any new work.',
        'This is why residual income compounds: every merchant you add stacks on top of the last one. 100 merchants at these numbers pays $1,500/month for life — not a one-time commission.',
      ],
      highlight: { label: 'Key takeaway', value: 'You are not selling a one-time deal. You are building a monthly-paying asset, merchant by merchant.' },
    },
  ],

  prospecting: [
    {
      title: 'The Numbers Game',
      kicker: 'Slide 1 of 5',
      body: [
        'Sales is a funnel. Every stage has a predictable drop-off, so the only way to control your output is to control your input.',
        'Doors → Conversations → Statements Collected → Appointments → Closes.',
        'Rough industry benchmark: 50 doors → ~15 conversations → ~5 statements → ~2 appointments → ~1 close.',
        'If your close rate feels low, the fix is almost never "get better at closing" — it’s "increase the doors at the top."',
      ],
      highlight: { label: 'Key takeaway', value: 'Activity is the only variable you fully control. Track it religiously.' },
    },
    {
      title: 'Best Business Types to Target',
      kicker: 'Slide 2 of 5',
      body: [
        'Not all merchants are created equal. Prioritize businesses with high card volume and visible pain points.',
        '**Restaurants & quick-service** — high transaction count, thin margins, fee-sensitive.',
        '**Salons & spas** — often on outdated tiered pricing, rarely shop their statement.',
        '**Auto shops** — higher average tickets, owner usually on-site and reachable.',
        '**Retail & boutiques** — seasonal volume swings make savings very tangible to them.',
        'Avoid: businesses that just switched processors in the last 6 months, and businesses with no card volume to speak of.',
      ],
    },
    {
      title: 'Best Times to Walk',
      kicker: 'Slide 3 of 5',
      body: [
        '**Best days:** Tuesday through Thursday. Mondays are catch-up chaos, Fridays owners are checked out for the weekend.',
        '**Restaurants:** hit them 2-4pm, between lunch and dinner rush, when the owner actually has a minute.',
        '**Retail/salons:** mid-morning, 10am-12pm, before the after-work rush.',
        '**Auto shops:** early morning, 8-10am, before the bays fill up.',
        'Never walk in during a visible rush — you will get 10 seconds and a brush-off, and you’ll burn the door for a future visit.',
      ],
    },
    {
      title: 'The Daily Prospecting System',
      kicker: 'Slide 4 of 5',
      body: [
        'Consistency beats intensity. A rep who hits 50 doors/week every week outproduces a rep who does 150 doors one week and zero the next three.',
        'Minimum weekly target while building your first 20 merchants: **50 doors/week** (roughly 10/day, 5 days).',
        'Batch your route geographically — don’t crisscross town. Walk one strip, one plaza, one block at a time.',
        'End every day by logging: doors hit, conversations had, statements collected, appointments set. This is your leading-indicator scoreboard.',
      ],
    },
    {
      title: 'The CRM Habit — Tracking Follow-Ups',
      kicker: 'Slide 5 of 5',
      body: [
        'Most reps quit following up after attempt #1 or #2. That is the single biggest reason for lost deals that were actually winnable.',
        'Roughly **80% of closes happen on follow-up #3 or later** — the deal isn’t dead, it just isn’t ready yet.',
        'Every prospect gets logged the moment you leave the door: name, business, best contact info, what was said, and the exact next follow-up date.',
        'Set a recurring follow-up cadence: Day 2, Day 5, Day 10, Day 21. Never let a warm lead go cold from neglect.',
      ],
      highlight: { label: 'Key takeaway', value: 'Your CRM discipline is worth more than your pitch. Follow-up is where deals are actually won.' },
    },
  ],

  discovery: [
    {
      title: 'How to Ask for a Statement',
      kicker: 'Slide 1 of 5',
      body: [
        'The ONLY goal of a cold walk-in is to get the merchant statement. Not to close, not to pitch — just get the paper (or PDF).',
        'Trying to close on the first visit with no statement means you’re pitching blind, and owners can smell that instantly.',
        'Simple ask: "I don’t need an answer today — I just want to take a quick look at your last statement and show you exactly what you’re paying. No obligation."',
        'If they hesitate, lower the ask further: "Even just a photo of the summary page is enough for me to give you real numbers."',
      ],
      highlight: { label: 'Key takeaway', value: 'No statement, no real conversation. Everything before the statement is just building enough trust to get it.' },
    },
    {
      title: 'Confirming the Decision Maker First',
      kicker: 'Slide 2 of 5',
      body: [
        'Pitching to someone who can’t say yes wastes your time and theirs.',
        'Early, casual confirmation: "Are you the owner, or is there someone else who handles the processing side?"',
        'If it’s a partner, spouse, or accountant — get their name and the best way to loop them in, don’t treat them as a gatekeeper to route around.',
        'Never assume the person at the counter is the decision maker just because they’re easiest to talk to.',
      ],
    },
    {
      title: 'The 5 Questions to Ask Before Pitching',
      kicker: 'Slide 3 of 5',
      body: [
        '1. "How long have you been with your current processor?"',
        '2. "Has anyone reviewed your statement with you in the last year?"',
        '3. "What would you do with an extra few hundred dollars a month?"',
        '4. "Are you locked into a contract, or is it month to month?"',
        '5. "What matters most to you — the lowest possible cost, or the simplest possible setup?"',
        'These questions surface the real objections before you ever pitch, so your presentation lands on what they actually care about.',
      ],
    },
    {
      title: 'Reading Body Language and Buying Signals',
      kicker: 'Slide 4 of 5',
      body: [
        '**Buying signals:** leaning in, pulling out the statement unprompted, asking "how long does switching take," asking about you personally.',
        '**Stalling signals:** arms crossed, one-word answers, checking the clock, "just leave your card."',
        'When you see a buying signal, stop pitching and move toward the close — don’t keep talking past a "yes."',
        'When you see a stalling signal, don’t push harder — back off, leave the door open, and set a specific follow-up.',
      ],
    },
    {
      title: 'Setting the Follow-Up Appointment with Specifics',
      kicker: 'Slide 5 of 5',
      body: [
        'Vague follow-ups die. "I’ll check back sometime" gets forgotten by both of you.',
        'Always lock a specific day and time before you leave: "I’ll swing back by Thursday around 2pm with your numbers — does that work?"',
        'Get a direct phone number, not just "come by again." Text a confirmation right after you leave.',
        'A specific appointment with a name and time is a real commitment. A vague "maybe later" is a polite no.',
      ],
      highlight: { label: 'Key takeaway', value: 'Specificity is what separates a real next step from a brush-off.' },
    },
  ],

  objections: [
    {
      title: '"I’m Happy With My Current Processor"',
      kicker: 'Slide 1 of 5',
      body: [
        'This objection is rarely about the processor — it’s about avoiding the hassle of a decision. Don’t argue with it, validate it first.',
        '**The validation pivot:** "That’s great — most people I talk to haven’t looked closely enough to know if they should be happy or not. Mind if I take a quick look and confirm you’re actually getting a good deal?"',
        'This reframes you as a fact-checker, not a competitor trying to poach them. It removes the pressure to "leave" anyone.',
        'If they still decline, leave the door open: "Totally fair — if anything ever changes, I’m right down the street."',
      ],
    },
    {
      title: '"I’m Locked in a Contract"',
      kicker: 'Slide 2 of 5',
      body: [
        'Most owners overestimate how binding their contract is and underestimate how fast an ETF pays for itself.',
        '**The ETF math flip:** "What’s the early termination fee — do you know the number?" Then show the math: if they’re overpaying $300/month and the ETF is $500, they break even in under 2 months and save every month after.',
        'Jadapay has no contracts, so this is also a chance to contrast: "One of the reasons I like what we offer is you’ll never be stuck in this position again."',
        'If the ETF genuinely doesn’t pencil out yet, set a follow-up for the exact month their contract clears.',
      ],
    },
    {
      title: '"I Need to Talk to My Partner/Accountant"',
      kicker: 'Slide 3 of 5',
      body: [
        'Don’t treat this as a brush-off — treat it as a real step in their process and get included in it.',
        '**The inclusion strategy:** "Makes sense, this affects the business. Would it be easier if I put the numbers in a one-page summary you can send them, or would they want to hear it directly from me?"',
        'Offering to join the conversation (call, text thread, quick meeting) dramatically increases close rate vs. leaving them to relay your pitch secondhand — they will not sell it as well as you can.',
        'Always get a concrete follow-up time tied to when they’ll actually talk to the partner.',
      ],
    },
    {
      title: '"Your Customers Will Complain About the Fee"',
      kicker: 'Slide 4 of 5',
      body: [
        'This is the #1 objection to True Zero and Cash Discount. Meet it with transparency, not defensiveness.',
        '**The transparency answer:** "Totally fair concern — here’s the thing, the fee is disclosed clearly at checkout, it’s legal in all 50 states, and most customers barely notice because it’s standard now at gas stations, restaurants, and retail everywhere."',
        'Offer proof: "I have merchants in [similar business type] running this for over a year with zero complaints — want me to connect you with one?"',
        'Reframe the alternative: "The fee your customers might notice is a lot less costly to you than the thousands a year you’re paying instead."',
      ],
    },
    {
      title: '"I’ve Been Burned Before"',
      kicker: 'Slide 5 of 5',
      body: [
        'This is an emotional objection wearing a logical costume. Lead with empathy before you lead with facts.',
        '**The empathy + no-contract response:** "I hear that a lot, and honestly it’s why a lot of good people are skeptical of this whole industry. I’m not going to ask you to trust me on a promise — there’s no contract, so if it’s not what I said, you walk with zero penalty."',
        'Offer your personal cell, not a call center number: "You’ll have my direct number, not a 1-800 line. If anything’s off, you call me."',
        'Never dismiss the past bad experience — acknowledge it fully before pivoting to what’s different this time.',
      ],
      highlight: { label: 'Key takeaway', value: 'Every objection above is really the same objection wearing a different mask: "prove I can trust you." Lead with empathy, back it with specifics.' },
    },
  ],

  closing: [
    {
      title: 'The 4 Numbers Every Presentation Needs',
      kicker: 'Slide 1 of 5',
      body: [
        'A strong presentation is built on exactly four numbers — no more, no less. Fluff dilutes the pitch.',
        '1. **Volume** — their monthly card volume (from the statement).',
        '2. **Current Fees** — what they’re actually paying today, in dollars.',
        '3. **Effective Rate** — current fees ÷ volume, so they can see their true rate vs. their advertised rate.',
        '4. **Savings** — the exact monthly and annual dollar amount they’ll save with Jadapay.',
        'Never present in percentages alone. Owners respond to dollars — "$347 a month" lands harder than "0.6% lower."',
      ],
    },
    {
      title: 'Presenting True Zero vs Wholesale Rates',
      kicker: 'Slide 2 of 5',
      body: [
        '**True Zero** fits high cash-mix, high-transaction businesses (restaurants, salons, auto shops): "Your processing costs drop to zero — just a $15/month fee. Customers cover the service fee at checkout, which is standard now and fully legal."',
        '**Wholesale Rates** fits high-volume, analytical, or B2B-heavy owners who want the fee to stay invisible to their customers: "You keep your current pricing model, but the markup drops to interchange plus roughly 20-25 basis points — about 30% less than typical tiered pricing."',
        'Pick the product to match the owner, not the other way around. A numbers-focused B2B owner will resist a customer-facing fee; a thin-margin restaurant will love eliminating fees entirely.',
      ],
    },
    {
      title: 'The Anchor Close — Translating Savings into Tangible Things',
      kicker: 'Slide 3 of 5',
      body: [
        'Raw dollar savings are abstract. Anchor them to something concrete and personal to the owner.',
        '"$4,200 a year back in your pocket — that’s a part-time employee’s wages for three months," or "that covers your slowest month’s rent."',
        'Ask what they’d do with the savings before you tell them — their own answer becomes the strongest anchor you could use.',
        'The anchor close works because people don’t get excited about spreadsheets — they get excited about what the number actually buys them.',
      ],
    },
    {
      title: 'Reading Buying Signals — When to Stop Pitching',
      kicker: 'Slide 4 of 5',
      body: [
        'The most common way reps lose a close: they keep pitching after the owner has already decided yes.',
        'Buying signals mid-presentation: "How fast can this happen," "Do I need to cancel my current account myself," "What does my staff need to know."',
        'The second you hear a buying signal, stop presenting and move straight to next steps — every extra sentence after a yes is a chance to accidentally talk them out of it.',
        'Simple transition: "Sounds like this makes sense for you — should we go ahead and get this started today?"',
      ],
    },
    {
      title: 'The Paperwork Moment — Making Signing Feel Easy',
      kicker: 'Slide 5 of 5',
      body: [
        'Signing should feel like the easiest part of the whole conversation, not a wall to climb.',
        'Narrate it as you go: "This is just the application — takes about 5 minutes, I’ll fill in most of it, you just confirm the details."',
        'Set expectations for what happens next: "Switch takes about 4 business days, and we’ll run both systems side by side for a week so there’s zero downtime."',
        'Close with reassurance, not just a signature: "You’ll have my cell number — if anything feels off in the first month, you call me directly, not a call center."',
      ],
      highlight: { label: 'Key takeaway', value: 'The close isn’t a single moment — it’s the natural next step after a presentation built on real numbers and genuine listening.' },
    },
  ],

  residuals: [
    {
      title: 'How Residuals Compound — 50 vs 100 Merchants',
      kicker: 'Slide 1 of 5',
      body: [
        'Residual income is the entire point of this business model — it’s the difference between a job and an asset.',
        'At 25 bps margin, 50% split, $12,000 average volume: 50 merchants = $750/month. 100 merchants = $1,500/month. 200 merchants = $3,000/month.',
        'The math is linear on the way up but the effort isn’t — merchant #150 doesn’t require you to work any harder than merchant #10 did once they’re retained.',
        'This is why retention matters as much as acquisition — a churned merchant doesn’t just stop paying you, it erases the compounding you already built.',
      ],
    },
    {
      title: 'The Post-Signing System',
      kicker: 'Slide 2 of 5',
      body: [
        'The sale isn’t done when they sign — it’s done when they’re a happy, retained merchant. Build a follow-up cadence immediately.',
        '**Day 4:** Confirm the new terminal is live and processing cleanly.',
        '**Day 7:** Check in — any staff confusion, any customer questions about the fee?',
        '**Day 30:** Review their first full statement together, confirm the savings matched what you promised.',
        '**Day 90:** Full satisfaction check-in and ask for referrals — this is the highest-trust moment in the relationship.',
      ],
    },
    {
      title: 'The 5 Reasons Merchants Leave',
      kicker: 'Slide 3 of 5',
      body: [
        '1. **They never hear from you again** — prevent with the Day 4/7/30/90 cadence above.',
        '2. **A competitor undercuts you** — prevent by reviewing their statement proactively before someone else does.',
        '3. **Unexplained fee or rate change** — prevent by flagging any processor-side changes yourself, before they notice.',
        '4. **Customer complaints about a fee they weren’t prepared for** — prevent with proper signage and staff training at signup.',
        '5. **The business itself closes or changes hands** — not preventable, but a fast personal relationship with the new owner can save the account.',
      ],
    },
    {
      title: 'The Referral Ask — Turning One Merchant into Three',
      kicker: 'Slide 4 of 5',
      body: [
        'Your best lead source isn’t cold doors — it’s happy existing merchants. Ask at the highest-trust moments, not randomly.',
        'Best timing: right after you’ve just shown them their actual savings on a real statement (Day 30 check-in).',
        'Simple ask: "Glad this is working out — who else do you know that’s probably overpaying like you were? I’ll take care of them the same way."',
        'A warm referral from a happy merchant closes at a dramatically higher rate than any cold door — treat it as your highest-priority activity.',
      ],
    },
    {
      title: 'Protecting Your Book — When a Competitor Calls Your Merchant',
      kicker: 'Slide 5 of 5',
      body: [
        'Every merchant in your book will eventually get a call from another rep promising to beat your rate. Your job is to make that call a non-event.',
        'Stay proactive: periodically review their statement yourself and flag it before a competitor does — "Hey, saw a small fee increase from the processor side, wanted you to hear it from me first, here’s what it means."',
        'Remind them of the relationship, not just the rate: personal cell number, fast response time, no call center — that’s hard for a stranger to match on a cold call.',
        'If a merchant does call worried about a competitor pitch, treat it as an opportunity, not a threat: review the competing offer with them honestly and show your real numbers side by side.',
      ],
      highlight: { label: 'Key takeaway', value: 'A retained merchant is worth more than a new one. Protect the book as hard as you built it.' },
    },
  ],
};
