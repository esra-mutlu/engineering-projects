export const email = "esramutlu2001@gmail.com";
export const profiles = {
  GitHub: "https://github.com/esra-mutlu",
  LinkedIn: "https://linkedin.com/in/esra-mutluu",
};
export const stores = {
  "App Store": "https://apps.apple.com/app/mooving-spor-merkezi/id6809168269",
  "Google Play":
    "https://play.google.com/store/apps/details?id=com.mooveng.mooving",
};
export function content(en: boolean) {
  const t = (tr: string, eng: string) => (en ? eng : tr);
  const groups = [
    t("Tümü", "All"),
    t("Mobil", "Mobile"),
    t("Veri ve yapay zekâ", "Data & AI"),
    "Full-Stack & Web",
    t("Planlama", "Planning"),
    t("Gömülü sistemler ve IoT", "Embedded & IoT"),
    t("Veritabanı", "Databases"),
    t("Semantik web", "Semantic Web"),
    t("Oyun", "Games"),
    t("Masaüstü", "Desktop"),
    t("Algoritmalar", "Algorithms"),
    "Backend & API",
  ];
  const project = (
    id: string,
    group: number,
    name: string,
    tech: string,
    summary: string,
    role: string,
  ) => ({ id, group, name, tech, summary, role });
  const projects = [
    project(
      "mooving",
      1,
      "Mooving",
      "Flutter · Dart · Firebase · Codemagic",
      t(
        "100’den fazla üye ve antrenörün kullandığı mobil uygulama ve gerçek zamanlı web yönetim paneli.",
        "A mobile app and live web dashboard used by over 100 gym members and trainers.",
      ),
      t(
        "Mobil uygulamayı ve paneli sıfırdan geliştirdim. Üyeler antrenman ve beslenme programlarını görüntüleyebiliyor, su tüketimini ve aboneliklerini takip edebiliyor. Firebase Auth ile yetkilendirmeyi kurdum. Panelde değişen üye kayıtlarını Firestore üzerinden uygulamayla eşitledim. REST API entegrasyonlarını ve bildirimleri tamamladım. Codemagic ile derleme sürecini otomatikleştirip uygulamayı iki mağazada yayımladım.",
        "I built the app and dashboard from scratch. Members can view training and meal plans and track water intake and subscriptions. I implemented access control with Firebase Auth and synced membership changes from the dashboard through Firestore. I integrated REST APIs and notifications, automated builds with Codemagic and released the app on both stores.",
      ),
    ),
    project(
      "field",
      1,
      t("Saha Yönetim Sistemi", "Field Management"),
      "Flutter · Dart · GPS · Firestore · Supabase",
      t(
        "Osmangazi Belediyesi personeli ve saha ekipleri için iki mobil uygulama.",
        "Two mobile apps for municipal staff and field teams in Osmangazi.",
      ),
      t(
        "Saha uygulamasında GPS konumunu, bölge kontrolünü ve mesai giriş çıkış takibini bir araya getirdim. Personel konumlarını Google Maps üzerinde ayrı işaretçilerle gösterdim. Müdürlük uygulamasında Supabase ve Flutter Map kullandım. Arayüzleri tamamlayıp iki uygulamayı da kuruma sundum.",
        "I combined GPS, zone checks and attendance tracking in the field app, displaying staff locations as separate Google Maps markers. In the departmental app I used Supabase and Flutter Map. I completed both interfaces and presented them to the municipality.",
      ),
    ),
    project(
      "stress",
      2,
      t("Öğrenci Stres Analizi", "Student Stress Analysis"),
      "Python · pandas · scikit-learn",
      t(
        "Öğrencilerin stres düzeyini tahmin etmek için iki modelin karşılaştırıldığı bitirme projesi.",
        "A graduation project comparing two models for predicting student stress levels.",
      ),
      t(
        "1.100 öğrenciye ait stres faktörlerini pandas ile inceledim. Aynı tahmin problemi için karar ağacı ve rassal orman modellerini eğitip sonuçlarını karşılaştırdım.",
        "I explored stress factors for 1,100 students with pandas, trained a decision tree and a random forest on the prediction task and compared their results.",
      ),
    ),
    project(
      "automation",
      1,
      t("Endüstriyel Otomasyon", "Industrial Automation"),
      "Flutter · Dart · API · PLC",
      t(
        "Aydınlatma ve sesli uyarı sistemleri için mobil kumanda.",
        "Mobile controls for lighting and audible alerts.",
      ),
      t(
        "İletişim Yazılım Ar-Ge Merkezi’nde mobil arayüzü geliştirdim. Mobil veri giriş ekranını PLC ile iletişim kuran yazılıma bağladım. Kullanıcı komutlarını API üzerinden ileterek sistemlerin anlık kontrolünü sağladım.",
        "At İletişim Yazılım’s R&D centre, I built a mobile interface for exchanging data with a PLC and connected its controls to an API so operators could send commands in real time.",
      ),
    ),
    project(
      "plants",
      3,
      t("Bitki Veritabanı", "Plant Database"),
      "JavaScript · Bootstrap · Flask",
      t(
        "Arama, filtreleme, yorum ve yönetici paneli içeren bitki kataloğu.",
        "A searchable plant catalogue with filters, comments and an admin panel.",
      ),
      t(
        "Dört kişilik ekipte gereksinimleri analiz ettim. Arayüzü tasarladım, Adobe araçlarıyla prototipi oluşturdum ve raporu hazırladım.",
        "On a team of four, I analysed requirements, designed the interface, prototyped it with Adobe tools and wrote the report.",
      ),
    ),
    project(
      "robot",
      3,
      t("Robotik Araç", "Robotic Vehicle"),
      "Arduino Uno · L298N · PWM",
      t(
        "Dört DC motorlu bir aracın hız ve yön kontrolü.",
        "Speed and direction control for a four-motor vehicle.",
      ),
      t(
        "Ekip çalışması kapsamında aracın geliştirilmesine katıldım. İki motor sürücüsü üzerinden PWM ve yön sinyalleriyle hareket kontrolü üzerinde çalıştım.",
        "I worked with my team to develop the vehicle and control its motion with PWM and direction signals through two motor drivers.",
      ),
    ),
    project(
      "game",
      3,
      t("CubGame · 2D Oyun", "CubGame · 2D Game"),
      "C++ · OpenGL · GLUT",
      t(
        "Seviye ilerledikçe zorlaşan iki boyutlu oyun.",
        "A two-dimensional game with progressively harder levels.",
      ),
      t(
        "Soyut sınıflar, kalıtım ve polimorfizm kullanan oyun projesinde görev aldım. Player ve Enemy sınıfları soyut Cube sınıfından türetiliyor. Oyuncu beş canla başlıyor. Oyunda çarpışma algılama, can ve puan sistemleri bulunuyor.",
        "I contributed to an object-oriented game using abstract classes, inheritance and polymorphism. Player and Enemy derive from the abstract Cube class. The player starts with five lives. The game includes collision detection, lives and scoring.",
      ),
    ),
    project(
      "ontology",
      2,
      t("Şirket Ontolojisi", "Company Ontology"),
      "Java · Maven · OWL API · Pellet",
      t(
        "Bir şirketteki görev, rol ve kaynak ilişkilerinin modellenmesi.",
        "A model of tasks, roles and resources within a company.",
      ),
      t(
        "İki kişilik ekiple departman, çalışan ve proje hiyerarşisini OWL API ile modelledik. Çıkarım için Pellet kullandık.",
        "In a team of two, we modelled department, employee and project hierarchies with OWL API and used Pellet for reasoning.",
      ),
    ),
    project(
      "sort",
      2,
      "Insertion Sort",
      "Python · matplotlib",
      t(
        "Dizi boyutu arttıkça sıralama süresinin nasıl değiştiğini inceleyen deney.",
        "An experiment on how sorting time changes with input size.",
      ),
      t(
        "100 ile 10.000 eleman arasındaki dizilerde çalışma sürelerini ölçtüm. Zaman karmaşıklığını incelemek için ölçümleri grafiklere aktardım.",
        "I measured runtimes for arrays of 100 to 10,000 elements and plotted the measurements to examine time complexity.",
      ),
    ),
    project(
      "oyanus",
      4,
      "OYANÜS",
      t(
        "Gereksinim analizi · Proje yönetimi",
        "Requirements · Project planning",
      ),
      t(
        "Boş yer tespiti, plaka tanıma ve süre bazlı ücretlendirme için otopark sistemi tasarısı.",
        "A parking system proposal covering occupancy, licence plate recognition and time-based billing.",
      ),
      t(
        "Kullanım senaryolarını, verileri ve iş kurallarını analiz ettim. Donanım, kalite güvencesi, bakım ve destek planlarını hazırlayıp ekiple sundum.",
        "I analysed use cases, data needs and business rules, planned hardware, quality assurance, maintenance and support, and presented with the team.",
      ),
    ),
    project(
      "techwheel",
      4,
      "TechWheel",
      t("Pazar analizi · İş planı", "Market analysis · Business plan"),
      t(
        "Bisiklet kullanıcılarına yönelik mobil uygulama için iş planı.",
        "A business plan for a cycling app.",
      ),
      t(
        "Ekiple pazar ve rekabet analizini, gelir modelini ve operasyon planını içeren iş planına ve akademik sunuma katkıda bulundum.",
        "I contributed to the team’s academic presentation and business plan covering competition, market research, revenue and operations.",
      ),
    ),
    project(
      "notes",
      1,
      t("Çevrimdışı Notlar", "Offline Notes"),
      "Flutter · SQLite",
      t(
        "İletişim Yazılım stajında geliştirdiğim yerel not uygulaması.",
        "A local note-taking app built during my internship at İletişim Yazılım.",
      ),
      t(
        "Notların cihazda saklanması için SQLite tablosu oluşturdum. Flutter arayüzünden yeni not ekleme, kayıt güncelleme ve silme işlemlerini SQL sorgularına bağladım.",
        "I created a SQLite table for storing notes on the device and connected the Flutter interface to SQL queries for creating, updating and deleting notes.",
      ),
    ),
    project(
      "bubble",
      2,
      t("Bubble Sort Performans Analizi", "Bubble Sort Benchmarks"),
      "Python · matplotlib",
      t(
        "Altı farklı dizi boyutunda sıralama süresini inceleyen algoritma analizi çalışması.",
        "An algorithm analysis exercise measuring sorting time across six input sizes.",
      ),
      t(
        "Rastgele tamsayılardan oluşan 100, 500, 1.000, 2.000, 5.000 ve 10.000 elemanlı dizilerin kopyalarını sıralayan bir deney hazırladım. Çalışma sürelerini saniye cinsinden ölçüp matplotlib ile çizgi grafiğine aktardım.",
        "I designed an experiment that sorts copies of random integer arrays with 100, 500, 1,000, 2,000, 5,000 and 10,000 elements. I measured elapsed time in seconds and plotted the timings with matplotlib.",
      ),
    ),
    project(
      "xml",
      3,
      t("XML Şema Doğrulama", "XML Schema Validation"),
      "XML · XSD",
      t(
        "Öğrenci kayıtlarının yapısını ve veri türlerini sınayan ders çalışması.",
        "A coursework example defining the structure and data types of a student record.",
      ),
      t(
        "Örnek belge öğrenci numarasını, adı, soyadı ve okul adını içeriyor. XSD şeması alan sırasını ve türlerini tanımlıyor. Örnek XML dosyası bu şemaya göre doğrulamadan geçti.",
        "The sample record contains a student number, first and last names and a school name. The XSD defines field order and data types. The supplied XML document passed validation against the schema.",
      ),
    ),
  ];
  const jobs = [
    [
      "Mooving Spor Merkezi",
      t("Bilgisayar Mühendisi", "Computer Engineer"),
      t("Haz – Eki 2026", "Jun – Oct 2026"),
      t(
        "Mobil uygulama ve web panelinin veritabanını, yetkilendirmesini ve mağaza yayın süreçlerini yönettim.",
        "I built the database and access controls for the app and web dashboard and managed store releases.",
      ),
    ],
    [
      "Osmangazi Belediyesi",
      t("Veri ve Yazılım Birimi Stajyeri", "Data & Software Intern"),
      t("Mar – Haz 2026", "Mar – Jun 2026"),
      projects[1].role,
    ],
    [
      "İletişim Yazılım",
      t("Bilgisayar Mühendisi Stajyeri", "Computer Engineering Intern"),
      t("Ağu – Eyl 2023", "Aug – Sep 2023"),
      projects[3].role,
    ],
  ];
  const skills = [
    [
      t("Mobil", "Mobile"),
      "Flutter · Dart · State Management · Google Maps API",
    ],
    [
      "Web & Backend",
      "HTML · CSS · JavaScript · RESTful API · Firebase · Supabase · SQL · MySQL · SQLite",
    ],
    [t("Veri bilimi", "Data science"), "Python · pandas · scikit-learn"],
    [
      t("Diller ve araçlar", "Languages & tools"),
      "C · C++ · Java · Arduino · OpenGL · Git · Codemagic",
    ],
  ];
  const services = [
    [
      t("Mobil uygulama", "Mobile apps"),
      t(
        "Flutter ile iOS ve Android uygulamaları geliştiriyor, mağaza yayınlarını yönetiyorum.",
        "I develop Flutter apps for iOS and Android and manage store releases.",
      ),
    ],
    [
      t("Web yönetim paneli", "Web dashboards"),
      t(
        "Ekibinizin üye, abonelik ve içerik kayıtlarını yönetebileceği paneller geliştiriyorum.",
        "I build dashboards for teams to manage members, subscriptions and content.",
      ),
    ],
    [
      t("Backend ve entegrasyon", "Backend & integration"),
      t(
        "Veritabanı ve kullanıcı yetkilerini yapılandırıyor, uygulamanızı API’lere bağlıyorum.",
        "I design databases, configure user permissions and connect your app to APIs.",
      ),
    ],
  ];
  return {
    t,
    groups,
    projects,
    jobs,
    skills,
    services,
    nav: {
      projects: t("Projeler", "Projects"),
      about: t("Hakkımda", "About"),
      experience: t("Deneyim", "Experience"),
      services: t("Hizmetler", "Services"),
      contact: t("İletişim", "Contact"),
    },
    title: t("Bilgisayar Mühendisi", "Computer Engineer"),
    sub: t("Yazılım Geliştirici", "Software Developer"),
    intro: t(
      "Bursa’da yaşayan bir bilgisayar mühendisiyim. Mobil uygulamalar ve web tabanlı yönetim sistemleri geliştiriyorum.",
      "I’m a computer engineer based in Bursa, Türkiye. I build mobile apps and web-based management systems.",
    ),
  };
}
