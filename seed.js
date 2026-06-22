require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: 'thesis_user',
  host: 'localhost',
  database: 'thesis_db',
  password: 'newpassword',
  port: 5432,
});

const platforms = [
  {
    name: 'LI.FI',
    slug: 'lifi',
    supported_chains: ['ethereum','arbitrum','polygon','optimism','bsc'],
    chain_count: 30,
    tvl: null,        // pull from defillama
    audit_status: 'audited',
    bridge_count: 20,
    fee_percent: 0.3,
    category: 'aggregator'
  },
  // add rango, squid, bungee, stargate, hop here same format
];

async function seed() {
  for (const p of platforms) {
    await pool.query(
      `INSERT INTO platforms 
       (name,slug,supported_chains,chain_count,tvl,audit_status,bridge_count,fee_percent,category)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (slug) DO NOTHING`,
      [p.name,p.slug,p.supported_chains,p.chain_count,p.tvl,
       p.audit_status,p.bridge_count,p.fee_percent,p.category]
    );
  }
  console.log('seeded');
  pool.end();
}

seed();
