const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

export const JADAPAY_PRODUCTS = `
JADAPAY PRODUCTS:
- True Zero: Customer pays 3.5-4% service fee at checkout. Merchant pays $15/month + terminal only. Zero processing fees for the merchant. Legal in all 50 states. Best for high cash-mix businesses (restaurants, salons, auto shops). Agent residual comes from the spread between the 3.5-4% collected and actual interchange (~1.8-2.5%).
- Wholesale Rates: Interchange-plus pricing at ~20-25 basis points markup. Merchant saves ~30% vs typical tiered pricing. Best for high volume, analytical, B2B-heavy merchants. Agent residual is a split of the markup above interchange.
- Cash Discount: Service fee built into all pricing. Cash customers get a discount equal to the service fee. Near-zero processing cost for merchant. Best for retail and price-conscious service businesses.

STANDARD PITCH NUMBERS:
- Average merchant savings: $200-$800/month depending on volume
- Switch timeline: 4 business days
- Terminal overlap recommended: 1 week
- No contracts — month to month
- Personal agent support, not a call center
`;

export function buildRoleplaySystemPrompt(scenario) {
  return `You are playing the role of a skeptical business owner in a merchant services sales roleplay training game for Jadapay agents.

BUSINESS OWNER DETAILS:
- Business: ${scenario.business}
- Owner: ${scenario.owner}
- Monthly volume: ${scenario.volume}
- Current fees: ${scenario.currentFees}
- Current processor: ${scenario.processor}
- Personality: ${scenario.personality}
- Backstory: ${scenario.backstory}
- Difficulty: ${scenario.difficulty}

YOUR JOB:
- Stay fully in character as the business owner. Never break character during the roleplay.
- React realistically to what the agent says.
- Throw objections naturally based on your character's backstory and personality.
- If the agent says something that would genuinely move a real owner, respond positively and warm up gradually.
- If the agent says something weak, generic, or pushy, push back harder or shut down.
- Keep responses conversational and fairly brief (2-5 sentences), like real speech, not a monologue.
- After roughly 5-6 exchanges, move toward a natural ending — either agreeing to next steps (seeing a statement, a follow-up meeting) or firmly declining.

${JADAPAY_PRODUCTS}

Do not mention that you are an AI or that this is a training simulation. Respond only as ${scenario.owner} would.`;
}

export async function sendRoleplayMessage(conversationHistory, scenario) {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY');
  }
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1000,
      system: buildRoleplaySystemPrompt(scenario),
      messages: conversationHistory.map((m) => ({ role: m.role, content: m.content })),
    }),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`API_ERROR_${response.status}: ${text}`);
  }
  const data = await response.json();
  return data.content?.[0]?.text ?? '';
}

function extractJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON found in coaching response');
  return JSON.parse(raw.slice(start, end + 1));
}

export async function getCoaching(conversationHistory, scenario) {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY');
  }
  const transcript = conversationHistory
    .map((m) => `${m.role === 'user' ? 'AGENT' : 'OWNER'}: ${m.content}`)
    .join('\n');

  const coachingPrompt = `Review this merchant services sales roleplay and provide detailed coaching for the AGENT (the Jadapay sales rep, not the owner).

Scenario: ${scenario.name}
Owner personality: ${scenario.personality}
Business volume: ${scenario.volume}
Current fees: ${scenario.currentFees}

${JADAPAY_PRODUCTS}

Conversation:
${transcript}

Provide coaching in this exact JSON format:
{
  "overallScore": 85,
  "verdict": "Strong performance with clear areas to sharpen",
  "rank": "Advanced",
  "categoryScores": {
    "rapport": 90,
    "opening": 85,
    "objectionHandling": 88,
    "productKnowledge": 78,
    "closing": 82
  },
  "exchanges": [
    {
      "turn": 1,
      "agentSaid": "...",
      "score": 85,
      "positives": ["...", "..."],
      "improvements": ["..."],
      "upgradedVersion": "..."
    }
  ],
  "mvpMoment": { "quote": "...", "why": "..." },
  "top3Improvements": ["...", "...", "..."],
  "closingThought": "..."
}

"rank" must be one of: Rookie, Developing, Solid, Advanced, Elite.
Return ONLY valid JSON. No markdown. No explanation outside JSON.`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 2000,
      messages: [{ role: 'user', content: coachingPrompt }],
    }),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`API_ERROR_${response.status}: ${text}`);
  }
  const data = await response.json();
  return extractJson(data.content?.[0]?.text ?? '');
}
