"use client";

import Image from "next/image";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Clock3, LocateFixed, MapPin, Menu, MessageCircle, Package, Phone, ShoppingBag, Star, Truck, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { products, type Product } from "@/data/products";
import { buildEnquiryMessage, getWhatsAppLink, type BagItem, type Customer } from "@/lib/enquiry";
import { siteConfig, type Artwork } from "@/lib/site-config";
import { assetPath } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const { business, hero, sections, ui, categories, sizes } = siteConfig;
const routes = [sections.shop, sections.collections, sections.visit];
const orderingIcons = { bag: ShoppingBag, message: MessageCircle, confirm: BadgeCheck, truck: Truck };
const storageKey = `${business.nameShort.toLowerCase()}-enquiry-bag-v1`;

function WhatsApp({ children, className = "button button-green", message }: { children: ReactNode; className?: string; message?: string }) {
  return <a className={className} href={getWhatsAppLink(message)} aria-label={typeof children === "string" ? children : undefined} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden />{children}</a>;
}

function Art({ image, className = "", priority = false, imageSizes = "(max-width: 700px) 50vw, 33vw", decorative = false }: { image: Artwork; className?: string; priority?: boolean; imageSizes?: string; decorative?: boolean }) {
  return <div className={`art ${className}${image.studio ? " art-studio" : ""}`}>
    <Image src={assetPath(image.src)} alt={decorative ? "" : image.alt} fill sizes={imageSizes} style={{ objectFit: image.fit, objectPosition: image.position }} priority={priority} unoptimized={image.placeholder} />
  </div>;
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { y: [12, 0], opacity: [0.72, 1] }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.35 }}>{children}</motion.div>;
}

function Wordmark() {
  return <a className="wordmark" href="#home" aria-label={`${business.name} — ${ui.home}`}><Image src={assetPath(siteConfig.logo.lockup)} alt="" width={90} height={20} /></a>;
}

function SectionTitle({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children}</div>;
}

function SizePicker({ product, value, onChange }: { product: Product; value: string; onChange: (size: string) => void }) {
  if (product.oneSize) return <p className="one-size">{ui.oneSize}</p>;
  return <div className="size-options" role="group" aria-label={ui.size}>{sizes.map(size => <button className="size-chip" type="button" key={size} aria-pressed={value === size} onClick={() => onChange(size)}>{size}</button>)}</div>;
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (item: BagItem) => void }) {
  const defaultSize = product.oneSize ? ui.oneSize : "";
  const [color, setColor] = useState(product.colors?.[0]?.name ?? ui.unknownColor);
  const [size, setSize] = useState<string>(defaultSize);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);

  function add(fromDialog = false) {
    if (!size) {
      setError(true);
      return;
    }
    onAdd({ id: product.id, name: product.name, size, color, quantity: fromDialog ? quantity : 1 });
    if (fromDialog) setQuickOpen(false);
  }

  function chooseSize(value: string) {
    setSize(value);
    setError(false);
  }

  const options = <SizePicker product={product} value={size} onChange={chooseSize} />;
  return <article className="product-card">
    <Dialog open={quickOpen} onOpenChange={value => { setQuickOpen(value); setError(false); }}>
      <div className="product-artwork">
      <DialogTrigger asChild>
        <button className="product-image-button" aria-label={`${ui.quick} — ${product.name}`}>
          <Art image={product.image} className="product-image" />
          <span className="quick-icon"><ArrowUpRight size={18} /></span>
        </button>
      </DialogTrigger>
      {product.image.placeholder && <span className="image-label">{ui.placeholder}</span>}
      </div>
      <DialogContent className="quick-dialog">
        <Art image={product.image} className="quick-art" />
        <div className="quick-details">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{ui.price}{product.image.placeholder && ` · ${ui.placeholder}`}</DialogDescription>
          {product.colors?.length === 1 && <p className="field-label">{ui.color}: {color}</p>}
          {product.colors && product.colors.length > 1 && <label className="field">{ui.color}<select value={color} onChange={event => setColor(event.target.value)}>{product.colors.map(option => <option key={option.name}>{option.name}</option>)}</select></label>}
          <p className="field-label">{ui.size}</p>{options}
          <label className="field quantity-field">{ui.quantity}<input type="number" min="1" max="99" value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(99, Number(event.target.value) || 1)))} /></label>
          {error && <p role="alert" className="field-error">{ui.chooseSize}</p>}
          <button className="button button-yellow" onClick={() => add(true)}>{ui.add} <ArrowRight size={17} /></button>
          <WhatsApp message={`${business.whatsappGreeting} ${product.name}.${size ? ` ${ui.size}: ${size}.` : ""}${product.colors?.length ? ` ${ui.color}: ${color}.` : ""}`}>{ui.whatsAppAbout}</WhatsApp>
        </div>
      </DialogContent>
    </Dialog>
    <div className="product-details">
      <h3>{product.name}</h3>
      <div className="product-price"><span>{ui.price}</span>{product.colors && <span className="swatches">{product.colors.map(option => <span key={option.name} className="swatch" style={{ "--swatch": option.swatch } as CSSProperties} title={option.name} aria-label={option.name} role="img" />)}</span>}</div>
      {options}
      {error && !quickOpen && <p role="alert" className="field-error">{ui.chooseSize}</p>}
      <button className="button add-button" onClick={() => add()}>{ui.add}<ShoppingBag size={15} /></button>
    </div>
  </article>;
}

function EnquiryBag({ items, onRemove }: { items: BagItem[]; onRemove: (item: BagItem) => void }) {
  const [customer, setCustomer] = useState<Customer>({ name: "", area: "", fulfilment: "" });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!items.length || !form.reportValidity()) return;
    window.open(getWhatsAppLink(buildEnquiryMessage(items, customer)), "_blank", "noopener,noreferrer");
  }

  return <DialogContent className="bag-drawer">
    <DialogTitle>{ui.bag}</DialogTitle>
    <DialogDescription>{ui.bagDescription}</DialogDescription>
    {!items.length ? <p className="bag-empty">{ui.noItems}</p> : <>
      <ul className="bag-items">{items.map(item => <li key={`${item.id}-${item.size}-${item.color}`}>
        <div><strong>{item.name}</strong><p>{ui.size} {item.size} · {ui.color} {item.color} · {ui.quantity} {item.quantity}</p></div>
        <button type="button" className="icon-button" onClick={() => onRemove(item)} aria-label={`${ui.remove} ${item.name}, ${item.size}`}><X size={18} /></button>
      </li>)}</ul>
      <form className="enquiry-form" onSubmit={submit}>
        <label className="field">{ui.name}<input required pattern=".*\S.*" autoComplete="name" maxLength={100} value={customer.name} onChange={event => setCustomer({ ...customer, name: event.target.value })} /></label>
        <label className="field">{ui.area}<input required pattern=".*\S.*" autoComplete="street-address" maxLength={200} value={customer.area} onChange={event => setCustomer({ ...customer, area: event.target.value })} /></label>
        <label className="field">{ui.fulfilment}<select required value={customer.fulfilment} onChange={event => setCustomer({ ...customer, fulfilment: event.target.value })}>
          <option value="">{ui.selectMethod}</option><option>{ui.pickup}</option><option>{ui.delivery}</option>
        </select></label>
        <button className="button button-green" type="submit"><MessageCircle size={19} />{ui.send}</button>
        <p className="checkout-note">{ui.checkoutNote}</p>
      </form>
    </>}
  </DialogContent>;
}

function storedItems(): BagItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => item && typeof item === "object" &&
      ["id", "name", "size", "color"].every(key => typeof item[key] === "string") &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0);
  } catch {
    return [];
  }
}

function CatalogPage() {
  const [intro, setIntro] = useState(false);
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("all");
  const [bag, setBag] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState("");
  const reduced = useReducedMotion();
  const composition = useRef<HTMLDivElement>(null);
  const introButton = useRef<HTMLButtonElement>(null);
  const focusBeforeIntro = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setBag(storedItems());
    setHydrated(true);
    const onScroll = () => setCompact(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* Storage may be unavailable. */ }
    }
  }, [bag, hydrated]);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      focusBeforeIntro.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIntro(true);
      const timer = window.setTimeout(() => setIntro(false), 1120);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (intro) introButton.current?.focus({ preventScroll: true });
  }, [intro]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function parallax(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    composition.current?.style.setProperty("--shift-x", `${((event.clientX - box.left) / box.width - 0.5) * 18}px`);
    composition.current?.style.setProperty("--shift-y", `${((event.clientY - box.top) / box.height - 0.5) * 18}px`);
  }

  function resetParallax() {
    composition.current?.style.removeProperty("--shift-x");
    composition.current?.style.removeProperty("--shift-y");
  }

  function addItem(item: BagItem) {
    setBag(current => {
      const same = (entry: BagItem) => entry.id === item.id && entry.size === item.size && entry.color === item.color;
      if (!current.some(same)) return [...current, item];
      return current.map(entry => same(entry) ? { ...entry, quantity: entry.quantity + item.quantity } : entry);
    });
    setNotice(ui.added);
  }

  const activeCategory = categories.find(category => category.id === filter);
  const visibleProducts = filter === "all" ? products : products.filter(product => product.category === filter);
  const count = bag.reduce((total, item) => total + item.quantity, 0);

  return <>
    <AnimatePresence onExitComplete={() => {
      const active = document.activeElement;
      if (!active || active === document.body) focusBeforeIntro.current?.focus({ preventScroll: true });
    }}>
      {intro && <motion.button ref={introButton} type="button" aria-label={ui.skipIntro} className="intro" onClick={() => setIntro(false)} onKeyDown={event => { if (event.key === "Escape") setIntro(false); if (event.key === "Tab") event.preventDefault(); }} exit={{ y: "-101%" }} transition={{ duration: 0.46, ease: [0.76, 0, 0.24, 1] }}>
        <span className="intro-word">{business.tagline.split("\n")[0]}</span><span className="intro-skip">{ui.skipIntro}</span>
      </motion.button>}
    </AnimatePresence>
    <a className="skip-link" href="#main">{ui.skipContent}</a>
    <header className={`header ${compact ? "compact" : ""}`}>
      <div className="shell header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label={ui.mainNavigation}>{routes.map(route => <a key={route.id} href={`#${route.id}`}>{route.label}</a>)}</nav>
        <div className="header-actions">
          <Dialog>
            <DialogTrigger asChild><button className="icon-button bag-trigger"><ShoppingBag size={21} aria-hidden /><span className="sr-only">{ui.openBag} ({count})</span><span className="bag-count" aria-hidden>{count}</span></button></DialogTrigger>
            <EnquiryBag items={bag} onRemove={item => setBag(current => current.filter(entry => !(entry.id === item.id && entry.size === item.size && entry.color === item.color)))} />
          </Dialog>
          <WhatsApp className="button button-green header-wa">{ui.whatsappShort}</WhatsApp>
          <button className="icon-button menu-toggle" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? ui.closeMenu : ui.openMenu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
      {menu && <nav id="mobile-menu" className="mobile-nav" aria-label={ui.mobileNavigation}>{routes.map(route => <a key={route.id} href={`#${route.id}`} onClick={() => setMenu(false)}>{route.label}</a>)}</nav>}
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title" onPointerMove={parallax} onPointerLeave={resetParallax}>
        <Art image={hero.background} className="hero-bg" imageSizes="100vw" priority decorative />
        <div className="hero-scrim" />
        <div className={`shell hero-inner ${intro ? "" : "hero-revealed"}`}>
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span />{hero.eyebrow}</p>
            <h1 id="hero-title">{business.tagline.split("\n").map(line => <span key={line}>{line}</span>)}</h1>
            <p className="hero-description">{business.description}</p>
            <div className="hero-actions"><a className="button button-yellow" href={`#${sections.shop.id}`}>{ui.shop}<ArrowDownRight size={20} /></a><WhatsApp className="button button-outline">{ui.whatsapp}</WhatsApp></div>
          </div>
          <div ref={composition} className="hero-composition">
            {hero.images.map((image, index) => <div className={index ? "hero-frame hero-frame-small" : "hero-frame hero-frame-main"} key={image.src}><Art image={image} priority imageSizes="(max-width: 700px) 60vw, 42vw" /></div>)}
            {hero.images.some(image => image.placeholder) && <p className="hero-art-label">{hero.artworkLabel}</p>}
          </div>
        </div>
      </section>
      <div className="trust"><div className="shell trust-inner">
        <span title={`${business.reviewCount} ${ui.reviews}`}><Star aria-hidden />{business.rating} {ui.onGoogle}</span><span><Clock3 aria-hidden />{hero.trust[0]}</span><span><Truck aria-hidden />{hero.trust[1]}</span><span><Package aria-hidden />{hero.trust[2]}</span>
      </div></div>
      <section className="section section-paper collections" id={sections.collections.id}><Reveal className="shell">
        <SectionTitle {...sections.collections}><a className="text-link" href={`#${sections.shop.id}`}>{ui.shop} <ArrowDown size={17} /></a></SectionTitle>
        <div className="category-grid">
          {categories.map(category => <a href={`#${sections.shop.id}`} key={category.id} className="category" onClick={() => setFilter(category.id)}>
            <Art image={category.image} className="category-art" decorative />
            {category.image.illustrative && <span className="image-label">{ui.categoryIllustration}</span>}
            <span className="category-title">{category.name}<ArrowUpRight size={19} /></span>
          </a>)}
        </div>
      </Reveal></section>
      <section className="section shop-section" id={sections.shop.id}><Reveal className="shell">
        <SectionTitle {...sections.shop}><p className="section-side">{sections.shop.intro}</p></SectionTitle>
        <div className="filter-row" role="group" aria-label={sections.collections.label}>
          {[{ id: "all", name: ui.all }, ...categories].map(category => <button key={category.id} aria-pressed={filter === category.id} onClick={() => setFilter(category.id)}>{category.name}</button>)}
        </div>
        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} onAdd={addItem} />)}</div> :
          <div className="empty-products">
            {activeCategory && <figure>
              <Art image={activeCategory.image} className="category-preview-art" />
              {activeCategory.image.illustrative && <figcaption className="image-label">{ui.categoryIllustration}</figcaption>}
            </figure>}
            <div><p>{sections.shop.empty}</p><WhatsApp message={activeCategory && `${business.whatsappGreeting} ${activeCategory.name.toLowerCase()}.`}>{ui.whatsappShort}</WhatsApp></div>
          </div>}
      </Reveal></section>
      <section className="section life-section"><Reveal className="shell">
        <SectionTitle {...sections.life} />
        <div className="life-track">{sections.life.photos.map(photo => <figure key={photo.caption}><Art image={photo.image} className="life-art" />{photo.image.placeholder && <span className="image-label">{ui.placeholder}</span>}<figcaption>{photo.caption}</figcaption></figure>)}</div>
      </Reveal></section>
      <section className="section section-paper ordering"><Reveal className="shell">
        <SectionTitle {...sections.ordering} />
        <ol className="ordering-list">{sections.ordering.steps.map(step => {
          const Icon = orderingIcons[step.icon];
          return <li key={step.label}><span className="step-icon"><Icon size={24} /></span><span>{step.label}</span></li>;
        })}</ol>
      </Reveal></section>
      <section className="section visit" id={sections.visit.id}><Reveal className="shell visit-grid">
        <div><SectionTitle {...sections.visit} /><div className="visit-detail"><MapPin /><div><strong>{ui.location}</strong><address>{business.address.primary}</address></div></div>
        <div className="visit-detail"><Clock3 /><div><strong>{business.hours}</strong><p>{business.hoursNote}</p></div></div>
        <div className="visit-detail"><Phone /><div><strong>{ui.contact}</strong><a href={business.phoneHref}>{business.phone}</a></div></div>
        <div className="visit-buttons"><a className="button button-yellow" href={business.googleMapsUrl} target="_blank" rel="noreferrer">{ui.directions}<ArrowUpRight size={18} /></a><WhatsApp>{ui.whatsappShort}</WhatsApp></div></div>
        <div className="visit-graphic"><Art image={sections.life.photos[0].image} decorative /><div><LocateFixed size={21} /><p>{sections.visit.area}</p><a className="text-link" href={business.instagramUrl} target="_blank" rel="noreferrer">{ui.instagram}<ArrowUpRight size={17} /></a></div></div>
      </Reveal></section>
      <section className="closing"><div className="shell closing-inner"><div><h2>{sections.closing.title}</h2><p>{sections.closing.text}</p></div><WhatsApp className="button button-dark">{ui.whatsapp}</WhatsApp></div></section>
    </main>
    <footer><div className="shell footer-inner"><p>{sections.footer}</p><a href={business.instagramUrl} target="_blank" rel="noreferrer">{ui.instagram}<ArrowUpRight size={17} /></a></div></footer>
    <a className="floating-wa" href={getWhatsAppLink()} target="_blank" rel="noreferrer" aria-label={ui.whatsapp}><MessageCircle size={25} /></a>
    <div className="toast-region" role="status">{notice && <span><BadgeCheck size={18} />{notice}</span>}</div>
  </>;
}

export function Catalog() {
  return <MotionConfig reducedMotion="user"><CatalogPage /></MotionConfig>;
}
