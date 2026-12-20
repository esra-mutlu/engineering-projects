"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Pause } from "lucide-react";
import Link from "./static-link";
type Lang = { en: boolean };
const tr = (en: boolean) => (a: string, b: string) => (en ? b : a);
export function RouteFlow({ parts }: { parts: string[] }) {
  return (
    <ol className="routeFlow">
      {parts.map((label, i) => (
        <li key={label} style={{ animationDelay: i * 0.18 + "s" }}>
          {label}
        </li>
      ))}
    </ol>
  );
}
function Lamp({ en }: Lang) {
  const [on, set] = useState(false),
    t = tr(en);
  return (
    <div className="lampLab">
      <small>
        {t(
          "Eğitim simülasyonu · Yalnızca tarayıcı",
          "Educational simulation · Browser only",
        )}
      </small>
      <h2>{t("Bir komutun yolculuğu", "Following a command")}</h2>
      <div className="lampBoard">
        <Image
          src={on ? "/on.webp" : "/off.webp"}
          width={820}
          height={1450}
          alt={t("PLC test düzeneği", "PLC test bench")}
          unoptimized
        />
        <div>
          <div className="switches">
            {[false, true].map((v, i) => (
              <button key={i} aria-pressed={v === on} onClick={() => set(v)}>
                {i} / {v ? t("Aç", "On") : t("Kapat", "Off")}
              </button>
            ))}
          </div>
          <h3 aria-live="polite">
            {on ? t("Lamba açık", "Lamp on") : t("Lamba kapalı", "Lamp off")}
          </h3>
          <p>
            {t(
              "Düğmeler stajdaki iki deney fotoğrafı arasında geçiş yapar. Şirket ağına veya fiziksel donanıma erişilmez.",
              "The switches change between two original test photographs. No company network or physical equipment is accessed.",
            )}
          </p>
          <code>PUT · {JSON.stringify({ value: Number(on) })}</code>
          <RouteFlow
            key={String(on)}
            parts={["Flutter", "API", "SQL", "Service", "PLC"]}
          />
          <p>
            {t(
              "GET ile değer 10 saniyede bir sorgulanıyor. PUT bir değişiklik isteği gönderiyor. Arşivde WriteData uç noktası bulunamadı. PLC durumunun telefona geri döndüğü doğrulanamadı.",
              "GET polls every ten seconds. PUT requests a change. The archived API lacks the WriteData endpoint. Feedback from the PLC to the phone could not be verified.",
            )}
          </p>
        </div>
      </div>
      <h2>{t("Ekip mimarisi", "Team architecture")}</h2>
      <div className="steps">
        {[
          [
            t("Mobil katkım", "My mobile work"),
            "Flutter · Dart · REST · HTTP GET / PUT · JSON · async / await",
          ],
          [
            t("Ekip altyapısı", "Team infrastructure"),
            "C# · ASP.NET Core Web API · Swagger · Dapper · SQL Server · DTO · Repository · Dependency Injection",
          ],
          [
            t("Servis ve donanım", "Service & hardware"),
            "Windows Service · Entity Framework · LINQ · Multithreading · EasyModbus · Modbus · PLC",
          ],
        ].map(([a, b]) => (
          <div key={a}>
            <h3>{a}</h3>
            <p>{b}</p>
          </div>
        ))}
      </div>
      <p>
        {t(
          "Arayüz ve mobil entegrasyon üzerinde çalıştım. Servis ve donanım katmanlarını ekip çalışmasında tanıdım.",
          "I worked on the interface and mobile integration. The team project introduced me to the service and hardware layers.",
        )}
      </p>
      <RouteFlow
        parts={
          en
            ? [
                "Dart basics",
                "Widgets",
                "API polling",
                "Validation",
                "Bench tests",
              ]
            : [
                "Dart temelleri",
                "Widget tasarımı",
                "API sorguları",
                "Doğrulama",
                "Donanım testi",
              ]
        }
      />
    </div>
  );
}
function CubGame({ en }: Lang) {
  const board = useRef<HTMLCanvasElement>(null),
    [run, start] = useState(false),
    [score, points] = useState(0),
    [life, lives] = useState(5),
    t = tr(en);
  const game = useRef({ x: 215, y: 95, score: 0, life: 5, time: 0 });
  function step(k: string) {
    const g = game.current;
    if (!run || !g.life) return;
    g.x = Math.min(
      430,
      Math.max(0, g.x + (k === "a" ? -10 : k === "d" ? 10 : 0)),
    );
    g.y = Math.max(0, g.y + (k === "w" ? 10 : k === "s" ? -10 : 0));
    if (g.y >= 590) {
      g.y = 95;
      g.x = 215;
      points(++g.score);
    }
  }
  useEffect(() => {
    const canvas = board.current!,
      ctx = canvas.getContext("2d")!;
    let frame = 0,
      prev = performance.now();
    function draw(now: number) {
      const g = game.current;
      if (run) g.time += Math.min(48, now - prev) * Math.min(6, 1.5 ** g.score);
      prev = now;
      ctx.fillStyle = "#111726";
      ctx.fillRect(0, 0, 480, 640);
      ctx.fillStyle = "#b6ecff";
      ctx.fillRect(0, 0, 480, 5);
      for (const [i, y] of [250, 320, 400, 470].entries()) {
        const x = Math.abs(
          ((g.time * (0.065 + i * 0.032) + (i === 1 || i === 2 ? 0 : 430)) %
            860) -
            430,
        );
        ctx.fillStyle = ["#8cc0ff", "#ffee76", "#76f2ae", "#ff6373"][i];
        ctx.fillRect(x, 590 - y, 50, 50);
        ctx.fillRect(x + 22, 581 - y, 6, 10);
        ctx.fillRect(
          x + 25 - Math.abs(Math.sin(g.time / 80)) * 25,
          579 - y,
          50 * Math.abs(Math.sin(g.time / 80)),
          3,
        );
        if (run && Math.abs(g.x - x) < 50 && Math.abs(g.y - y) < 50) {
          g.x = 215;
          g.y = 95;
          lives(--g.life);
          if (!g.life) start(false);
        }
      }
      ctx.fillStyle = "#ff89ed";
      ctx.fillRect(g.x, 590 - g.y, 50, 50);
      if (run && g.life) frame = requestAnimationFrame(draw);
    }
    draw(prev);
    return () => cancelAnimationFrame(frame);
  }, [run]);
  function toggle() {
    if (!life) {
      Object.assign(game.current, {
        score: 0,
        life: 5,
        time: 0,
        x: 215,
        y: 95,
      });
      points(0);
      lives(5);
    }
    start(!run);
    board.current?.focus({ preventScroll: true });
  }
  return (
    <div className="cub">
      <canvas
        width="480"
        height="640"
        ref={board}
        tabIndex={0}
        aria-label="CubGame · WASD"
        onKeyDown={(e) => {
          if (e.key === "Escape") start(false);
          if ("wasd".includes(e.key.toLowerCase())) step(e.key.toLowerCase());
        }}
      />
      <div>
        <small>
          {t(
            "Tarayıcı uyarlaması · C++ kaynak kodundan",
            "Browser adaptation · Based on C++ source",
          )}
        </small>
        <h2>CubGame</h2>
        <p>
          {t(
            "Pembe kareyi W A S D veya yön düğmeleriyle üst çizgiye taşı. Dört hareketli engeli geç. Her geçişte bir puan kazanırsın. Çarpışma bir can götürür.",
            "Move the pink square to the top with W A S D or the controls. Pass four moving obstacles for a point. Each collision costs a life.",
          )}
        </p>
        <strong aria-live="polite">
          {t("Can", "Lives")} {life} / 5 · {t("Puan", "Score")} {score}
        </strong>
        <button className="btn primary" onClick={toggle}>
          {run ? <Pause /> : <Play />}
          {run
            ? t("Duraklat", "Pause")
            : !life
              ? t("Yeniden oyna", "Restart")
              : t("Oyna", "Play")}
        </button>
        <div className="arrows">
          {["a", "w", "s", "d"].map((k, i) => (
            <button key={k} disabled={!run} onClick={() => step(k)}>
              {["←", "↑", "↓", "→"][i]}
            </button>
          ))}
        </div>
        <p>
          {t(
            "Orijinal 480 × 640 sahne ve 10 birimlik adımlar korundu. Tarayıcı sürümünde hız sınırı, yeni renkler ve duraklatma var.",
            "The 480 × 640 scene and ten-unit steps are preserved. This version adds a speed cap, new colours and pause controls.",
          )}
        </p>
        <pre>
          <code>{"void levelUp() {\n    speed *= 1.5;\n}"}</code>
        </pre>
      </div>
    </div>
  );
}
function Filters({ en }: Lang) {
  const [mode, set] = useState(0);
  const rows = Array.from({ length: 24 }, (_, y) =>
    Array.from({ length: 36 }, (_, x) =>
      (x * 71 + y * 13 + x * y) % 17 === 0
        ? 255
        : (x - 18) ** 2 + (y - 12) ** 2 < 70
          ? 181
          : 35,
    ),
  );
  return (
    <div className="filterLab">
      <div className="switches">
        {(en
          ? ["Input", "Median", "Gaussian"]
          : ["Girdi", "Medyan", "Gauss"]
        ).map((f, i) => (
          <button aria-pressed={mode === i} key={f} onClick={() => set(i)}>
            {f}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 36 24" aria-label="3 × 3">
        {rows.map((r, y) =>
          r.map((value, x) => {
            const a = [-1, 0, 1].flatMap((d) =>
              [-1, 0, 1].map((b) => rows[y + d]?.[x + b] ?? value),
            );
            const v =
              mode === 0
                ? value
                : mode === 1
                  ? a.sort((a, b) => a - b)[4]
                  : a.reduce(
                      (sum, z, i) =>
                        sum + (z * [1, 2, 1, 2, 4, 2, 1, 2, 1][i]) / 16,
                      0,
                    );
            return (
              <rect
                key={x}
                x={x}
                y={y}
                width={1.03}
                height={1.03}
                fill={"rgb(" + v + "," + v + "," + v + ")"}
              />
            );
          }),
        )}
      </svg>
      <p>
        {en
          ? "Illustration on a synthetic image. Median selects the middle intensity. Gaussian gives more weight to nearby pixels."
          : "Sentetik görüntü üzerinde 3 × 3 filtre örneği. Medyan ortadaki yoğunluğu seçer. Gauss, merkeze yakın piksellere daha fazla ağırlık verir."}
      </p>
    </div>
  );
}
export function Lab({ id, en }: { id: string; en: boolean }) {
  const t = tr(en);
  if (id === "game") return <CubGame en={en} />;
  if (id === "automation") return <Lamp en={en} />;
  if (id === "imaging") return <Filters en={en} />;
  if (id === "ontology")
    return (
      <>
        <h2>{t("Şirket kayıtları", "Company records")}</h2>
        <p>
          {t(
            "Ekip çalışmasındaki XML dosyası XSD doğrulamasından geçti. Kişisel alanları çıkardım. Aşağıdaki sayılar örnek veri yapısındaki öğeleri gösteriyor. OWL dosyası farklı örnekler de içerdiği için şirket grafiği açıklayıcıdır.",
            "The team XML passed XSD validation. Personal fields are omitted. The counts describe sample elements. The OWL file contains other examples, so the graph is illustrative.",
          )}
        </p>
        <RouteFlow
          parts={
            en
              ? ["Company", "5 departments", "6 employees", "5 projects"]
              : ["Şirket", "5 departman", "6 çalışan", "5 proje"]
          }
        />
        <Link className="btn" href={en ? "/en/xml" : "/tr/xml"}>
          {t("Ayrı öğrenci şeması örneği", "Separate student schema")}
          <ArrowUpRight />
        </Link>
      </>
    );
  if (id === "stress")
    return (
      <>
        <h2>{t("1.100 gözlem", "1,100 observations")}</h2>
        <p>
          {t(
            "İki rapor da öğrenci stresini inceliyor. Aşağıdaki dağılım doğrudan StressLevelDataset.csv içindeki stress_level alanından hesaplandı.",
            "Both reports study student stress. Counts come directly from the stress_level column in StressLevelDataset.csv.",
          )}
        </p>
        <div className="counts">
          {[373, 358, 369].map((v, i) => (
            <div key={i}>
              <span>
                {t("Sınıf", "Class")} {i}
              </span>
              <i style={{ width: v / 11 + "%" }} />
              {v}
            </div>
          ))}
        </div>
        <RouteFlow
          parts={["pandas", "80 / 20", "Decision Tree", "Random Forest"]}
        />
        <p>
          {t(
            "Kodda eğitim ve test ayrımı %80 ve %20. Bölme tohumu 42. Grafik örnek sayılarını gösteriyor. Model başarımı yeniden ölçülmedi.",
            "The code uses an 80/20 split with seed 42. Bars show sample counts. Model scores were not remeasured.",
          )}
        </p>
      </>
    );
  if (id === "techwheel")
    return (
      <>
        <h2>{t("Pedallardan topluluğa", "From cycling to community")}</h2>
        <RouteFlow
          parts={
            en
              ? [
                  "Route planning",
                  "Ride tracking",
                  "Community",
                  "Revenue model",
                ]
              : ["Rota planlama", "Sürüş takibi", "Topluluk", "Gelir modeli"]
          }
        />
        <p>
          {t(
            "Proje ve Risk Yönetimi dersi için hazırladığımız sunumda bisikletçilerin rota bulma ve topluluk oluşturma sorunlarını ele aldık. Sunumdaki kullanıcı ve gelir rakamları iş planı hedefleridir.",
            "Our Project and Risk Management pitch addresses route discovery and community building for cyclists. User and revenue figures in the pitch are projections.",
          )}
        </p>
        <a
          href="https://youtu.be/JV3eGn29PZs"
          target="_blank"
          rel="noreferrer"
          className="btn primary"
        >
          {t("Sunumu YouTube’da aç", "Open pitch on YouTube")}
          <ArrowUpRight />
        </a>
      </>
    );
  if (id === "smart-iot")
    return (
      <>
        <h2>{t("Sanal cihaz laboratuvarı", "Virtual device lab")}</h2>
        <RouteFlow parts={["Web UI", "JWT", "REST API", "EF Core", "SQLite"]} />
        <p>
          {t(
            "Yeni kodlarla geliştirilen yerel simülasyonda cihazlar hesap bazında ayrılır. Sıcaklık ve nem matematiksel olarak üretilir. Şirket sistemiyle bağlantı yoktur.",
            "In this independent local simulation, devices are scoped by account. Temperature and humidity are generated mathematically. There is no connection to company infrastructure.",
          )}
        </p>
      </>
    );
  if (id === "departments")
    return (
      <RouteFlow
        parts={
          en
            ? ["Sign-in", "Supabase", "Flutter Map", "Details"]
            : ["Giriş", "Supabase", "Flutter Map", "Ayrıntılar"]
        }
      />
    );
  if (id === "plants")
    return (
      <>
        <h2>{t("Kayıtlar arasındaki ilişkiler", "Record relationships")}</h2>
        <p>
          {t(
            "Proje işlevlerinden türetilmiş kavramsal ER diyagramı",
            "Conceptual ER diagram derived from project features",
          )}
        </p>
        <RouteFlow
          parts={
            en
              ? ["User", "1 : N", "Comment", "N : 1", "Plant"]
              : ["Kullanıcı", "1 : N", "Yorum", "N : 1", "Bitki"]
          }
        />
      </>
    );
  if (id === "notes")
    return (
      <RouteFlow parts={["Flutter", "SQLite", "INSERT", "UPDATE", "DELETE"]} />
    );
  if (id === "field")
    return (
      <>
        {" "}
        <p>
          {t(
            "Personel ve merkez yönetim ekranları aynı uygulamanın iki görünümüdür. Müdürlük takibi ayrı bir Flutter projesidir. Harita ve görev kartındaki kişisel veriler galeride yer almıyor.",
            "Staff and central management are two views in the same app. Department tracking is a separate Flutter project. The gallery omits personal map and task data.",
          )}
        </p>
        <RouteFlow
          parts={
            en
              ? ["Department", "Verification", "GPS", "Firestore", "Task card"]
              : ["Birim seçimi", "Doğrulama", "GPS", "Firestore", "Görev kartı"]
          }
        />
        <div className="steps">
          {(en
            ? [
                ["Days 1–5", "Department selection and mobile design"],
                ["Days 6–10", "API, JSON and Firestore"],
                ["Days 11–15", "GPS permissions and map markers"],
                ["Days 16–20", "Admin view, debugging and field tests"],
              ]
            : [
                ["1–5. gün", "Müdürlük seçimi ve arayüz"],
                ["6–10. gün", "API, JSON ve Firestore"],
                ["11–15. gün", "GPS izinleri ve harita işaretçileri"],
                ["16–20. gün", "Yönetici ekranı, hata ayıklama ve saha testi"],
              ]
          ).map(([day, label]) => (
            <div key={day}>
              <small>{day}</small>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </>
    );
  return null;
}
