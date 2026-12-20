"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./static-link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
export function Journey() {
  const [epoch, change] = useState(0);
  useEffect(() => {
    const refresh = () => change((n) => n + 1);
    window.addEventListener("showcase", refresh);
    return () => window.removeEventListener("showcase", refresh);
  }, []);
  const path = usePathname(),
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let active = true,
      release: () => void = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (!active) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add(
          "(min-width:901px) and (prefers-reduced-motion:no-preference)",
          () => {
            const hero = document.querySelector(".hero");
            if (hero)
              gsap.to(".hero .copy", {
                yPercent: 24,
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "80% top",
                  scrub: true,
                },
              });
            gsap.utils
              .toArray<HTMLElement>(
                ".case,.job,.detail .gallery,.offers,.contribution",
              )
              .forEach((el) =>
                gsap.fromTo(
                  el,
                  { clipPath: "inset(0 0 16% 0 round 12px)", y: 30 },
                  {
                    clipPath: "inset(0 0 0% 0 round 0px)",
                    y: 0,
                    ease: "none",
                    scrollTrigger: {
                      trigger: el,
                      start: "top 98%",
                      end: "top 62%",
                      scrub: true,
                    },
                  },
                ),
              );
            const runway = document.querySelector(".runway");
            if (runway) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: runway,
                  start: "top 16%",
                  end: "bottom 88%",
                  scrub: 0.3,
                  invalidateOnRefresh: true,
                },
              });
              tl.fromTo(
                ".runway .phones",
                { rotate: 12, scale: 0.78 },
                { rotate: -8, scale: 1, duration: 1 },
                0,
              );
              tl.fromTo(
                ".runway .device:first-child",
                { xPercent: 70, rotation: 6 },
                { xPercent: 4, rotation: -6, duration: 1 },
                0,
              );
              tl.fromTo(
                ".runway .device:last-child",
                { xPercent: -70, rotation: -6 },
                { xPercent: -5, rotation: 6, duration: 1 },
                0,
              );
              tl.fromTo(
                ".runway .stops",
                { xPercent: 0 },
                { xPercent: -66.666, ease: "none", duration: 1.84 },
                0.1,
              );
              tl.to(
                ".runway .phones",
                { xPercent: -7, rotate: 3, duration: 1 },
                1,
              );
            }
            ScrollTrigger.refresh();
          },
        );
        release = () => mm.revert();
      },
    );
    return () => {
      active = false;
      release();
    };
  }, [path, reduce, epoch]);
  return null;
}
export type Work = {
  name: string;
  id: string;
  tech: string;
  summary: string;
  group: number;
  role: string;
  assets: string[];
  featured?: boolean;
};
export function MapLab({ en, projects }: { en: boolean; projects: Work[] }) {
  const t = (a: string, b: string) => (en ? b : a);
  const areas = [
    [
      t("Yazılım", "Software"),
      "Java · OOP · C++",
      t("Nesne yönelimli programlama", "Object-oriented programming"),
      "game",
      "ontology",
    ],
    [
      "Full-stack",
      "JavaScript · HTML · CSS · Flask",
      t("Analiz ve prototipleme", "Analysis & prototyping"),
      "plants",
      "mooving",
    ],
    [
      t("Mobil", "Mobile"),
      "Flutter · Dart · Android · iOS",
      t("Ürün ve staj çalışmaları", "Product & internship work"),
      "mooving",
      "field",
      "departments",
      "notes",
    ],
    [
      t("Veri ve yapay zekâ", "Data & AI"),
      "Python · pandas · scikit-learn",
      t("Bitirme projesi", "Graduation project"),
      "stress",
    ],
    [
      "Backend & API",
      "REST · HTTP · JSON · .NET",
      t("Entegrasyon ve kişisel öğrenme", "Integration & personal learning"),
      "automation",
      "smart-iot",
    ],
    [
      t("Veritabanları", "Databases"),
      "SQL · SQLite · Firestore",
      t("Veri modelleme ve kalıcılık", "Modelling & persistence"),
      "notes",
      "mooving",
      "smart-iot",
    ],
    [
      t("Robotik ve IoT", "Robotics & IoT"),
      "Arduino · PWM · PLC",
      t("Gömülü sistem tasarımı", "Embedded systems design"),
      "robot",
      "automation",
    ],
    [
      t("Semantik web", "Semantic web"),
      "XML · XSD · OWL",
      t("Ontoloji mühendisliği", "Ontology engineering"),
      "ontology",
      "xml",
    ],
    [
      t("Masaüstü", "Desktop"),
      "C# · Windows Forms",
      t("Görüntü işleme", "Image processing"),
      "imaging",
    ],
    [
      t("Oyun", "Games"),
      "C++ · OpenGL · GLUT",
      t("Bilgisayar grafiği", "Computer graphics"),
      "game",
    ],
    [
      t("Algoritmalar", "Algorithms"),
      "Python · matplotlib",
      t("Algoritma analizi", "Algorithm analysis"),
      "sort",
      "bubble",
    ],
  ];
  const [index, set] = useState(0),
    links = areas[index].slice(3);
  return (
    <section className="atlas" id="expertise">
      <div className="heading">
        <h2>
          {t("Mühendislik", "Engineering")}{" "}
          <em>{t("haritası", "expertise")}</em>
        </h2>
      </div>
      <div className="constellation">
        <div className="nodes">
          <svg
            viewBox="0 0 600 460"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {areas.map((_, i) => (
              <line
                key={i}
                x1="300"
                y1="230"
                x2={300 + 220 * Math.cos((i * 6.283) / 11)}
                y2={230 + 193 * Math.sin((i * 6.283) / 11)}
                stroke="currentColor"
                strokeWidth={i === index ? 2 : 1}
                opacity={i === index ? 0.95 : 0.18}
              />
            ))}
          </svg>
          <div className="nucleus">EM</div>
          {areas.map(([name], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              style={{
                left: 50 + 36.66 * Math.cos((i * 6.283) / 11) + "%",
                top: 50 + 42 * Math.sin((i * 6.283) / 11) + "%",
              }}
              onClick={() => set(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="nodeText" aria-live="polite" key={index}>
          <small>{areas[index][2]}</small>
          <h3>{areas[index][0]}</h3>
          <p>{areas[index][1]}</p>
          {projects
            .filter((p) => links.includes(p.id))
            .map((p) => (
              <Link key={p.id} href={"/" + (en ? "en" : "tr") + "/" + p.id}>
                {p.name}
                <ArrowUpRight size={18} />
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
export function Rail({ works, en }: { works: Work[]; en: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="rail">
      <div>
        <small>Engineering Lab</small>
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={
              d === 1 ? (en ? "Next" : "İleri") : en ? "Previous" : "Geri"
            }
            onClick={() =>
              ref.current?.scrollBy({
                left: d * ref.current.clientWidth * 0.7,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            {d === 1 ? <ChevronRight /> : <ChevronLeft />}
          </button>
        ))}
      </div>
      <div ref={ref} className="railTrack">
        {works.map((p, i) => (
          <Link key={p.id} href={"/" + (en ? "en" : "tr") + "/" + p.id}>
            <span>0{i + 1}</span>
            <ArrowUpRight />
            <h3>{p.name}</h3>
            <p>{p.tech}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
