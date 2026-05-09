import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CATEGORIES, getCategory, type Work } from "@/data/categories";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/calismalar/$slug")({
  component: CategoryPage,
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.cat.title ?? "Çalışma"} — Esat Olgun` },
      {
        name: "description",
        content: loaderData?.cat.description ?? "",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  notFoundComponent: () => (
    <main className="min-h-screen grid place-items-center bg-background text-foreground p-10">
      <div className="text-center">
        <p className="text-xs tracking-[0.32em] text-primary mb-4">404</p>
        <h1 className="font-display text-5xl font-black mb-6">Kategori bulunamadı</h1>
        <Link to="/" className="text-primary hover:underline">Ana sayfaya dön</Link>
      </div>
    </main>
  ),
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  useReveal();

  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link to="/" className="font-display text-lg md:text-xl font-black tracking-tight">
            Esat Olgun<span className="text-primary">.</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-4" /> ANA SAYFA
          </Link>
        </nav>
      </header>

      <section className="px-6 lg:px-10 pt-16 md:pt-24 pb-16 max-w-7xl mx-auto">
        <p className="reveal text-xs tracking-[0.32em] text-primary font-semibold mb-6">
          {cat.number} — {cat.kicker}
        </p>
        <h1 className="reveal font-display font-black leading-[0.9] text-[clamp(3rem,11vw,10rem)] tracking-[-0.04em] text-balance">
          {cat.title}.
        </h1>
        <p className="reveal max-w-2xl text-muted-foreground text-base md:text-lg mt-8 leading-relaxed">
          {cat.description}
        </p>
      </section>

      <section className="px-6 lg:px-10 pb-24 max-w-7xl mx-auto">
        {cat.works.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cat.works.map((w: Work, i: number) => (
              <figure
                key={i}
                className="reveal group relative overflow-hidden rounded-2xl bg-card border border-border"
              >
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background/95 via-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {w.client && (
                    <p className="text-[10px] tracking-[0.28em] text-primary font-bold mb-1">
                      {w.client}
                    </p>
                  )}
                  <p className="font-display font-bold text-sm">{w.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-border rounded-2xl p-14 text-center">
            <p className="font-display text-2xl font-bold mb-2">
              İçerikler yakında eklenecek
            </p>
            <p className="text-muted-foreground text-sm">
              Bu kategori için projeler güncelleniyor.
            </p>
          </div>
        )}
      </section>

      <section className="border-t border-border px-6 lg:px-10 py-20 max-w-7xl mx-auto">
        <p className="text-xs tracking-[0.32em] text-primary font-semibold mb-8">
          DİĞER KATEGORİLER
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {others.map((c) => (
            <li key={c.slug}>
              <Link
                to="/calismalar/$slug"
                params={{ slug: c.slug }}
                className="group flex items-center justify-between py-6 md:py-8 hover:text-primary transition-colors"
              >
                <span className="text-sm md:text-base font-mono text-muted-foreground group-hover:text-primary transition-colors">
                  {c.number}
                </span>
                <span className="font-display text-2xl md:text-4xl font-black tracking-[-0.02em]">
                  {c.title}
                </span>
                <ArrowUpRight className="size-5 md:size-6 group-hover:rotate-45 transition-transform" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
