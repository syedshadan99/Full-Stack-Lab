INSERT INTO products (slug, name, category, description, image_url, price, stock)
VALUES
  ('wireless-headphones', 'Wireless Headphones', 'Electronics', 'Wireless headphones for everyday listening.', 'https://placehold.co/400x300/9fc5c4/22313a?text=Headphones', 4500.00, 20),
  ('smart-watch', 'Smart Watch', 'Electronics', 'A practical smartwatch for daily use.', 'https://placehold.co/400x300/f2cf9a/22313a?text=Smart+Watch', 6500.00, 20),
  ('travel-backpack', 'Travel Backpack', 'Bags', 'A durable backpack with room for daily essentials.', 'https://placehold.co/400x300/b8c7e0/22313a?text=Backpack', 3200.00, 20),
  ('running-sneakers', 'Running Sneakers', 'Fashion', 'Comfortable sneakers for running and everyday wear.', 'https://placehold.co/400x300/d9c2d6/22313a?text=Sneakers', 5800.00, 20),
  ('sunglasses', 'Sunglasses', 'Accessories', 'Classic sunglasses for sunny days.', 'https://placehold.co/400x300/c5dcae/22313a?text=Sunglasses', 1800.00, 20),
  ('steel-water-bottle', 'Steel Water Bottle', 'Accessories', 'A reusable steel bottle for carrying drinks.', 'https://placehold.co/400x300/f0b8a8/22313a?text=Water+Bottle', 1200.00, 20)
ON CONFLICT (slug) DO NOTHING;
