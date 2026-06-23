const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/", async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);

    const category = req.query.category || null;

    let snapshotTime = req.query.snapshot_time;

    if (!snapshotTime) {
      snapshotTime = new Date().toISOString();
    }

    const cursorUpdatedAt = req.query.cursor_updated_at;
    const cursorId = req.query.cursor_id;

    const values = [snapshotTime];
    let index = 2;

    let where = `
      updated_at <= $1
    `;

    if (category) {
      where += ` AND category = $${index}`;
      values.push(category);
      index++;
    }

    if (cursorUpdatedAt && cursorId) {
      where += `
        AND (updated_at, id) < ($${index}, $${index + 1})
      `;
      values.push(cursorUpdatedAt);
      values.push(cursorId);
      index += 2;
    }

    values.push(limit);

    const query = `
      SELECT *
      FROM products
      WHERE ${where}
      ORDER BY updated_at DESC, id DESC
      LIMIT $${index}
    `;

    const result = await pool.query(query, values);

    let nextCursor = null;

    if (result.rows.length > 0) {
      const last = result.rows[result.rows.length - 1];

      nextCursor = {
        updated_at: last.updated_at,
        id: last.id,
      };
    }

    res.json({
      snapshot_time: snapshotTime,
      next_cursor: nextCursor,
      count: result.rows.length,
      products: result.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
});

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


module.exports = router;