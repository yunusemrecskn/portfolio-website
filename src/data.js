// Sitedeki tüm içerik burada. Metin değiştirmek için sadece bu dosyayı düzenle.

export const profile = {
  name: 'Yunus Emre Coşkun',
  short: 'Yunus Emre',
  headline: 'Junior Software Developer · Backend · Bilgisayar Mühendisi · Genç Girişimci',
  roles: ['Backend Geliştirici (C# / .NET · Java)', 'Bilgisayar Mühendisi', 'Genç Girişimci', 'Sürekli Öğrenen'],
  location: 'İstanbul, Bakırköy',
  email: 'ynsemre.coskun10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yunussemreecoskunn/',
  github: 'https://github.com/yunusemrecskn',
  instagram: 'https://www.instagram.com/ynsemre.csknn/',
  cv: '/cv/Yunus-Emre-Coskun-CV.pdf',
  photo: '/img/profile.jpg',
  intro:
    'Fikirleri çalışan, ölçeklenebilir ve temiz yazılımlara dönüştürüyorum. C#/.NET, Java ve veritabanı üzerine backend geliştiriyor; oyun motorundan işletim sistemi projelerine kadar sistemin altında neler olduğunu kurcalamayı seviyorum.',
  about: [
    'Ben Yunus Emre Coşkun. İstanbul’da yaşıyorum ve Fatih Sultan Mehmet Vakıf Üniversitesi Bilgisayar Mühendisliği son sınıf öğrencisiyim. Çocukluktan beri yazılıma olan ilgim beni önce Java, Python ve C’ye, son yıllarda ise yoğun olarak C#/.NET teknolojilerine yönlendirdi.',
    'Eğitimim boyunca havacılıktan bankacılığa, toplu taşımadan dijital pazarlamaya kadar farklı sektörlerde staj yaptım ve gerçek iş projelerinde görev aldım. Web API geliştirdim, MS SQL ve PostgreSQL üzerinde çalıştım, WinForms ile veri görselleştiren masaüstü uygulaması yazdım.',
    '2023’te COMCONT girişimini kurdum: işitme engelliler için çift yönlü konuşma uygulaması. 10 kişilik ekibi yönettim, hem Flutter mobil hem Java masaüstü tarafını geliştirdim. TÜBİTAK ve TEKNOFEST’te “Engelsiz Yaşam Teknolojileri” kategorisinde 26.147 takım arasından 34 finalist içine girip Türkiye 6.’sı olduk.',
    'Bunların yanında toptan temizlik tedarikçisi Pes Toptan’ın web sitesini (pestoptan.com.tr) katalogundan admin paneline, teklif sisteminden SEO’suna kadar baştan sona tek başıma geliştirdim.',
    'Şu an Java, C#/.NET, ASP.NET Core, PostgreSQL, MS SQL ve API geliştirme üzerine çalışıyor ve aktif olarak iş arıyorum.',
  ],
  languages: [
    { name: 'Türkçe', level: 'Anadil (C2)', pct: 100 },
    { name: 'İngilizce', level: 'İleri Seviye (C1)', pct: 85 },
  ],
};

export const stats = [
  { value: 6, suffix: '.', label: 'TEKNOFEST 2023 Türkiye derecesi' },
  { value: 1500, suffix: '', label: 'YZTA bursiyeri (31.700 başvuru arasından)' },
  { value: 35, suffix: '', label: 'Turkcell Yazılım 5.0 (≈5.000 başvuru arasından)' },
  { value: 350, suffix: '+', label: 'Ürünlü canlı e-ticaret kataloğu (Pes Toptan)' },
];

export const education = [
  {
    school: 'Fatih Sultan Mehmet Vakıf Üniversitesi',
    degree: 'Bilgisayar Mühendisliği (Lisans)',
    period: '2020 – Devam ediyor · Son sınıf',
    note: 'Bitirme projesi: C++ ile veri odaklı modüler 2D oyun motoru.',
  },
  {
    school: 'Özel Güneşli Birikim Hayat Anadolu Lisesi',
    degree: 'Lise',
    period: '2016 – 2020',
    note: 'Mezuniyet notu: 90,50',
  },
];

export const experience = [
  {
    company: 'Metro İstanbul',
    role: 'Yazılım Geliştirme Stajyeri',
    period: 'Haz 2026 – Ağu 2026',
    place: 'İstanbul',
    points: [
      'Yenikapı Metro İstanbul Akademi’de kurumsal oryantasyon: kurum kültürü, 5S Kaizen + EFQM, EN 13816 hizmet kalitesi.',
      'T5 Tramvay ve M2 Metro hatlarında kontrol merkezi ve bakım-onarım atölyesi saha gezileri.',
    ],
    tags: ['Staj', 'Raylı Sistemler'],
  },
  {
    company: 'Keyvan Aviation',
    role: 'Yazılım Geliştirme Stajyeri (zorunlu staj)',
    period: 'Haz 2025 – Ağu 2025',
    place: 'Havacılık teknolojisi',
    points: [
      'C# .NET ile Web API geliştirdim, şirket içi veri akışını optimize ettim.',
      'MS SQL ve PostgreSQL üzerinde sorgu ve veritabanı yönetimi yaptım.',
      'API verilerini görselleştiren WinForms masaüstü uygulaması geliştirdim.',
    ],
    tags: ['C#', '.NET', 'Web API', 'MS SQL', 'PostgreSQL', 'WinForms'],
  },
  {
    company: 'Türkiye Finans Katılım Bankası',
    role: 'Yazılım Geliştirme Stajyeri (zorunlu staj)',
    period: 'Ağu 2024 – Eyl 2024',
    place: 'Ödeme Sistemleri Geliştirme',
    points: [
      'C# .NET ile Web API geliştirme üzerine çalıştım.',
      'Şirket veritabanı (MS SQL) üzerinde sorgu ve düzenlemeleri Clean Code prensipleriyle yaptım.',
    ],
    tags: ['C#', '.NET', 'MS SQL', 'Clean Code'],
  },
  {
    company: 'COMCONT — Startup (kendi girişimim)',
    role: 'Kurucu Ortak · Yazılım Geliştirici · Ekip Lideri',
    period: 'Eyl 2022 – Ara 2023',
    place: 'Cube Incubation Teknopark',
    points: [
      'İşitme engelliler ile işiten kişiler arasında çift taraflı konuşmayı sağlayan mobil uygulama.',
      '10 kişilik ekibi yönettim; Flutter ile mobil ve Java ile masaüstü tarafını geliştirdim.',
      'TÜBİTAK ve TEKNOFEST 2023’te “Engelsiz Yaşam Teknolojileri”nde 34 finalist arasında Türkiye 6.’sı.',
    ],
    tags: ['Flutter', 'Java', 'Girişimcilik', 'Takım Liderliği'],
  },
  {
    company: 'Besher Group',
    role: 'Web Sitesi Geliştirici',
    period: 'Mar 2023 – Haz 2023',
    place: 'Yabancı şirket · 4 ay tam zamanlı',
    points: [
      'WordPress ve Wix ile profesyonel olarak web siteleri tasarlayıp yönettim (şirket sitesi, anaokulu, estetik kliniği, diş implant, Avustralya’daki bir üniversite).',
      'SEO ile dijital pazarlama geliştirmeleri yaptım. Tüm iletişim İngilizceydi.',
    ],
    tags: ['WordPress', 'Wix', 'SEO', 'İngilizce'],
  },
  {
    company: '42 İstanbul',
    role: 'Yazılım Geliştirme Stajyeri (Piscine)',
    period: 'Şub 2022 – Mar 2022',
    place: 'İstanbul',
    points: ['Yoğun “pool” eğitimi: algoritma, problem çözme ve sistematik yazılım geliştirme disiplini.'],
    tags: ['C', 'Algoritma'],
  },
  {
    company: 'Yetkin Gençler',
    role: 'Stajyer',
    period: 'Mar 2021 – Haz 2021',
    place: '',
    points: [],
    tags: ['Staj'],
  },
];

export const achievements = [
  {
    year: '2026',
    title: 'Turkcell — Gençlere Yatırım, Geleceğe Yazılım 5.0',
    text: 'Yaklaşık 5.000 başvuru arasından seçilen 35 kişiden biri. Java odaklı; Product Thinking, System Architecture, AI Native Development, Context ve Prompt Engineering.',
    badge: 'Seçilen 35 kişi',
  },
  {
    year: '2025',
    title: 'Yapay Zeka ve Teknoloji Akademisi (YZTA) — Veri Bilimi',
    text: 'Google Türkiye, Türkiye Girişimcilik Vakfı ve T3 iş birliği, T.C. Sanayi ve Teknoloji Bakanlığı desteğiyle. 31.700 başvuru arasından 1.500 bursiyerden biri.',
    badge: '1.500 bursiyer',
  },
  {
    year: '2025',
    title: 'GreenEdge — İklim İçin Dijital Dönüşüm Ideathonu',
    text: 'Yoğun arka plan işlemlerini şebekenin daha temiz olduğu saatlere kaydıran Edge AI fikri. 4 kişilik ekip üyesi.',
    badge: 'Ideathon',
  },
  {
    year: '2023',
    title: 'TEKNOFEST — Engelsiz Yaşam Teknolojileri',
    text: 'COMCONT ile 26.147 takım arasından 34 finalist içinde Türkiye 6.’sı. TÜBİTAK yarışmasında da derece.',
    badge: 'Türkiye 6.’sı',
  },
];

export const certificates = [
  { name: 'Foundations: Data, Data, Everywhere', by: 'Google · Coursera · YZTA' },
  { name: 'Proje Yönetiminin Temelleri', by: 'Google · Coursera · YZTA' },
  { name: 'Girişimciler İçin Finans Eğitimi', by: 'YZTA' },
  { name: 'Girişimciler İçin Hukuk Eğitimi', by: 'YZTA' },
  { name: 'Girişimciler İçin İnsan Kaynakları Eğitimi', by: 'YZTA' },
  { name: 'No-Code / Low-Code Eğitimi', by: 'YZTA' },
];

export const skillGroups = [
  { title: 'Backend & API', items: [['C# / .NET', 90], ['ASP.NET Core', 85], ['Java', 85], ['REST API Geliştirme', 88]] },
  { title: 'Veritabanı', items: [['MS SQL Server', 85], ['PostgreSQL', 82], ['SQL / Sorgu Optimizasyonu', 80]] },
  { title: 'Sistem & Oyun', items: [['C / C++', 78], ['OpenGL · ECS · Box2D', 70], ['POSIX (fork, thread, IPC)', 75]] },
  { title: 'Web & Mobil', items: [['HTML · CSS · JavaScript', 80], ['Flutter', 75], ['PHP · MySQL', 85], ['WordPress · Wix · SEO', 85]] },
  { title: 'Genel', items: [['Algoritma & Veri Yapıları', 85], ['Python', 78], ['Git & GitHub', 82], ['Takım Yönetimi', 85]] },
];

export const techCloud = [
  'C#', '.NET', 'ASP.NET Core', 'Java', 'Python', 'C', 'C++', 'SQL', 'PostgreSQL', 'MS SQL', 'Flutter',
  'WinForms', 'REST API', 'OpenGL', 'SDL2', 'Box2D', 'EnTT', 'PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'WordPress', 'Wix', 'Git', 'Linux', 'Clean Code',
];

/* ---------- Projeler ---------- */
// cover: kart kapağı için CSS sınıfı (style.css içinde). images: detay sayfası galerisi.
export const projects = [
  {
    id: 'oyun-motoru',
    title: 'Modüler 2D Oyun Motoru',
    subtitle: 'Lisans Bitirme Projesi',
    cat: ['Sistem', 'Oyun'],
    year: '2026',
    cover: 'cover-engine',
    featured: true,
    summary:
      'Veri odaklı tasarım (DOD) ile sıfırdan yazılan, ECS mimarili, batch rendering yapan yüksek performanslı 2D oyun motoru çekirdeği.',
    problem:
      'Nesne yönelimli oyun motorlarında her nesne veri ve fonksiyonu tek sınıfta saklar ve heap’te dağınık durur. Bu, CPU önbelleğinin (cache) ardışık blok önyüklemesini bozar; veri L1/L2’de bulunamayınca her erişim RAM’e iner ve performans düşer.',
    solution:
      'Entity-Component-System (EnTT) ile veri ve mantığı tamamen ayırdım: Entity yalnızca bir kimlik, Component yalnızca veri, System ise mantık. Sparse-set tabanlı bileşen havuzları önbellek dostudur; çizimler katman sıralı batch ile tek draw call’da GPU’ya gider.',
    features: [
      'ECS tabanlı, önbellek dostu veri katmanı (EnTT)',
      'OpenGL 3.3 + GLSL ile Batch Renderer — sahne başına tek draw call, 10.000 quad / batch',
      'Box2D v3 ile 2D fizik: yerçekimi, çarpışma, zemin tespiti, collider debug görünümü (F1)',
      'Ses altyapısı, JSON ile sahne serileştirme, bitmap font + tween animasyonlar',
      'Sahne yığını (SceneManager): Menu → Game → Pause → GameOver',
      'C++ script sistemi (onUpdate) — Player, Coin, Kamera',
      'Test için uçtan uca oynanabilir Mini Platformer demo oyunu',
    ],
    stack: ['C++17', 'ECS (EnTT)', 'OpenGL 3.3', 'GLSL', 'SDL2', 'GLEW', 'GLM', 'Box2D', 'vcpkg', 'Visual Studio'],
    facts: [
      ['Ekip', 'Yunus Emre Coşkun · Mehmet Fatih Okur'],
      ['Danışman', 'Dr. Öğr. Üyesi Kadir Aram'],
      ['Durum', 'Bitirme I tamamlandı: 5 iş paketinin 4’ü (İP-5: Dear ImGui editör + demo oyun sürüyor)'],
      ['Kurum', 'FSMVÜ · Bilgisayar Mühendisliği · Haziran 2026'],
    ],
    images: ['/img/engine/level_bg.png', '/img/engine/title.png'],
  },
  {
    id: 'comcont',
    title: 'COMCONT',
    subtitle: 'İşitme engelliler için çift yönlü konuşma uygulaması',
    cat: ['Girişim', 'Mobil'],
    year: '2022 – 2023',
    cover: 'cover-comcont',
    featured: true,
    summary:
      'İşiten biri ile işitme engelli biri arasında iki taraflı iletişimi sağlayan mobil uygulama. TEKNOFEST 2023 Türkiye 6.’sı.',
    problem:
      'İşitme engelli bireyler ile işiten kişiler arasındaki günlük iletişim engelini azaltmak.',
    solution:
      'İşiten ve işitmeyen iki tarafın karşılıklı konuşabildiği bir mobil uygulama tasarladık; bir yıl içinde projeyi tamamlayıp yarışmalarda sunduk. Kurucu ortak ve ekip lideri olarak 10 kişilik ekibi yönettim, mobil (Flutter) ve masaüstü (Java) geliştirmeyi üstlendim.',
    features: [
      'Kurucu ortak olarak 10 kişilik ekip yönetimi',
      'Flutter ile mobil uygulama, Java ile masaüstü geliştirme',
      'TÜBİTAK ve TEKNOFEST 2023 “Engelsiz Yaşam Teknolojileri”: 26.147 takımdan 34 finalist, Türkiye 6.’sı',
      'Yurt dışında Kore’de yapılan yarışmayı çok az puan farkla kaçırdık',
      'Cube Incubation Teknopark girişimcilik programı',
    ],
    stack: ['Flutter', 'Dart', 'Java', 'Takım Liderliği', 'Girişimcilik'],
    facts: [
      ['Rol', 'Kurucu ortak · Yazılım geliştirici · Ekip lideri'],
      ['Süre', 'Eylül 2022 – Aralık 2023'],
      ['Sonuç', 'TEKNOFEST 2023 Türkiye 6.’sı'],
    ],
    images: [],
  },
  {
    id: 'procx',
    title: 'Process Manager (PROCX)',
    subtitle: 'İşletim Sistemleri dönem projesi',
    cat: ['Sistem'],
    year: '2025',
    cover: 'cover-procx',
    featured: false,
    summary:
      'C ile yazılmış, POSIX uyumlu, çok prosesli ve çok iş parçacıklı terminal tabanlı süreç yöneticisi.',
    problem:
      'fork, exec, wait, shared memory, semaphore, pthread ve signal gibi düşük seviye sistem çağrılarının pratikte nasıl birlikte çalıştığını göstermek.',
    solution:
      'Kullanıcının terminalden yeni program başlatabildiği (Attached / Detached), çalışan süreçleri PID, komut, mod ve süre ile listeleyebildiği ve PID vererek sonlandırabildiği bir yönetici yazdım. Arka planda bir izleme thread’i süreçlerin bitişini otomatik algılıyor; ortak durum paylaşımlı bellekte semaforla korunuyor.',
    features: [
      'Attached / Detached modda program çalıştırma',
      'Aktif süreç listesi: PID, komut, mod, süre',
      'PID ile süreç sonlandırma',
      'Thread ile arka planda süreç bitişi tespiti',
      'Shared memory + semaphore ile senkronizasyon, IPC',
      'Makefile ile derleme, Ubuntu üzerinde test',
    ],
    stack: ['C (GNU11)', 'GCC', 'POSIX', 'pthread', 'Shared Memory', 'Semaphore', 'Signals', 'Makefile', 'Ubuntu'],
    facts: [
      ['Ders', 'İşletim Sistemleri'],
      ['Ortam', 'Ubuntu · GCC · Make'],
    ],
    images: ['/img/procx/procx-1.png', '/img/procx/procx-2.png', '/img/procx/procx-3.png'],
  },
  {
    id: 'pes-toptan',
    title: 'Pes Toptan Tedarik',
    subtitle: 'pestoptan.com.tr · canlıda çalışan toptan katalog ve teklif sitesi',
    cat: ['Web'],
    year: '2026',
    cover: 'cover-pes',
    featured: true,
    link: { url: 'https://pestoptan.com.tr', label: 'Canlı siteyi aç' },
    summary:
      'Toptan temizlik, hijyen, kâğıt ve gıda tedarikçisi için baştan sona tek başıma geliştirdiğim; katalog, sepet, teklif toplama ve kendi admin panelini içeren canlı web sitesi.',
    problem:
      'İşletmelerin yüzlerce ürünü tek noktadan görüp sepete ekleyerek hızlıca toptan teklif isteyebileceği, arama motorlarında bulunabilir ve firmanın kendi başına yönetebileceği bir site gerekiyordu.',
    solution:
      'Framework ve build adımı olmadan düz PHP + PDO/MySQL ile yazdım. Site tek sayfa uygulaması gibi akıcı çalışırken her bölümün gerçek bir adresi var; sunucu tarafı yönlendirici ile istemci tarafı aynı durumu paylaşıyor, böylece SEO korunuyor. Ürün, kategori, marka, banner ve teklifler kendi yazdığım admin panelinden yönetiliyor.',
    features: [
      'Kategori / alt kategori, arama ve marka filtreli katalog; şu an 350+ ürün, 8 ana kategori, 55+ marka',
      'Varyasyon eksenleri (renk, boy, tip) ve SKU bazlı ürün modeli',
      'Sepet + “Teklif Al” akışı; teklifler SMTP ile e-postaya düşer ve panelde listelenir',
      'Kendi admin panelim: ürünler, kategoriler, markalar (logo), hero bannerlar, teklifler, kullanıcılar, ayarlar',
      'Excel (XLSX) ile toplu ürün aktarımı; 339 ürünlük aktarım için SQL migration betikleri',
      'SEO: dinamik sitemap, meta etiketleri, JSON-LD, temiz URL yapısı (/urun/{id}-{slug})',
      'Performans: responsive WebP görseller (240–640 px), CLS’yi önleyen boyutlar, önbellek başlıkları',
      'Güvenlik: .htaccess ile hassas dosyalar kapalı, oturum kontrollü panel, veritabanı hatasında sessiz fallback',
      'PWA manifesti, WhatsApp / telefon / e-posta hızlı iletişim butonları, mobil uyumlu tasarım',
    ],
    stack: ['PHP', 'MySQL (PDO)', 'JavaScript', 'HTML/CSS', 'SEO', 'SMTP', 'XLSX', 'PWA', 'Hostinger'],
    facts: [
      ['Rol', 'Tek geliştirici — tasarım, ön yüz, arka yüz, admin paneli, yayınlama'],
      ['Durum', 'Canlıda: pestoptan.com.tr'],
      ['Ölçek', '350+ ürün · 8 kategori · 55+ marka'],
    ],
    images: ['/img/pestoptan/katalog.jpg'],
  },
  {
    id: 'islemci-tasarimi',
    title: 'Tek Çevrimli İşlemci Tasarımı',
    subtitle: 'Logisim ile donanım simülasyonu · Bilgisayar Mimarisi ve Organizasyonu',
    cat: ['Sistem', 'Donanım'],
    year: '2026',
    cover: 'cover-cpu',
    featured: false,
    summary:
      'Logisim’de tek çevrimli (single-cycle) bir işlemci datapath’i tasarladım ve bir dizideki belirli değerleri sayan makine kodu programıyla doğruladım.',
    problem:
      'Bir bellek dizisini tarayıp aranan değere eşit elemanları bulan, sayan ve sonucu belleğin belirli bir adresine yazan işlemciyi donanım seviyesinde tasarlamak.',
    solution:
      'Kendi komut setimi (ADDI, SUBI, LDR, STR, BNE) tanımladım; ROM’daki hex makine kodunu, PC, yazmaç dosyası, ALU ve veri belleğinden oluşan tek veri yolunda çalıştırdım. Program dizide 5’e eşit elemanları sayıp sonucu RAM’in 0x0A adresine yazıyor.',
    features: [
      'Özel ISA ve 16 bit makine kodu (hex → assembly karşılık tablosu)',
      'Koşullu dallanma (BNE) ve sıfır bayrağı ile döngü kontrolü',
      'Sonsuz döngüyü önleyecek şekilde optimize edilmiş nihai program',
      'Hata analizi, çözüm ve test dokümantasyonu içeren 8 sayfalık rapor',
    ],
    stack: ['Logisim', 'ISA', 'Assembly', 'Datapath', 'ALU', 'Bilgisayar Mimarisi'],
    facts: [
      ['Ders', 'Bilgisayar Mimarisi ve Organizasyonu'],
      ['Hoca', 'Kadir Aram'],
      ['Araç', 'Logisim Evrim / Logisim Standart'],
    ],
    images: [],
  },
  {
    id: 'cache-simulatoru',
    title: 'Gelişmiş Cache Simülatörü',
    subtitle: 'Düzce Üniversitesi · Bilgisayar Organizasyonu · Grup 47',
    cat: ['Sistem', 'Masaüstü'],
    year: '2026',
    cover: 'cover-cache',
    featured: false,
    summary:
      'Yapılandırılabilir çok seviyeli işlemci önbelleği (cache) simülatörü: bellek erişim izlerini işler, sonuçları sayısal istatistiklerle ve canlı görselleştirmeyle sunar.',
    problem:
      'Cache tasarım parametrelerinin (boyut, blok boyutu, associativity, replacement ve yazma politikası, prefetching) program performansına etkisini ölçülebilir ve görünür kılmak; ders kitabındaki 3C miss modeli ve AMAT ilişkilerini deneyle sınamak.',
    solution:
      'Adresleri tag / index / offset alanlarına ayıran, ayrık L1-I ve L1-D → birleşik L2 → RAM hiyerarşisini simüle eden bir Java uygulaması. Her erişim arayüzde adım adım izlenebiliyor; hit/miss kararı, kurban satır seçimi ve kirli satırların geri yazımı görünür.',
    features: [
      '5 replacement politikası: LRU, FIFO, Random, LFU, PLRU',
      'Write-back / write-through × write-allocate / no-write-allocate',
      'Prefetching: next-line ve stride',
      '3C miss sınıflandırması ve AMAT analizi, seviyeler arası trafik',
      '9 sentetik benchmark üreteci + dosyadan trace okuma',
      'Tek parametre süpürme deneyleri, grafik, PNG / CSV dışa aktarım',
      '34 birim testin tamamı geçiyor; 7 senaryoluk konsol doğrulama raporu',
    ],
    stack: ['Java', 'Swing', 'JUnit', 'Simülasyon', 'CSV / PNG Export'],
    facts: [
      ['Ders', 'Bilgisayar Organizasyonu'],
      ['Kurum', 'Düzce Üniversitesi'],
      ['Tür', 'Grup projesi (Grup 47)'],
    ],
    images: [],
  },
  {
    id: 'ag-satranc',
    title: 'Ağ Tabanlı Satranç',
    subtitle: 'Bilgisayar Ağları Laboratuvarı 2025',
    cat: ['Ağ', 'Oyun'],
    year: '2025',
    cover: 'cover-chess',
    featured: false,
    summary:
      'İki oyuncunun ağ üzerinden karşılıklı oynadığı, Java socket tabanlı istemci-sunucu satranç oyunu.',
    problem: 'Socket programlama ve istemci-sunucu iletişimini gerçek zamanlı bir uygulamayla pekiştirmek.',
    solution:
      'ServerSocket ile iki istemci bağlanana kadar bekleyen bir sunucu, her istemci için ayrı thread ve hamleleri iki tarafa ileten bir protokol. Taşlar (Piyon, At, Fil, Kale, Vezir, Şah) ayrı sınıflar; GUI tarafında tahta paneli ve ağ işleyicisi ayrılmış.',
    features: [
      'TCP socket ile 2 oyunculu istemci-sunucu mimarisi',
      'Her istemci için ayrı thread',
      'Nesne yönelimli taş ve tahta modeli, hamle doğrulama',
      'Swing tabanlı grafik arayüz',
    ],
    stack: ['Java', 'TCP Sockets', 'Threads', 'Swing', 'OOP'],
    facts: [['Ders', 'Bilgisayar Ağları Laboratuvarı']],
    images: [],
  },
  {
    id: 'space-shooter',
    title: 'Space Shooter',
    subtitle: 'Python ile arcade uzay oyunu',
    cat: ['Oyun'],
    year: '',
    cover: 'cover-space',
    featured: false,
    summary: 'Pygame ile yazılmış, uzaylı dalgalarına karşı savaşılan arcade uzay nişancı oyunu.',
    problem: 'Oyun döngüsü, çarpışma tespiti ve sprite yönetimini uygulamalı öğrenmek.',
    solution:
      'Oyuncu gemisi, dört farklı uzaylı türü, mermiler, can sistemi ve ses efektleriyle tam bir oyun döngüsü kurdum.',
    features: ['Oyuncu gemisi ve çoklu düşman türü', 'Çarpışma tespiti, can sistemi', 'Ses efektleri (lazer)', 'Sprite grupları ve oyun döngüsü'],
    stack: ['Python', 'Pygame', 'Sprite', 'Game Loop'],
    facts: [],
    images: ['/img/space/dnm4.jpg'],
  },
  {
    id: 'ulke-arama',
    title: 'Ülke Arama Motoru',
    subtitle: 'Modern, duyarlı ülke bilgi uygulaması',
    cat: ['Web'],
    year: '',
    cover: 'cover-country',
    featured: false,
    summary:
      'REST Countries API ile ülke bilgilerini dinamik getiren, glassmorphism tasarımlı, canlı yerel saat ve sesli okuma özellikli web uygulaması.',
    problem: 'Vanilla JavaScript ile API tüketimi, DOM yönetimi ve modern arayüz geliştirmeyi göstermek.',
    solution: 'Framework kullanmadan HTML/CSS/JS ile ülke adına göre arama, bayrak, başkent, nüfus, para birimi ve dil bilgilerini getiren duyarlı bir uygulama.',
    features: [
      'Ülke adına göre arama ve REST Countries API entegrasyonu',
      'Dark / Light tema',
      'Ülkeye göre canlı yerel saat',
      'Speech Synthesis API ile ülke ve başkentin sesli okunması',
      'Google Maps yönlendirmesi',
      'Tam responsive, glassmorphism + animasyonlar',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Fetch API', 'Speech Synthesis', 'REST Countries API'],
    facts: [['Not', 'Kadir Aram hocamız için hazırlanan ödev projesi']],
    images: [],
  },
  {
    id: 'kriptografi',
    title: 'Kriptografi Algoritmaları',
    subtitle: 'Klasik ve modern şifreleme uygulamaları',
    cat: ['Güvenlik'],
    year: '',
    cover: 'cover-crypto',
    featured: false,
    summary: 'Java ile yazılmış klasik ve modern şifreleme, imza ve hash algoritmalarının uygulamaları.',
    problem: 'Kriptografi algoritmalarını kütüphaneye bırakmadan çalışma mantığıyla anlamak.',
    solution: 'Her algoritma için ayrı bir Java projesi yazıp düz metin → şifreli metin → çözülmüş metin akışını dosyalarla test ettim.',
    features: [
      'Simetrik: AES, DES',
      'Asimetrik / imza: ElGamal, Paillier, DSA, ECDSA, ECDH',
      'Hash ve kodlama: MD5, Base64',
      'Klasik: Affine, Hill, Playfair, Bifid, Polybius, Permütasyon',
    ],
    stack: ['Java', 'Kriptografi', 'AES', 'ECDSA', 'ElGamal'],
    facts: [],
    images: [],
  },
  {
    id: 'greenedge',
    title: 'GreenEdge',
    subtitle: 'İklim için dijital dönüşüm ideathonu',
    cat: ['Yapay Zeka'],
    year: '2025',
    cover: 'cover-green',
    featured: false,
    summary: 'Yoğun arka plan işlemlerini elektrik şebekesinin daha temiz olduğu saatlere kaydıran Edge AI çözümü fikri.',
    problem: 'Kurumlar fiziksel enerji tüketimini ölçebiliyor ama bulut, veri işleme ve arka plan süreçlerinin dijital karbon emisyonu görünmez kalıyor.',
    solution: 'Şebeke karbon yoğunluğunu analiz eden, cihaz içinde çalışan yapay zekâ ile yoğun işlemleri “yeşil saatlere” kaydıran ve tasarruf verisi üreten bir sistem kurgusu.',
    features: ['Şebeke karbon yoğunluğu analizi', 'Cihaz içi (Edge) AI karar mekanizması', 'İşlemleri yeşil saatlere kaydırma', 'Enerji ve karbon tasarrufu raporlama, ESG desteği'],
    stack: ['Edge AI', 'Veri Analizi', 'Sürdürülebilirlik', 'Takım Çalışması'],
    facts: [
      ['Etkinlik', 'YZTA · Google · TGV · T3 Vakfı · Sanayi ve Teknoloji Bakanlığı'],
      ['Ekip', '4 kişi'],
    ],
    images: [],
  },
  {
    id: 'kurumsal-web',
    title: 'Kurumsal Web Siteleri',
    subtitle: 'Besher Group · WordPress & Wix',
    cat: ['Web'],
    year: '2023',
    cover: 'cover-web',
    featured: false,
    summary: 'Yabancı bir şirkette 4 ay tam zamanlı çalışarak tasarlayıp yönettiğim profesyonel web siteleri.',
    problem: 'Farklı sektörlerden müşteriler için hızlı, SEO uyumlu ve yönetimi kolay web siteleri.',
    solution: 'WordPress ve Wix ile şirket sitesi, anaokulu, estetik kliniği, diş implant ve Avustralya’daki bir üniversite için siteler tasarladım; SEO çalışmalarıyla dijital pazarlamayı destekledim.',
    features: ['Birden çok sektörde profesyonel web sitesi', 'SEO ve dijital pazarlama geliştirmeleri', 'Tamamen İngilizce iş ortamı'],
    stack: ['WordPress', 'Wix', 'SEO', 'Web Tasarımı'],
    facts: [['Kurum', 'Besher Group · Mart – Haziran 2023']],
    images: [],
  },
  {
    id: 'bu-site',
    title: 'Bu Portfolyo',
    subtitle: 'Three.js ile interaktif 3D site',
    cat: ['Web'],
    year: '2026',
    cover: 'cover-site',
    featured: false,
    summary: 'Bu site: Three.js ile kodla çizilmiş 3D masa kurulumu, kaydırmayla hareket eden sahne ve çok sayfalı yapı.',
    problem: 'Kendimi sadece anlatmak yerine gösterebileceğim, hızlı ve akılda kalan bir vitrin.',
    solution: 'Vite + vanilla JS + Three.js. Modeller dışarıdan alınmadı; masa, monitör, RGB klavye ve kasa kodla üretildi. Vercel’de yayında.',
    features: ['Prosedürel 3D sahne (harici model yok)', 'Kod yazan canlı monitör dokusu', 'Tek dosyadan içerik yönetimi (data.js)', 'Duyarlı tasarım, erişilebilirlik ve azaltılmış hareket desteği'],
    stack: ['Three.js', 'Vite', 'JavaScript', 'CSS', 'Vercel'],
    facts: [],
    images: [],
  },
];

export const projectCats = ['Tümü', 'Web', 'Sistem', 'Oyun', 'Mobil', 'Girişim', 'Yapay Zeka', 'Güvenlik', 'Ağ', 'Donanım'];
