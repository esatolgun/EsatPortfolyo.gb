import anadoluBeko from "@/assets/works/anadolu-beko70.png";
import anadoluCeyiz from "@/assets/works/anadolu-ceyiz.png";
import anadoluEv from "@/assets/works/anadolu-ev-sigorta.jpg";
import anadoluKarcher from "@/assets/works/anadolu-karcher.png";
import anadoluPhilips from "@/assets/works/anadolu-philips.png";
import anadoluSogutucu from "@/assets/works/anadolu-sogutucu.png";
import anadoluRobot from "@/assets/works/anadolu-robot.png";

export type Work = {
  src: string;
  title: string;
  client?: string;
};

export type Category = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  works: Work[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "sosyal-medya",
    number: "01",
    title: "Sosyal Medya",
    kicker: "DIGITAL CONTENT",
    description:
      "Anadolu Ev Konsept başta olmak üzere markalar için ürettiğim sosyal medya kampanyaları, ürün tanıtım görselleri ve dijital reklam içerikleri.",
    works: [
      { src: anadoluBeko, title: "Beko 70. Yıl — Türk Kahvesi Makinesi", client: "Anadolu Ev Konsept" },
      { src: anadoluCeyiz, title: "Çeyiz Paketi Kampanyası", client: "Anadolu Ev Konsept" },
      { src: anadoluRobot, title: "Beko VRR 72314 VB Robot Süpürge", client: "Anadolu Ev Konsept" },
      { src: anadoluPhilips, title: "Philips XW7263/11 Dikey Süpürge", client: "Anadolu Ev Konsept" },
      { src: anadoluKarcher, title: "Kärcher KVA 2 Kablosuz Süpürge", client: "Anadolu Ev Konsept" },
      { src: anadoluSogutucu, title: "Beko AC 6030 Hava Soğutucu", client: "Anadolu Ev Konsept" },
      { src: anadoluEv, title: "Konut Sigortası Kampanyası", client: "Anadolu Ev Konsept" },
    ],
  },
  {
    slug: "marka-kimligi",
    number: "02",
    title: "Marka Kimliği",
    kicker: "BRAND IDENTITY",
    description:
      "Markaların ruhunu yansıtan logo, tipografi ve görsel sistem çalışmaları. İçerikler yakında eklenecek.",
    works: [],
  },
  {
    slug: "editoryal-tasarim",
    number: "03",
    title: "Editöryal Tasarım",
    kicker: "EDITORIAL",
    description:
      "Baskı ve dijital katalog, dergi ve kitap tasarımları. İçerikler yakında eklenecek.",
    works: [],
  },
  {
    slug: "fotografcilik",
    number: "04",
    title: "Fotoğrafçılık",
    kicker: "PHOTOGRAPHY",
    description:
      "Ürün, moda ve sokak fotoğrafçılığı çalışmaları. İçerikler yakında eklenecek.",
    works: [],
  },
  {
    slug: "ambalaj-tasarimi",
    number: "05",
    title: "Ambalaj Tasarımı",
    kicker: "PACKAGING",
    description:
      "Raflarda öne çıkan ambalaj ve etiket tasarımları. İçerikler yakında eklenecek.",
    works: [],
  },
  {
    slug: "web-tasarim",
    number: "06",
    title: "Web Tasarım",
    kicker: "WEB DESIGN",
    description:
      "Mobil uyumlu, dönüşüm odaklı web sitesi ve dijital arayüz tasarımları. İçerikler yakında eklenecek.",
    works: [],
  },
];

export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);
