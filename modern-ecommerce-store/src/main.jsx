import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, ShoppingCart, Menu, X, Plus, Minus, Trash2, Heart,
  ArrowRight, ShieldCheck, Truck, RotateCcw, Sparkles, CheckCircle2
} from "lucide-react";
import "./styles.css";

const products = [
  { id: 1, name: "Aura Wireless Headphones", category: "Electronics", price: 3499, oldPrice: 4999, rating: 4.8, reviews: 1240, tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85", color: "Sand" },
  { id: 2, name: "Minimal Everyday Backpack", category: "Accessories", price: 1899, oldPrice: 2499, rating: 4.6, reviews: 832, tag: "POPULAR", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85", color: "Olive" },
  { id: 3, name: "Studio Smart Watch", category: "Electronics", price: 5299, oldPrice: 6999, rating: 4.7, reviews: 956, tag: "NEW", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85", color: "Black" },
  { id: 4, name: "Cloud Knit Sneakers", category: "Fashion", price: 2799, oldPrice: 3599, rating: 4.5, reviews: 643, tag: "TRENDING", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85", color: "Red" },
  { id: 5, name: "Ceramic Coffee Set", category: "Home", price: 1299, oldPrice: 1799, rating: 4.9, reviews: 421, tag: "LIMITED", image: "https://images.unsplash.com/photo-1514228742587-6b1558f91393?w=900&q=85", color: "Cream" },
  { id: 6, name: "Classic Polarized Sunglasses", category: "Accessories", price: 999, oldPrice: 1499, rating: 4.4, reviews: 318, tag: "DEAL", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85", color: "Black" },
  { id: 7, name: "Soft Lounge Chair", category: "Home", price: 8499, oldPrice: 9999, rating: 4.7, reviews: 205, tag: "EDITOR'S PICK", image: "https://images.unsplash.com/photo-150 asdf", color: "Beige" },
  { id: 8, name: "Everyday Leather Wallet", category: "Fashion", price: 799, oldPrice: 1199, rating: 4.6, reviews: 517, tag: "VALUE BUY", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=900&q=85", color: "Brown" }
];
// Keep product image URLs valid and independent from the store's functionality.
products[6].image = "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85";

const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("novamart-cart")) || []; } catch { return []; }
  });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [liked, setLiked] = useState([]);
  const [notice, setNotice] = useState("");
  const [checkoutDone, setCheckoutDone] = useState(false);

  useEffect(() => { localStorage.setItem("novamart-cart", JSON.stringify(cart)); }, [cart]);

  const categories = ["All", "Electronics", "Fashion", "Accessories", "Home"];
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "low") list.sort((a,b) => a.price-b.price);
    if (sort === "high") list.sort((a,b) => b.price-a.price);
    if (sort === "rating") list.sort((a,b) => b.rating-a.rating);
    return list;
  }, [query, category, sort]);

  const count = cart.reduce((s, item) => s + item.qty, 0);
  const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);

  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item)
        : [...current, {...product, qty: 1}];
    });
    setNotice(`${product.name} added to your cart`);
    window.setTimeout(() => setNotice(""), 2200);
  }
  function changeQty(id, delta) {
    setCart(current => current.map(item => item.id === id ? {...item, qty: item.qty + delta} : item).filter(item => item.qty > 0));
  }
  function removeItem(id) { setCart(current => current.filter(item => item.id !== id)); }

  return <div className="app">
    <div className="announcement">WELCOME TO NOVAMART <span>•</span> FREE DELIVERY ON ORDERS ABOVE ₹1,999</div>
    <header className="header">
      <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button>
      <a className="logo" href="#"><span className="logo-mark">N</span> nova<span>mart.</span></a>
      <nav className={mobileMenu ? "nav nav-open" : "nav"}>
        {categories.map(c => <button key={c} className={category===c ? "nav-link active" : "nav-link"} onClick={() => {setCategory(c);setMobileMenu(false);document.getElementById("shop").scrollIntoView({behavior:"smooth"});}}>{c}</button>)}
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." /></label>
        <button className="cart-trigger" onClick={() => setCartOpen(true)}><ShoppingCart size={20}/><span>Cart</span><b>{count}</b></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> THE NEW WAY TO SHOP</div>
          <h1>Find your next<br/><em>favourite thing.</em></h1>
          <p>Thoughtfully picked essentials, everyday upgrades and little things that make life better.</p>
          <button className="primary-btn" onClick={()=>document.getElementById("shop").scrollIntoView({behavior:"smooth"})}>Explore collection <ArrowRight size={18}/></button>
          <div className="hero-note"><span className="avatars">● ● ●</span> Loved by 10,000+ happy shoppers</div>
        </div>
        <div className="hero-art">
          <div className="hero-image"></div>
          <div className="floating-card"><span className="sparkle">✦</span><div><b>Curated for you</b><small>Fresh finds, every day</small></div></div>
          <div className="hero-sticker">GOOD<br/>THINGS<br/><strong>INSIDE</strong></div>
        </div>
      </section>

      <section className="benefits">
        <div><Truck/><span><b>Free delivery</b><small>On orders above ₹1,999</small></span></div>
        <div><ShieldCheck/><span><b>Secure checkout</b><small>Your data stays protected</small></span></div>
        <div><RotateCcw/><span><b>Easy returns</b><small>7-day return window</small></span></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow">THE NOVAMART EDIT</div><h2>Shop the collection</h2><p>Good design. Great prices. Zero fuss.</p></div>
          <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="rating">Top rated</option></select>
        </div>
        <div className="category-pills">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?"pill selected":"pill"}>{c}</button>)}</div>
        <div className="product-grid">
          {filtered.map(p=><article className="product-card" key={p.id}>
            <div className="product-image-wrap"><img src={p.image} alt={p.name} onError={e=>{e.currentTarget.src="https://placehold.co/600x600/f1f0ec/555?text=NovaMart";}}/>
              <span className="product-tag">{p.tag}</span><button className={liked.includes(p.id)?"like liked":"like"} onClick={()=>setLiked(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])} aria-label="Add to wishlist"><Heart size={18} fill={liked.includes(p.id)?"currentColor":"none"}/></button>
              <button className="quick-add" onClick={()=>addToCart(p)}><Plus size={17}/> Add to cart</button>
            </div>
            <div className="product-info"><div className="product-category">{p.category}</div><h3>{p.name}</h3><div className="rating"><span>★</span> {p.rating} <small>({p.reviews.toLocaleString("en-IN")} reviews)</small></div>
              <div className="price-row"><b>{money(p.price)}</b><del>{money(p.oldPrice)}</del><small>{Math.round((1-p.price/p.oldPrice)*100)}% off</small></div>
            </div>
          </article>)}
        </div>
        {filtered.length===0 && <div className="empty-search"><Search size={30}/><h3>No products found</h3><p>Try another search or category.</p><button className="text-btn" onClick={()=>{setQuery("");setCategory("All");}}>Clear filters</button></div>}
      </section>
      <section className="newsletter"><div><div className="eyebrow">A LITTLE GOOD NEWS</div><h2>Good finds in your inbox.</h2><p>New arrivals, thoughtful picks and special offers.</p></div><form onSubmit={e=>{e.preventDefault();setNotice("Thanks for subscribing!");window.setTimeout(()=>setNotice(""),2200);e.currentTarget.reset();}}><input type="email" placeholder="Your email address" required/><button className="primary-btn">Subscribe <ArrowRight size={17}/></button></form></section>
    </main>

    <footer><a className="logo footer-logo" href="#"><span className="logo-mark">N</span> nova<span>mart.</span></a><p>Everyday shopping, made a little more delightful.</p><small>© 2026 NovaMart. Demo shopping website.</small></footer>

    {notice && <div className="toast"><CheckCircle2 size={18}/>{notice}</div>}
    {cartOpen && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false);}}>
      <aside className="cart-drawer"><div className="drawer-head"><div><div className="eyebrow">YOUR SELECTION</div><h2>Your cart <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>
        {checkoutDone ? <div className="checkout-success"><CheckCircle2 size={48}/><h3>Order placed!</h3><p>This is a demo checkout. No payment was collected.</p><button className="primary-btn" onClick={()=>{setCheckoutDone(false);setCartOpen(false);}}>Continue shopping</button></div> :
        cart.length===0 ? <div className="cart-empty"><ShoppingCart size={42}/><h3>Your cart is waiting</h3><p>Add something you love to get started.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Explore products</button></div> :
        <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><small>{money(item.price)}</small><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>removeItem(item.id)} aria-label="Remove item"><Trash2 size={17}/></button></div>)}</div>
        <div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><b>{subtotal>=1999?"FREE":money(99)}</b></div><div className="total"><span>Total</span><b>{money(subtotal+(subtotal>=1999?0:99))}</b></div><small>Taxes included where applicable. Delivery calculated at checkout.</small><button className="primary-btn checkout-btn" onClick={()=>{setCheckoutDone(true);setCart([]);}}>Proceed to checkout <ArrowRight size={18}/></button><p className="demo-note">Demo only — no real payment or order processing.</p></div></>}
      </aside>
    </div>}
  </div>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);