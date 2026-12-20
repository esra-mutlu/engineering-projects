"use client";
import {
  Cpu,
  Braces,
  NotebookPen,
  Gamepad2,
  Network,
  Car,
  Bike,
  SlidersHorizontal,
  ChartNoAxesColumn,
  Code2,
} from "lucide-react";
import { Rail } from "./journey";
import Image from "next/image";
import Link from "./static-link";
import { useState } from "react";
import {
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
  ArrowDown,
  Globe2,
} from "lucide-react";
import { content } from "./data";
import { Illustration } from "./illustrations";
import { isPhoto } from "./schema";

export function Mark() {
  return (
    <svg
      width="56"
      height="34"
      viewBox="0 0 60 36"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 3h23l-3 6H4zm-3 12h19l-3 6H1zM1 27h17l-3 6H0zM19 33 34 3h5l3 17L53 3h6v30h-7V16L40 34h-2l-4-18-8 17z" />
    </svg>
  );
}
export function Header({ en, id }: { en: boolean; id: string }) {
  const [open, set] = useState(false),
    { t, nav } = content(en),
    base = en ? "/en" : "/tr";
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap mast">
        <Link
          href={id ? base : "#main"}
          aria-label="Esra Mutlu"
          className="logo"
          onClick={() => set(false)}
        >
          <Mark />
        </Link>
        <nav id="navigation" className={open ? "opened" : ""}>
          {Object.entries(nav).map(([key, label]) => (
            <a key={key} href={(id ? base + "/" : "") + "#" + key} onClick={() => set(false)}>
              {label}
              {key === "contact" && <ArrowUpRight size={16} />}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a href={(en ? "/tr" : "/en") + id} hrefLang={en ? "tr" : "en"}>
            <Globe2 size={16} />
            {en ? "TR" : "EN"}
          </a>
          <button
            className="theme"
            aria-label={t("Temayı değiştir", "Switch theme")}
            onClick={() => {
              const root = document.documentElement;
              const theme = root.dataset.theme === "light" ? "dark" : "light";
              const apply = () => {
                root.dataset.theme = theme;
              };
              if (
                document.startViewTransition &&
                !matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                document.startViewTransition(apply);
              else apply();
              document.cookie =
                "theme=" + theme + ";Path=/;Max-Age=31536000;SameSite=Lax";
            }}
          >
            <Sun size={20} />
            <Moon size={20} />
          </button>
          <button
            className="menu"
            aria-label={t("Menü", "Menu")}
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
type Project = { featured?: boolean } & ReturnType<
  typeof content
>["projects"][number] & {
    assets: string[];
  };
export function Stage({
  project: p,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const photo = p.assets.find(isPhoto);
  const symbol: Record<string, typeof Cpu> = {
    automation: SlidersHorizontal,
    game: Gamepad2,
    ontology: Network,
    sort: ChartNoAxesColumn,
    oyanus: Car,
    techwheel: Bike,
    notes: NotebookPen,
    bubble: Braces,
    xml: Code2,
  };
  const Icon = symbol[p.id] || Cpu;
  return (
    <div className={"stage " + p.id} aria-hidden="true">
      {p.id === "robot" && (
        <div className="schematic">
          <span>01 / UNO</span>
          <span>02 / DC × 4</span>
        </div>
      )}
      {p.id === "field" || p.id === "automation" ? (
        <div className="frontPhone">
          {p.id === "field" && (
            <div className="device additional">
              <Image
                src="/gate.webp"
                alt=""
                width={360}
                height={780}
                unoptimized
              />
            </div>
          )}
          <div className="device">
            <Image
              src={p.id === "field" ? "/units.webp" : "/plc-ui.webp"}
              width={360}
              height={780}
              alt=""
              unoptimized
            />
          </div>
        </div>
      ) : p.id === "mooving" ? (
        <div className="phones">
          {[1, 0, 2].map((i) => (
            <div className="device" key={i}>
              <Image
                alt=""
                loading={eager ? "eager" : "lazy"}
                src={"/mooving" + i + ".webp"}
                width={360}
                height={780}
                unoptimized
              />
            </div>
          ))}
        </div>
      ) : photo ? (
        <Image
          className="product"
          loading={eager ? "eager" : "lazy"}
          alt=""
          src={photo}
          width={1000}
          height={750}
          unoptimized
        />
      ) : p.id === "stress" ? (
        <Illustration id={p.id} />
      ) : (
        <div className="rings">
          <Icon strokeWidth={1.1} />
          {Array.from({ length: 20 }, (_, i) => (
            <i
              key={i}
              style={{
                transform:
                  "rotate(" + i * 8 + "deg) translateX(" + i * 1.5 + "px)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export function Projects({
  en,
  projects,
}: {
  en: boolean;
  projects: Project[];
}) {
  const { groups, t } = content(en);
  const [filter, select] = useState(0),
    [all, expand] = useState(true);
  const base = en ? "/en/" : "/tr/";
  const entries = projects.filter((p) => !filter || p.group === filter);
  const featured = filter
    ? entries.slice(0, 2)
    : entries.filter((p) => p.featured);
  const rest = entries.filter((p) => !featured.includes(p));
  return (
    <section id="projects">
      <div className="heading">
        <h2>
          {t("Seçili", "Selected")} <em>{t("projeler", "work")}</em>
        </h2>
        <a className="labJump" href="#archive">
          {t("Arşiv", "Archive")} · {projects.length} <ArrowDown size={16} />
        </a>
      </div>
      <div id="archive" className="filters">
        {groups.map((g, i) => (
          <button
            key={g}
            aria-pressed={i === filter}
            onClick={() => {
              select(i);
              window.dispatchEvent(new Event("showcase"));
              expand(true);
            }}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="showcase">
        {featured.map((p, i) => (
          <div
            className={p.id === "mooving" && !filter ? "runway" : "caseSlot"}
            key={p.id}
          >
            <article className={"case " + p.id}>
              <Link href={base + p.id}>
                <Stage project={p} />
                <div className="caption">
                  <small>
                    <b>0{i + 1}</b>{" "}
                    {p.id === "robot"
                      ? t("Gömülü sistemler", "Embedded systems")
                      : p.id === "mooving"
                        ? t("Mobil uygulama & Web", "Mobile app & Web")
                        : groups[p.group]}
                  </small>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  {p.id === "mooving" && !filter && (
                    <div className="window">
                      <div className="stops">
                        {(en
                          ? [
                              "01   Training plans",
                              "02   Nutrition & water",
                              "03   Memberships",
                            ]
                          : [
                              "01   Antrenman programı",
                              "02   Beslenme ve su",
                              "03   Abonelik takibi",
                            ]
                        ).map((s) => (
                          <b key={s}>{s}</b>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="tags">
                    {p.tech.split(" · ").map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <strong>
                    {t("Projeyi incele", "View project")}
                    <ArrowUpRight size={18} />
                  </strong>
                </div>
              </Link>
            </article>
          </div>
        ))}
      </div>
      {!filter && (
        <Rail
          en={en}
          works={projects.filter((x) =>
            [
              "game",
              "imaging",
              "stress",
              "ontology",
              "smart-iot",
              "sort",
              "bubble",
              "xml",
            ].includes(x.id),
          )}
        />
      )}
      {rest.length > 0 && (
        <div className="archive">
          <button
            className="archiveToggle"
            aria-expanded={all || !!filter}
            onClick={() => {
              if (filter) {
                select(0);
                window.dispatchEvent(new Event("showcase"));
                expand(true);
              } else expand(!all);
            }}
          >
            {filter
              ? t("Tüm kategorilere dön", "Back to all categories")
              : all
                ? t("Diğer projeler", "More projects")
                : t("Diğer projeleri göster", "Show more projects")}{" "}
            <sup>{rest.length}</sup>
            <ArrowDown className={all || filter ? "rotate-180" : ""} />
          </button>
          {(all || !!filter) &&
            rest.map((p) => (
              <Link key={p.id} href={base + p.id}>
                <span>{groups[p.group]}</span>
                {p.name}
                <span>{p.tech}</span>
                <ArrowUpRight />
              </Link>
            ))}
        </div>
      )}
    </section>
  );
}
