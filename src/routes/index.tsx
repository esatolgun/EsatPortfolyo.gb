import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Dribbble,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { CATEGORIES } from "@/data/categories";
import showImg from "@/assets/books/show.jpg";
import stealImg from "@/assets/books/steal.jpg";
import keepImg from "@/assets/books/keep.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Esat Olgun — Grafik Tasarımcı & Art Direktör" },
      {
        name: "description",
        content:
          "Markaların öne çıkmasına yardımcı olan görsel kimlikler, yapay zeka destekli içerikler ve dijital deneyimler.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&family=Caveat:wght@600;700&display=swap",
      },
    ],
  }),
});

const NAV = [
  { label: "ÇALIŞMALAR", href: "#works" },
  { label: "HAKKIMDA", href: "#about" },
  { label: "HİZMETLER", href: "#services" },
  { label: "İLETİŞİM", href: "#contact" },
];

const BRANDS = [
  "izyGrow",
  "Kimya Reyonu",
  "Pixina",
  "Yuvaloji Vakfı",
  "Qonsentra",
  "Meintro",
  "Anadolu Ev Konsept",
  "Kafe İzmirses",
  "Zorel Makine",
  "Dırkalı",
];

const SERVICES = [
  { n: "01", t: "Marka Kimliği", d: "Akılda kalıcı, anlamlı marka kimlikleri oluşturmak." },
  { n: "02", t: "Editöryal Tasarım", d: "Baskı ve dijital katalogları netlik ve estetikle tasarlamak." },
  { n: "03", t: "Sosyal Medya", d: "Hedef kitleyi büyüleyen dijital içerik ve kampanyalar üretmek." },
  { n: "04", t: "Fotoğrafçılık", d: "Ürün ve moda çekimleri; başından sonuna tüm süreci yönetmek." },
  { n: "05", t: "Ambalaj Tasarımı", d: "Raflarda öne çıkan, rafine ürün sunumu ve ambalaj çözümleri." },
  { n: "06", t: "Web Tasarım", d: "Dinamik, mobil uyumlu ve satış altyapılı web siteleri kurmak." },
];

const BOOKS = [
  { src: stealImg, title: "Sanatçı Gibi Çal", rot: -18 },
  { src: showImg, title: "Çalışmanı Göster!", rot: 0 },
  { src: keepImg, title: "Devam Et", rot: 18 },
];

const SOFTWARE = ["Adobe Illustrator", "Adobe Photoshop", "Premiere Pro", "Gemini Pro (AI)"];
const SKILLS = ["Zaman Yönetimi", "Sonuç Odaklılık", "Sürekli Öğrenme", "Yaratıcı Problem Çözme"];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="font-display text-lg md:text-xl font-black tracking-tight">
          Esat Olgun<span className="text-primary">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-xs font-medium tracking-[0.18em]">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.18em] font-medium px-4 py-2 rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
        >
          BAĞLANALIM <ArrowUpRight className="size-3.5" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center px-6 lg:px-10 pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full">
        <p className="reveal text-xs md:text-sm tracking-[0.32em] text-primary font-semibold mb-6 md:mb-8">
          GRAFİK TASARIMCI & ART DİREKTÖR
        </p>
        <h1 className="reveal text-balance font-display font-black leading-[0.88] tracking-[-0.04em] text-[clamp(2.75rem,10vw,10rem)]">
          Amaca uygun tasarım. <br />
          <span className="text-primary italic font-black">Etkiyle</span> üretim.
        </h1>
        <p
          className="reveal text-muted-foreground max-w-2xl text-base md:text-lg mt-8 leading-relaxed"
          style={{ animationDelay: "0.1s" }}
        >
          Markaların öne çıkmasına ve doğru kitleyle buluşmasına yardımcı olan görsel kimlikler,
          yapay zeka destekli içerikler ve dijital deneyimler üretiyorum.
        </p>
        <div className="reveal flex flex-wrap gap-4 mt-10" style={{ animationDelay: "0.2s" }}>
          <a
            href="#works"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-primary/90 transition-all hover:gap-3"
          >
            Çalışmalarımı Gör
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href="#works"
            className="group inline-flex items-center gap-3 border border-border hover:border-primary px-7 py-4 rounded-full font-bold text-xs tracking-[0.2em] hover:text-primary transition-all"
          >
            <span className="size-7 rounded-full border border-current flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
              <Play className="size-3 fill-current ml-0.5" />
            </span>
            SHOWREEL İZLE
          </a>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto w-full mt-16 md:mt-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6 text-xs tracking-[0.2em] text-muted-foreground">
        <div className="space-y-1">
          <p>İZMİR, TÜRKİYE</p>
          <p className="text-foreground/60">FREELANCE & AJANS</p>
        </div>
        <a href="#brands" className="flex items-center gap-3 hover:text-primary transition-colors">
          <span>KAYDIR</span>
          <ArrowDown className="size-4 animate-bounce-y" />
        </a>
      </div>
    </section>
  );
}

function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section id="brands" className="border-y border-border bg-card/40 py-8 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap gap-16 px-8">
        {row.map((b, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-3xl font-bold text-muted-foreground/50 hover:text-primary transition-colors shrink-0 tracking-[-0.01em]"
          >
            {b}
          </span>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="reveal text-xs tracking-[0.32em] text-primary font-semibold mb-4">{kicker}</p>
      <h2 className="reveal font-display text-4xl md:text-6xl font-black tracking-[-0.03em] max-w-3xl text-balance">
        {title}
      </h2>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 md:py-36 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="NE YAPIYORUM"
          title="Sonuç getiren görsel kimlikler ve dijital deneyimler üretiyorum."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              className="reveal group relative bg-card border border-border rounded-2xl p-8 md:p-10 hover:border-primary transition-all duration-500 hover:-translate-y-1"
            >
              <div className="font-display text-5xl font-black text-muted-foreground/30 group-hover:text-primary transition-colors duration-500">
                {s.n}
              </div>
              <h3 className="font-display text-2xl font-black tracking-[-0.02em] mt-6 mb-3">{s.t}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.d}</p>
              <ArrowUpRight className="absolute top-8 right-8 size-5 text-muted-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="py-24 md:py-36 px-6 lg:px-10 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 mb-16 md:mb-24">
          <div className="md:col-span-7">
            <p className="reveal text-xs tracking-[0.32em] text-primary font-semibold mb-4">
              PORTFOLYO
            </p>
            <h2 className="reveal font-display font-black tracking-[-0.04em] leading-[0.9] text-[clamp(2.5rem,7vw,6.5rem)] text-balance">
              Neler bulacaksınız?
            </h2>
          </div>
          <div className="md:col-span-5 md:pt-4">
            <p className="reveal text-muted-foreground leading-relaxed text-base md:text-lg">
              Her bir kategori, üzerinde çalıştığım disiplinlerden birini temsil ediyor. İncelemek
              istediğin alana tıkla; o kategoriye ait tüm projeleri kendi sayfasında gör.
            </p>
          </div>
        </div>

        <ul className="border-t border-border">
          {CATEGORIES.map((c) => (
            <li key={c.slug} className="reveal border-b border-border">
              <Link
                to="/calismalar/$slug"
                params={{ slug: c.slug }}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 md:gap-10 py-6 md:py-10 hover:text-primary transition-colors"
              >
                <span className="font-display text-xl md:text-3xl font-bold text-muted-foreground group-hover:text-primary transition-colors w-10 md:w-16">
                  {c.number}
                </span>
                <span className="font-display text-3xl md:text-6xl font-black tracking-[-0.03em] text-right">
                  {c.title}.
                </span>
                <ArrowUpRight className="size-5 md:size-7 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BooksFan() {
  return (
    <div className="reveal relative w-full max-w-md mx-auto group">
      <div className="relative h-[360px] md:h-[420px] flex items-end justify-center">
        {BOOKS.map((b, i) => {
          const offset = i - 1; // -1, 0, 1
          return (
            <div
              key={b.title}
              className="absolute bottom-6 transition-all duration-700 ease-out will-change-transform"
              style={{
                transform: `translateX(${offset * 28}px) rotate(${offset * 6}deg)`,
                transitionDelay: `${i * 60}ms`,
                zIndex: 10 + (1 - Math.abs(offset)),
              }}
            >
              <div
                className="origin-bottom transition-transform duration-700 ease-out group-hover:[transform:var(--fan)]"
                style={
                  {
                    "--fan": `translateX(${offset * 110}px) translateY(-${
                      Math.abs(offset) * 8
                    }px) rotate(${b.rot}deg)`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={b.src}
                  alt={b.title}
                  className="w-44 md:w-52 aspect-square object-cover rounded-md shadow-2xl shadow-black/60 ring-1 ring-white/5"
                />
              </div>
            </div>
          );
        })}
      </div>
      <p
        className="text-center mt-6 text-primary text-xl md:text-2xl"
        style={{ fontFamily: "Caveat, cursive" }}
      >
        Bu kitaplar bana ilham verdi ↑
      </p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-36 px-6 lg:px-10 border-t border-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <p className="reveal text-xs tracking-[0.32em] text-primary font-semibold mb-4">
            HAKKIMDA
          </p>
          <h2 className="reveal font-display text-4xl md:text-6xl font-black tracking-[-0.03em] mb-8 text-balance">
            Yaratıcı çözümlerle markaları büyütüyorum.
          </h2>
          <p className="reveal text-muted-foreground leading-relaxed text-base md:text-lg mb-12">
            Yaratıcı ve pratik görsel çözümler üreten bir tasarımcıyım. Sosyal medya, katalog ve
            dijital kampanyalar için görsel içerikler üretiyorum. Markaların hikâyesini doğru
            estetikle anlatmaya, tasarımın etkisiyle gerçek sonuçlar çıkarmaya odaklanıyorum.
          </p>
          <BooksFan />
        </div>

        <div className="space-y-10">
          <div className="reveal">
            <p className="text-xs tracking-[0.28em] text-primary font-semibold mb-3">EĞİTİM</p>
            <p className="font-display text-xl font-bold tracking-[-0.01em]">
              Ege Üniversitesi <span className="text-muted-foreground font-normal">/ İzmir</span>
            </p>
            <p className="text-muted-foreground">Görsel İletişim Tasarımı</p>
          </div>
          <div className="reveal">
            <p className="text-xs tracking-[0.28em] text-primary font-semibold mb-3">DENEYİM</p>
            <p className="font-display text-xl font-bold tracking-[-0.01em]">Freelance + Ajans</p>
            <p className="text-muted-foreground">Dijital İçerik Üreticisi</p>
          </div>
          <div className="reveal">
            <p className="text-xs tracking-[0.28em] text-primary font-semibold mb-4">
              YAZILIM BECERİLERİ
            </p>
            <div className="flex flex-wrap gap-2">
              {SOFTWARE.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 rounded-full border border-border text-sm hover:border-primary hover:text-primary transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="reveal">
            <p className="text-xs tracking-[0.28em] text-primary font-semibold mb-4">
              KİŞİSEL BECERİLER
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 rounded-full bg-card border border-border text-sm hover:border-primary hover:text-primary transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-36 px-6 lg:px-10 border-t border-border overflow-hidden">
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-primary/15 blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto text-center">
        <p className="reveal text-xs tracking-[0.32em] text-primary font-semibold mb-6">
          İLETİŞİM
        </p>
        <h2 className="reveal font-display font-black tracking-[-0.04em] leading-[0.88] text-[clamp(3rem,12vw,11rem)] text-balance">
          Birlikte <span className="text-primary italic">çalışalım.</span>
        </h2>
        <p className="reveal text-muted-foreground max-w-2xl mx-auto text-base md:text-lg mt-8 leading-relaxed">
          Aklında bir proje mi var? Vizyonunu hayata geçirmek için nasıl iş birliği
          yapabileceğimizi konuşalım.
        </p>
        <a
          href="mailto:esatolgun_69@icloud.com"
          className="reveal inline-flex items-center gap-2 mt-10 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-primary/90 transition-all group"
        >
          İletişime Geç
          <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" />
        </a>

        <div className="reveal mt-16 md:mt-20 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <a
            href="mailto:esatolgun_69@icloud.com"
            className="group flex items-center justify-center gap-3 py-6 border-y border-border hover:border-primary hover:text-primary transition-colors"
          >
            <Mail className="size-5" />
            <span className="font-display text-lg md:text-2xl font-bold break-all">
              esatolgun_69@icloud.com
            </span>
          </a>
          <a
            href="tel:+905536685569"
            className="group flex items-center justify-center gap-3 py-6 border-y border-border hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="size-5" />
            <span className="font-display text-lg md:text-2xl font-bold">
              +90 553 668 5569
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 lg:px-10 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm">
        <div className="flex items-center gap-5">
          <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram className="size-5" />
          </a>
          <a href="#" aria-label="Behance" className="text-muted-foreground hover:text-primary transition-colors">
            <Dribbble className="size-5" />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="size-5" />
          </a>
        </div>
        <div className="flex items-center gap-6 text-xs tracking-[0.2em] text-muted-foreground">
          <a href="#works" className="hover:text-primary transition-colors">ÇALIŞMALAR</a>
          <a href="#about" className="hover:text-primary transition-colors">HAKKIMDA</a>
        </div>
        <p className="text-xs text-muted-foreground/70">
          © 2026 M. Esat Olgun. Tüm hakları saklıdır.{" "}
          <span className="text-primary">Etkiyle</span> tasarlandı.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Brands />
      <Services />
      <Works />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
