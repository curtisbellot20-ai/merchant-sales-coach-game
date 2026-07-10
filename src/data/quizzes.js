export const QUIZZES = {
  'industry-dna': [
    {
      question: 'A merchant processes $25,000/month. Their processor charges 40 basis points of markup. What is the markup in dollars?',
      options: ['$40', '$100', '$250', '$400'],
      correctIndex: 1,
      explanation: 'Volume × (bps ÷ 10,000) = $25,000 × (40 ÷ 10,000) = $100/month.',
    },
    {
      question: 'Which part of processing fees CANNOT be lowered by switching processors?',
      options: ['Markup', 'Interchange', 'Monthly fee', 'PCI compliance fee'],
      correctIndex: 1,
      explanation: 'Interchange is set by the card networks and paid to the issuing bank — it’s identical no matter who processes the transaction.',
    },
    {
      question: 'What is the effective rate formula?',
      options: ['Volume ÷ Total Fees', 'Total Fees ÷ Volume × 100', 'Markup ÷ Interchange', 'Total Fees × Volume'],
      correctIndex: 1,
      explanation: 'Effective rate shows the true cost of processing as a percentage of volume: Total Fees ÷ Volume × 100.',
    },
    {
      question: 'A merchant on tiered pricing is advertised 1.69%. Their true effective rate is 2.10%. What is the gap in basis points?',
      options: ['21 bps', '31 bps', '41 bps', '51 bps'],
      correctIndex: 2,
      explanation: '2.10% − 1.69% = 0.41%, and 0.41% = 41 basis points.',
    },
    {
      question: 'You have 30 merchants averaging $12,000/month volume at 25 bps margin and a 50% split. What is your monthly residual?',
      options: ['$225', '$350', '$450', '$600'],
      correctIndex: 2,
      explanation: '30 × $12,000 × (25 ÷ 10,000) × 0.50 = $450/month.',
    },
  ],

  prospecting: [
    {
      question: 'What is the minimum weekly door target for a rep building their first 20 merchants?',
      options: ['20 doors', '35 doors', '50 doors', '75 doors'],
      correctIndex: 2,
      explanation: 'The recommended baseline is 50 doors/week — roughly 10/day, 5 days a week.',
    },
    {
      question: 'What is the single goal of a cold walk-in?',
      options: ['Close the deal', 'Get the statement', 'Get a referral', 'Set up the terminal'],
      correctIndex: 1,
      explanation: 'Everything before you have the statement is just building enough trust to get it.',
    },
    {
      question: 'What percentage of deals close on follow-up #3 or later?',
      options: ['30%', '50%', '65%', '80%'],
      correctIndex: 3,
      explanation: 'Roughly 80% of closes happen on follow-up #3 or later — most reps quit far too early.',
    },
    {
      question: 'Which days are statistically the best for door-to-door prospecting?',
      options: ['Monday–Tuesday', 'Tuesday–Thursday', 'Thursday–Saturday', 'Friday–Sunday'],
      correctIndex: 1,
      explanation: 'Mondays are catch-up chaos and Fridays owners are checked out — Tuesday through Thursday is the sweet spot.',
    },
    {
      question: 'A prospect says "the owner isn\'t here." What\'s the right move?',
      options: [
        'Leave a business card and walk away',
        'Come back the next day at the same time',
        'Get the owner\'s name, leave a card, ask the best time to return, and add them to your follow-up tracker',
        'Ask the employee to have the owner call you',
      ],
      correctIndex: 2,
      explanation: 'Turning a missed visit into a tracked, specific follow-up is what keeps the door from going cold.',
    },
  ],

  discovery: [
    {
      question: 'Before pitching, what should you confirm first?',
      options: ["The business's Yelp rating", 'Who the actual decision maker is', "The competitor's rates", "The merchant's tax ID"],
      correctIndex: 1,
      explanation: 'Pitching to someone who can\'t say yes wastes everyone\'s time.',
    },
    {
      question: 'Which of these is NOT one of the 5 discovery questions to ask before pitching?',
      options: [
        'How long have you been with your current processor?',
        'Has anyone reviewed your statement in the last year?',
        "What's your social security number?",
        'Are you locked into a contract?',
      ],
      correctIndex: 2,
      explanation: 'Never ask for sensitive personal identifiers during discovery — it has nothing to do with qualifying the merchant.',
    },
    {
      question: 'Which of these is a buying signal?',
      options: ['Arms crossed', 'Checking the clock', 'Pulling out the statement unprompted', 'One-word answers'],
      correctIndex: 2,
      explanation: 'Voluntarily producing the statement shows real engagement — the other three are stalling signals.',
    },
    {
      question: 'What should you always get before leaving a follow-up appointment?',
      options: ['A tip', 'A specific day and time plus a direct phone number', 'Their social media handle', 'A verbal "maybe"'],
      correctIndex: 1,
      explanation: 'Specificity is what separates a real next step from a brush-off.',
    },
    {
      question: 'A prospect says "I\'ll think about it and maybe call you." What does this actually represent?',
      options: ['A strong buying signal', 'A specific commitment', 'A vague brush-off that needs a concrete follow-up locked in', 'A guaranteed close'],
      correctIndex: 2,
      explanation: 'Vague follow-ups die. Convert it into a specific day/time before you leave.',
    },
  ],

  objections: [
    {
      question: 'A merchant says "I\'m happy with my current processor." What\'s the best response strategy?',
      options: [
        'Argue that they\'re wrong',
        'Validate first, then offer to confirm they\'re actually getting a good deal',
        'Walk away immediately',
        'Offer a discount right away',
      ],
      correctIndex: 1,
      explanation: 'The validation pivot reframes you as a fact-checker, not a competitor trying to poach them.',
    },
    {
      question: 'A merchant is overpaying $300/month and has a $500 early termination fee. How fast do they break even by switching?',
      options: ['Under 2 months', '6 months', '1 year', 'They never break even'],
      correctIndex: 0,
      explanation: '$500 ÷ $300/month ≈ 1.67 months to break even, then pure savings every month after.',
    },
    {
      question: 'A merchant says they need to talk to their accountant. What\'s the best move?',
      options: [
        'Leave and hope they bring it up',
        'Offer to provide a one-page summary or join the conversation directly',
        'Tell them the offer expires today to force urgency',
        'Skip them and move to the next door',
      ],
      correctIndex: 1,
      explanation: 'Getting included in that conversation dramatically outperforms leaving them to relay your pitch secondhand.',
    },
    {
      question: 'What\'s the best way to handle "my customers will complain about the fee"?',
      options: [
        'Deny that any customers ever complain',
        'Acknowledge the concern, explain the fee is disclosed and legal, and offer proof from similar merchants',
        'Tell them to just not mention the fee to customers',
        'Immediately switch them to a different pricing model without discussion',
      ],
      correctIndex: 1,
      explanation: 'Meet this objection with transparency and social proof, not defensiveness.',
    },
    {
      question: 'A merchant says "I\'ve been burned before." What should you lead with?',
      options: ['Facts and statistics', 'Empathy, then the no-contract guarantee', 'A discount', 'Ignoring the comment and moving on'],
      correctIndex: 1,
      explanation: 'This is an emotional objection — lead with empathy before you lead with facts.',
    },
  ],

  closing: [
    {
      question: 'What are the 4 numbers every presentation needs?',
      options: [
        'Volume, Current Fees, Effective Rate, Savings',
        'Volume, Interchange, Markup, Profit',
        'Revenue, Expenses, Net Income, Tax Rate',
        'Rate, Fee, Term, Signature',
      ],
      correctIndex: 0,
      explanation: 'These four numbers, in dollars, give the owner everything they need to decide.',
    },
    {
      question: 'Which product is the best fit for a high cash-mix restaurant that wants to eliminate processing fees entirely?',
      options: ['Wholesale Rates', 'True Zero', 'Flat Rate', 'Interchange only'],
      correctIndex: 1,
      explanation: 'True Zero drops merchant processing fees to $0 — the customer covers the service fee at checkout.',
    },
    {
      question: 'What does the anchor close technique do?',
      options: [
        'Translates dollar savings into something tangible and personal to the owner',
        'Locks the merchant into a longer contract',
        'Lowers the effective rate further',
        'Removes the need for paperwork',
      ],
      correctIndex: 0,
      explanation: 'People get excited about what the savings can buy them, not the raw number itself.',
    },
    {
      question: 'An owner asks "how fast can this happen?" mid-presentation. What should you do?',
      options: ['Keep presenting more features', 'Stop pitching and move straight to next steps', 'Offer a bigger discount', 'Ignore it and finish your script'],
      correctIndex: 1,
      explanation: 'That\'s a buying signal — every extra sentence after a yes risks talking them out of it.',
    },
    {
      question: 'What should you always set expectations for during the paperwork moment?',
      options: ['Nothing, just get the signature fast', 'The switch timeline and the overlap period', 'The agent\'s commission structure', 'The merchant\'s competitors'],
      correctIndex: 1,
      explanation: 'Telling them exactly what happens next (4 days, 1-week overlap) makes signing feel safe and easy.',
    },
  ],

  residuals: [
    {
      question: 'At 25 bps margin, 50% split, $12,000 average volume, what is the monthly residual for 100 merchants?',
      options: ['$750', '$1,000', '$1,500', '$2,000'],
      correctIndex: 2,
      explanation: '100 × $12,000 × (25 ÷ 10,000) × 0.50 = $1,500/month.',
    },
    {
      question: 'When should you review a merchant\'s first full statement with them after signing?',
      options: ['Day 4', 'Day 7', 'Day 30', 'Day 90'],
      correctIndex: 2,
      explanation: 'Day 30 is when you confirm the promised savings actually showed up on paper.',
    },
    {
      question: 'Which of these is NOT one of the 5 common reasons merchants leave?',
      options: [
        'They never hear from you again',
        'A competitor undercuts you',
        'An unexplained fee change',
        'The agent gets a promotion',
      ],
      correctIndex: 3,
      explanation: 'A promotion has nothing to do with merchant churn — the other three (plus complaints and business changes) are the real drivers.',
    },
    {
      question: 'What is the best moment to ask for a referral?',
      options: [
        'Immediately after signing, before they\'ve seen results',
        'Right after showing them their actual savings on a real statement',
        'During a cold walk-in with a stranger',
        'Never — referrals should come naturally',
      ],
      correctIndex: 1,
      explanation: 'That\'s the highest-trust moment in the relationship — proof, not just a promise.',
    },
    {
      question: 'A competitor calls one of your merchants promising a lower rate. What\'s the best move?',
      options: [
        'Ignore it and hope they stay loyal',
        'Review the competing offer honestly with them and show your real numbers side by side',
        'Threaten to report the competitor',
        'Immediately lower your own rate without reviewing anything',
      ],
      correctIndex: 1,
      explanation: 'Treat it as an opportunity to prove your numbers again, not a threat to react to emotionally.',
    },
  ],
};

export function getQuizForPillar(pillarId) {
  return QUIZZES[pillarId] || [];
}
