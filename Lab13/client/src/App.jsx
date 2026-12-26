import { useEffect, useMemo, useState } from 'react';
import api from './api';

const sampleProducts = [
  { id: '1', name: 'Wireless Headphones', category: 'Electronics', description: 'Wireless headphones for everyday listening.', imageUrl: 'https://placehold.co/600x420/9fc5c4/22313a?text=Headphones', price: 4500, stock: 20 },
  { id: '2', name: 'Smart Watch', category: 'Electronics', description: 'A practical smartwatch for daily use.', imageUrl: 'https://placehold.co/600x420/f2cf9a/22313a?text=Smart+Watch', price: 6500, stock: 20 },
  { id: '3', name: 'Travel Backpack', category: 'Bags', description: 'A durable backpack with room for daily essentials.', imageUrl: 'https://placehold.co/600x420/b8c7e0/22313a?text=Backpack', price: 3200, stock: 20 },
  { id: '4', name: 'Running Sneakers', category: 'Fashion', description: 'Comfortable sneakers for running and everyday wear.', imageUrl: 'https://placehold.co/600x420/d9c2d6/22313a?text=Sneakers', price: 5800, stock: 20 },
  { id: '5', name: 'Sunglasses', category: 'Accessories', description: 'Classic sunglasses for sunny days.', imageUrl: 'https://placehold.co/600x420/c5dcae/22313a?text=Sunglasses', price: 1800, stock: 20 },
  { id: '6', name: 'Steel Water Bottle', category: 'Accessories', description: 'A reusable steel bottle for carrying drinks.', imageUrl: 'https://placehold.co/600x420/f0b8a8/22313a?text=Water+Bottle', price: 1200, stock: 20 },
];

const sampleReviews = [
  { id: 1, name: 'Ali Raza', rating: 5, text: 'Sound is clear and the battery lasts all day. Delivery was fast.' },
  { id: 2, name: 'Sara Khan', rating: 4, text: 'Backpack is strong and has plenty of space. Good for university.' },
  { id: 3, name: 'Usman Tariq', rating: 5, text: 'Nice watch for the price. Packing was also very good.' },
];

function readSavedCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem('shopora-cart') || '[]');
    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
}

function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem('shopora-user') || 'null');
  } catch {
    return null;
  }
}

function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString('en-PK')}`;
}

function Navbar({ cartCount, user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-shop sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#home">Shopora</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#shopora-menu" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="shopora-menu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#products">Products</a></li>
            <li className="nav-item"><a className="nav-link" href="#reviews">Reviews</a></li>
            <li className="nav-item"><a className="nav-link" href="add-product.html">Add Product</a></li>
          </ul>
          <a className="nav-link" href="#cart">
            Cart <span className="badge bg-warning text-dark">{cartCount}</span>
          </a>
          {user ? (
            <>
              <span className="nav-link ms-lg-3 text-light">Hi, {user.fullName}</span>
              <button type="button" className="btn btn-sm btn-outline-light ms-lg-2" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <a className="nav-link ms-lg-3" href="login.html">Login</a>
              <a className="nav-link ms-lg-3" href="signup.html">Sign up</a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <span className="eyebrow">SHOPORA • EVERYDAY ESSENTIALS</span>
            <h1 className="display-5 mt-3">Everyday things, picked with care.</h1>
            <p className="lead text-muted-shop">Good quality products at fair prices. Order online and get it at your door.</p>
            <a href="#products" className="btn btn-shop btn-lg me-2">Shop now</a>
            <a href="signup.html" className="btn btn-outline-secondary btn-lg">Create account</a>
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <img src="https://placehold.co/800x520/2f6f73/ffffff?text=Shopora" className="img-fluid rounded-4 hero-image" alt="Shopora featured collection" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="col-12 col-sm-6 col-lg-4">
      <div className="card card-shop h-100 product-card">
        <img src={product.imageUrl} className="card-img-top product-image" alt={product.name} loading="lazy" />
        <div className="card-body d-flex flex-column">
          <span className="product-category">{product.category}</span>
          <h3 className="card-title h5 mt-2">{product.name}</h3>
          <p className="text-muted-shop flex-grow-1">{product.description}</p>
          <p className="price fs-5 mb-3">{formatPrice(product.price)}</p>
          <button className="btn btn-shop w-100" type="button" onClick={() => onAdd(product)} disabled={product.stock < 1}>
            {product.stock < 1 ? 'Out of stock' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductCatalog({ products, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const filteredProducts = products.filter((product) => (
    (category === 'All' || product.category === category) &&
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  ));

  return (
    <section className="container py-5" id="products">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
        <div>
          <span className="eyebrow">FIND YOUR NEXT FAVORITE</span>
          <h2 className="section-title mt-2">Our products</h2>
          <p className="text-muted-shop mb-0">Pick what you like and add it to your cart.</p>
        </div>
        <div className="catalog-controls">
          <label className="visually-hidden" htmlFor="product-search">Search products</label>
          <input id="product-search" className="form-control" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" />
          <label className="visually-hidden" htmlFor="category-filter">Filter by category</label>
          <select id="category-filter" className="form-select" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
      {filteredProducts.length ? (
        <div className="row g-4">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </div>
      ) : (
        <p className="empty-state">No products match your search.</p>
      )}
    </section>
  );
}

function Cart({ items, onQuantityChange, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const shipping = items.length && subtotal < 5000 ? 200 : 0;

  return (
    <section className="container pb-5" id="cart">
      <div className="section-heading">
        <div>
          <span className="eyebrow">READY WHEN YOU ARE</span>
          <h2 className="section-title mt-2">Your cart <span className="cart-total-count">({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2>
        </div>
        <a href="#products" className="text-link">Continue shopping</a>
      </div>
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card card-shop p-3 p-md-4">
            {items.length ? items.map((item) => (
              <div className="cart-line" key={item.id}>
                <img src={item.imageUrl} alt="" className="cart-image" />
                <div className="cart-product">
                  <h3 className="h6 mb-1">{item.name}</h3>
                  <span className="text-muted-shop">{formatPrice(item.price)}</span>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button type="button" className="quantity-button" onClick={() => onQuantityChange(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" className="quantity-button" onClick={() => onQuantityChange(item.id, item.quantity + 1)} aria-label={`Increase ${item.name} quantity`}>+</button>
                </div>
                <strong className="cart-subtotal">{formatPrice(item.price * item.quantity)}</strong>
                <button type="button" className="remove-button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>Remove</button>
              </div>
            )) : (
              <div className="empty-state">
                <p className="mb-1">Your cart is waiting for something good.</p>
                <a href="#products" className="text-link">Browse products</a>
              </div>
            )}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-shop p-4 order-summary">
            <h3 className="h5 mb-3">Order summary</h3>
            <div className="d-flex justify-content-between mb-2"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="d-flex justify-content-between mb-2"><span>Shipping</span><span>{formatPrice(shipping)}</span></div>
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-3"><span>Total</span><span className="price">{formatPrice(subtotal + shipping)}</span></div>
            <a href="checkout.html" className={`btn btn-shop w-100 ${items.length ? '' : 'disabled'}`} aria-disabled={!items.length}>Proceed to checkout</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewSection({ reviews, onAddReview }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  function submitReview(event) {
    event.preventDefault();
    onAddReview({ id: Date.now(), name: name.trim(), rating: Number(rating), text: text.trim() });
    setName('');
    setRating('5');
    setText('');
    setMessage('Thanks for sharing your review.');
  }

  return (
    <section className="container pb-5" id="reviews">
      <span className="eyebrow">KIND WORDS FROM OUR CUSTOMERS</span>
      <h2 className="section-title mt-2">Customer reviews</h2>
      <p className="text-muted-shop mb-4">See what our customers say.</p>
      <div className="row g-4">
        {reviews.map((review) => (
          <article className="col-md-4" key={review.id}>
            <div className="card card-shop h-100 p-4 review-card">
              <p className="stars mb-2" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
              <p className="flex-grow-1">{review.text}</p>
              <p className="mb-0 fw-bold">{review.name}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="card card-shop p-4 mt-4">
        <h3 className="h5 mb-3">Write a review</h3>
        <form onSubmit={submitReview}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="review-name">Your name</label>
              <input id="review-name" className="form-control" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" required maxLength={80} />
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="review-rating">Rating</label>
              <select id="review-rating" className="form-select" value={rating} onChange={(event) => setRating(event.target.value)}>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Okay</option>
                <option value="2">2 - Poor</option>
                <option value="1">1 - Bad</option>
              </select>
            </div>
            <div className="col-12">
              <label className="form-label" htmlFor="review-text">Your review</label>
              <textarea id="review-text" className="form-control" rows="3" placeholder="Write here" value={text} onChange={(event) => setText(event.target.value)} required maxLength={500} />
            </div>
            <div className="col-12 d-flex align-items-center gap-3">
              <button type="submit" className="btn btn-accent">Submit review</button>
              <span className="form-feedback" role="status">{message}</span>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [products, setProducts] = useState(sampleProducts);
  const [cart, setCart] = useState(readSavedCart);
  const [user, setUser] = useState(readSavedUser);
  const [reviews, setReviews] = useState(sampleReviews);
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(true);
  const [cartMessage, setCartMessage] = useState('');

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  useEffect(() => {
    const controller = new AbortController();
    api.get('/products', { signal: controller.signal })
      .then((response) => {
        const data = response.data;
        if (!Array.isArray(data)) throw new Error('The products endpoint returned an invalid response.');
        setProducts(data.map((product) => ({
          ...product,
          id: String(product.id),
          price: Number(product.price),
          stock: Number(product.stock),
          imageUrl: product.image_url || product.imageUrl || 'https://placehold.co/600x420/e0e7e5/22313a?text=Shopora',
        })));
        setApiError('');
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setApiError(`Could not load products from the API (${error.message}). Showing sample products instead.`);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('shopora-cart', JSON.stringify(cart));
    } catch (error) {
      setCartMessage(`Cart could not be saved in this browser: ${error.message}`);
    }
  }, [cart]);

  function addToCart(product) {
    setCart((currentCart) => {
      const currentItem = currentCart.find((item) => item.id === product.id);
      if (currentItem) {
        return currentCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
    setCartMessage(`${product.name} added to your cart.`);
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
      return;
    }
    setCart((currentCart) => currentCart.map((item) => item.id === productId ? { ...item, quantity } : item));
  }

  function handleLogout() {
    localStorage.removeItem('shopora-user');
    setUser(null);
  }

  return (
    <>
      <Navbar cartCount={cartCount} user={user} onLogout={handleLogout} />
      <main>
        <Hero />
        <div className="container pt-4">
          {apiError && <div className="alert alert-warning mb-0" role="alert">{apiError}</div>}
          {loading && <p className="text-muted-shop mb-0" aria-live="polite">Checking the product catalog…</p>}
        </div>
        <ProductCatalog products={products} onAdd={addToCart} />
        <div className="container">
          <p className="form-feedback" role="status" aria-live="polite">{cartMessage}</p>
        </div>
        <Cart items={cart} onQuantityChange={updateQuantity} onRemove={(id) => setCart((items) => items.filter((item) => item.id !== id))} />
        <ReviewSection reviews={reviews} onAddReview={(review) => setReviews((current) => [review, ...current])} />
      </main>
      <footer className="footer text-center">
        <div className="container">© 2026 Shopora. University project.</div>
      </footer>
    </>
  );
}
