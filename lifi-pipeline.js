require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const BASE_URL = 'https://li.quest/v1';

// ── FETCH FUNCTIONS ──────────────────────────────

async function fetchChains() {
  const res = await fetch(`${BASE_URL}/chains`);
  const data = await res.json();
  return data.chains;
}

async function fetchTools() {
  const res = await fetch(`${BASE_URL}/tools`);
  const data = await res.json();
  return data;  // has .bridges and .exchanges
}

async function fetchQuote() {
  const params = new URLSearchParams({
    fromChain: '1',          // ethereum
    toChain: '137',          // polygon
    fromToken: 'USDC',
    toToken: 'USDC',
    fromAmount: '10000000',  // 10 USDC (6 decimals)
    fromAddress: '0x552008c0f6870c2f77e5cC1d2eb9bdff03e30Ea0',
  });

  const res = await fetch(`${BASE_URL}/quote?${params}`);
  const data = await res.json();
  return data;
}

// ── PLACEHOLDER EQUATIONS ────────────────────────

function calculateCostScore(quote) {
  const totalFeeUSD = quote?.estimate?.feeCosts
    ?.reduce((sum, f) => sum + parseFloat(f.amountUSD || 0), 0) || 99;
  const gasCostUSD = parseFloat(quote?.estimate?.gasCosts?.[0]?.amountUSD || 0);
  const totalCost = totalFeeUSD + gasCostUSD;
  return Math.max(0, 100 - totalCost * 10);
}
function calculateTimeScore(quote) {
  // PLACEHOLDER — replace with real formula later
  // lower time = higher score
  const seconds = quote?.estimate?.executionDuration || 999;
  return Math.max(0, 100 - seconds / 10);
}

// ── UPDATE DB ────────────────────────────────────

async function updateLifiInDB(chainCount, bridgeCount) {
  await pool.query(
    `UPDATE platforms SET 
      chain_count = $1,
      bridge_count = $2,
      last_updated = NOW()
     WHERE slug = 'lifi'`,
    [chainCount, bridgeCount]
  );
  console.log('DB updated for LI.FI');
}

// ── MAIN PIPELINE ────────────────────────────────

async function run() {
  console.log('fetching chains...');
  const chains = await fetchChains();
  console.log(`chains found: ${chains.length}`);

  console.log('fetching tools...');
  const tools = await fetchTools();
  console.log(`bridges: ${tools.bridges?.length}, exchanges: ${tools.exchanges?.length}`);

  console.log('fetching quote...');
  const quote = await fetchQuote();
  console.log('raw quote:', JSON.stringify(quote?.estimate, null, 2));

  const costScore = calculateCostScore(quote);
  const timeScore = calculateTimeScore(quote);
  console.log(`cost score: ${costScore}`);
  console.log(`time score: ${timeScore}`);

  await updateLifiInDB(chains.length, tools.bridges?.length);
  pool.end();
}

run();
