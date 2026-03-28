import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  Headphones,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Quality", href: "#quality" },
  { label: "About", href: "#about" },
  { label: "Distributorship", href: "#distributorship" },
  { label: "Contact", href: "#contact" },
];

const LOGO_SRC =
  "/assets/uploads/img_20260328_121108-019d332e-13be-7299-a40a-9eb176d18e80-1.png";

// ── Logo Component using uploaded image ──────────────────────────────────────
function WashDeluxeLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const heights: Record<string, number> = {
    sm: 56,
    md: 100,
    lg: 150,
  };
  return (
    <img
      src={LOGO_SRC}
      alt="Wash Deluxe"
      style={{ height: heights[size], width: "auto", objectFit: "contain" }}
    />
  );
}

// ── WhatsApp Floating Button ──────────────────────────────────────────────────
function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="https://wa.me/919817335054"
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="whatsapp.button"
      aria-label="Chat on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 50,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(37,211,102,0.45)",
        transition: "transform 0.2s, box-shadow 0.2s",
        transform: hovered ? "scale(1.1)" : "scale(1)",
      }}
    >
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            style={{
              position: "absolute",
              right: 64,
              whiteSpace: "nowrap",
              background: "#111",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              borderRadius: 8,
              padding: "6px 12px",
              pointerEvents: "none",
            }}
          >
            Chat on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>
      <svg
        viewBox="0 0 24 24"
        fill="white"
        width={28}
        height={28}
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background shadow-nav border-b-2 border-foreground/20"
          : "bg-background/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <a href="#home" className="flex items-center" data-ocid="nav.link">
            <WashDeluxeLogo size="sm" />
          </a>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="px-4 py-2 text-sm font-semibold text-foreground hover:text-white hover:bg-foreground rounded-full transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <a href="#distributorship">
              <Button
                data-ocid="nav.primary_button"
                className="rounded-full px-6 font-bold text-white bg-foreground hover:bg-foreground/80 shadow-md border-2 border-foreground"
              >
                Become Distributor
              </Button>
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-foreground/10 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t-2 border-foreground/20 px-4 pb-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-semibold text-foreground border-b border-foreground/10 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <Button
              data-ocid="nav.primary_button"
              onClick={() => {
                setMobileOpen(false);
                window.location.hash = "#distributorship";
              }}
              className="w-full mt-4 rounded-full font-bold text-white bg-foreground"
            >
              Become Distributor
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="pt-20 lg:pt-24 min-h-screen flex items-center blob-lime overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left – Brand Identity */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <p className="text-lg font-semibold text-foreground mb-2">
              Sparkling Clean, Every Day!
            </p>

            <div className="flex items-center gap-2 mb-8">
              <span className="text-xs font-bold px-3 py-1 rounded-full border-2 border-foreground text-foreground">
                Regd. No. 3576031
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full border-2 border-foreground text-foreground">
                Made in India 🇮🇳
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#products">
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="rounded-full font-bold px-8 shadow-lg text-white"
                  style={{ background: "oklch(0.22 0.07 255)" }}
                >
                  Explore Products <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </a>
              <a href="#distributorship">
                <Button
                  data-ocid="hero.secondary_button"
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-foreground text-foreground font-bold px-8 bg-white/50 hover:bg-white/80"
                >
                  Become Distributor
                </Button>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-8">
              {[
                { num: "4+", label: "Products" },
                { num: "10+", label: "Years" },
                { num: "Pan-India", label: "Reach" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold text-foreground">
                    {s.num}
                  </div>
                  <div className="text-xs text-foreground/70 font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center items-center"
          >
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl blur-2xl scale-110"
                style={{ background: "oklch(0.88 0.19 98 / 0.4)" }}
              />
              <div className="card-catalog p-6 shadow-card relative">
                <img
                  src="/assets/uploads/img-20250828-wa0002-019d3395-639b-732f-a260-fe8c2634c952-1.jpg"
                  alt="Wash Deluxe Detergent Powder"
                  className="w-72 sm:w-80 lg:w-96 h-auto object-contain"
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-3 justify-center">
                {["New Formula", "10X Power", "Lemon Fresh"].map((tag) => (
                  <span
                    key={tag}
                    className="bg-white text-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-card border-2 border-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Products Section ──────────────────────────────────────────────────────────
const LAUNDRY_PRODUCTS = [
  {
    id: 1,
    name: "Wash Deluxe Detergent Powder",
    sizes: "Available: 100g, 400g, 500g, 1kg, 2kg, 4kg",
    desc: "New Formula for visible brightness and deep stain removal",
    image:
      "/assets/uploads/img-20250828-wa0002-019d3395-639b-732f-a260-fe8c2634c952-1.jpg",
    badge: "Best Seller",
    features: ["New Formula", "Deep Clean", "Bright Results"],
  },
  {
    id: 2,
    name: "Wash Deluxe Soap (1Kg Bar)",
    sizes: "Size: 1 Kg",
    desc: "Super Quality, effective collar and cuff cleaning",
    image:
      "/assets/uploads/img-20260318-wa0010-019d32dc-2633-72e4-a176-7875a965036a-3.jpg",
    badge: "Super Quality",
    features: ["Collar Clean", "Long Lasting", "Skin Safe"],
  },
];

const KITCHEN_PRODUCTS = [
  {
    id: 3,
    name: "Wash Deluxe Dishwash Bar (Packet)",
    sizes: "Bar Size: 420g (105g × 4)",
    desc: "Gentle on hands, Expert oil-cutting with lemon fragrance, Zero white residue",
    image:
      "/assets/uploads/img-20260318-wa0009_1-019d32dc-264b-7033-9d3b-85139aebe150-4.jpg",
    badge: "Lemon Power",
    features: ["Cuts Grease", "Lemon Fresh", "Zero Residue"],
  },
  {
    id: 4,
    name: "Wash Deluxe Dishwash Tub",
    sizes: "Tub Size: 400g",
    desc: "Gentle on hands, Expert oil-cutting with lemon fragrance, Zero white residue",
    image:
      "/assets/uploads/img-20260318-wa0011-019d32dc-2631-7383-899d-5bebe51910bb-2.jpg",
    badge: "10X Lemon",
    features: ["10X Power", "Gentle Hands", "More Shine"],
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof LAUNDRY_PRODUCTS)[0];
  index: number;
}) {
  return (
    <motion.div
      data-ocid={`products.item.${index + 1}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-catalog shadow-card hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
    >
      <div className="relative bg-gradient-to-br from-background/50 to-secondary p-6 flex items-center justify-center h-52">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
        />
        <span
          className="absolute top-4 right-4 text-white text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: "oklch(0.22 0.07 255)" }}
        >
          {product.badge}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-foreground text-base leading-snug mb-1">
          {product.name}
        </h3>
        <p
          className="text-xs font-semibold mb-1"
          style={{ color: "oklch(0.55 0.22 29)" }}
        >
          {product.sizes}
        </p>
        <p className="text-foreground/70 text-xs mb-4 leading-relaxed">
          {product.desc}
        </p>
        <div className="mt-auto flex flex-wrap gap-2">
          {product.features.map((f) => (
            <span
              key={f}
              className="text-xs font-semibold px-2.5 py-1 rounded-full border-2 border-foreground text-foreground bg-background"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex justify-center mb-4">
            <WashDeluxeLogo size="md" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-4"
            style={{ color: "oklch(0.22 0.07 255)" }}
          >
            Our Premium Product Range
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-base">
            Carefully formulated cleaning products for every home need.
          </p>
        </motion.div>

        {/* Laundry Solutions */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: "oklch(0.22 0.07 255)" }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <h3
              className="text-2xl font-extrabold"
              style={{ color: "oklch(0.22 0.07 255)" }}
            >
              Laundry Solutions
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-6" data-ocid="products.list">
            {LAUNDRY_PRODUCTS.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>

        {/* Kitchen Care */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: "oklch(0.55 0.22 29)" }}
            >
              <Flame className="w-5 h-5" />
            </div>
            <h3
              className="text-2xl font-extrabold"
              style={{ color: "oklch(0.55 0.22 29)" }}
            >
              Kitchen Care — Lemon Power
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {KITCHEN_PRODUCTS.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i + 2} />
            ))}
          </div>
        </div>

        {/* K. Mukesh Matches */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: "oklch(0.62 0.155 141)" }}
            >
              <Star className="w-5 h-5" />
            </div>
            <h3
              className="text-2xl font-extrabold"
              style={{ color: "oklch(0.22 0.07 255)" }}
            >
              Our Other Product
            </h3>
          </div>
          <motion.div
            data-ocid="products.item.5"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-catalog shadow-card max-w-sm flex flex-col sm:flex-row gap-0 overflow-hidden"
          >
            <div className="bg-gradient-to-br from-background/50 to-secondary p-6 flex items-center justify-center sm:w-48 shrink-0">
              <img
                src="/assets/uploads/img_20260318_174639-019d32dc-2865-7569-aed0-739a534d42f5-5.jpg"
                alt="K. Mukesh Matches"
                className="h-32 w-auto object-contain"
              />
            </div>
            <div className="p-5">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full text-white mb-2 inline-block"
                style={{ background: "oklch(0.62 0.155 141)" }}
              >
                Safety Matches
              </span>
              <h3 className="font-bold text-foreground text-base mb-1">
                K. Mukesh Matches
              </h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Mansoon quality, safety matches. Reliable ignition in all
                weather conditions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Catalogue Section ─────────────────────────────────────────────────────────
function CatalogueSection() {
  return (
    <section id="catalogue" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-bold mb-5"
            style={{ background: "oklch(0.22 0.07 255)" }}
          >
            <BookOpen className="w-4 h-4" />
            Product Catalogue
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-4"
            style={{ color: "oklch(0.22 0.07 255)" }}
          >
            Our Product Catalogue
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-base">
            Browse our complete range of Wash Deluxe cleaning products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center"
          data-ocid="catalogue.panel"
        >
          <div
            className="card-catalog shadow-card p-4 sm:p-6 w-full"
            style={{ maxWidth: 620 }}
          >
            <img
              src="/assets/uploads/img_20260318_223342-019d33ea-9380-775a-8c6d-0b9570bb65f8-1.png"
              alt="Wash Deluxe Product Catalogue"
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>
          <p className="mt-6 text-center text-sm text-foreground/60 max-w-md">
            Download or share our catalogue to know more about Wash Deluxe
            products.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Quality Section ───────────────────────────────────────────────────────────
const QUALITY_FEATURES = [
  {
    icon: Sparkles,
    title: "New Formula",
    desc: "Advanced cleaning technology for superior stain removal and fabric care.",
    color: "oklch(0.22 0.07 255)",
  },
  {
    icon: Award,
    title: "Super Quality",
    desc: "Every batch quality-tested to meet the highest standards in cleaning performance.",
    color: "oklch(0.55 0.22 29)",
  },
  {
    icon: Flame,
    title: "10X Lemon Power",
    desc: "Natural lemon extracts that cut through grease and leave a long-lasting fresh scent.",
    color: "oklch(0.75 0.17 80)",
  },
  {
    icon: ShieldCheck,
    title: "Make in India 🇮🇳",
    desc: "Proudly manufactured in India. Supporting local economy and global quality standards.",
    color: "oklch(0.62 0.155 141)",
  },
];

function QualitySection() {
  return (
    <section id="quality" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-4"
            style={{ color: "oklch(0.22 0.07 255)" }}
          >
            Quality You Can Trust
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto text-base">
            Every product is crafted with precision and designed for the modern
            Indian household.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUALITY_FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card-catalog p-7 text-center hover:shadow-card transition-all duration-300 group"
            >
              <div
                className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${feat.color.replace(")", " / 0.12)")}` }}
              >
                <feat.icon className="w-8 h-8" style={{ color: feat.color }} />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">
                {feat.title}
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 rounded-3xl p-8 grid sm:grid-cols-3 gap-6 text-white text-center border-4 border-foreground"
          style={{ background: "oklch(0.22 0.07 255)" }}
        >
          {[
            { val: "100%", label: "Quality Tested" },
            { val: "10+", label: "Years Manufacturing" },
            { val: "Regd. 3576031", label: "Registered Brand" },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-3xl font-extrabold mb-1">{item.val}</div>
              <div className="text-white/80 text-sm font-medium">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block font-semibold text-sm tracking-widest uppercase mb-4"
              style={{ color: "oklch(0.55 0.22 29)" }}
            >
              Our Story
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight"
              style={{ color: "oklch(0.22 0.07 255)" }}
            >
              Trusted Manufacturer
              <br />
              from the Heart of Haryana
            </h2>
            <p className="text-foreground/70 text-base leading-relaxed mb-5">
              <strong className="text-foreground">Babulal Naresh Kumar</strong>{" "}
              is a proud manufacturer based in Kanina, Haryana — a town known
              for its industrial spirit and entrepreneurial drive. With over a
              decade of experience in producing high-quality cleaning products,
              Wash Deluxe has become a household name across the region.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-5">
              Our manufacturing facility follows strict quality control
              processes, ensuring every batch meets the highest standards. From
              our unique New Formula detergent to our powerful 10X Lemon Power
              dishwash bars, every product is crafted to deliver real results.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              Registered under Regd. No.{" "}
              <strong className="text-foreground">3576031</strong>, Wash Deluxe
              is a legally recognized brand committed to transparency, quality,
              and customer satisfaction.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                "Quality Manufacturing",
                "Local Pride",
                "Pan-India Distribution",
              ].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full card-catalog shadow-xs"
                  style={{ color: "oklch(0.22 0.07 255)" }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="card-catalog p-8 shadow-card">
              <div className="grid grid-cols-2 gap-5">
                {[...LAUNDRY_PRODUCTS, ...KITCHEN_PRODUCTS].map((product) => (
                  <div
                    key={product.id}
                    className="rounded-2xl p-4 flex items-center justify-center h-36 bg-background"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-28 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t-2 border-foreground/20 flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: "oklch(0.22 0.07 255)" }}
                >
                  BN
                </div>
                <div>
                  <div className="font-bold text-foreground">
                    Babulal Naresh Kumar
                  </div>
                  <div className="text-sm text-foreground/60">
                    Bus Stand, Kanina — 123027, Haryana
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Distributorship Section ───────────────────────────────────────────────────
const DISTRIBUTOR_BENEFITS = [
  {
    icon: TrendingUp,
    title: "High Profit Margins",
    desc: "Competitive pricing with excellent return on investment for all distributors.",
  },
  {
    icon: Award,
    title: "Strong Brand Recognition",
    desc: "Wash Deluxe is a trusted name across Haryana with growing pan-India demand.",
  },
  {
    icon: MapPin,
    title: "Pan-India Reach",
    desc: "Expanding distribution network across all major Indian states and territories.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Full business support — from logistics to marketing to after-sales assistance.",
  },
  {
    icon: Users,
    title: "Growing Customer Base",
    desc: "Millions of happy households choose Wash Deluxe every day.",
  },
  {
    icon: Star,
    title: "Award Winning Products",
    desc: "Recognized for quality and innovation in the cleaning products segment.",
  },
];

function DistributorshipSection() {
  const [form, setForm] = useState({
    name: "",
    city: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitInquiry = useSubmitInquiry();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.phone) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitInquiry.mutateAsync(form);
      // Send inquiry details to email
      const subject = `Distributorship Inquiry - ${encodeURIComponent(form.name)}`;
      const body = `Name: ${encodeURIComponent(form.name)}%0ACity: ${encodeURIComponent(form.city)}%0APhone: ${encodeURIComponent(form.phone)}%0AMessage: ${encodeURIComponent(form.message)}`;
      window.open(
        `mailto:surengupta2805@gmail.com?subject=${subject}&body=${body}`,
        "_blank",
      );
      setSubmitted(true);
      setForm({ name: "", city: "", phone: "", message: "" });
      toast.success("Inquiry submitted! We'll contact you soon.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="distributorship" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block font-semibold text-sm tracking-widest uppercase mb-4"
              style={{ color: "oklch(0.55 0.22 29)" }}
            >
              Partnership
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold mb-5 leading-tight"
              style={{ color: "oklch(0.22 0.07 255)" }}
            >
              Grow With Us.
              <br />
              <span style={{ color: "oklch(0.55 0.22 29)" }}>
                Become a Distributor
              </span>
            </h2>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              Join the Wash Deluxe family and tap into a booming market. We
              support our distributors with everything they need to build a
              profitable, sustainable business.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {DISTRIBUTOR_BENEFITS.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-3 p-4 rounded-2xl bg-white border-2 border-foreground/20"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.22 0.07 255 / 0.10)" }}
                  >
                    <b.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.22 0.07 255)" }}
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {b.title}
                    </div>
                    <div className="text-xs text-foreground/60 mt-0.5 leading-relaxed">
                      {b.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="rounded-3xl p-8 lg:p-10 shadow-form border-4 border-foreground"
              style={{ background: "oklch(0.22 0.07 255)" }}
              data-ocid="distributorship.panel"
            >
              <h3 className="text-2xl font-extrabold text-white mb-2">
                Partner With Wash Deluxe
              </h3>
              <p className="text-white/80 text-sm mb-8">
                Fill in your details and our team will reach out within 24
                hours.
              </p>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    data-ocid="distributorship.success_state"
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">
                      Thank You!
                    </h4>
                    <p className="text-white/80 text-sm mb-6">
                      Your inquiry has been submitted. We&apos;ll contact you
                      very soon!
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="rounded-full bg-background text-foreground font-semibold px-8 hover:bg-background/80"
                    >
                      Submit Another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    data-ocid="distributorship.modal"
                  >
                    <div className="space-y-1.5">
                      <Label className="text-white/90 text-sm font-semibold">
                        Full Name *
                      </Label>
                      <Input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        data-ocid="distributorship.input"
                        className="bg-white/15 border-white/30 text-white placeholder:text-white/50 rounded-xl focus:border-white focus:ring-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/90 text-sm font-semibold">
                        City *
                      </Label>
                      <Input
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Your city"
                        required
                        data-ocid="distributorship.input"
                        className="bg-white/15 border-white/30 text-white placeholder:text-white/50 rounded-xl focus:border-white focus:ring-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/90 text-sm font-semibold">
                        Phone Number *
                      </Label>
                      <Input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        type="tel"
                        required
                        data-ocid="distributorship.input"
                        className="bg-white/15 border-white/30 text-white placeholder:text-white/50 rounded-xl focus:border-white focus:ring-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/90 text-sm font-semibold">
                        Message (Optional)
                      </Label>
                      <Textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your distribution interests..."
                        rows={3}
                        data-ocid="distributorship.textarea"
                        className="bg-white/15 border-white/30 text-white placeholder:text-white/50 rounded-xl focus:border-white focus:ring-white resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={submitInquiry.isPending}
                      data-ocid="distributorship.submit_button"
                      size="lg"
                      className="w-full rounded-full font-bold shadow-lg hover:opacity-90 transition-opacity text-foreground"
                      style={{ background: "oklch(0.84 0.19 130)" }}
                    >
                      {submitInquiry.isPending ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-foreground/50 border-t-foreground rounded-full animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Submit Inquiry <ChevronRight className="w-5 h-5" />
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      id="contact"
      style={{ background: "oklch(0.22 0.07 255)" }}
      className="text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <div className="inline-block bg-white rounded-2xl px-4 py-3">
                <WashDeluxeLogo size="sm" />
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              India&apos;s trusted cleaning brand — delivering sparkling clean
              results to millions of Indian households.
            </p>
            <div className="flex items-start gap-2 text-sm text-white/70">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
              <div>
                <div className="font-bold text-white">BABULAL NARESH KUMAR</div>
                <div>Bus stand, Kanina 123027</div>
                <div>Distt: m.garh (HR.)</div>
                <div className="text-xs text-white/50 mt-1">
                  Regd. No. 3576031
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="nav.link"
                    className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-1"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-5">Contact Us</h4>
            <div className="space-y-3">
              {[
                { num: "9466338385", label: "Primary" },
                { num: "9416118491", label: "Secondary" },
                { num: "9817335054", label: "WhatsApp" },
              ].map(({ num, label }) => (
                <a
                  key={num}
                  href={
                    label === "WhatsApp"
                      ? `https://wa.me/91${num}`
                      : `tel:${num}`
                  }
                  target={label === "WhatsApp" ? "_blank" : undefined}
                  rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Phone className="w-4 h-4 text-white/80" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50 font-medium">
                      {label}
                    </div>
                    <div className="text-sm text-white font-semibold group-hover:text-background transition-colors">
                      {num}
                    </div>
                  </div>
                </a>
              ))}
              <div className="mt-5">
                <a href="#distributorship">
                  <Button
                    size="sm"
                    data-ocid="footer.primary_button"
                    className="rounded-full bg-background text-foreground font-bold hover:bg-background/80 border-2 border-background"
                  >
                    Become a Distributor
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <span>© {year} Wash Deluxe™. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/80 transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="font-poppins">
      <Toaster richColors position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <CatalogueSection />
        <QualitySection />
        <AboutSection />
        <DistributorshipSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
