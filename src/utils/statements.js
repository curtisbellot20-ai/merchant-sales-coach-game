// All merchant statement math. Numbers here get used live in the field, so keep it exact.

const BUSINESS_NAMES = {
  restaurant: ["Marco's Pizzeria", 'Golden Dragon Kitchen', 'The Burger Barn', "Nonna's Table", 'Bayside Grill'],
  salon: ['Glamour Nails & Spa', 'Studio 21 Hair', 'Luxe Beauty Bar', 'The Style Loft', 'Radiant Salon'],
  retail: ['Corner Boutique', 'Trailhead Outdoor Co.', 'Main Street Gifts', 'Urban Threads', 'The Corner Store'],
  auto: ['Rodriguez Auto Repair', 'Precision Motorworks', 'QuickFix Garage', 'Prestige Auto Detailing', "Al's Tire & Service"],
  gym: ['Ironclad Fitness', 'Gainesville Fitness', 'Peak Performance Gym', 'CrossPoint Training', 'The Fit Factory'],
};

const AVG_INTERCHANGE = 1.79; // blended assumption used for comparisons, in %
export const JADAPAY_WHOLESALE_EFFECTIVE = 1.25; // % — marketing benchmark used in drills
export const JADAPAY_WHOLESALE_MARKUP_BPS = 25;
export const TRUE_ZERO_MONTHLY_FEE = 15;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}
function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}
function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}
function round2(n) {
  return Math.round(n * 100) / 100;
}

export function randomVolume() {
  return round2(rand(15000, 120000));
}

function randomBusiness() {
  const types = Object.keys(BUSINESS_NAMES);
  const type = pick(types);
  return { type, name: pick(BUSINESS_NAMES[type]) };
}

const JUNK_FEE_POOL = [
  { key: 'pci', label: 'PCI Compliance Fee', range: [9.95, 29.95] },
  { key: 'statement', label: 'Statement Fee', range: [7.95, 15.0] },
  { key: 'batch', label: 'Batch Fee', range: [0.15, 0.35], perBatch: true },
  { key: 'regulatory', label: 'Regulatory/Misc Fee', range: [4.95, 12.95] },
  { key: 'gateway', label: 'Gateway Fee', range: [10.0, 25.0] },
  { key: 'monthlyMin', label: 'Monthly Minimum Fee', range: [5.0, 20.0] },
];

function randomJunkFees() {
  const count = randInt(2, 4);
  const shuffled = [...JUNK_FEE_POOL].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map((f) => {
    const amount = f.perBatch
      ? round2(rand(...f.range) * randInt(20, 26))
      : round2(rand(...f.range));
    return { label: f.label, amount };
  });
}

export function junkFeeTotal(statement) {
  return round2((statement.junkFees || []).reduce((sum, f) => sum + f.amount, 0));
}

// ---------- TIERED ----------
export function generateTieredStatement(volume = randomVolume()) {
  const { type, name } = randomBusiness();
  const numTransactions = randInt(150, 1800);
  const qualPct = rand(55, 75);
  const midPct = rand(10, 20);
  const nonQualPct = round2(100 - qualPct - midPct);

  const qualRate = round2(rand(1.55, 1.79));
  const midRate = round2(rand(1.99, 2.29));
  const nonQualRate = round2(rand(2.69, 3.19));

  const perTxnFee = round2(rand(0.1, 0.25));
  const junkFees = randomJunkFees();

  const qualFees = round2((volume * (qualPct / 100)) * (qualRate / 100));
  const midFees = round2((volume * (midPct / 100)) * (midRate / 100));
  const nonQualFees = round2((volume * (nonQualPct / 100)) * (nonQualRate / 100));
  const txnFees = round2(numTransactions * perTxnFee);
  const junkTotal = round2(junkFees.reduce((s, f) => s + f.amount, 0));

  const totalFees = round2(qualFees + midFees + nonQualFees + txnFees + junkTotal);

  return {
    type: 'tiered',
    businessType: type,
    businessName: name,
    volume,
    numTransactions,
    tiers: [
      { label: 'Qualified', pct: round2(qualPct), rate: qualRate, fees: qualFees },
      { label: 'Mid-Qualified', pct: round2(midPct), rate: midRate, fees: midFees },
      { label: 'Non-Qualified', pct: round2(nonQualPct), rate: nonQualRate, fees: nonQualFees },
    ],
    perTxnFee,
    txnFees,
    junkFees,
    junkTotal,
    totalFees,
    effectiveRate: round2((totalFees / volume) * 100),
  };
}

// ---------- INTERCHANGE-PLUS ----------
export function generateIXPlusStatement(volume = randomVolume()) {
  const { type, name } = randomBusiness();
  const numTransactions = randInt(150, 1800);
  const markupPct = round2(rand(0.3, 0.75)); // markup ONLY, in % (30-75 bps)
  const perTxnFee = round2(rand(0.08, 0.18));
  const monthlyFee = round2(rand(7.95, 15));
  const junkFees = randomJunkFees();

  const interchangeFees = round2(volume * (AVG_INTERCHANGE / 100));
  const markupFees = round2(volume * (markupPct / 100));
  const txnFees = round2(numTransactions * perTxnFee);
  const junkTotal = round2(junkFees.reduce((s, f) => s + f.amount, 0));

  const totalFees = round2(interchangeFees + markupFees + txnFees + monthlyFee + junkTotal);

  return {
    type: 'ixplus',
    businessType: type,
    businessName: name,
    volume,
    numTransactions,
    interchangePct: AVG_INTERCHANGE,
    interchangeFees,
    markupPct,
    markupBps: Math.round(markupPct * 100),
    markupFees,
    perTxnFee,
    txnFees,
    monthlyFee,
    junkFees,
    junkTotal,
    totalFees,
    effectiveRate: round2((totalFees / volume) * 100),
  };
}

export function markupQuality(bps) {
  if (bps <= 30) return { label: 'Good', color: 'green' };
  if (bps <= 50) return { label: 'Average', color: 'amber' };
  return { label: 'Overpriced', color: 'red' };
}

// ---------- FLAT RATE ----------
const FLAT_PROCESSORS = [
  { name: 'Square', rate: 2.6, perTxn: 0.1 },
  { name: 'Stripe', rate: 2.9, perTxn: 0.3 },
  { name: 'PayPal Here', rate: 2.7, perTxn: 0.0 },
];

export function generateFlatRateStatement(volume = randomVolume()) {
  const { type, name } = randomBusiness();
  const numTransactions = randInt(150, 1800);
  const processor = pick(FLAT_PROCESSORS);
  const advertisedRate = processor.rate;
  const perTxnFee = processor.perTxn;

  const percentFees = round2(volume * (advertisedRate / 100));
  const txnFees = round2(numTransactions * perTxnFee);
  const totalFees = round2(percentFees + txnFees);

  return {
    type: 'flatrate',
    businessType: type,
    businessName: name,
    volume,
    numTransactions,
    processorName: processor.name,
    advertisedRate,
    perTxnFee,
    percentFees,
    txnFees,
    totalFees,
    effectiveRate: round2((totalFees / volume) * 100),
  };
}

export function generateStatement(type, volume) {
  if (type === 'tiered') return generateTieredStatement(volume);
  if (type === 'ixplus') return generateIXPlusStatement(volume);
  if (type === 'flatrate') return generateFlatRateStatement(volume);
  throw new Error(`Unknown statement type: ${type}`);
}

// ---------- SAVINGS ----------
export function savingsVsWholesale(statement) {
  const wholesaleFees = round2(statement.volume * (JADAPAY_WHOLESALE_EFFECTIVE / 100));
  const monthlySavings = round2(statement.totalFees - wholesaleFees);
  return {
    wholesaleFees,
    monthlySavings,
    annualSavings: round2(monthlySavings * 12),
  };
}

export function savingsVsWholesaleMarkup(statement) {
  // Isolates the markup-only comparison for IX-plus statements (interchange is a constant either way).
  const jadapayMarkupFees = round2(statement.volume * (JADAPAY_WHOLESALE_MARKUP_BPS / 10000));
  const markupSavings = round2(statement.markupFees - jadapayMarkupFees);
  const jadapayTotalFees = round2(statement.interchangeFees + jadapayMarkupFees + statement.txnFees + TRUE_ZERO_MONTHLY_FEE);
  const totalMonthlySavings = round2(statement.totalFees - jadapayTotalFees);
  return {
    jadapayMarkupFees,
    markupSavings,
    totalMonthlySavings,
    annualSavings: round2(totalMonthlySavings * 12),
  };
}

export function savingsVsTrueZero(statement) {
  const monthlySavings = round2(statement.totalFees - TRUE_ZERO_MONTHLY_FEE);
  return {
    trueZeroFee: TRUE_ZERO_MONTHLY_FEE,
    monthlySavings,
    annualSavings: round2(monthlySavings * 12),
  };
}

export function calcEffectiveRate(totalFees, volume) {
  return round2((totalFees / volume) * 100);
}

export function calcResidual(numMerchants, avgVolume, marginBps, splitPct) {
  const monthlyMarginPerMerchant = avgVolume * (marginBps / 10000);
  const agentShare = monthlyMarginPerMerchant * (splitPct / 100);
  return round2(numMerchants * agentShare);
}
