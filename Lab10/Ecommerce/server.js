require('dotenv').config();

const express = require('express');
const pool = require('./database/pool');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '32kb' }));
app.use(express.static(__dirname));

app.get('/api/health', async (request, response) => {
  try {
    await pool.query('SELECT 1');
    response.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Database health check failed:', error.message);
    response.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.get('/api/products', async (request, response) => {
  try {
    const result = await pool.query(
      'SELECT id, slug, name, category, description, image_url, price, stock FROM products ORDER BY id'
    );
    response.json(result.rows);
  } catch (error) {
    console.error('Could not load products:', error.message);
    response.status(500).json({ error: 'Could not load products.' });
  }
});

app.post('/api/products', async (request, response) => {
  const { name, category, description = '', imageUrl = '', price, stock } = request.body || {};
  const parsedPrice = Number(price);
  const parsedStock = Number(stock);

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof category !== 'string' ||
    !category.trim() ||
    typeof description !== 'string' ||
    typeof imageUrl !== 'string' ||
    price === '' ||
    price === null ||
    price === undefined ||
    !Number.isFinite(parsedPrice) ||
    parsedPrice < 0 ||
    !Number.isInteger(parsedStock) ||
    parsedStock < 0
  ) {
    response.status(400).json({ error: 'Provide a name, category, valid price, and non-negative whole-number stock.' });
    return;
  }

  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  if (!slug) {
    response.status(400).json({ error: 'Product name must contain letters or numbers.' });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO products (slug, name, category, description, image_url, price, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, slug, name, category, description, image_url, price, stock`,
      [slug, name.trim(), category.trim(), description.trim(), imageUrl.trim(), parsedPrice, parsedStock]
    );
    response.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      response.status(409).json({ error: 'A product with this name already exists.' });
      return;
    }

    console.error('Could not create product:', error.message);
    response.status(500).json({ error: 'Could not create product.' });
  }
});

async function startServer() {
  await pool.query('SELECT 1');
  app.listen(port, () => {
    console.log(`Shopora is running at http://localhost:${port}`);
  });
}

startServer().catch(async (error) => {
  console.error('Could not start Shopora. Check PostgreSQL and DATABASE_URL:', error.message);
  await pool.end();
  process.exitCode = 1;
});
