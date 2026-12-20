"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, useScroll, useReducedMotion } from "motion/react";
import { X, Maximize2, Copy, Plus, FileText } from "lucide-react";
import { type Entry, isPhoto } from "./schema";
import { examples } from "./examples";
export function Effects() {
  const path = usePathname();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const root = document.querySelector("main")!;
    const bar = document.querySelector("header")!;
    const links = [...document.querySelectorAll<HTMLAnchorElement>("nav a")];
    const sections = [...root.querySelectorAll("section[id]")];
    const hero = root.querySelector<HTMLElement>(".hero");
    const fine = matchMedia("(pointer:fine)").matches;
    const observer = new IntersectionObserver((items) =>
      items.forEach((i) => {
        if (i.isIntersecting) {
          i.target.classList.add("appeared");
          observer.unobserve(i.target);
        }
      }),
    );
    if (!reduced)
      root.querySelectorAll("section").forEach((el) => observer.observe(el));
    function scroll() {
      bar.classList.toggle("solid", scrollY > 24 || !hero);
      const active = sections
        .filter((e) => e.getBoundingClientRect().top < innerHeight * 0.42)
        .at(-1);
      links.forEach((l) =>
        l.classList.toggle("active", !!active && l.hash === "#" + active.id),
      );
      if (!reduced && fine && scrollY < 1200)
        hero?.style.setProperty("--shift", scrollY * 0.06 + "px");
    }
    let prev: HTMLElement | null = null;
    let pointer = 0;
    function queue(e: PointerEvent) {
      cancelAnimationFrame(pointer);
      pointer = requestAnimationFrame(() => move(e));
    }
    function reset() {
      prev?.style.removeProperty("transform");
      hero?.style.removeProperty("--drift");
      hero?.style.removeProperty("--lift");
      cancelAnimationFrame(pointer);
    }
    function move(e: PointerEvent) {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        ".case:not(.mooving) a,.primary,.hero",
      );
      if (prev !== target) prev?.style.removeProperty("transform");
      prev = target;
      if (!target) return;
      const rect = target.getBoundingClientRect(),
        x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      target.style.setProperty("--x", x + "px");
      target.style.setProperty("--y", y + "px");
      const dx = x / rect.width - 0.5,
        dy = y / rect.height - 0.5;
      if (target.matches(".hero")) {
        target.style.setProperty("--drift", dx * 15 + "px");
        target.style.setProperty("--lift", dy * 12 + "px");
      }
      if (target.matches(".primary"))
        target.style.transform = "translate(" + dx * 9 + "px," + dy * 7 + "px)";
      if (target.matches(".case:not(.mooving) a"))
        target.style.transform =
          "perspective(1000px) rotateX(" +
          -dy * 4 +
          "deg) rotateY(" +
          dx * 4 +
          "deg)";
    }
    let frame = 0;
    function onScroll() {
      if (!frame)
        frame = requestAnimationFrame(() => {
          scroll();
          frame = 0;
        });
    }
    scroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduced && fine) root.addEventListener("pointermove", queue);
    root.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", queue);
      root.removeEventListener("pointerleave", reset);
      reset();
      hero?.style.removeProperty("--shift");
    };
  }, [path, reduced]);
  return (
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
  );
}
function Zoom({ src, title, en }: { src: string; title: string; en: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="zoom" onClick={() => ref.current?.showModal()}>
        <Image alt={title} src={src} width={1200} height={840} unoptimized />
        <Maximize2 size={18} />
      </button>
      <dialog ref={ref} onClick={() => ref.current?.close()}>
        <button aria-label={en ? "Close" : "Kapat"}>
          <X />
        </button>
        <Image
          alt={title}
          src={src}
          width={1500}
          height={1000}
          unoptimized
          loading="lazy"
        />
      </dialog>
    </>
  );
}
export function Gallery({
  assets,
  name,
  en,
}: {
  assets: string[];
  name: string;
  en: boolean;
}) {
  if (!assets.length) return null;
  return (
    <div
      className={
        assets.includes("/robot.mp4") ? "gallery testDrive" : "gallery"
      }
    >
      {assets.map((s, i) =>
        isPhoto(s) ? (
          <Zoom key={s} src={s} title={name + " " + (i + 1)} en={en} />
        ) : s.endsWith(".pdf") ? (
          <a className="btn" key={s} href={s} download>
            <FileText />
            PDF ↓
          </a>
        ) : (
          <video
            key={s}
            aria-label={name}
            playsInline
            controls
            preload="none"
            poster={s === "/robot.mp4" ? "/motion.jpg" : assets.find(isPhoto)}
            src={s}
          />
        ),
      )}
    </div>
  );
}
export function Certificates({ rows, en }: { rows: Entry[]; en: boolean }) {
  const [group, set] = useState(0);
  const labels = en
    ? ["All", "Achievement", "Participation"]
    : ["Tümü", "Başarı", "Katılım"];
  return (
    <section id="certificates">
      <div className="heading">
        <h2>
          {en ? "Certificates" : "Sertifikalar"}
          <sup>{rows.length}</sup>
        </h2>
        <div className="filters">
          {labels.map((l, i) => (
            <button key={l} aria-pressed={group === i} onClick={() => set(i)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="certs">
        {rows
          .filter((x) => !group || x.group === group)
          .map((x) => {
            const [name, org, date] = x[en ? "en" : "tr"];
            return (
              <article className="box" key={x.id}>
                <Gallery assets={x.assets} name={name} en={en} />
                <small>
                  {labels[x.group]} · {date}
                </small>
                <h3>{name}</h3>
                <p>{org}</p>
              </article>
            );
          })}
      </div>
    </section>
  );
}
export function Skills({ data }: { data: string[][] }) {
  return (
    <div className="skills">
      {data.map(([label, items], i) => (
        <details key={i} open={i === 0}>
          <summary>
            <span>0{i + 1}</span>
            {label}
            <Plus />
          </summary>
          <div className="tags">
            {items.split(" · ").map((x, j) => (
              <span key={j}>{x}</span>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
function Graph({ en }: { en: boolean }) {
  const nodes = en
    ? ["Employee", "Department", "Role", "Project", "Task", "Resource"]
    : ["Çalışan", "Departman", "Rol", "Proje", "Görev", "Kaynak"];
  const descriptions = en
    ? [
        "An employee belongs to a department and takes on a role.",
        "Departments group employees by function. Managers coordinate their teams.",
        "A role defines responsibility and reporting relationships.",
        "A project brings employees together around a goal.",
        "Project tasks are assigned to employees.",
        "Tasks draw on the people and equipment available to a project.",
      ]
    : [
        "Çalışan bir departmana bağlıdır ve bir rol üstlenir.",
        "Departmanlar çalışanları işlevlerine göre gruplar. Yöneticiler ekipleri koordine eder.",
        "Rol, sorumlulukları ve kime rapor verileceğini tanımlar.",
        "Proje, çalışanları ortak bir hedef etrafında bir araya getirir.",
        "Proje kapsamındaki görevler çalışanlara atanır.",
        "Görevler için projeye ayrılan insan gücü ve ekipman kullanılır.",
      ];
  const [node, set] = useState(0);
  return (
    <>
      <h2>
        {en ? "How the organisation fits together" : "Organizasyon yapısı"}
      </h2>
      <small>
        {en
          ? "Illustrative graph · Select a node"
          : "Açıklayıcı bilgi grafiği · Bir düğüm seç"}
      </small>
      <div className="graph">
        <svg
          viewBox="0 0 300 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M50 50 L150 150 L250 50 M150 150 L50 250 H250 M150 150 V250"
            stroke="currentColor"
            strokeDasharray="5 4"
            fill="none"
          />
        </svg>
        {nodes.map((n, i) => (
          <button key={n} aria-pressed={node === i} onClick={() => set(i)}>
            {n}
          </button>
        ))}
      </div>
      <p aria-live="polite">{descriptions[node]}</p>
    </>
  );
}
function XML({ en, company = false }: { en: boolean; company?: boolean }) {
  const [copied, copy] = useState(-1);
  return (
    <>
      <h2>
        {company ? (en ? "Schema excerpts" : "Şemadan kesitler") : "XML & XSD"}
      </h2>
      {company && (
        <p>
          {en
            ? "Sample content is omitted. The schema accepts repeating departments and projects."
            : "XML değerleri gizlendi. Şemadaki unbounded niteliği birden fazla departman ve proje kaydına izin verir."}
        </p>
      )}
      {(company
        ? [
            `<Company>
  <Department>
    <DepartmentName>…</DepartmentName>
    …
  </Department>
</Company>`,
            `<xs:element name="Department" maxOccurs="unbounded">
  <!-- … -->
</xs:element>
<xs:element name="Project" maxOccurs="unbounded">
  <!-- … -->
</xs:element>`,
          ]
        : examples
      ).map((code, i) => (
        <details key={i}>
          <summary>
            {company ? (i ? "XSD" : "XML") : "index." + (i ? "xsd" : "xml")}
          </summary>
          <button
            className="btn"
            onClick={async () => {
              await navigator.clipboard.writeText(code);
              copy(i);
            }}
          >
            <Copy />
            {copied === i
              ? en
                ? "Copied"
                : "Kopyalandı"
              : en
                ? "Copy"
                : "Kopyala"}
          </button>
          <pre>
            {code.split(/(<\/?[\w:]+|"[^"]*")/g).map((s, k) => (
              <span
                className={
                  s.startsWith("<") ? "tag" : s.startsWith('"') ? "value" : ""
                }
                key={k}
              >
                {s}
              </span>
            ))}
          </pre>
        </details>
      ))}
    </>
  );
}
function MemberTour({ parts, en }: { parts: string[][]; en: boolean }) {
  const [screen, set] = useState(0);
  return (
    <div className="tour">
      <div className="tourPreview">
        <div className="device">
          <Image
            key={screen}
            src={"/mooving" + (screen + 1) + ".webp"}
            width={360}
            height={780}
            unoptimized
            alt={parts[screen][0]}
          />
        </div>
      </div>
      <div>
        {parts.map(([title, text], i) => {
          const inside = (
            <>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </>
          );
          return i < 2 ? (
            <button
              key={title}
              aria-pressed={i === screen}
              onClick={() => set(i)}
              title={en ? "Show screen" : "Ekranı göster"}
            >
              {inside}
            </button>
          ) : (
            <div key={title}>{inside}</div>
          );
        })}
      </div>
    </div>
  );
}
export function Study({ id, en }: { id: string; en: boolean }) {
  const t = (a: string, b: string) => (en ? b : a);
  if (id === "xml") return <XML en={en} />;
  if (id === "bubble" || id === "sort")
    return <SortDemo en={en} insertion={id === "sort"} />;
  if (id === "ontology")
    return (
      <>
        <Graph en={en} />
        <XML en={en} company />
      </>
    );
  if (id !== "mooving" && id !== "robot") return null;
  const robot = id === "robot";
  const parts = robot
    ? [
        [
          "Arduino Uno",
          t(
            "Dijital çıkışlarla motorların dönüş yönünü belirler.",
            "Digital outputs set motor direction.",
          ),
        ],
        [
          "PWM",
          t(
            "Darbelerin açık kalma oranı motor hızını ayarlar.",
            "Pulse duty cycle regulates motor speed.",
          ),
        ],
        [
          "L298N",
          t(
            "Kontrol sinyallerini motorları sürecek akıma dönüştürür.",
            "The driver switches motor power in response to control signals.",
          ),
        ],
        [
          t("4 DC motor", "4 DC motors"),
          t(
            "Tekerleklerin dönüşü araca hareket verir.",
            "Wheel rotation moves the vehicle.",
          ),
        ],
      ]
    : [
        [
          t("Antrenman", "Training"),
          t(
            "Üyeye özel egzersizler, setler ve tekrarlar.",
            "Personal exercises, sets and repetitions.",
          ),
        ],
        [
          t("Beslenme", "Nutrition"),
          t(
            "Günlük öğünler ve su tüketimi aynı ekranda.",
            "Daily meals and hydration on one screen.",
          ),
        ],
        [
          t("Üyelik", "Membership"),
          t(
            "Üyeler paket ve abonelik bilgilerine telefondan erişir.",
            "Members see their plans and subscriptions on mobile.",
          ),
        ],
        [
          t("Yönetim paneli", "Web dashboard"),
          t(
            "Üye kayıtları Firestore ile eşitlenir.",
            "Firestore keeps member records in sync.",
          ),
        ],
      ];
  return (
    <>
      <h2>
        {robot
          ? t("Kontrol mimarisi", "Control architecture")
          : t("Üye deneyimi", "Member experience")}
      </h2>
      {robot && (
        <div className="flow">
          Arduino Uno → PWM + {t("Yön", "Direction")} → 2 × L298N → 4 × DC
        </div>
      )}
      {!robot ? (
        <MemberTour parts={parts} en={en} />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {parts.map(([label, text], i) => (
            <div className="box" key={i}>
              <small>0{i + 1}</small>
              <h3>{label}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      )}
      {robot && (
        <>
          <p>
            {t(
              "Rapordaki şemaya göre her sürücü iki motoru kontrol ediyor. Fotoğrafta tek sürücü seçilebiliyor.",
              "The report specifies two motors per driver. Only one driver is visible in the photograph.",
            )}
          </p>
          <h2>{t("Test ve düzeltmeler", "Testing and fixes")}</h2>
          <p>
            {t(
              "Testlerde güç yetersizliğiyle karşılaştık. Pil beslemesini iyileştirdik ve jumper kablolarını tek tek kontrol ederek bağlantı hatalarını giderdik. Araç ileri, geri, sağa ve sola hareket etti.",
              "We addressed insufficient power by improving the battery supply. Checking the jumper wires resolved connection faults. The vehicle moved forward, reversed and turned in both directions.",
            )}
          </p>
        </>
      )}
    </>
  );
}

function SortDemo({ en, insertion }: { en: boolean; insertion: boolean }) {
  const [step, set] = useState(0);
  const a = [7, 4, 6, 1, 5, 3, 2],
    frames = [a.slice()];
  if (insertion) {
    for (let i = 1; i < a.length; i++)
      for (let j = i; j > 0 && a[j - 1] > a[j]; j--) {
        [a[j - 1], a[j]] = [a[j], a[j - 1]];
        frames.push(a.slice());
      }
  } else
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < a.length - i - 1; j++)
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          frames.push(a.slice());
        }
  return (
    <>
      <h2>{en ? "How swaps work" : "Yer değiştirme adımları"}</h2>
      <p>
        {en
          ? "Interactive illustration using seven example values."
          : "Yedi örnek değerle etkileşimli gösterim."}
      </p>
      <div className="flex items-end gap-2 h-48 my-6">
        {frames[step].map((n, i) => (
          <div
            key={i}
            style={{
              height: n * 24,
              background: "#5154cb",
              color: "white",
              borderRadius: 6,
              textAlign: "center",
              flex: 1,
            }}
          >
            {n}
          </div>
        ))}
      </div>
      <button className="btn" onClick={() => set((step + 1) % frames.length)}>
        {step === frames.length - 1
          ? en
            ? "Restart"
            : "Başa dön"
          : en
            ? "Next swap"
            : "Sonraki değişim"}{" "}
        · {step}/{frames.length - 1}
      </button>
    </>
  );
}
