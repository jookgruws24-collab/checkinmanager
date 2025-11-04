const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function setupDatabase() {
  const sqlPath = path.join(__dirname, '../specs/1-employee-checkin-system/data-model.md');
  const sqlContent = fs.readFileSync(sqlPath, 'utf8');
  
  try {
    await pool.query(sqlContent);
    console.log('Database setup completed successfully');
  } catch (error) {
    console.error('Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();