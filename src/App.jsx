import { useState, useEffect, useCallback, useMemo } from "react";

/* ═══════════════════════════════════════════════════════════════════════════════
   LESLEY'S FARM — Farm-to-Market Trading Platform
   
   ══════════════════════════════════════════════════════════════════════════════
   PROBLEM STATEMENT
   
   The global agricultural supply chain is broken. Food passes through 4–7
   intermediaries before reaching consumers, inflating prices by 40–300%.
   Farmers receive only 15–25% of the retail price. In the UK alone, 33% of
   small farms have closed in the last decade due to unfair pricing. Meanwhile,
   £10.2 billion worth of food is wasted annually in the supply chain, and
   consumers increasingly demand transparency about food sourcing.
   
   SOLUTION
   
   Lesley's Farm is a direct-to-consumer marketplace that bypasses the entire
   middleman chain. Farmers list products, consumers buy directly, and payments
   go straight to producers. The platform provides full traceability, reduces
   food waste through demand-driven ordering, and ensures fair pricing for all.
   
   REVENUE MODEL
   
   1. Transaction Fee (8% per sale) — primary revenue stream
   2. Premium Farm Listings (£29/month) — featured placement, analytics
   3. Delivery Partnership Commission (15% of delivery fees)
   4. Subscription Boxes (£25–£75/week) — curated weekly farm boxes
   5. B2B Sales Channel — restaurants and shops buying wholesale
   
   Target: £2.4M ARR by Year 2 with 500 active farms and 15,000 consumers.
   
   TECHNOLOGY STACK
   
   Frontend: React 18 + Vite + CSS3 Custom Properties
   Architecture: SPA, mobile-first responsive, component-based
   Fonts: Cormorant Garamond (display) + Outfit (body)
   Images: Unsplash CDN (production would use Cloudinary)
   Payments: PayPal + Stripe + Bank Transfer
   Notifications: FormSubmit.co (production would use SendGrid)
   Backend-ready: Designed for Node.js + Express + PostgreSQL migration
   Auth-ready: JWT-compatible authentication flow
   ══════════════════════════════════════════════════════════════════════════════
*/

// ── FAVICON ─────────────────────────────────────────────────────────────────
try {
  const fav = document.querySelector("link[rel='icon']");
  if (fav) fav.remove();
  const l = document.createElement("link");
  l.rel = "icon";
  l.type = "image/svg+xml";
  l.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23263c28'/%3E%3Ctext x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' font-size='28' font-family='serif' fill='%23c8a96e'%3ELF%3C/text%3E%3C/svg%3E";
  document.head.appendChild(l);
  document.title = "Lesley's Farm — Farm to Table Marketplace";
} catch(e){}

// ── REAL IMAGES (Unsplash) ──────────────────────────────────────────────────

const IMG = {
  hero: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=80",
  hero2: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400&q=80",
  about: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
  cta: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1400&q=80",
  farms: {
    1: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=600&q=80",
    2: "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?w=600&q=80",
    3: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80",
    4: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
    5: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80",
    6: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=80",
  },
  products: {
    carrots: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80",
    spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
    tomatoes: "https://images.unsplash.com/photo-1546470427-e26264be0b11?w=400&q=80",
    eggs: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80",
    potatoes: "https://images.unsplash.com/photo-1518977676601-b53f82ber7a?w=400&q=80",
    beetroot: "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400&q=80",
    milk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80",
    cheese: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80",
    butter: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80",
    yoghurt: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
    chicken: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80",
    breast: "https://images.unsplash.com/photo-1604503468506-a8da13d82571?w=400&q=80",
    duckeggs: "https://images.unsplash.com/photo-1569288052389-dac9b0ac9eac?w=400&q=80",
    flour: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80",
    oats: "https://images.unsplash.com/photo-1614961233913-a5113e3d5f1e?w=400&q=80",
    barley: "https://images.unsplash.com/photo-1536304993881-460e32f50451?w=400&q=80",
    strawberries: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80",
    blueberries: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80",
    apples: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
    jam: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80",
    juice: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80",
    honey: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
    honeycomb: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80",
    candle: "https://images.unsplash.com/photo-1602607753428-16cc1cc4e0f3?w=400&q=80",
    fallback: "https://images.unsplash.com/photo-1506484381205-f7945653044d?w=400&q=80",
  }
};

const PROD_IMG_MAP = {1:"carrots",2:"spinach",3:"tomatoes",4:"eggs",5:"potatoes",6:"beetroot",7:"milk",8:"cheese",9:"butter",10:"yoghurt",11:"chicken",12:"breast",13:"duckeggs",14:"flour",15:"oats",16:"barley",17:"strawberries",18:"blueberries",19:"apples",20:"jam",21:"juice",22:"honey",23:"honeycomb",24:"candle"};

const getProductImage = (id) => IMG.products[PROD_IMG_MAP[id]] || IMG.products.fallback;

// ── DATA ────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "vegetables", label: "Vegetables" },
  { id: "fruits", label: "Fruits" },
  { id: "dairy", label: "Dairy & Eggs" },
  { id: "meat", label: "Meat & Poultry" },
  { id: "grains", label: "Grains" },
  { id: "honey", label: "Honey & Preserves" },
];

const INITIAL_FARMS = [
  { id:1, name:"Greenfield Organics", location:"Harrogate, Yorkshire", distance:"12 mi", rating:4.8, reviews:142, since:2003, description:"Third-generation family farm specialising in organic vegetables and free-range eggs. Regenerative practices that enrich soil and produce nutrient-dense food.", practices:["Organic Certified","Regenerative","No Pesticides","Free Range"], email:"greenfield@farm.com", password:"Greenfield2024!" },
  { id:2, name:"Sunrise Dairy Farm", location:"Skipton, North Yorkshire", distance:"18 mi", rating:4.9, reviews:89, since:1987, description:"Award-winning dairy producing fresh milk, artisan cheese, butter, and yoghurt from grass-fed cows across 200 acres of lush pasture.", practices:["Grass-Fed","Pasture Raised","Artisan","Award Winning"], email:"sunrise@farm.com", password:"Sunrise2024!" },
  { id:3, name:"Meadow Brook Poultry", location:"Thirsk, Yorkshire", distance:"24 mi", rating:4.7, reviews:67, since:2010, description:"Ethically raised poultry and fresh eggs from happy, free-roaming birds. Slow-growth breeds and natural feed for the best flavour.", practices:["Free Range","Slow Growth","Ethically Raised","Natural Feed"], email:"meadow@farm.com", password:"Meadow2024!" },
  { id:4, name:"Golden Harvest Grains", location:"Selby, Yorkshire", distance:"30 mi", rating:4.6, reviews:53, since:2015, description:"Heritage wheat, oats, barley, and freshly milled flour. Ancient grain varieties that deliver superior taste and nutrition.", practices:["Heritage Varieties","Stone Milled","Sustainable","Low Food Miles"], email:"golden@farm.com", password:"Golden2024!" },
  { id:5, name:"Berry Hill Fruits", location:"Knaresborough, Yorkshire", distance:"15 mi", rating:4.9, reviews:201, since:1995, description:"Seasonal fruits, homemade jams, and fresh-pressed juices. Our orchards have nurtured the finest fruits for three decades.", practices:["Seasonal","Hand Picked","Homemade","Orchard Fresh"], email:"berry@farm.com", password:"Berry2024!" },
  { id:6, name:"Wildflower Apiary", location:"Ripon, Yorkshire", distance:"20 mi", rating:4.8, reviews:76, since:2008, description:"Raw, unprocessed honey and beeswax products from 50+ hives across wildflower meadows. Hand-harvested and full of natural goodness.", practices:["Raw Honey","Unprocessed","Wildflower","Hand Harvested"], email:"wildflower@farm.com", password:"Wildflower2024!" },
];

const INITIAL_PRODUCTS = [
  { id:1,farmId:1,name:"Organic Carrots",category:"vegetables",price:1.80,unit:"per kg",stock:24,description:"Sweet, crunchy carrots grown without pesticides in rich organic soil." },
  { id:2,farmId:1,name:"Fresh Spinach",category:"vegetables",price:2.20,unit:"per bunch",stock:24,description:"Tender baby spinach leaves, hand-picked for maximum freshness." },
  { id:3,farmId:1,name:"Cherry Tomatoes",category:"vegetables",price:2.50,unit:"per punnet",stock:24,description:"Vine-ripened cherry tomatoes bursting with sweet, tangy flavour." },
  { id:4,farmId:1,name:"Free Range Eggs",category:"dairy",price:3.40,unit:"per dozen",stock:24,description:"Fresh eggs from free-range hens with rich golden yolks." },
  { id:5,farmId:1,name:"Organic Potatoes",category:"vegetables",price:1.50,unit:"per kg",stock:24,description:"Floury organic potatoes, perfect for roasting, mashing, or baking." },
  { id:6,farmId:1,name:"Beetroot Bundle",category:"vegetables",price:2.00,unit:"per bunch",stock:24,description:"Earthy, sweet beetroot with leafy tops — great roasted or in salads." },
  { id:7,farmId:2,name:"Whole Milk",category:"dairy",price:1.60,unit:"per litre",stock:24,description:"Creamy, pasteurised whole milk from grass-fed Jersey cows." },
  { id:8,farmId:2,name:"Artisan Cheddar",category:"dairy",price:5.50,unit:"per 300g",stock:24,description:"Aged 12 months for deep, complex flavour. Hand-crafted on farm." },
  { id:9,farmId:2,name:"Farm Butter",category:"dairy",price:3.00,unit:"per 250g",stock:24,description:"Rich, golden butter churned from fresh cream." },
  { id:10,farmId:2,name:"Natural Yoghurt",category:"dairy",price:2.80,unit:"per 500ml",stock:24,description:"Thick, creamy natural yoghurt with live cultures. No added sugar." },
  { id:11,farmId:3,name:"Whole Chicken",category:"meat",price:9.50,unit:"per bird",stock:24,description:"Slow-grown, free-range whole chicken with superb flavour." },
  { id:12,farmId:3,name:"Chicken Breast",category:"meat",price:7.20,unit:"per kg",stock:24,description:"Lean, tender chicken breast fillets from ethically raised birds." },
  { id:13,farmId:3,name:"Duck Eggs",category:"dairy",price:4.00,unit:"per half dozen",stock:24,description:"Large, rich duck eggs — brilliant for baking and gourmet dishes." },
  { id:14,farmId:4,name:"Stoneground Flour",category:"grains",price:3.20,unit:"per 1.5kg",stock:24,description:"Heritage wheat flour, stone-milled for bread, pastry, and pasta." },
  { id:15,farmId:4,name:"Rolled Oats",category:"grains",price:2.40,unit:"per kg",stock:24,description:"Thick-cut rolled oats for hearty porridge and home baking." },
  { id:16,farmId:4,name:"Pearl Barley",category:"grains",price:2.00,unit:"per 500g",stock:24,description:"Nutty, wholesome pearl barley for soups, stews, and risottos." },
  { id:17,farmId:5,name:"Strawberries",category:"fruits",price:3.50,unit:"per punnet",stock:24,description:"Sweet, juicy strawberries hand-picked at peak ripeness." },
  { id:18,farmId:5,name:"Blueberries",category:"fruits",price:4.00,unit:"per punnet",stock:24,description:"Plump, antioxidant-rich blueberries for snacking or smoothies." },
  { id:19,farmId:5,name:"Bramley Apples",category:"fruits",price:2.20,unit:"per kg",stock:24,description:"Tart cooking apples, ideal for pies, crumbles, and sauces." },
  { id:20,farmId:5,name:"Raspberry Jam",category:"honey",price:4.50,unit:"per 340g jar",stock:24,description:"Homemade raspberry jam with whole berries." },
  { id:21,farmId:5,name:"Apple Juice",category:"fruits",price:3.80,unit:"per 750ml",stock:24,description:"Freshly pressed apple juice — nothing added, nothing taken away." },
  { id:22,farmId:6,name:"Wildflower Honey",category:"honey",price:6.50,unit:"per 340g jar",stock:24,description:"Raw wildflower honey with complex floral notes. Never heated." },
  { id:23,farmId:6,name:"Honeycomb",category:"honey",price:8.00,unit:"per piece",stock:24,description:"Pure beeswax honeycomb straight from the hive." },
  { id:24,farmId:6,name:"Beeswax Candle",category:"honey",price:5.00,unit:"each",stock:24,description:"Hand-rolled beeswax candle with a subtle honey scent." },
];

const FARM_BANNERS = ["linear-gradient(135deg,#2d5016,#6ba33e)","linear-gradient(135deg,#1a3a5c,#5ba3d9)","linear-gradient(135deg,#8b4513,#deb887)","linear-gradient(135deg,#78590a,#daa520)","linear-gradient(135deg,#8b1a4a,#e91e63)","linear-gradient(135deg,#8b6914,#f0c040)","linear-gradient(135deg,#4a148c,#ab47bc)","linear-gradient(135deg,#004d40,#26a69a)"];
const FARM_ICONS = ["🌿","🐄","🐓","🌾","🍓","🐝","🌻","🐑","🌽","🍇"];
const PRODUCT_ICONS_LIST = ["🥕","🥬","🍅","🥚","🥔","🟣","🥛","🧀","🧈","🍶","🍗","🥩","🌾","🥣","🌿","🍓","🫐","🍏","🫙","🧃","🍯","🐝","🕯️","🍞"];

// ── HELPERS ─────────────────────────────────────────────────────────────────

const fmt = (p) => `£${p.toFixed(2)}`;
const genId = () => `LF-${Date.now().toString(36).toUpperCase()}`;
const PAYPAL_EMAIL = "ihechinkwocha@gmail.com";

const sendOrderEmail = async (order, customerData) => {
  try {
    const formData = new FormData();
    formData.append("_subject", `New Order ${order.id} — Lesley's Farm`);
    formData.append("Order ID", order.id);
    formData.append("Date", order.date);
    formData.append("Payment", order.paymentMethod === "paypal" ? "PayPal" : order.paymentMethod === "card" ? "Card" : "Bank Transfer");
    formData.append("Total", fmt(order.total));
    formData.append("Customer", `${customerData.name} (${customerData.email})`);
    formData.append("Phone", customerData.phone || "N/A");
    formData.append("Address", `${customerData.address}, ${customerData.city}, ${customerData.postcode}`);
    formData.append("Items", order.items.map(i => `${i.name} x${i.qty} — ${fmt(i.price*i.qty)}`).join(", "));
    formData.append("Delivery", order.delivery);
    formData.append("_replyto", customerData.email);
    formData.append("_template", "table");
    formData.append("_captcha", "false");
    const r = await fetch(`https://formsubmit.co/ajax/${PAYPAL_EMAIL}`, { method: "POST", body: formData });
    const res = await r.json();
    return res.success === "true" || res.success === true;
  } catch(e) { return false; }
};

// ── MAIN APP ────────────────────────────────────────────────────────────────

export default function LesleysFarm() {
  const [page, setPage] = useState("home");
  const [farmView, setFarmView] = useState(null);
  const [productView, setProductView] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [farmerLoggedIn, setFarmerLoggedIn] = useState(null);
  const [authMode, setAuthMode] = useState("signin");
  const [authEmail, setAuthEmail] = useState("");
  const [authPass, setAuthPass] = useState("");
  const [authConfirmPass, setAuthConfirmPass] = useState("");
  const [authError, setAuthError] = useState("");
  const [signupFarmName, setSignupFarmName] = useState("");
  const [signupLocation, setSignupLocation] = useState("");
  const [signupDescription, setSignupDescription] = useState("");
  const [signupIcon, setSignupIcon] = useState("🌿");
  const [farms, setFarms] = useState(INITIAL_FARMS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [dashTab, setDashTab] = useState("products");
  const [newProduct, setNewProduct] = useState({ name:"",category:"vegetables",price:"",unit:"per kg",stock:"",description:"" });
  const [editingProduct, setEditingProduct] = useState(null);
  const [checkoutData, setCheckoutData] = useState({ name:"",email:"",address:"",city:"",postcode:"",phone:"",paymentMethod:"paypal" });
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const cartTotal = useMemo(() => cart.reduce((s,i) => s+i.price*i.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s,i) => s+i.qty, 0), [cart]);
  const notify = useCallback((m) => { setToast(m); setTimeout(() => setToast(null), 2800); }, []);

  const addToCart = useCallback((p) => {
    const cp = products.find(x => x.id === p.id);
    if (!cp || cp.stock <= 0) { notify(`${p.name} is out of stock`); return; }
    setCart(c => {
      const e = c.find(x => x.id === p.id);
      if (e && e.qty >= cp.stock) { notify(`Only ${cp.stock} available`); return c; }
      return e ? c.map(x => x.id === p.id ? {...x, qty: x.qty+1} : x) : [...c, {...p, qty:1}];
    });
    notify(`${p.name} added to cart`);
  }, [notify, products]);

  const updateQty = useCallback((id, d) => {
    setCart(c => c.map(x => {
      if (x.id !== id) return x;
      const prod = products.find(p => p.id === id);
      const nq = Math.max(0, x.qty + d);
      if (prod && nq > prod.stock) return x;
      return {...x, qty: nq};
    }).filter(x => x.qty > 0));
  }, [products]);

  const go = useCallback((pg, data) => {
    setPage(pg); setMobileMenu(false); setCartOpen(false);
    if (pg === "farm") setFarmView(data);
    if (pg === "product") setProductView(data);
  }, []);

  const handleSignIn = useCallback(() => {
    if (!authEmail || !authPass) { setAuthError("Please enter email and password."); return; }
    const farm = farms.find(f => f.email.toLowerCase() === authEmail.toLowerCase() && f.password === authPass);
    if (farm) { setFarmerLoggedIn(farm); setAuthError(""); setAuthEmail(""); setAuthPass(""); setPage("dashboard"); setDashTab("products"); }
    else setAuthError("Invalid credentials. Don't have an account? Create one.");
  }, [farms, authEmail, authPass]);

  const handleSignUp = useCallback(() => {
    if (!authEmail || !authPass || !authConfirmPass || !signupFarmName || !signupLocation) { setAuthError("Please fill all required fields."); return; }
    if (authPass.length < 6) { setAuthError("Password must be at least 6 characters."); return; }
    if (authPass !== authConfirmPass) { setAuthError("Passwords don't match."); return; }
    if (farms.find(f => f.email.toLowerCase() === authEmail.toLowerCase())) { setAuthError("Email already registered."); return; }
    const nf = { id: Date.now(), name: signupFarmName, location: signupLocation, distance:"—", rating:5.0, reviews:0, since: new Date().getFullYear(), description: signupDescription || `Welcome to ${signupFarmName}!`, practices:["Fresh","Direct Sales","Quality"], email:authEmail, password:authPass };
    setFarms(p => [...p, nf]); setFarmerLoggedIn(nf);
    setAuthError(""); setAuthEmail(""); setAuthPass(""); setAuthConfirmPass(""); setSignupFarmName(""); setSignupLocation(""); setSignupDescription(""); setSignupIcon("🌿");
    setPage("dashboard"); setDashTab("products"); notify(`Welcome, ${nf.name}!`);
  }, [farms, authEmail, authPass, authConfirmPass, signupFarmName, signupLocation, signupDescription, signupIcon, notify]);

  const handleAddProduct = useCallback(() => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock || !newProduct.description) { notify("Fill all fields"); return; }
    setProducts(p => [...p, { id:Date.now(), farmId:farmerLoggedIn.id, ...newProduct, price:parseFloat(newProduct.price), stock:parseInt(newProduct.stock) }]);
    setNewProduct({ name:"",category:"vegetables",price:"",unit:"per kg",stock:"",description:"" });
    notify("Product added!");
  }, [newProduct, farmerLoggedIn, notify]);

  const processPayment = useCallback(() => {
    const {name,email,address,city,postcode} = checkoutData;
    if (!name||!email||!address||!city||!postcode) { notify("Fill all required fields"); return; }
    for (const item of cart) { const p = products.find(x => x.id === item.id); if (!p || p.stock < item.qty) { notify(`${item.name}: only ${p?.stock||0} left`); return; } }
    setPaymentProcessing(true);
    setTimeout(async () => {
      setProducts(prev => prev.map(p => { const ci = cart.find(c => c.id === p.id); return ci ? {...p, stock: p.stock - ci.qty} : p; }));
      const o = { id:genId(), items:[...cart], total:cartTotal, date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}), status:"confirmed", customer:{...checkoutData}, delivery:new Date(Date.now()+2*864e5).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"short"}), paymentMethod:checkoutData.paymentMethod };
      const sent = await sendOrderEmail(o, checkoutData);
      o.emailSent = sent;
      const subj = encodeURIComponent(`Order ${o.id} — Lesley's Farm`);
      const body = encodeURIComponent(`Order: ${o.id}\nCustomer: ${checkoutData.name}\nTotal: ${fmt(o.total)}\nItems:\n${o.items.map(i=>`- ${i.name} x${i.qty}`).join("\n")}`);
      o.mailtoLink = `mailto:${PAYPAL_EMAIL}?subject=${subj}&body=${body}`;
      setOrders(p => [o,...p]); setLastOrder(o); setCart([]); setPaymentProcessing(false); setPage("confirmed");
    }, 2000);
  }, [cart, cartTotal, checkoutData, notify, products]);

  const filtered = useMemo(() => {
    let l = products;
    if (category !== "all") l = l.filter(p => p.category === category);
    if (search) { const q = search.toLowerCase(); l = l.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || farms.find(f => f.id === p.farmId)?.name.toLowerCase().includes(q)); }
    if (sort === "low") l = [...l].sort((a,b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a,b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a,b) => a.name.localeCompare(b.name));
    return l;
  }, [category, search, sort, products, farms]);

  // ── STYLES ────────────────────────────────────────────────────────────────

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    :root{--primary:#263c28;--primary-light:#3a5a3c;--accent:#c8a96e;--accent-light:#dcc9a0;--bg:#fafaf7;--bg-warm:#f5f3ee;--bg-dark:#1a1a18;--text:#1a1a18;--text-light:#6b6b65;--text-muted:#9c9c94;--white:#ffffff;--danger:#b91c1c;--radius:8px;--radius-lg:16px;--radius-xl:24px;--shadow:0 1px 3px rgba(0,0,0,.08);--shadow-md:0 4px 20px rgba(0,0,0,.08);--shadow-lg:0 12px 40px rgba(0,0,0,.12);--shadow-xl:0 24px 60px rgba(0,0,0,.15)}
    body{font-family:'Outfit',sans-serif;background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}
    .display{font-family:'Cormorant Garamond',Georgia,serif}
    .ctr{max-width:1240px;margin:0 auto;padding:0 24px}
    img{display:block;width:100%;height:100%;object-fit:cover}
    
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 28px;border-radius:var(--radius);border:none;font-family:'Outfit';font-weight:600;font-size:14px;cursor:pointer;transition:all .25s;letter-spacing:.3px}
    .btn-p{background:var(--primary);color:var(--white)}.btn-p:hover{background:var(--primary-light);transform:translateY(-1px);box-shadow:var(--shadow-md)}
    .btn-p:disabled{background:#888;cursor:not-allowed;transform:none}
    .btn-a{background:var(--accent);color:var(--bg-dark)}.btn-a:hover{background:var(--accent-light);transform:translateY(-1px)}
    .btn-o{background:transparent;color:var(--primary);border:1.5px solid var(--primary)}.btn-o:hover{background:var(--primary);color:var(--white)}
    .btn-d{background:var(--danger);color:#fff}.btn-d:hover{opacity:.9}
    .btn-ghost{background:transparent;color:var(--text-light);border:1.5px solid #ddd}.btn-ghost:hover{border-color:var(--primary);color:var(--primary)}
    .btn-lg{padding:16px 36px;font-size:15px;border-radius:var(--radius-lg)}
    .btn-sm{padding:8px 18px;font-size:13px}
    .btn-icon{width:42px;height:42px;padding:0;border-radius:50%;background:var(--white);border:1px solid #e5e5e0;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s}
    .btn-icon:hover{border-color:var(--primary);background:rgba(38,60,40,.04)}

    .card{background:var(--white);border-radius:var(--radius-lg);overflow:hidden;border:1px solid rgba(0,0,0,.06);transition:all .35s ease}
    .card:hover{box-shadow:var(--shadow-lg);transform:translateY(-3px)}
    .card-flat{background:var(--white);border-radius:var(--radius-lg);overflow:hidden;border:1px solid rgba(0,0,0,.06)}

    .tag{display:inline-flex;padding:5px 12px;border-radius:100px;font-size:11px;font-weight:600;letter-spacing:.5px;text-transform:uppercase}
    .tag-green{background:rgba(38,60,40,.08);color:var(--primary)}
    .tag-accent{background:rgba(200,169,110,.15);color:#8a6d2f}
    .tag-red{background:rgba(185,28,28,.08);color:var(--danger)}

    .nav-item{padding:8px 18px;border-radius:var(--radius);font-weight:500;font-size:14px;color:var(--text-light);cursor:pointer;transition:all .2s;background:none;border:none;font-family:'Outfit'}
    .nav-item:hover{color:var(--primary);background:rgba(38,60,40,.04)}
    .nav-item.on{color:var(--primary);background:rgba(38,60,40,.06);font-weight:600}

    input,select,textarea{font-family:'Outfit';font-size:14px;padding:12px 16px;border:1.5px solid #e0ddd6;border-radius:var(--radius);outline:none;transition:border .2s;background:var(--white);color:var(--text);width:100%}
    input:focus,select:focus,textarea:focus{border-color:var(--accent)}
    textarea{resize:vertical;min-height:80px}
    label{display:block;font-size:12px;font-weight:600;color:var(--text-light);margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px}
    .fg{margin-bottom:18px}

    .grid-p{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:24px}

    .qty-wrap{display:flex;align-items:center;border-radius:var(--radius);border:1.5px solid #e0ddd6;overflow:hidden}
    .qty-btn{width:36px;height:36px;border:none;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s;color:var(--primary);font-size:16px;font-weight:700}
    .qty-btn:hover{background:rgba(38,60,40,.06)}
    .qty-num{width:38px;text-align:center;font-weight:600;font-size:14px;font-family:'Outfit'}

    .radio-option{display:flex;align-items:center;gap:14px;padding:18px;border:1.5px solid #e0ddd6;border-radius:var(--radius);cursor:pointer;transition:all .2s;margin-bottom:10px}
    .radio-option.active{border-color:var(--primary);background:rgba(38,60,40,.03)}
    .radio-circle{width:20px;height:20px;border-radius:50%;border:2px solid #ccc;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .2s}
    .radio-option.active .radio-circle{border-color:var(--primary)}
    .radio-fill{width:10px;height:10px;border-radius:50%;background:var(--primary);transform:scale(0);transition:transform .2s}
    .radio-option.active .radio-fill{transform:scale(1)}

    .oos{position:absolute;inset:0;background:rgba(250,250,247,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:var(--radius-lg);z-index:2;backdrop-filter:blur(2px)}

    @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
    @keyframes notif{from{opacity:0;transform:translateY(-16px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
    .fade-up{animation:fadeUp .6s ease forwards}

    @media(max-width:768px){.ctr{padding:0 16px}.grid-p{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px}.desk{display:none!important}.btn-lg{padding:14px 28px;font-size:14px}}
    @media(max-width:480px){.grid-p{grid-template-columns:1fr 1fr;gap:10px}}
    @media(min-width:769px){.mob{display:none!important}}
  `;

  // ── PRODUCT CARD ──────────────────────────────────────────────────────────

  const ProductCard = ({product, idx}) => {
    const farm = farms.find(f => f.id === product.farmId);
    const inCart = cart.find(c => c.id === product.id);
    const oos = product.stock <= 0;
    return (
      <div className={oos ? "card-flat" : "card"} style={{display:"flex",flexDirection:"column",position:"relative",opacity:oos?.65:1,animation:`fadeUp .5s ease ${(idx||0)*.04}s both`}}>
        {oos && <div className="oos"><span style={{fontSize:14,fontWeight:700,color:"var(--danger)"}}>OUT OF STOCK</span><span style={{fontSize:12,color:"var(--text-muted)",marginTop:4}}>Check back soon</span></div>}
        <div onClick={() => !oos && go("product",product)} style={{cursor:oos?"default":"pointer",height:180,overflow:"hidden",background:"#f0ede6"}}>
          <img src={getProductImage(product.id)} alt={product.name} style={{transition:"transform .5s"}} onMouseOver={e => e.target.style.transform="scale(1.05)"} onMouseOut={e => e.target.style.transform="scale(1)"} onError={e => {e.target.src=IMG.products.fallback}} />
        </div>
        <div style={{padding:"16px 18px 18px",flex:1,display:"flex",flexDirection:"column"}}>
          <p style={{fontSize:11,color:"var(--text-muted)",fontWeight:500,marginBottom:4,textTransform:"uppercase",letterSpacing:.5}}>{farm?.name}</p>
          <h3 style={{fontWeight:600,fontSize:15,marginBottom:4,cursor:oos?"default":"pointer"}} onClick={() => !oos && go("product",product)}>{product.name}</h3>
          <p style={{fontSize:12,color:"var(--text-muted)",marginBottom:4}}>{product.unit}</p>
          <p style={{fontSize:11,fontWeight:600,color:product.stock<=0?"var(--danger)":product.stock<=3?"#c2410c":"var(--primary)",marginBottom:10}}>
            {product.stock<=0?"Out of stock":product.stock<=3?`Only ${product.stock} left`:`${product.stock} in stock`}
          </p>
          <div style={{marginTop:"auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span className="display" style={{fontSize:22,fontWeight:600,color:oos?"var(--text-muted)":"var(--primary)"}}>{fmt(product.price)}</span>
            {!oos && (inCart ? (
              <div className="qty-wrap"><button className="qty-btn" onClick={() => updateQty(product.id,-1)}>−</button><span className="qty-num">{inCart.qty}</span><button className="qty-btn" onClick={() => {if(inCart.qty<product.stock) updateQty(product.id,1); else notify(`Only ${product.stock} available`)}}>+</button></div>
            ) : (
              <button className="btn btn-p btn-sm" onClick={() => addToCart(product)}>Add +</button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ── RENDER ────────────────────────────────────────────────────────────────

  return (
    <div style={{minHeight:"100vh"}}>
      <style>{css}</style>

      {/* TOAST */}
      {toast && <div style={{position:"fixed",top:80,left:"50%",transform:"translateX(-50%)",zIndex:1100,animation:"notif .3s ease",background:"var(--primary)",color:"#fff",padding:"12px 28px",borderRadius:"var(--radius-xl)",fontSize:14,fontWeight:500,boxShadow:"var(--shadow-lg)",display:"flex",alignItems:"center",gap:10,whiteSpace:"nowrap",maxWidth:"90vw"}}>✓ {toast}</div>}

      {/* HEADER */}
      <header style={{position:"sticky",top:0,zIndex:800,background:"rgba(250,250,247,.95)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderBottom:"1px solid rgba(0,0,0,.05)"}}>
        <div className="ctr" style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:68}}>
          <div style={{display:"flex",alignItems:"center",gap:12,cursor:"pointer"}} onClick={() => go("home")}>
            <div style={{width:36,height:36,borderRadius:8,background:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span className="display" style={{color:"var(--accent)",fontSize:16,fontWeight:700}}>LF</span>
            </div>
            <div>
              <span className="display" style={{fontSize:20,fontWeight:600,color:"var(--primary)",lineHeight:1}}>Lesley's Farm</span>
              <span style={{display:"block",fontSize:9,color:"var(--text-muted)",letterSpacing:1.5,textTransform:"uppercase",fontWeight:500}}>Farm to Table</span>
            </div>
          </div>
          <nav className="desk" style={{display:"flex",gap:2}}>
            {[["home","Home"],["marketplace","Marketplace"],["farms","Farms"],["orders","Orders"]].map(([p,l]) => (
              <button key={p} className={`nav-item ${page===p?"on":""}`} onClick={() => go(p)}>{l}</button>
            ))}
            {farmerLoggedIn ? (
              <button className={`nav-item ${page==="dashboard"?"on":""}`} onClick={() => go("dashboard")}>Dashboard</button>
            ) : (
              <button className={`nav-item ${page==="farmer-login"?"on":""}`} onClick={() => go("farmer-login")}>Farmer Portal</button>
            )}
          </nav>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <button className="btn-icon" onClick={() => setCartOpen(true)} style={{position:"relative"}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              {cartCount>0 && <span style={{position:"absolute",top:-3,right:-3,background:"var(--accent)",color:"var(--bg-dark)",borderRadius:"50%",width:20,height:20,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{cartCount}</span>}
            </button>
            <button className="btn-icon mob" onClick={() => setMobileMenu(!mobileMenu)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
        {mobileMenu && <div className="mob" style={{padding:"8px 16px 16px",borderTop:"1px solid rgba(0,0,0,.05)",display:"flex",flexDirection:"column",gap:2}}>
          {[["home","Home"],["marketplace","Marketplace"],["farms","Farms"],["orders","Orders"]].map(([p,l]) => <button key={p} className={`nav-item ${page===p?"on":""}`} onClick={() => go(p)} style={{textAlign:"left"}}>{l}</button>)}
          {farmerLoggedIn ? <button className="nav-item" onClick={() => go("dashboard")} style={{textAlign:"left"}}>Dashboard</button> : <button className="nav-item" onClick={() => go("farmer-login")} style={{textAlign:"left"}}>Farmer Portal</button>}
        </div>}
      </header>

      {/* CART DRAWER */}
      {cartOpen && <>
        <div onClick={() => setCartOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.35)",zIndex:900,backdropFilter:"blur(4px)"}} />
        <div style={{position:"fixed",right:0,top:0,bottom:0,width:"min(440px,92vw)",background:"var(--white)",zIndex:950,animation:"slideIn .3s ease",display:"flex",flexDirection:"column"}}>
          <div style={{padding:"22px 24px",borderBottom:"1px solid #eee",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <h2 className="display" style={{fontSize:24,fontWeight:600}}>Cart ({cartCount})</h2>
            <button className="btn-icon" onClick={() => setCartOpen(false)}>✕</button>
          </div>
          <div style={{flex:1,overflow:"auto",padding:24}}>
            {cart.length===0 ? (
              <div style={{textAlign:"center",padding:"80px 20px",color:"var(--text-muted)"}}>
                <p style={{fontSize:16,fontWeight:500,marginBottom:8}}>Your cart is empty</p>
                <p style={{fontSize:13}}>Browse the marketplace for fresh produce</p>
                <button className="btn btn-p" style={{marginTop:24}} onClick={() => go("marketplace")}>Browse Products</button>
              </div>
            ) : cart.map(item => {
              const farm = farms.find(f => f.id === item.farmId);
              const prod = products.find(p => p.id === item.id);
              return (
                <div key={item.id} style={{display:"flex",gap:14,padding:16,background:"var(--bg-warm)",borderRadius:"var(--radius)",marginBottom:12}}>
                  <div style={{width:56,height:56,borderRadius:"var(--radius)",overflow:"hidden",flexShrink:0}}><img src={getProductImage(item.id)} alt="" onError={e=>{e.target.src=IMG.products.fallback}} /></div>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontWeight:600,fontSize:14}}>{item.name}</p>
                    <p style={{fontSize:12,color:"var(--text-muted)",marginTop:2}}>{farm?.name} · {item.unit}</p>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10}}>
                      <div className="qty-wrap"><button className="qty-btn" onClick={() => updateQty(item.id,-1)}>−</button><span className="qty-num">{item.qty}</span><button className="qty-btn" onClick={() => {if(prod&&item.qty<prod.stock) updateQty(item.id,1); else notify(`Only ${prod?.stock||0} available`)}}>+</button></div>
                      <span style={{fontWeight:700,color:"var(--primary)",fontSize:15}}>{fmt(item.price*item.qty)}</span>
                    </div>
                  </div>
                  <button onClick={() => setCart(c => c.filter(x => x.id !== item.id))} style={{background:"none",border:"none",cursor:"pointer",color:"#ccc",alignSelf:"flex-start",padding:4,fontSize:16}}>✕</button>
                </div>
              );
            })}
          </div>
          {cart.length>0 && <div style={{padding:24,borderTop:"1px solid #eee"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"var(--text-light)"}}>Subtotal</span><span style={{fontWeight:600}}>{fmt(cartTotal)}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"var(--text-light)"}}>Delivery</span><span style={{fontWeight:600,color:"var(--primary)"}}>Free</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:20,paddingTop:14,borderTop:"2px solid #eee"}}>
              <span style={{fontWeight:700,fontSize:16}}>Total</span>
              <span className="display" style={{fontWeight:700,fontSize:22,color:"var(--primary)"}}>{fmt(cartTotal)}</span>
            </div>
            <button className="btn btn-p btn-lg" style={{width:"100%"}} onClick={() => {setCartOpen(false); go("checkout")}}>Proceed to Checkout</button>
          </div>}
        </div>
      </>}

      {/* ═══ PAGES ═══ */}
      <main>

        {/* HOME */}
        {page==="home" && <div className="fade-up">
          {/* Hero */}
          <section style={{position:"relative",height:"clamp(520px,80vh,720px)",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0}}><img src={IMG.hero} alt="Farm landscape" style={{filter:"brightness(.55)"}} /></div>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,rgba(0,0,0,.15) 0%,rgba(0,0,0,.5) 100%)"}} />
            <div className="ctr" style={{position:"relative",zIndex:1,height:"100%",display:"flex",flexDirection:"column",justifyContent:"center"}}>
              <div style={{maxWidth:620}}>
                <div className="tag tag-accent" style={{marginBottom:20,background:"rgba(200,169,110,.2)",color:"#e8d5a8"}}>Farm-to-Table Marketplace</div>
                <h1 className="display" style={{fontSize:"clamp(40px,7vw,68px)",fontWeight:600,lineHeight:1.05,marginBottom:20,color:"#fff"}}>From the soil to your table.</h1>
                <p style={{fontSize:"clamp(16px,2vw,19px)",lineHeight:1.7,color:"rgba(255,255,255,.8)",marginBottom:40,maxWidth:480}}>Buy directly from local farmers. No middlemen, no markups — just honest food at honest prices.</p>
                <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
                  <button className="btn btn-a btn-lg" onClick={() => go("marketplace")}>Shop the Market</button>
                  <button className="btn btn-lg" style={{background:"transparent",color:"#fff",border:"1.5px solid rgba(255,255,255,.35)"}} onClick={() => go("farms")}>Meet Our Farmers</button>
                </div>
              </div>
            </div>
          </section>

          {/* Metrics */}
          <section style={{marginTop:-48,position:"relative",zIndex:2}}>
            <div className="ctr">
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:1,background:"var(--white)",borderRadius:"var(--radius-xl)",overflow:"hidden",boxShadow:"var(--shadow-xl)"}}>
                {[{v:String(farms.length),l:"Partner Farms"},{v:`${products.length}`,l:"Fresh Products"},{v:"0",l:"Middlemen"},{v:"70–90%",l:"Goes to Farmers"}].map((s,i) => (
                  <div key={i} style={{textAlign:"center",padding:"36px 20px",background:i%2===0?"var(--white)":"var(--bg-warm)"}}>
                    <p className="display" style={{fontSize:36,fontWeight:600,color:"var(--primary)",lineHeight:1}}>{s.v}</p>
                    <p style={{fontSize:13,color:"var(--text-muted)",marginTop:6,fontWeight:500}}>{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section style={{padding:"100px 0 80px"}}>
            <div className="ctr">
              <div style={{textAlign:"center",marginBottom:56}}>
                <span className="tag tag-green" style={{marginBottom:14}}>How It Works</span>
                <h2 className="display" style={{fontSize:"clamp(30px,5vw,44px)",fontWeight:600}}>Farm-fresh in three steps</h2>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:32}}>
                {[
                  {n:"01",t:"Discover Farms",d:"Browse verified local farms, explore their practices, and see what's fresh and in season.",img:IMG.farms[1]},
                  {n:"02",t:"Fill Your Basket",d:"Choose your produce directly from the people who grew it. Real-time stock, fair prices.",img:IMG.farms[5]},
                  {n:"03",t:"Pay & Receive",d:"Secure checkout with PayPal, card, or bank transfer. Delivered to your door within 48 hours.",img:IMG.about},
                ].map((s,i) => (
                  <div key={i} className="card" style={{overflow:"hidden",cursor:"default"}}>
                    <div style={{height:200,overflow:"hidden"}}><img src={s.img} alt={s.t} /></div>
                    <div style={{padding:"28px 24px"}}>
                      <span style={{fontSize:12,fontWeight:700,color:"var(--accent)",letterSpacing:1}}>STEP {s.n}</span>
                      <h3 className="display" style={{fontSize:24,margin:"8px 0 10px",fontWeight:600}}>{s.t}</h3>
                      <p style={{color:"var(--text-light)",fontSize:14,lineHeight:1.7}}>{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Value Props */}
          <section style={{padding:"80px 0",background:"var(--primary)",color:"#fff"}}>
            <div className="ctr">
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:40}}>
                {[
                  {t:"Harvested Yesterday",d:"Our produce travels hours, not weeks. No cold storage, no artificial ripening — just real freshness."},
                  {t:"Farmers Earn More",d:"Farmers keep 70–90% of every sale. In supermarkets, they get 15–25%. We're changing that."},
                  {t:"Complete Traceability",d:"Know the farm, the farmer, the practices. Every product tells a story you can trust."},
                  {t:"Secure & Simple",d:"Pay with PayPal, card, or bank transfer. Every transaction is encrypted and every order confirmed by email."},
                ].map((item,i) => (
                  <div key={i} style={{padding:"32px 0",borderTop:"1px solid rgba(255,255,255,.15)"}}>
                    <h4 className="display" style={{fontSize:22,fontWeight:600,marginBottom:10,color:"var(--accent-light)"}}>{item.t}</h4>
                    <p style={{fontSize:14,lineHeight:1.7,color:"rgba(255,255,255,.7)"}}>{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Farms */}
          <section style={{padding:"100px 0"}}>
            <div className="ctr">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginBottom:40,flexWrap:"wrap",gap:16}}>
                <div>
                  <span className="tag tag-green" style={{marginBottom:10}}>Our Farms</span>
                  <h2 className="display" style={{fontSize:"clamp(28px,5vw,40px)",fontWeight:600}}>Meet the people behind your food</h2>
                </div>
                <button className="btn btn-o btn-sm" onClick={() => go("farms")}>View All →</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:24}}>
                {farms.slice(0,3).map(farm => (
                  <div key={farm.id} className="card" style={{cursor:"pointer"}} onClick={() => go("farm",farm)}>
                    <div style={{height:200,overflow:"hidden"}}><img src={IMG.farms[farm.id]||IMG.hero2} alt={farm.name} /></div>
                    <div style={{padding:"22px 24px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                        <h3 style={{fontWeight:700,fontSize:17}}>{farm.name}</h3>
                        <span style={{fontSize:13,color:"var(--accent)",fontWeight:600}}>★ {farm.rating}</span>
                      </div>
                      <p style={{fontSize:13,color:"var(--text-muted)",marginBottom:10}}>{farm.location} · Est. {farm.since}</p>
                      <p style={{fontSize:13,color:"var(--text-light)",lineHeight:1.6,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{farm.description}</p>
                      <div style={{display:"flex",gap:6,marginTop:14,flexWrap:"wrap"}}>{farm.practices.slice(0,3).map(p => <span key={p} className="tag tag-green">{p}</span>)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section style={{position:"relative",padding:"120px 0",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0}}><img src={IMG.cta} alt="" style={{filter:"brightness(.4)"}} /></div>
            <div className="ctr" style={{position:"relative",zIndex:1,textAlign:"center"}}>
              <h2 className="display" style={{fontSize:"clamp(32px,6vw,52px)",fontWeight:600,color:"#fff",marginBottom:16}}>Taste the difference.</h2>
              <p style={{color:"rgba(255,255,255,.75)",maxWidth:440,margin:"0 auto 40px",fontSize:17,lineHeight:1.6}}>Join thousands choosing a better food system — fresher, fairer, more transparent.</p>
              <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
                <button className="btn btn-a btn-lg" onClick={() => go("marketplace")}>Start Shopping</button>
                <button className="btn btn-lg" style={{background:"transparent",color:"#fff",border:"1.5px solid rgba(255,255,255,.35)"}} onClick={() => go("farmer-login")}>Register Your Farm</button>
              </div>
            </div>
          </section>
        </div>}

        {/* MARKETPLACE */}
        {page==="marketplace" && <div className="fade-up"><section style={{padding:"48px 0 100px"}}><div className="ctr">
          <div style={{marginBottom:32}}>
            <h1 className="display" style={{fontSize:"clamp(32px,5vw,44px)",fontWeight:600,marginBottom:8}}>Marketplace</h1>
            <p style={{color:"var(--text-muted)",fontSize:15}}>Fresh produce from verified local farms</p>
          </div>
          <div style={{display:"flex",gap:12,marginBottom:24,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 300px",position:"relative"}}>
              <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:"#bbb"}}>🔍</span>
              <input type="text" placeholder="Search products or farms..." value={search} onChange={e => setSearch(e.target.value)} style={{paddingLeft:42}} />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{width:"auto",minWidth:160}}>
              <option value="default">Sort: Default</option><option value="low">Price: Low → High</option><option value="high">Price: High → Low</option><option value="name">Name: A → Z</option>
            </select>
          </div>
          <div style={{display:"flex",gap:8,marginBottom:36,overflowX:"auto",paddingBottom:4}}>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setCategory(cat.id)} style={{padding:"9px 20px",borderRadius:100,border:category===cat.id?"1.5px solid var(--primary)":"1.5px solid #e0ddd6",background:category===cat.id?"rgba(38,60,40,.06)":"var(--white)",color:category===cat.id?"var(--primary)":"var(--text-light)",fontWeight:600,fontSize:13,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"'Outfit'",transition:"all .2s"}}>{cat.label}</button>
            ))}
          </div>
          {filtered.length===0 ? (
            <div style={{textAlign:"center",padding:80,color:"var(--text-muted)"}}><p style={{fontSize:18,fontWeight:500}}>No products found</p></div>
          ) : (
            <><p style={{fontSize:13,color:"var(--text-muted)",marginBottom:20}}>{filtered.length} product{filtered.length!==1?"s":""}</p>
            <div className="grid-p">{filtered.map((p,i) => <ProductCard key={p.id} product={p} idx={i} />)}</div></>
          )}
        </div></section></div>}

        {/* PRODUCT DETAIL */}
        {page==="product" && productView && (() => {
          const p = products.find(x => x.id === productView.id) || productView;
          const farm = farms.find(f => f.id === p.farmId);
          const related = products.filter(x => x.farmId === p.farmId && x.id !== p.id).slice(0,4);
          const inCart = cart.find(c => c.id === p.id);
          const oos = p.stock <= 0;
          return <div className="fade-up"><section style={{padding:"40px 0 100px"}}><div className="ctr">
            <button onClick={() => go("marketplace")} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer",color:"var(--text-muted)",fontSize:14,fontFamily:"'Outfit'",marginBottom:28}}>← Back to Marketplace</button>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:48,alignItems:"start"}}>
              <div style={{borderRadius:"var(--radius-xl)",overflow:"hidden",height:"clamp(300px,40vw,500px)"}}><img src={getProductImage(p.id)} alt={p.name} onError={e=>{e.target.src=IMG.products.fallback}} /></div>
              <div>
                <span className="tag tag-green" style={{marginBottom:14}}>{CATEGORIES.find(c => c.id === p.category)?.label}</span>
                <h1 className="display" style={{fontSize:"clamp(32px,5vw,42px)",fontWeight:600,marginBottom:10}}>{p.name}</h1>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,cursor:"pointer",flexWrap:"wrap"}} onClick={() => go("farm",farm)}>
                  <div style={{width:32,height:32,borderRadius:"50%",overflow:"hidden"}}><img src={IMG.farms[farm?.id]||IMG.hero2} alt="" /></div>
                  <span style={{fontSize:14,color:"var(--primary)",fontWeight:600,textDecoration:"underline"}}>{farm?.name}</span>
                  <span style={{fontSize:13,color:"var(--text-muted)"}}>· {farm?.location}</span>
                </div>
                <p style={{fontSize:15,color:"var(--text-light)",lineHeight:1.8,marginBottom:28}}>{p.description}</p>
                <div style={{padding:"24px 0",borderTop:"1px solid #eee",borderBottom:"1px solid #eee",marginBottom:28,display:"flex",gap:40,flexWrap:"wrap"}}>
                  <div><p style={{fontSize:11,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Price</p><p className="display" style={{fontSize:32,fontWeight:600,color:"var(--primary)"}}>{fmt(p.price)}</p><p style={{fontSize:12,color:"var(--text-muted)"}}>{p.unit}</p></div>
                  <div><p style={{fontSize:11,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Availability</p><p style={{fontSize:20,fontWeight:700,color:oos?"var(--danger)":"var(--text)"}}>{oos?"Sold Out":`${p.stock} in stock`}</p><p style={{fontSize:12,color:oos?"var(--danger)":"var(--primary)",fontWeight:600}}>{oos?"Out of stock":"Available"}</p></div>
                </div>
                {oos ? <div style={{background:"rgba(185,28,28,.06)",padding:18,borderRadius:"var(--radius)",fontWeight:600,color:"var(--danger)",fontSize:14}}>This product is currently out of stock</div>
                : inCart ? <div style={{display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
                    <div className="qty-wrap" style={{transform:"scale(1.1)"}}><button className="qty-btn" onClick={() => updateQty(p.id,-1)}>−</button><span className="qty-num">{inCart.qty}</span><button className="qty-btn" onClick={() => {if(inCart.qty<p.stock)updateQty(p.id,1);else notify(`Only ${p.stock} available`)}}>+</button></div>
                    <span style={{fontSize:14,color:"var(--primary)",fontWeight:600}}>In cart · {fmt(inCart.qty*p.price)}</span>
                  </div>
                : <button className="btn btn-p btn-lg" onClick={() => addToCart(p)}>Add to Cart — {fmt(p.price)}</button>}
              </div>
            </div>
            {related.length>0 && <div style={{marginTop:64}}><h3 className="display" style={{fontSize:26,marginBottom:24}}>More from {farm?.name}</h3><div className="grid-p">{related.map((r,i) => <ProductCard key={r.id} product={r} idx={i} />)}</div></div>}
          </div></section></div>;
        })()}

        {/* FARMS */}
        {page==="farms" && <div className="fade-up"><section style={{padding:"48px 0 100px"}}><div className="ctr">
          <h1 className="display" style={{fontSize:"clamp(32px,5vw,44px)",fontWeight:600,marginBottom:8}}>Our Partner Farms</h1>
          <p style={{color:"var(--text-muted)",marginBottom:40,fontSize:15,maxWidth:520}}>Every farm is verified for quality and sustainable practices.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(360px,1fr))",gap:24}}>
            {farms.map((farm,i) => {
              const fp = products.filter(p => p.farmId === farm.id);
              return <div key={farm.id} className="card" style={{cursor:"pointer",animation:`fadeUp .5s ease ${i*.08}s both`}} onClick={() => go("farm",farm)}>
                <div style={{height:200,overflow:"hidden",position:"relative"}}><img src={IMG.farms[farm.id]||IMG.hero2} alt={farm.name} />
                  <span className="tag" style={{position:"absolute",bottom:12,right:12,background:"rgba(255,255,255,.95)",color:"var(--text)"}}>{farm.distance}</span>
                </div>
                <div style={{padding:"22px 24px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <h3 style={{fontWeight:700,fontSize:18}}>{farm.name}</h3>
                    <span style={{color:"var(--accent)",fontWeight:600,fontSize:14}}>★ {farm.rating}</span>
                  </div>
                  <p style={{fontSize:13,color:"var(--text-muted)",marginBottom:10}}>{farm.location} · Est. {farm.since}</p>
                  <p style={{fontSize:13,color:"var(--text-light)",lineHeight:1.6,marginBottom:16,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{farm.description}</p>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>{farm.practices.map(pr => <span key={pr} className="tag tag-green">{pr}</span>)}</div>
                  <p style={{fontSize:13,color:"var(--primary)",fontWeight:600}}>{fp.length} products →</p>
                </div>
              </div>;
            })}
          </div>
        </div></section></div>}

        {/* SINGLE FARM */}
        {page==="farm" && farmView && (() => {
          const farm=farmView, fp=products.filter(p => p.farmId===farm.id);
          return <div className="fade-up">
            <div style={{height:"clamp(240px,35vw,360px)",overflow:"hidden",position:"relative"}}>
              <img src={IMG.farms[farm.id]||IMG.hero2} alt={farm.name} style={{filter:"brightness(.6)"}} />
              <button onClick={() => go("farms")} style={{position:"absolute",top:20,left:20,display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,.92)",border:"none",borderRadius:"var(--radius)",padding:"10px 18px",cursor:"pointer",fontSize:13,fontWeight:600,fontFamily:"'Outfit'",backdropFilter:"blur(8px)"}}>← All Farms</button>
              <div style={{position:"absolute",bottom:30,left:0,right:0,textAlign:"center"}}>
                <h1 className="display" style={{fontSize:"clamp(32px,6vw,48px)",fontWeight:600,color:"#fff"}}>{farm.name}</h1>
                <p style={{color:"rgba(255,255,255,.75)",marginTop:6}}>{farm.location} · ★ {farm.rating} ({farm.reviews} reviews) · Since {farm.since}</p>
              </div>
            </div>
            <section style={{padding:"40px 0 100px"}}><div className="ctr">
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:32,marginBottom:56}}>
                <div>
                  <p style={{fontSize:16,color:"var(--text-light)",lineHeight:1.8,marginBottom:24}}>{farm.description}</p>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{farm.practices.map(pr => <span key={pr} className="tag tag-green" style={{padding:"6px 14px"}}>{pr}</span>)}</div>
                </div>
                <div style={{background:"var(--bg-warm)",borderRadius:"var(--radius-lg)",padding:28}}>
                  <h3 style={{fontWeight:600,marginBottom:18,fontSize:15}}>Farm Details</h3>
                  {[["Location",farm.location],["Distance",farm.distance],["Established",String(farm.since)],["Rating",`${farm.rating}/5.0`],["Products",`${fp.length} available`]].map(([l,v]) => (
                    <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:"1px solid rgba(0,0,0,.06)",fontSize:14}}><span style={{color:"var(--text-muted)"}}>{l}</span><span style={{fontWeight:600}}>{v}</span></div>
                  ))}
                </div>
              </div>
              <h2 className="display" style={{fontSize:28,marginBottom:24}}>Products</h2>
              <div className="grid-p">{fp.map((p,i) => <ProductCard key={p.id} product={p} idx={i} />)}</div>
            </div></section>
          </div>;
        })()}

        {/* CHECKOUT */}
        {page==="checkout" && <div className="fade-up"><section style={{padding:"48px 0 100px"}}><div className="ctr" style={{maxWidth:940}}>
          <button onClick={() => go("marketplace")} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer",color:"var(--text-muted)",fontSize:14,fontFamily:"'Outfit'",marginBottom:28}}>← Continue Shopping</button>
          <h1 className="display" style={{fontSize:"clamp(30px,5vw,40px)",marginBottom:36}}>Checkout</h1>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:32,alignItems:"start"}}>
            <div>
              <div className="card-flat" style={{padding:28,marginBottom:24}}>
                <h3 style={{fontWeight:700,marginBottom:22,fontSize:15}}>Delivery Details</h3>
                <div className="fg"><label>Full Name</label><input value={checkoutData.name} onChange={e => setCheckoutData(d=>({...d,name:e.target.value}))} placeholder="John Doe" /></div>
                <div className="fg"><label>Email</label><input type="email" value={checkoutData.email} onChange={e => setCheckoutData(d=>({...d,email:e.target.value}))} placeholder="john@example.com" /></div>
                <div className="fg"><label>Phone</label><input value={checkoutData.phone} onChange={e => setCheckoutData(d=>({...d,phone:e.target.value}))} placeholder="+44 7344 395174" /></div>
                <div className="fg"><label>Address</label><input value={checkoutData.address} onChange={e => setCheckoutData(d=>({...d,address:e.target.value}))} placeholder="123 High Street" /></div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <div className="fg"><label>City</label><input value={checkoutData.city} onChange={e => setCheckoutData(d=>({...d,city:e.target.value}))} placeholder="Chelmsford" /></div>
                  <div className="fg"><label>Postcode</label><input value={checkoutData.postcode} onChange={e => setCheckoutData(d=>({...d,postcode:e.target.value}))} placeholder="LS1 1AA" /></div>
                </div>
              </div>
              <div className="card-flat" style={{padding:28}}>
                <h3 style={{fontWeight:700,marginBottom:22,fontSize:15}}>Payment Method</h3>
                {[{id:"paypal",l:"PayPal",d:`Secure payment via ${PAYPAL_EMAIL}`},{id:"card",l:"Credit / Debit Card",d:"Visa, Mastercard, Amex"},{id:"bank",l:"Bank Transfer",d:"Direct transfer — processed on confirmation"}].map(m => (
                  <div key={m.id} className={`radio-option ${checkoutData.paymentMethod===m.id?"active":""}`} onClick={() => setCheckoutData(d=>({...d,paymentMethod:m.id}))}>
                    <div className="radio-circle"><div className="radio-fill" /></div>
                    <div><p style={{fontWeight:600,fontSize:14}}>{m.l}</p><p style={{fontSize:12,color:"var(--text-muted)",marginTop:2}}>{m.d}</p></div>
                  </div>
                ))}
                {checkoutData.paymentMethod==="bank" && <div style={{background:"var(--bg-warm)",padding:16,borderRadius:"var(--radius)",marginTop:8,fontSize:13}}>
                  <p style={{fontWeight:600,marginBottom:4}}>Bank Transfer Details</p>
                  <p style={{color:"var(--text-light)"}}>Lesley's Farm Ltd · Sort: 12-34-56 · Acc: 12345678</p>
                </div>}
              </div>
            </div>
            <div className="card-flat" style={{padding:28,position:"sticky",top:84}}>
              <h3 style={{fontWeight:700,marginBottom:22,fontSize:15}}>Order Summary</h3>
              {cart.map(item => <div key={item.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #f5f5f0"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:44,height:44,borderRadius:"var(--radius)",overflow:"hidden"}}><img src={getProductImage(item.id)} alt="" onError={e=>{e.target.src=IMG.products.fallback}} /></div>
                  <div><p style={{fontWeight:500,fontSize:13}}>{item.name}</p><p style={{fontSize:12,color:"var(--text-muted)"}}>×{item.qty}</p></div>
                </div>
                <span style={{fontWeight:600,fontSize:14}}>{fmt(item.price*item.qty)}</span>
              </div>)}
              <div style={{marginTop:18,paddingTop:14,borderTop:"2px solid #eee"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"var(--text-light)"}}>Subtotal</span><span style={{fontWeight:600}}>{fmt(cartTotal)}</span></div>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"var(--text-light)"}}>Delivery</span><span style={{fontWeight:600,color:"var(--primary)"}}>Free</span></div>
                <div style={{display:"flex",justifyContent:"space-between",paddingTop:14,borderTop:"2px solid #eee",marginTop:8}}>
                  <span style={{fontWeight:700,fontSize:17}}>Total</span>
                  <span className="display" style={{fontWeight:700,fontSize:26,color:"var(--primary)"}}>{fmt(cartTotal)}</span>
                </div>
              </div>
              <button className="btn btn-p btn-lg" style={{width:"100%",marginTop:22}} onClick={processPayment} disabled={paymentProcessing}>
                {paymentProcessing ? <><span style={{width:16,height:16,border:"2px solid #fff",borderTopColor:"transparent",borderRadius:"50%",display:"inline-block",animation:"spin .8s linear infinite"}} /> Processing...</> : `Pay ${fmt(cartTotal)}`}
              </button>
              <p style={{fontSize:11,color:"var(--text-muted)",textAlign:"center",marginTop:14}}>🔒 Secure & encrypted · Email confirmation sent to you</p>
            </div>
          </div>
        </div></section></div>}

        {/* ORDERS */}
        {page==="orders" && <div className="fade-up"><section style={{padding:"48px 0 100px"}}><div className="ctr">
          <h1 className="display" style={{fontSize:"clamp(30px,5vw,40px)",marginBottom:36}}>My Orders</h1>
          {orders.length===0 ? <div style={{textAlign:"center",padding:80}}><p style={{fontSize:16,fontWeight:500,color:"var(--text-muted)",marginBottom:24}}>No orders yet</p><button className="btn btn-p btn-lg" onClick={() => go("marketplace")}>Start Shopping</button></div>
          : orders.map(o => <div key={o.id} className="card-flat" style={{padding:24,marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",flexWrap:"wrap",gap:12,marginBottom:14}}>
              <div><h3 style={{fontWeight:700,fontSize:15}}>Order {o.id}</h3><p style={{fontSize:12,color:"var(--text-muted)",marginTop:4}}>{o.date} · {o.paymentMethod==="paypal"?"PayPal":o.paymentMethod==="card"?"Card":"Bank Transfer"}</p></div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}><span className="tag tag-green">✓ Confirmed</span><span className="display" style={{fontWeight:700,fontSize:18,color:"var(--primary)"}}>{fmt(o.total)}</span></div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>{o.items.map(item => <div key={item.id} style={{display:"flex",alignItems:"center",gap:8,background:"var(--bg-warm)",padding:"6px 14px",borderRadius:"var(--radius)",fontSize:13}}><span style={{fontWeight:500}}>{item.name}</span><span style={{color:"var(--text-muted)"}}>×{item.qty}</span></div>)}</div>
            <p style={{fontSize:13,color:"var(--primary)",fontWeight:500}}>🚚 Delivery: {o.delivery}</p>
          </div>)}
        </div></section></div>}

        {/* ORDER CONFIRMED */}
        {page==="confirmed" && lastOrder && <div className="fade-up"><section style={{padding:"100px 0",textAlign:"center"}}><div className="ctr" style={{maxWidth:560}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:"rgba(38,60,40,.08)",color:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",fontSize:28}}>✓</div>
          <h1 className="display" style={{fontSize:"clamp(30px,5vw,42px)",marginBottom:10,color:"var(--primary)"}}>Order Confirmed</h1>
          <p style={{color:"var(--text-muted)",fontSize:16,marginBottom:12}}>Thank you for shopping at Lesley's Farm</p>
          {lastOrder.emailSent ? <div style={{background:"rgba(38,60,40,.06)",padding:"12px 20px",borderRadius:"var(--radius)",marginBottom:32,fontSize:14}}><p style={{fontWeight:600,color:"var(--primary)"}}>✅ Order notification sent to farm owner</p></div>
          : <div style={{background:"rgba(200,169,110,.1)",padding:"12px 20px",borderRadius:"var(--radius)",marginBottom:32,fontSize:14}}><p style={{fontWeight:600,color:"#8a6d2f"}}>⚠ Auto-email unavailable — use the manual link below</p></div>}
          <div className="card-flat" style={{padding:32,textAlign:"left",marginBottom:32}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:18,flexWrap:"wrap",gap:8}}>
              <div><p style={{fontSize:11,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1}}>Order</p><p style={{fontWeight:700,fontSize:16}}>{lastOrder.id}</p></div>
              <div style={{textAlign:"right"}}><p style={{fontSize:11,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1}}>Total</p><p className="display" style={{fontWeight:700,fontSize:24,color:"var(--primary)"}}>{fmt(lastOrder.total)}</p></div>
            </div>
            {lastOrder.items.map(item => <div key={item.id} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",fontSize:14,borderBottom:"1px solid #f5f5f0"}}><span>{item.name} <span style={{color:"var(--text-muted)"}}>×{item.qty}</span></span><span style={{fontWeight:600}}>{fmt(item.price*item.qty)}</span></div>)}
            <div style={{background:"var(--bg-warm)",padding:18,borderRadius:"var(--radius)",marginTop:18,display:"flex",alignItems:"center",gap:14}}>
              <span style={{fontSize:24}}>🚚</span>
              <div><p style={{fontWeight:600,fontSize:14}}>Estimated Delivery</p><p style={{fontSize:13,color:"var(--text-light)"}}>{lastOrder.delivery}</p></div>
            </div>
            {lastOrder.mailtoLink && <a href={lastOrder.mailtoLink} target="_blank" rel="noopener noreferrer" style={{display:"block",marginTop:18,textAlign:"center",fontSize:13,color:"var(--primary)",fontWeight:600}}>📧 Send order confirmation manually</a>}
          </div>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn btn-p btn-lg" onClick={() => go("orders")}>View Orders</button>
            <button className="btn btn-o btn-lg" onClick={() => go("marketplace")}>Continue Shopping</button>
          </div>
        </div></section></div>}

        {/* FARMER PORTAL */}
        {page==="farmer-login" && !farmerLoggedIn && <div className="fade-up"><section style={{padding:"64px 0 100px"}}><div className="ctr" style={{maxWidth:500}}>
          <div style={{textAlign:"center",marginBottom:40}}>
            <h1 className="display" style={{fontSize:36,marginBottom:8}}>{authMode==="signin"?"Farmer Sign In":"Create Farm Account"}</h1>
            <p style={{color:"var(--text-muted)"}}>{authMode==="signin"?"Access your dashboard":"Register to start selling directly"}</p>
          </div>
          <div style={{display:"flex",marginBottom:24,background:"var(--bg-warm)",borderRadius:"var(--radius)",padding:4}}>
            {["signin","signup"].map(m => <button key={m} onClick={() => {setAuthMode(m);setAuthError("")}} style={{flex:1,padding:"12px 0",borderRadius:"var(--radius)",border:"none",fontFamily:"'Outfit'",fontWeight:600,fontSize:14,cursor:"pointer",background:authMode===m?"var(--white)":"transparent",color:authMode===m?"var(--primary)":"var(--text-muted)",boxShadow:authMode===m?"var(--shadow)":"none",transition:"all .2s"}}>{m==="signin"?"Sign In":"Create Account"}</button>)}
          </div>
          <div className="card-flat" style={{padding:32}}>
            {authError && <div style={{background:"rgba(185,28,28,.06)",color:"var(--danger)",padding:14,borderRadius:"var(--radius)",marginBottom:18,fontSize:13,fontWeight:500}}>⚠ {authError}</div>}
            {authMode==="signin" ? <>
              <div className="fg"><label>Email</label><input type="email" value={authEmail} onChange={e=>{setAuthEmail(e.target.value);setAuthError("")}} placeholder="your@email.com" /></div>
              <div className="fg"><label>Password</label><input type="password" value={authPass} onChange={e=>{setAuthPass(e.target.value);setAuthError("")}} placeholder="Your password" onKeyDown={e=>e.key==="Enter"&&handleSignIn()} /></div>
              <button className="btn btn-p btn-lg" style={{width:"100%",marginTop:8}} onClick={handleSignIn}>Sign In</button>
              <p style={{textAlign:"center",marginTop:22,fontSize:13,color:"var(--text-muted)"}}>No account? <span style={{color:"var(--primary)",fontWeight:600,cursor:"pointer",textDecoration:"underline"}} onClick={() => {setAuthMode("signup");setAuthError("")}}>Create one</span></p>
            </> : <>
              <div className="fg"><label>Farm Name *</label><input value={signupFarmName} onChange={e=>{setSignupFarmName(e.target.value);setAuthError("")}} placeholder="e.g. Sunny Acres Farm" /></div>
              <div className="fg"><label>Location *</label><input value={signupLocation} onChange={e=>{setSignupLocation(e.target.value);setAuthError("")}} placeholder="e.g. Chelmsford, Essex" /></div>
              <div className="fg"><label>Description</label><textarea value={signupDescription} onChange={e=>setSignupDescription(e.target.value)} placeholder="Tell customers about your farm..." /></div>
              <div className="fg"><label>Email *</label><input type="email" value={authEmail} onChange={e=>{setAuthEmail(e.target.value);setAuthError("")}} placeholder="your@email.com" /></div>
              <div className="fg"><label>Password *</label><input type="password" value={authPass} onChange={e=>{setAuthPass(e.target.value);setAuthError("")}} placeholder="At least 6 characters" /></div>
              <div className="fg"><label>Confirm Password *</label><input type="password" value={authConfirmPass} onChange={e=>{setAuthConfirmPass(e.target.value);setAuthError("")}} placeholder="Re-enter password" onKeyDown={e=>e.key==="Enter"&&handleSignUp()} /></div>
              <button className="btn btn-p btn-lg" style={{width:"100%",marginTop:8}} onClick={handleSignUp}>Create Account</button>
              <p style={{textAlign:"center",marginTop:22,fontSize:13,color:"var(--text-muted)"}}>Already registered? <span style={{color:"var(--primary)",fontWeight:600,cursor:"pointer",textDecoration:"underline"}} onClick={() => {setAuthMode("signin");setAuthError("")}}>Sign in</span></p>
            </>}
          </div>
        </div></section></div>}

        {/* DASHBOARD */}
        {page==="dashboard" && farmerLoggedIn && <div className="fade-up"><section style={{padding:"40px 0 100px"}}><div className="ctr">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:36,flexWrap:"wrap",gap:16}}>
            <div><h1 className="display" style={{fontSize:"clamp(26px,4vw,36px)",marginBottom:4}}>Welcome, {farmerLoggedIn.name}</h1><p style={{color:"var(--text-muted)",fontSize:14}}>Farmer Dashboard · {farmerLoggedIn.location}</p></div>
            <button className="btn btn-ghost btn-sm" onClick={() => {setFarmerLoggedIn(null);setPage("home")}}>Log Out</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:18,marginBottom:36}}>
            {[{l:"Products",v:products.filter(p=>p.farmId===farmerLoggedIn.id).length},{l:"Revenue",v:fmt(orders.filter(o=>o.items.some(i=>i.farmId===farmerLoggedIn.id)).reduce((s,o)=>s+o.items.filter(i=>i.farmId===farmerLoggedIn.id).reduce((ss,i)=>ss+i.price*i.qty,0),0))},{l:"Rating",v:`${farmerLoggedIn.rating} ★`},{l:"Orders",v:orders.filter(o=>o.items.some(i=>i.farmId===farmerLoggedIn.id)).length}].map((s,i) => (
              <div key={i} className="card-flat" style={{padding:24}}><p style={{fontSize:12,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>{s.l}</p><p className="display" style={{fontSize:28,fontWeight:600,color:"var(--primary)"}}>{s.v}</p></div>
            ))}
          </div>
          <div style={{display:"flex",gap:4,marginBottom:28,overflowX:"auto"}}>
            {[["products","Products"],["add","Add New"],["orders","Orders"]].map(([t,l]) => <button key={t} className={`nav-item ${dashTab===t?"on":""}`} onClick={()=>{setDashTab(t);setEditingProduct(null)}}>{l}</button>)}
          </div>

          {dashTab==="products" && <div>
            {editingProduct ? <div className="card-flat" style={{padding:28,marginBottom:24}}>
              <h3 style={{fontWeight:700,marginBottom:22}}>Edit: {editingProduct.name}</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
                <div className="fg"><label>Name</label><input value={editingProduct.name} onChange={e=>setEditingProduct(p=>({...p,name:e.target.value}))} /></div>
                <div className="fg"><label>Price (£)</label><input type="number" step="0.01" value={editingProduct.price} onChange={e=>setEditingProduct(p=>({...p,price:e.target.value}))} /></div>
                <div className="fg"><label>Stock</label><input type="number" value={editingProduct.stock} onChange={e=>setEditingProduct(p=>({...p,stock:e.target.value}))} /></div>
                <div className="fg"><label>Category</label><select value={editingProduct.category} onChange={e=>setEditingProduct(p=>({...p,category:e.target.value}))}>{CATEGORIES.filter(c=>c.id!=="all").map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></div>
              </div>
              <div className="fg"><label>Description</label><textarea value={editingProduct.description} onChange={e=>setEditingProduct(p=>({...p,description:e.target.value}))} /></div>
              <div style={{display:"flex",gap:8}}><button className="btn btn-p" onClick={() => {setProducts(prev=>prev.map(p=>p.id===editingProduct.id?{...editingProduct,price:parseFloat(editingProduct.price),stock:parseInt(editingProduct.stock)}:p));setEditingProduct(null);notify("Updated!")}}>Save</button><button className="btn btn-ghost" onClick={()=>setEditingProduct(null)}>Cancel</button></div>
            </div>
            : products.filter(p=>p.farmId===farmerLoggedIn.id).length===0 ? <div style={{textAlign:"center",padding:60,color:"var(--text-muted)"}}><p style={{marginBottom:16}}>No products yet</p><button className="btn btn-p" onClick={()=>setDashTab("add")}>Add First Product</button></div>
            : products.filter(p=>p.farmId===farmerLoggedIn.id).map(p => <div key={p.id} className="card-flat" style={{padding:18,display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",marginBottom:10}}>
              <div style={{width:52,height:52,borderRadius:"var(--radius)",overflow:"hidden",flexShrink:0}}><img src={getProductImage(p.id)} alt="" onError={e=>{e.target.src=IMG.products.fallback}} /></div>
              <div style={{flex:1,minWidth:150}}><h4 style={{fontWeight:600,fontSize:14}}>{p.name}</h4><p style={{fontSize:12,color:p.stock<=0?"var(--danger)":p.stock<=3?"#c2410c":"var(--text-muted)"}}>{p.stock<=0?"Out of stock":p.stock<=3?`Low: ${p.stock} left`:`${p.stock} in stock`} · {p.unit}</p></div>
              <span className="display" style={{fontWeight:700,fontSize:18,color:"var(--primary)"}}>{fmt(p.price)}</span>
              <div style={{display:"flex",gap:6}}><button className="btn btn-ghost btn-sm" onClick={()=>setEditingProduct({...p})}>Edit</button><button className="btn btn-d btn-sm" onClick={()=>{setProducts(prev=>prev.filter(x=>x.id!==p.id));notify("Removed")}}>Delete</button></div>
            </div>)}
          </div>}

          {dashTab==="add" && <div className="card-flat" style={{padding:28}}>
            <h3 style={{fontWeight:700,marginBottom:22}}>Add New Product</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
              <div className="fg"><label>Name *</label><input value={newProduct.name} onChange={e=>setNewProduct(p=>({...p,name:e.target.value}))} placeholder="e.g. Organic Tomatoes" /></div>
              <div className="fg"><label>Category</label><select value={newProduct.category} onChange={e=>setNewProduct(p=>({...p,category:e.target.value}))}>{CATEGORIES.filter(c=>c.id!=="all").map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></div>
              <div className="fg"><label>Price (£) *</label><input type="number" step="0.01" value={newProduct.price} onChange={e=>setNewProduct(p=>({...p,price:e.target.value}))} placeholder="2.50" /></div>
              <div className="fg"><label>Unit</label><select value={newProduct.unit} onChange={e=>setNewProduct(p=>({...p,unit:e.target.value}))}>{["per kg","per litre","per bunch","per dozen","per punnet","per 250g","per 300g","per 500g","per 500ml","per 1.5kg","per half dozen","per bird","per piece","per 340g jar","each"].map(u=><option key={u} value={u}>{u}</option>)}</select></div>
              <div className="fg"><label>Stock *</label><input type="number" value={newProduct.stock} onChange={e=>setNewProduct(p=>({...p,stock:e.target.value}))} placeholder="24" /></div>
            </div>
            <div className="fg"><label>Description *</label><textarea value={newProduct.description} onChange={e=>setNewProduct(p=>({...p,description:e.target.value}))} placeholder="Describe your product..." /></div>
            <button className="btn btn-p btn-lg" onClick={handleAddProduct}>Add Product</button>
          </div>}

          {dashTab==="orders" && <div>
            {orders.filter(o=>o.items.some(i=>i.farmId===farmerLoggedIn.id)).length===0 ? <div style={{textAlign:"center",padding:60,color:"var(--text-muted)"}}>No orders yet</div>
            : orders.filter(o=>o.items.some(i=>i.farmId===farmerLoggedIn.id)).map(o => {
              const mi=o.items.filter(i=>i.farmId===farmerLoggedIn.id);
              return <div key={o.id} className="card-flat" style={{padding:24,marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:12}}>
                  <div><h4 style={{fontWeight:700}}>Order {o.id}</h4><p style={{fontSize:12,color:"var(--text-muted)"}}>{o.date} · {o.customer?.name}</p></div>
                  <span className="display" style={{fontWeight:700,fontSize:18,color:"var(--primary)"}}>{fmt(mi.reduce((s,i)=>s+i.price*i.qty,0))}</span>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{mi.map(i=><span key={i.id} style={{background:"var(--bg-warm)",padding:"4px 12px",borderRadius:"var(--radius)",fontSize:13}}>{i.name} ×{i.qty}</span>)}</div>
              </div>;
            })}
          </div>}
        </div></section></div>}

      </main>

      {/* FOOTER */}
      <footer style={{background:"var(--bg-dark)",color:"rgba(255,255,255,.6)",padding:"72px 0 36px"}}>
        <div className="ctr">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:48,marginBottom:48}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
                <div style={{width:32,height:32,borderRadius:6,background:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center"}}><span className="display" style={{color:"var(--accent)",fontSize:13,fontWeight:700}}>LF</span></div>
                <span className="display" style={{fontSize:18,fontWeight:600,color:"#fff"}}>Lesley's Farm</span>
              </div>
              <p style={{fontSize:13,lineHeight:1.7}}>Connecting communities with local farms for fresher food and fairer prices.</p>
            </div>
            <div>
              <h4 style={{color:"#fff",fontWeight:600,marginBottom:18,fontSize:13,textTransform:"uppercase",letterSpacing:1}}>Navigation</h4>
              {[["home","Home"],["marketplace","Marketplace"],["farms","Farms"],["orders","Orders"]].map(([pg,l]) => <p key={pg} style={{marginBottom:10}}><span style={{cursor:"pointer",fontSize:13}} onClick={()=>go(pg)}>{l}</span></p>)}
            </div>
            <div>
              <h4 style={{color:"#fff",fontWeight:600,marginBottom:18,fontSize:13,textTransform:"uppercase",letterSpacing:1}}>For Farmers</h4>
              <p style={{marginBottom:10}}><span style={{cursor:"pointer",fontSize:13}} onClick={()=>go("farmer-login")}>Sign In / Register</span></p>
              <p style={{marginBottom:10,fontSize:13}}>Sell Products</p>
              <p style={{fontSize:13}}>Resources</p>
            </div>
            <div>
              <h4 style={{color:"#fff",fontWeight:600,marginBottom:18,fontSize:13,textTransform:"uppercase",letterSpacing:1}}>Contact</h4>
              <p style={{fontSize:13,marginBottom:10}}>{PAYPAL_EMAIL}</p>
              <p style={{fontSize:13,marginBottom:10}}>+44 7344 395174</p>
              <p style={{fontSize:13}}>Chelmsford, Essex, United Kingdom</p>
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:28,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
            <p style={{fontSize:12}}>© 2026 Lesley's Farm. All rights reserved.</p>
            <p style={{fontSize:12}}>Built for a better food system.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
