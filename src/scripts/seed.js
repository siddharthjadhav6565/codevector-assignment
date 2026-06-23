require("dotenv").config();
const pool = require("../db");

async function seed() {
  console.time("seed");

  await pool.query(`
    INSERT INTO products
      (name, category, price, created_at, updated_at)
    SELECT
      'Product ' || gs,
      (
        ARRAY[
          'Electronics',
          'Books',
          'Clothing',
          'Sports',
          'Home',
          'Toys',
          'Beauty',
          'Automotive'
        ]
      )[floor(random()*8 + 1)],
      ROUND((random()*1000)::numeric, 2),
      NOW() - (random() * interval '365 days'),
      NOW() - (random() * interval '365 days')
    FROM generate_series(1, 200000) gs;
  `);

  console.timeEnd("seed");
  console.log("Done");

  await pool.end();
}

seed().catch(console.error);