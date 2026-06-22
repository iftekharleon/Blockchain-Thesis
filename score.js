require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

function scorePlatform(platform, requirements) {
  let score = 0;

  for (const req of requirements) {
    const { feature, priority } = req;
    const weight = priority === 'must' ? 10 : priority === 'should' ? 5 : 2;

    if (feature === 'audited' && platform.audit_status === 'audited') score += weight;
    if (feature === 'low_fee' && platform.fee_percent <= 0.1) score += weight;
    if (feature === 'many_chains' && platform.chain_count >= 20) score += weight;
    if (feature === 'bridge' && platform.category === 'bridge') score += weight;
    if (feature === 'aggregator' && platform.category === 'aggregator') score += weight;
  }

  return score;
}

async function run() {
  const { rows } = await pool.query('SELECT * FROM platforms');
  
  const requirements = [
    { feature: 'audited', priority: 'must' },
    { feature: 'low_fee', priority: 'must' },
    { feature: 'many_chains', priority: 'should' },
  ];

  const results = rows
    .map(p => ({ name: p.name, score: scorePlatform(p, requirements) }))
    .sort((a, b) => b.score - a.score);

  console.log(results);
  pool.end();
}

run();