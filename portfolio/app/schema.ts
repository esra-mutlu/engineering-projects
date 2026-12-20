export const kinds = {
  cert: "Sertifikalar",
  project: "Projeler",
  job: "Deneyim",
  school: "Eğitim",
  skill: "Yetenekler",
  file: "CV ve profil",
};
export type Kind = keyof typeof kinds;
export type Entry = {
  id: string;
  kind: Kind;
  tr: string[];
  en: string[];
  group: number;
  assets: string[];
  featured?: boolean;
  hidden?: boolean;
};
export const fields = {
  cert: ["Belge adı", "Kurum", "Tarih"],
  project: ["Proje adı", "Teknolojiler", "Özet", "Katkım"],
  job: ["Kurum", "Pozisyon", "Dönem", "Açıklama"],
  school: ["Okul", "Program", "Dönem"],
  skill: ["Kategori", "Yetenekler ( · ile ayır)"],
  file: ["Başlık"],
};
export const categories = [
  "Mobil",
  "Veri ve yapay zekâ",
  "Web ve full-stack",
  "Planlama",
  "Gömülü sistemler ve IoT",
  "Veritabanı",
  "Semantik web",
  "Oyun",
  "Masaüstü",
  "Algoritmalar",
  "Backend ve API",
];
export const types = ["Başarı", "Katılım"];
export const isPhoto = (src: string) => /\.(webp|jpg|png)$/.test(src);
export type Workspace = { draft: Entry[]; live: Entry[]; revision: number };
