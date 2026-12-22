"use client";

import { useMemo, useState } from "react";
import { ProductArt, type ArtShape } from "./art";
import { Browser, FakeQr, rupiah } from "./frames";
import { Check, Icon, Skeleton, Spinner, Toast, hhmmss, useCountdown, useLater, useToast } from "./kit";
import styles from "./shop.module.css";

// Kala Goods is made up, and so are its products, stock and customers.

type Category = "Bags" | "Apparel" | "Accessories";
type Variant = { name: string; tone: string; stock: number };
type Product = {
  id: string;
  name: string;
  price: number;
  was?: number;
  cat: Category;
  shape: ArtShape;
  rating: number;
  reviews: number;
  blurb: string;
  variants: Variant[];
  sizes?: string[];
  isNew?: boolean;
};

const PRODUCTS: Product[] = [
  {
    id: "pack",
    name: "Daypack 18L",
    price: 649000,
    cat: "Bags",
    shape: "pack",
    rating: 4.9,
    reviews: 212,
    blurb: "Waterproof canvas, a padded 14-inch laptop sleeve and a hidden back pocket for your phone.",
    variants: [
      { name: "Forest", tone: "#3f5a4c", stock: 4 },
      { name: "Charcoal", tone: "#3b3d40", stock: 0 },
      { name: "Sand", tone: "#c9b48f", stock: 9 },
    ],
  },
  {
    id: "tote",
    name: "Market tote",
    price: 289000,
    cat: "Bags",
    shape: "tote",
    rating: 4.8,
    reviews: 126,
    blurb: "Heavy cotton canvas that carries a week of groceries, with an inside zip pocket.",
    variants: [
      { name: "Natural", tone: "#d8c7a4", stock: 18 },
      { name: "Black", tone: "#2b2a28", stock: 3 },
    ],
  },
  {
    id: "sling",
    name: "Sling bag",
    price: 359000,
    was: 429000,
    cat: "Bags",
    shape: "sling",
    rating: 4.7,
    reviews: 88,
    blurb: "Sits across the chest for the KRL and the motorbike, with a key clip inside.",
    variants: [
      { name: "Rust", tone: "#8a4b36", stock: 0 },
      { name: "Black", tone: "#2b2a28", stock: 6 },
    ],
  },
  {
    id: "tee",
    name: "Heavyweight tee",
    price: 189000,
    cat: "Apparel",
    shape: "tee",
    rating: 4.8,
    reviews: 341,
    blurb: "240 gsm combed cotton, boxy fit, made in Bandung. Holds its shape after many washes.",
    variants: [
      { name: "Bone", tone: "#e6e1d6", stock: 40 },
      { name: "Black", tone: "#2b2a28", stock: 25 },
    ],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
  },
  {
    id: "over",
    name: "Linen overshirt",
    price: 459000,
    cat: "Apparel",
    shape: "shirt",
    rating: 4.6,
    reviews: 54,
    blurb: "Light linen blend for Jakarta heat, worn open over a tee or buttoned up.",
    variants: [
      { name: "Slate", tone: "#6b6f7a", stock: 7 },
      { name: "Olive", tone: "#6f7150", stock: 2 },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "cap",
    name: "Six-panel cap",
    price: 159000,
    cat: "Accessories",
    shape: "cap",
    rating: 4.7,
    reviews: 97,
    blurb: "Washed cotton twill with a brass buckle at the back.",
    variants: [
      { name: "Navy", tone: "#2f3b57", stock: 22 },
      { name: "Olive", tone: "#6f7150", stock: 11 },
    ],
  },
  {
    id: "pouch",
    name: "Tech pouch",
    price: 139000,
    cat: "Accessories",
    shape: "pouch",
    rating: 4.9,
    reviews: 63,
    blurb: "Chargers, cables and a power bank in one place. Fits inside the daypack.",
    variants: [
      { name: "Clay", tone: "#b7643c", stock: 9 },
      { name: "Black", tone: "#2b2a28", stock: 14 },
    ],
    isNew: true,
  },
  {
    id: "bottle",
    name: "Steel bottle 600 ml",
    price: 219000,
    cat: "Accessories",
    shape: "bottle",
    rating: 4.8,
    reviews: 150,
    blurb: "Keeps es teh cold for 24 hours. Fits the daypack side pocket.",
    variants: [
      { name: "Sage", tone: "#9db0a5", stock: 20 },
      { name: "Stone", tone: "#b8b0a3", stock: 8 },
    ],
  },
];

const FREE_SHIPPING = 500000;
const COURIERS = [
  { id: "jne", name: "JNE Reguler", eta: "2 to 3 days", price: 18000 },
  { id: "sicepat", name: "SiCepat BEST", eta: "Tomorrow", price: 24000 },
  { id: "gosend", name: "GoSend Instant", eta: "Today, within 3 hours", price: 38000 },
];
const PAYMENTS = [
  { id: "va", name: "BCA Virtual Account" },
  { id: "qris", name: "QRIS" },
  { id: "gopay", name: "GoPay" },
  { id: "card", name: "Credit or debit card" },
];

type Line = { key: string; id: string; variant: string; size?: string; qty: number };
type View = "list" | "product" | "checkout" | "paying" | "done";

const stockOf = (p: Product, variant: string) => p.variants.find((v) => v.name === variant)?.stock ?? 0;

export default function ShopDemo() {
  const later = useLater();
  const { toast, show } = useToast();

  const [view, setView] = useState<View>("list");
  const [cat, setCat] = useState<Category | "All">("All");
  const [sort, setSort] = useState<"popular" | "low" | "high">("popular");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [pid, setPid] = useState<string | null>(null);
  const [variant, setVariant] = useState("");
  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  const [lines, setLines] = useState<Line[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bump, setBump] = useState(0);

  const [courier, setCourier] = useState("jne");
  const [payment, setPayment] = useState("va");
  const [promo, setPromo] = useState("");
  const [promoState, setPromoState] = useState<"idle" | "checking" | "ok" | "bad">("idle");
  const [placing, setPlacing] = useState(false);
  const [checking, setChecking] = useState(false);
  const [copied, setCopied] = useState(false);
  const payLeft = useCountdown(24 * 3600 - 1, view === "paying");

  const product = PRODUCTS.find((p) => p.id === pid) ?? null;

  const refresh = (fn: () => void) => {
    fn();
    setLoading(true);
    later(() => setLoading(false), 450);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const l = PRODUCTS.filter((p) => (cat === "All" || p.cat === cat) && (!q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)));
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return [...l].sort((a, b) => b.reviews - a.reviews);
  }, [cat, sort, query]);

  const rich = lines.map((l) => {
    const p = PRODUCTS.find((x) => x.id === l.id)!;
    return { ...l, p, tone: p.variants.find((v) => v.name === l.variant)?.tone ?? p.variants[0].tone, max: stockOf(p, l.variant) };
  });
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = rich.reduce((n, l) => n + l.qty * l.p.price, 0);
  const ship = COURIERS.find((c) => c.id === courier)!;
  const shipping = subtotal >= FREE_SHIPPING && courier === "jne" ? 0 : ship.price;
  const discount = promoState === "ok" ? Math.min(50000, Math.round(subtotal * 0.1)) : 0;
  const total = subtotal - discount + (subtotal ? shipping : 0);

  const openProduct = (p: Product) => {
    setPid(p.id);
    const firstInStock = p.variants.find((v) => v.stock > 0) ?? p.variants[0];
    setVariant(firstInStock.name);
    setSize(p.sizes ? "M" : undefined);
    setQty(1);
    setView("product");
  };

  const addToCart = () => {
    if (!product) return;
    setAdding(true);
    later(() => {
      setAdding(false);
      const key = `${product.id}-${variant}-${size ?? ""}`;
      setLines((ls) => {
        const found = ls.find((l) => l.key === key);
        const max = stockOf(product, variant);
        if (found) return ls.map((l) => (l.key === key ? { ...l, qty: Math.min(max, l.qty + qty) } : l));
        return [...ls, { key, id: product.id, variant, size, qty: Math.min(max, qty) }];
      });
      setBump((b) => b + 1);
      show(
        <>
          {product.name}, {variant}
          {size ? `, ${size}` : ""} added to cart
        </>,
        "good",
      );
      later(() => setCartOpen(true), 350);
    }, 650);
  };

  const changeQty = (key: string, n: number) => setLines((ls) => (n <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: n } : l))));

  const applyPromo = () => {
    if (!promo.trim()) return;
    setPromoState("checking");
    later(() => setPromoState(promo.trim().toUpperCase() === "HEMAT10" ? "ok" : "bad"), 700);
  };

  const placeOrder = () => {
    setPlacing(true);
    later(() => {
      setPlacing(false);
      setView(payment === "card" ? "done" : "paying");
    }, payment === "card" ? 1800 : 1100);
  };

  const confirmPaid = () => {
    setChecking(true);
    later(() => {
      setChecking(false);
      setView("done");
    }, 1300);
  };

  const restart = () => {
    setLines([]);
    setPromo("");
    setPromoState("idle");
    setView("list");
    setCat("All");
  };

  const stock = product ? stockOf(product, variant) : 0;

  return (
    <Browser url="kalagoods.example" tab="Kala Goods, bags and everyday carry" label="Online store demo, Kala Goods">
      <div className={styles.store}>
        <p className={styles.announce}>Free JNE shipping in Jabodetabek on orders over {rupiah(FREE_SHIPPING)}</p>
        <header className={styles.head}>
          <button type="button" className={styles.logo} onClick={() => setView("list")}>
            Kala Goods
          </button>
          <nav className={styles.cats} aria-label="Categories">
            {(["All", "Bags", "Apparel", "Accessories"] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={view === "list" && cat === c}
                onClick={() => {
                  setView("list");
                  refresh(() => setCat(c));
                }}
              >
                {c === "All" ? "Shop all" : c}
              </button>
            ))}
          </nav>
          <label className={styles.search}>
            <Icon name="search" size={16} />
            <span className="visually-hidden">Search products</span>
            <input
              placeholder="Search"
              value={query}
              onChange={(e) => {
                setView("list");
                const v = e.target.value;
                refresh(() => setQuery(v));
              }}
            />
          </label>
          <button type="button" className={styles.cartBtn} onClick={() => setCartOpen(true)} aria-label={`Cart, ${count} items`}>
            <Icon name="bag" size={20} />
            {count > 0 && (
              <b key={bump} className={styles.count}>
                {count}
              </b>
            )}
          </button>
        </header>

        <div className={styles.main}>
          {view === "list" && (
            <div className={styles.listView} key="list">
              <div className={styles.listHead}>
                <div>
                  <p className={styles.crumb}>Shop / {cat === "All" ? "All products" : cat}</p>
                  <p className={styles.count2}>{loading ? "Loading products" : `${list.length} ${list.length === 1 ? "product" : "products"}`}</p>
                </div>
                <label className={styles.sort}>
                  <span>Sort</span>
                  <select value={sort} onChange={(e) => refresh(() => setSort(e.target.value as typeof sort))}>
                    <option value="popular">Most popular</option>
                    <option value="low">Price, low to high</option>
                    <option value="high">Price, high to low</option>
                  </select>
                </label>
              </div>
              {loading ? (
                <ul className={styles.grid} aria-busy="true">
                  {Array.from({ length: 4 }, (_, i) => (
                    <li key={i} className={styles.card}>
                      <Skeleton className={styles.skImg} />
                      <Skeleton className={styles.skLine} />
                      <Skeleton className={styles.skShort} />
                    </li>
                  ))}
                </ul>
              ) : list.length === 0 ? (
                <div className={styles.empty}>
                  <Icon name="search" size={28} />
                  <p className={styles.emptyTitle}>No results for &ldquo;{query}&rdquo;</p>
                  <p className={styles.muted}>Try &ldquo;bag&rdquo;, &ldquo;tee&rdquo; or &ldquo;bottle&rdquo;.</p>
                  <button type="button" className={styles.ghost} onClick={() => refresh(() => setQuery(""))}>
                    Clear search
                  </button>
                </div>
              ) : (
                <ul className={styles.grid}>
                  {list.map((p, i) => {
                    const soldOut = p.variants.every((v) => v.stock === 0);
                    const low = p.variants.reduce((n, v) => n + v.stock, 0) <= 6;
                    return (
                      <li key={p.id} className={styles.card} style={{ animationDelay: `${i * 40}ms` }}>
                        <button type="button" className={styles.cardBtn} onClick={() => openProduct(p)}>
                          <span className={styles.imgWrap}>
                            <ProductArt shape={p.shape} tone={p.variants[0].tone} className={styles.img} />
                            {p.isNew && <span className={styles.flag}>New</span>}
                            {p.was && <span className={styles.flag} data-tone="sale">Sale</span>}
                            {!soldOut && low && <span className={styles.flag} data-tone="low">Almost gone</span>}
                          </span>
                          <span className={styles.swatches} aria-hidden="true">
                            {p.variants.map((v) => (
                              <i key={v.name} style={{ background: v.tone }} />
                            ))}
                          </span>
                          <span className={styles.pName}>{p.name}</span>
                          <span className={styles.pPrice}>
                            {rupiah(p.price)}
                            {p.was && <s>{rupiah(p.was)}</s>}
                          </span>
                          <span className={styles.rating}>
                            <Icon name="star" size={12} /> {p.rating.toFixed(1)} ({p.reviews})
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {view === "product" && product && (
            <div className={styles.pdp} key={`pdp-${product.id}`}>
              <button type="button" className={styles.back} onClick={() => setView("list")}>
                <Icon name="back" size={16} /> Back to {product.cat.toLowerCase()}
              </button>
              <div className={styles.pdpGrid}>
                <div className={styles.gallery}>
                  <ProductArt key={variant} shape={product.shape} tone={product.variants.find((v) => v.name === variant)?.tone ?? "#999"} className={styles.hero} />
                </div>
                <div className={styles.buy}>
                  <p className={styles.crumb}>{product.cat}</p>
                  <p className={styles.pdpName}>{product.name}</p>
                  <p className={styles.rating}>
                    <Icon name="star" size={13} /> {product.rating.toFixed(1)}, {product.reviews} reviews
                  </p>
                  <p className={styles.pdpPrice}>
                    {rupiah(product.price)}
                    {product.was && <s>{rupiah(product.was)}</s>}
                  </p>
                  <p className={styles.muted}>{product.blurb}</p>

                  <p className={styles.optLabel}>
                    Colour: <b>{variant}</b>
                  </p>
                  <div className={styles.colours} role="radiogroup" aria-label="Colour">
                    {product.variants.map((v) => (
                      <button
                        key={v.name}
                        type="button"
                        role="radio"
                        aria-checked={variant === v.name}
                        aria-label={`${v.name}${v.stock === 0 ? ", sold out" : ""}`}
                        data-out={v.stock === 0 || undefined}
                        onClick={() => {
                          setVariant(v.name);
                          setQty(1);
                        }}
                      >
                        <i style={{ background: v.tone }} />
                      </button>
                    ))}
                  </div>

                  {product.sizes && (
                    <>
                      <p className={styles.optLabel}>
                        Size: <b>{size}</b>
                      </p>
                      <div className={styles.sizes} role="radiogroup" aria-label="Size">
                        {product.sizes.map((s) => (
                          <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => setSize(s)}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <p className={styles.stock} data-state={stock === 0 ? "out" : stock <= 5 ? "low" : "ok"} aria-live="polite">
                    {stock === 0 ? `${variant} is sold out. We restock in January.` : stock <= 5 ? `Only ${stock} left in ${variant}` : "In stock, ships from Jakarta Selatan today"}
                  </p>

                  <div className={styles.buyRow}>
                    <div className={styles.qty}>
                      <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
                        <Icon name="minus" size={14} />
                      </button>
                      <span>{qty}</span>
                      <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(stock, q + 1))} disabled={qty >= stock}>
                        <Icon name="plus" size={14} />
                      </button>
                    </div>
                    <button type="button" className={styles.primary} onClick={addToCart} disabled={stock === 0 || adding}>
                      {adding ? (
                        <>
                          <Spinner size={16} /> Adding
                        </>
                      ) : stock === 0 ? (
                        "Sold out"
                      ) : (
                        `Add to cart, ${rupiah(product.price * qty)}`
                      )}
                    </button>
                  </div>
                  <ul className={styles.perks}>
                    <li>
                      <Icon name="truck" size={16} /> Free JNE shipping over {rupiah(FREE_SHIPPING)}
                    </li>
                    <li>
                      <Icon name="refund" size={16} /> Free returns within 14 days
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {view === "checkout" && (
            <div className={styles.checkout} key="checkout">
              <button type="button" className={styles.back} onClick={() => setCartOpen(true)}>
                <Icon name="back" size={16} /> Back to cart
              </button>
              <div className={styles.coGrid}>
                <div className={styles.coForm}>
                  <section className={styles.coBlock}>
                    <p className={styles.coTitle}>
                      <span>1</span> Delivery address
                    </p>
                    <div className={styles.address}>
                      <p>
                        <b>Sari Wulandari</b> · 0812-8877-1203
                      </p>
                      <p className={styles.muted}>Jl. Kemang Raya No. 12, Bangka, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730</p>
                    </div>
                  </section>
                  <section className={styles.coBlock}>
                    <p className={styles.coTitle}>
                      <span>2</span> Shipping
                    </p>
                    <div className={styles.options}>
                      {COURIERS.map((c) => (
                        <label key={c.id} className={styles.option}>
                          <input type="radio" name="courier" checked={courier === c.id} onChange={() => setCourier(c.id)} />
                          <span className={styles.optText}>
                            <b>{c.name}</b>
                            <span>{c.eta}</span>
                          </span>
                          <span className={styles.optPrice}>{c.id === "jne" && subtotal >= FREE_SHIPPING ? "Free" : rupiah(c.price)}</span>
                        </label>
                      ))}
                    </div>
                  </section>
                  <section className={styles.coBlock}>
                    <p className={styles.coTitle}>
                      <span>3</span> Payment
                    </p>
                    <div className={styles.options}>
                      {PAYMENTS.map((m) => (
                        <label key={m.id} className={styles.option}>
                          <input type="radio" name="payment" checked={payment === m.id} onChange={() => setPayment(m.id)} />
                          <span className={styles.optText}>
                            <b>{m.name}</b>
                          </span>
                          <span className={styles.payMark} data-pay={m.id} aria-hidden="true" />
                        </label>
                      ))}
                    </div>
                    {payment === "card" && (
                      <div className={styles.cardForm}>
                        <span>4811 1111 1111 1114</span>
                        <span>12/28</span>
                        <span>•••</span>
                      </div>
                    )}
                  </section>
                </div>

                <aside className={styles.summary}>
                  <p className={styles.coTitle}>Order summary</p>
                  <ul className={styles.sumLines}>
                    {rich.map((l) => (
                      <li key={l.key}>
                        <span className={styles.thumb}>
                          <ProductArt shape={l.p.shape} tone={l.tone} className={styles.img} />
                          <b>{l.qty}</b>
                        </span>
                        <span className={styles.lineText}>
                          {l.p.name}
                          <small>
                            {l.variant}
                            {l.size ? `, ${l.size}` : ""}
                          </small>
                        </span>
                        <span>{rupiah(l.p.price * l.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.promo}>
                    <input
                      placeholder="Promo code"
                      value={promo}
                      onChange={(e) => {
                        setPromo(e.target.value);
                        if (promoState !== "checking") setPromoState("idle");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                      aria-label="Promo code"
                      aria-invalid={promoState === "bad"}
                      data-state={promoState}
                    />
                    <button type="button" onClick={applyPromo} disabled={!promo.trim() || promoState === "checking"}>
                      {promoState === "checking" ? <Spinner size={14} /> : "Apply"}
                    </button>
                  </div>
                  <p className={styles.promoMsg} data-state={promoState} aria-live="polite">
                    {promoState === "ok" && "HEMAT10 applied: 10% off, up to Rp50.000."}
                    {promoState === "bad" && `"${promo}" is not a valid code or it has expired.`}
                    {promoState === "idle" && "Try HEMAT10"}
                  </p>
                  <dl className={styles.totals}>
                    <div>
                      <dt>Subtotal</dt>
                      <dd>{rupiah(subtotal)}</dd>
                    </div>
                    {discount > 0 && (
                      <div className={styles.good}>
                        <dt>Discount</dt>
                        <dd>&minus;{rupiah(discount)}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Shipping, {ship.name}</dt>
                      <dd>{shipping === 0 ? "Free" : rupiah(shipping)}</dd>
                    </div>
                    <div className={styles.total}>
                      <dt>Total</dt>
                      <dd>{rupiah(total)}</dd>
                    </div>
                  </dl>
                  <button type="button" className={styles.primary} onClick={placeOrder} disabled={placing || lines.length === 0}>
                    {placing ? (
                      <>
                        <Spinner size={16} /> {payment === "card" ? "Processing payment" : "Placing order"}
                      </>
                    ) : (
                      `Pay ${rupiah(total)}`
                    )}
                  </button>
                </aside>
              </div>
            </div>
          )}

          {view === "paying" && (
            <div className={styles.paying} key="paying">
              <p className={styles.muted}>Order KG-2612-0418</p>
              <p className={styles.payTitle}>Complete your payment</p>
              <p className={styles.deadline}>
                Pay within <b>{hhmmss(payLeft)}</b>
              </p>
              <div className={styles.payBox}>
                <p className={styles.muted}>Amount</p>
                <p className={styles.payAmount}>{rupiah(total)}</p>
                {payment === "va" && (
                  <>
                    <p className={styles.muted}>BCA virtual account number</p>
                    <div className={styles.va}>
                      <span>8077 0812 8877 1203</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCopied(true);
                          later(() => setCopied(false), 1600);
                        }}
                      >
                        {copied ? (
                          <>
                            <Check size={14} /> Copied
                          </>
                        ) : (
                          "Copy"
                        )}
                      </button>
                    </div>
                    <ol className={styles.howTo}>
                      <li>Open BCA mobile, choose m-Transfer, then BCA Virtual Account</li>
                      <li>Enter the number above and check the name: KALA GOODS</li>
                      <li>Confirm with your PIN</li>
                    </ol>
                  </>
                )}
                {payment === "qris" && (
                  <>
                    <FakeQr seed="KG-2612-0418" className={styles.qris} />
                    <p className={styles.muted}>Scan with any banking or e-wallet app</p>
                  </>
                )}
                {payment === "gopay" && <p className={styles.muted}>We sent a payment request to GoPay on 0812-8877-1203. Open the Gojek app to confirm.</p>}
              </div>
              <button type="button" className={styles.primary} onClick={confirmPaid} disabled={checking}>
                {checking ? (
                  <>
                    <Spinner size={16} /> Checking payment
                  </>
                ) : (
                  "I have paid"
                )}
              </button>
            </div>
          )}

          {view === "done" && (
            <div className={styles.done} key="done">
              <span className={styles.okMark}>
                <Check size={30} />
              </span>
              <p className={styles.payTitle}>Thank you, Sari</p>
              <p className={styles.muted}>Order KG-2612-0418 is paid. We sent the receipt to sari.wulandari@example.com.</p>
              <ol className={styles.track}>
                <li data-state="done">
                  <b>Paid</b>
                  <span>Sen, 21 Des 2026, 09.42</span>
                </li>
                <li data-state="now">
                  <b>Packing at the Kemang warehouse</b>
                  <span>Stock is updated on every sales channel</span>
                </li>
                <li>
                  <b>Shipped with {ship.name}</b>
                  <span>Tracking number arrives by WhatsApp</span>
                </li>
              </ol>
              <button type="button" className={styles.ghost} onClick={restart}>
                Continue shopping
              </button>
            </div>
          )}
        </div>

        {cartOpen && (
          <div className={styles.drawerWrap}>
            <button type="button" className={styles.scrim} aria-hidden="true" tabIndex={-1} onClick={() => setCartOpen(false)} />
            <aside className={styles.drawer} aria-label="Cart">
              <div className={styles.drawerHead}>
                <p className={styles.coTitle}>Your cart ({count})</p>
                <button type="button" className={styles.iconBtn} aria-label="Close cart" onClick={() => setCartOpen(false)}>
                  <Icon name="close" size={18} />
                </button>
              </div>
              {lines.length === 0 ? (
                <div className={styles.empty}>
                  <Icon name="bag" size={28} />
                  <p className={styles.emptyTitle}>Your cart is empty</p>
                  <p className={styles.muted}>Pick something you like and it lands here.</p>
                  <button
                    type="button"
                    className={styles.ghost}
                    onClick={() => {
                      setCartOpen(false);
                      setView("list");
                    }}
                  >
                    Start shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className={styles.freeBar}>
                    <p>{subtotal >= FREE_SHIPPING ? "You get free JNE shipping" : `${rupiah(FREE_SHIPPING - subtotal)} more for free shipping`}</p>
                    <span>
                      <i style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING)})` }} />
                    </span>
                  </div>
                  <ul className={styles.lines}>
                    {rich.map((l) => (
                      <li key={l.key}>
                        <span className={styles.thumb}>
                          <ProductArt shape={l.p.shape} tone={l.tone} className={styles.img} />
                        </span>
                        <div className={styles.lineText}>
                          {l.p.name}
                          <small>
                            {l.variant}
                            {l.size ? `, ${l.size}` : ""} · {rupiah(l.p.price)}
                          </small>
                          <div className={styles.lineCtl}>
                            <div className={styles.qty}>
                              <button type="button" aria-label={`One less ${l.p.name}`} onClick={() => changeQty(l.key, l.qty - 1)}>
                                <Icon name="minus" size={13} />
                              </button>
                              <span>{l.qty}</span>
                              <button type="button" aria-label={`One more ${l.p.name}`} onClick={() => changeQty(l.key, l.qty + 1)} disabled={l.qty >= l.max}>
                                <Icon name="plus" size={13} />
                              </button>
                            </div>
                            <button type="button" className={styles.remove} onClick={() => changeQty(l.key, 0)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.drawerFoot}>
                    <div className={styles.total}>
                      <span>Subtotal</span>
                      <span>{rupiah(subtotal)}</span>
                    </div>
                    <button
                      type="button"
                      className={styles.primary}
                      onClick={() => {
                        setCartOpen(false);
                        setView("checkout");
                      }}
                    >
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </aside>
          </div>
        )}

        <Toast show={!!toast} tone={toast?.tone} place="top">
          {toast?.text}
        </Toast>
      </div>
    </Browser>
  );
}
