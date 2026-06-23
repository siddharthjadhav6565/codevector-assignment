require("dotenv").config();

const pool = require("../db");

async function addProducts(count = 50) {
  try {
    const result = await pool.query(
      `
      INSERT INTO products
        (name, category, price, created_at, updated_at)
      SELECT
        'New Product ' || gs,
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
        NOW(),
        NOW()
      FROM generate_series(1, $1) gs
      RETURNING id;
      `,
      [count]
    );

    console.log(`Inserted ${result.rowCount} products`);

    await pool.end();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

addProducts();