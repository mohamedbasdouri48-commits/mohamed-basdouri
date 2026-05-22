require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

async function seed() {
  const client = await pool.connect();
  try {
    console.log('Running schema...');
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(schema);

    console.log('Seeding data...');
    const hash = await bcrypt.hash('Password123!', 10);
    let seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    seedSql = seedSql.replace(/\$2a\$10\$placeholder/g, hash);
    await client.query(seedSql);

    console.log('✅ Database seeded successfully!');
    console.log('Demo accounts (password: Password123!):');
    console.log('  admin@nexuslearn.com (admin)');
    console.log('  sarah@nexuslearn.com (teacher)');
    console.log('  emma@student.com (student)');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
