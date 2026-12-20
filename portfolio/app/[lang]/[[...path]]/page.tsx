import { Sculpture } from "../../sculpture";
import { Lab } from "../../lab";
import { Journey, MapLab } from "../../journey";
import { published } from "../../store";
import { Certificates, Gallery, Study, Skills, Effects } from "../../extras";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "../../static-link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Download,
  Mail,
  Smartphone,
  PanelsTopLeft,
  Database,
  MapPin,
  Plus,
  GraduationCap,
} from "lucide-react";
import { content, email, profiles, stores } from "../../data";
import { Header, Projects, Stage, Mark } from "../../ui";
type Props = { params: Promise<{ lang: string; path?: string[] }> };
async function model({ params }: Props) {
  const { lang, path = [] } = await params;
  const en = lang === "en",
    base = content(en),
    rows = published(),
    local = en ? "en" : "tr",
    by = (kind: string) => rows.filter((e) => e.kind === kind),
    data = {
      ...base,
      rows,
      schools: by("school").map((e) => e[local]),
      jobs: by("job").map((e) => e[local]),
      skills: by("skill").map((e) => e[local]),
      projects: by("project").map((e) => {
        const [name, tech, summary, role] = e[local];
        return {
          name,
          tech,
          summary,
          role,
          id: e.id,
          group: e.group,
          featured: e.featured,
          assets: e.assets,
        };
      }),
    },
    project = data.projects.find((p) => p.id === path[0]);
  if ((!en && lang !== "tr") || path.length > 1 || (path.length && !project))
    notFound();
  return { ...data, lang, en, project, id: project ? "/" + project.id : "" };
}
export async function generateMetadata(props: Props) {
  const { title, sub, intro, lang, project, id } = await model(props);
  const name =
    (project ? project.name + " | " : "") +
    "Esra Mutlu — " +
    title +
    " | " +
    sub;
  const description = project?.summary || intro;
  return {
    metadataBase: new URL(
      process.env.SITE_URL ||
        (process.env.VERCEL_URL
          ? "https://" + process.env.VERCEL_URL
          : "http://localhost:3000"),
    ),
    title: name,
    description,
    alternates: {
      canonical: "/" + lang + id,
      languages: { en: "/en" + id, tr: "/tr" + id },
    },
    openGraph: {
      title: name,
      description,
      images: ["/share-v4.jpg"],
      locale: lang === "tr" ? "tr_TR" : "en_GB",
    },
    twitter: { card: "summary_large_image", images: ["/share-v4.jpg"] },
  };
}
function Social() {
  return (
    <div className="social flex items-center gap-5">
      {Object.entries(profiles).map(([label, url], i) => (
        <a href={url} key={label} aria-label={label}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
            {i ? (
              <path
                d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6M10 9v10h3v-5c0-3 4-3 4 0v5h3v-6q0-6-5-4-1 .3-2 1.5V9z"
                fillRule="evenodd"
              />
            ) : (
              <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.57.11.78-.25.78-.55v-2.14c-3.2.69-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.17a11 11 0 0 1 5.75 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.13c0 .3.21.67.79.55A11.5 11.5 0 0 0 12 .8" />
            )}
          </svg>
        </a>
      ))}
      <a href={"mailto:" + email} aria-label="Email">
        <Mail size={22} />
      </a>
    </div>
  );
}
export default async function Page(props: Props) {
  const {
    t,
    en,
    id,
    project,
    nav,
    title,
    sub,
    intro,
    skills,
    projects,
    rows,
    schools,
    jobs,
    services,
    lang,
    groups,
  } = await model(props);
  const next =
    projects[
      (projects.findIndex((x) => x.id === project?.id) + 1) % projects.length
    ];
  return (
    <>
      <a className="skip" href="#main">
        {t("İçeriğe geç", "Skip to content")}
      </a>
      <Effects />
      <Journey />
      <Header en={en} id={id} />
      <main id="main">
        {project ? (
          <article className={"detail wrap study-" + project.id}>
            <Link className="back" href={"/" + lang + "#projects"}>
              <ArrowLeft size={18} />
              {nav.projects}
            </Link>
            <div className="caseIntro">
              <div>
                <small>
                  {project.id === "robot"
                    ? t("Gömülü sistemler", "Embedded systems")
                    : groups[project.group]}
                </small>
                <h1>{project.name}</h1>
              </div>
              <div>
                <p>{project.summary}</p>
                <div className="tags">
                  {project.tech.split(" · ").map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
            {!["game", "automation", "imaging"].includes(project.id) && (
              <Stage project={project} eager />
            )}
            <Lab en={en} id={project.id} />
            {project.id === "mooving" && (
              <div className="actions">
                {Object.entries(stores).map(([name, url]) => (
                  <a key={name} className="btn" href={url}>
                    {name}
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            )}
            <div className="contribution">
              <h2>{t("Katkım", "My role")}</h2>
              <p>{project.role}</p>
            </div>
            <Gallery assets={project.assets} name={project.name} en={en} />
            <Study en={en} id={project.id} />
            {projects.length > 1 && (
              <Link href={"/" + lang + "/" + next.id} className="next">
                <small>{t("Sıradaki proje", "Next project")}</small>
                {next.name}
                <ArrowUpRight />
              </Link>
            )}
          </article>
        ) : (
          <>
            <div className="hero">
              <div className="scene" />
              <Sculpture />
              <div className="wrap heroIn">
                <div className="copy">
                  <div className="status">
                    {t("Yeni fırsatlara açığım", "Open to opportunities")}
                  </div>
                  <h1>
                    <b>Esra</b> <em>Mutlu</em>
                    <span>.</span>
                  </h1>
                  <div className="role">
                    {title} <span> &amp; </span>
                    <br />
                    <span>{sub}</span>
                  </div>
                  <div className="actions">
                    <a className="btn primary" href="#projects">
                      {t("Projelerimi keşfet", "Explore my work")} <ArrowDown />
                    </a>
                    <a
                      className="btn"
                      download
                      href={rows.find((e) => e.id === lang)?.assets[0]}
                    >
                      <Download />
                      {t("CV indir", "Download CV")}
                    </a>
                  </div>
                </div>
                <div className="dock">
                  <Social />
                  <a href="#projects">
                    {t("Aşağı kaydır", "Scroll down")}
                    <ArrowDown size={16} />
                  </a>
                  <span>
                    <MapPin size={16} /> Bursa, Türkiye
                  </span>
                </div>
              </div>
            </div>
            <div className="wrap">
              <Projects en={en} projects={projects} />
              <MapLab en={en} projects={projects} />
              <section id="about">
                <div className="portrait">
                  <Image
                    unoptimized
                    src={rows.find((e) => e.id === "photo")!.assets[0]}
                    width={404}
                    height={405}
                    alt="Esra Mutlu"
                  />
                </div>
                <div>
                  <small>{nav.about}</small>
                  <h2>
                    {t("Merhaba, ben", "Hi, I’m")} <em>Esra.</em>
                  </h2>
                  <p>{intro}</p>
                  <p>
                    {t(
                      "Bir projeye, kullanıcıların günlük işlerini nasıl yürüttüğünü anlamakla başlıyorum. Saha ekiplerinin görev takibinden sporcuların antrenman planlarına kadar farklı ihtiyaçlar için arayüzler tasarladım, veri modelleri oluşturdum ve mobil uygulamaları yayına hazırladım.",
                      "I start each project by learning how people work day to day. For products ranging from field task tracking to workout planning, I’ve designed interfaces, built data models and prepared mobile apps for release.",
                    )}
                  </p>
                  <p>
                    {t(
                      "Veri analizi ve robotik projelerimde de farklı mühendislik problemleriyle çalıştım. Python ile öğrenci stres düzeyini tahmin eden modelleri karşılaştırdım. Arduino ile dört motorlu bir aracın hızını ve yönünü kontrol eden yazılım geliştirdim.",
                      "My work also spans data analysis and robotics. I used Python to compare models for predicting student stress levels and wrote Arduino software to control the speed and direction of a four-motor vehicle.",
                    )}
                  </p>
                  <Social />
                </div>
              </section>
              <section id="experience" className="split">
                <h2>
                  {t("Profesyonel", "Professional")}{" "}
                  <em>{t("deneyim", "experience")}</em>
                </h2>
                <div>
                  {jobs.map(([company, job, date, desc], i) => (
                    <details className="job" key={i} open>
                      <summary>
                        <small>{date}</small>
                        <h3>{company}</h3>
                        <span>{job}</span>
                        <Plus />
                      </summary>
                      <p>{desc}</p>
                      <div className="jobLinks">
                        {projects
                          .filter((x) =>
                            (
                              ({
                                job0: ["mooving"],
                                job1: ["field", "departments"],
                                job2: ["automation", "notes"],
                              }) as Record<string, string[]>
                            )[
                              rows.filter((x) => x.kind === "job")[i]?.id
                            ]?.includes(x.id),
                          )
                          .map((x) => (
                            <Link key={x.id} href={"/" + lang + "/" + x.id}>
                              {(
                                {
                                  mooving: "/mooving0.webp",
                                  field: "/units.webp",
                                  automation: "/on.webp",
                                } as Record<string, string>
                              )[x.id] && (
                                <Image
                                  width={68}
                                  height={80}
                                  src={
                                    x.id === "mooving"
                                      ? "/mooving0.webp"
                                      : x.id === "field"
                                        ? "/units.webp"
                                        : "/on.webp"
                                  }
                                  unoptimized
                                  alt=""
                                />
                              )}
                              <span>
                                {x.name}
                                <small>{x.tech}</small>
                              </span>
                              <ArrowUpRight />
                            </Link>
                          ))}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
              <section className="split stack">
                <div>
                  <h2>
                    {t("Teknik", "Technical")}{" "}
                    <em>{t("yetenekler", "skills")}</em>
                  </h2>
                  <svg
                    aria-hidden="true"
                    className="weave"
                    viewBox="0 -15 380 205"
                    fill="none"
                  >
                    {Array.from({ length: 34 }, (_, i) => (
                      <path
                        key={i}
                        d={
                          "M1 " +
                          (44 + i * 2) +
                          " C90 " +
                          (190 - i * 6) +
                          " 110 " +
                          (-120 + i * 6) +
                          " 198 64 S302 " +
                          (164 - i * 4.5) +
                          " 379 " +
                          (28 + i * 2)
                        }
                        stroke="currentColor"
                        strokeWidth=".8"
                      />
                    ))}
                  </svg>
                </div>
                <Skills data={skills} />
              </section>
              <section className="school">
                <GraduationCap size={44} />
                <small>{t("Eğitim", "Education")}</small>
                {schools.map(([school, degree, date], i) => (
                  <div key={i}>
                    <h3>{school}</h3>
                    <p>
                      {degree} · {date}
                    </p>
                  </div>
                ))}
              </section>
              <Certificates
                rows={rows.filter((e) => e.kind === "cert")}
                en={en}
              />
              <section id="services">
                <h2>
                  Freelance <em>{t("hizmetler", "services")}</em>
                </h2>
                <div className="offers">
                  {services.map(([name, text], i) => {
                    const Icon = [Smartphone, PanelsTopLeft, Database][i];
                    return (
                      <div key={name}>
                        <Icon />
                        <h3>{name}</h3>
                        <p>{text}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </>
        )}
        <section id="contact">
          <div className="wrap">
            <small>{nav.contact}</small>
            <h2>
              {t("Birlikte", "Let’s work")}{" "}
              <em>{t("çalışalım.", "together.")}</em>
            </h2>
            <p>
              {t(
                "Türkiye ve Avrupa’daki iş fırsatları ve freelance projeler için bana ulaşabilirsin.",
                "Get in touch about roles in Türkiye and Europe or freelance projects.",
              )}
            </p>
            <a className="btn primary" href={"mailto:" + email}>
              {email}
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Mark />
        <span>© 2026 Esra Mutlu</span>
        <Social />
        <a href="#main" aria-label={t("Yukarı", "Back to top")}>
          <ArrowUp />
        </a>
      </footer>
    </>
  );
}

export function generateStaticParams(){return [{"lang":"tr","path":[]},{"lang":"tr","path":["mooving"]},{"lang":"tr","path":["field"]},{"lang":"tr","path":["stress"]},{"lang":"tr","path":["automation"]},{"lang":"tr","path":["robot"]},{"lang":"tr","path":["plants"]},{"lang":"tr","path":["game"]},{"lang":"tr","path":["ontology"]},{"lang":"tr","path":["sort"]},{"lang":"tr","path":["oyanus"]},{"lang":"tr","path":["techwheel"]},{"lang":"tr","path":["notes"]},{"lang":"tr","path":["bubble"]},{"lang":"tr","path":["xml"]},{"lang":"tr","path":["departments"]},{"lang":"tr","path":["imaging"]},{"lang":"tr","path":["smart-iot"]},{"lang":"en","path":[]},{"lang":"en","path":["mooving"]},{"lang":"en","path":["field"]},{"lang":"en","path":["stress"]},{"lang":"en","path":["automation"]},{"lang":"en","path":["robot"]},{"lang":"en","path":["plants"]},{"lang":"en","path":["game"]},{"lang":"en","path":["ontology"]},{"lang":"en","path":["sort"]},{"lang":"en","path":["oyanus"]},{"lang":"en","path":["techwheel"]},{"lang":"en","path":["notes"]},{"lang":"en","path":["bubble"]},{"lang":"en","path":["xml"]},{"lang":"en","path":["departments"]},{"lang":"en","path":["imaging"]},{"lang":"en","path":["smart-iot"]}]}