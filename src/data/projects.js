export const projectCategories = [
  'All',
  'Network Engineering',
  'Networking',
  'Embedded System',
  'Creative Design',
  'Event & Organization',
]

export const projects = [
  {
    id: 'hospital-network-infrastructure',
    code: 'PRJ-01',
    district: 'SECTOR A1 · CORE INFRA',
    coords: '7°46′16″S 110°22′39″E',
    title: 'Hospital Network Infrastructure',
    category: 'Network Engineering',
    year: '2025',
    image: '/images/projects/hospital-network.webp',
    accent: '#2878FF',
    summary:
      'Perancangan topologi jaringan rumah sakit berlapis dengan segmentasi VLAN medis, redundansi core switch, dan kebijakan keamanan trafik untuk operasional kritis 24/7.',
    overview:
      'Proyek rekayasa infrastruktur jaringan skala fasilitas kesehatan yang menuntut ketersediaan tinggi (high availability), latensi rendah, serta isolasi trafik yang ketat antara perangkat medis (IoMT), sistem informasi rumah sakit (SIMRS), administrasi, dan jaringan publik pengunjung.',
    problem:
      'Arsitektur jaringan flat berisiko menyebabkan broadcast storm, kebocoran data pasien, dan gangguan akses aplikasi SIMRS ketika trafik tamu atau perangkat non-kritis meningkat.',
    solution:
      'Menerapkan desain hierarchical 3-tier (Core–Distribution–Access) dengan segmentasi VLAN per unit layanan, redundant uplink menggunakan LACP/RSTP, ACL berbasis peran, serta jalur backup server lokal agar layanan klinis tetap beroperasi tanpa jeda.',
    tools: ['Cisco Packet Tracer', 'VLAN 802.1Q', 'OSPF', 'RSTP / LACP', 'Firewall ACL', 'DHCP Snooping'],
    role: 'Network Architect & Topology Designer',
    deliverables: [
      'Dokumen topologi fisik dan logis 3-tier rumah sakit',
      'Skema pengalamatan IP VLSM & tabel segmentasi VLAN',
      'Simulasi failover jalur utama dan kebijakan ACL',
      'Laporan estimasi perangkat, cabling, dan reliabilitas',
    ],
    outcome:
      'Berhasil memodelkan arsitektur jaringan terisolasi dengan nol single-point-of-failure pada jalur core serta pengurangan broadcast domain di setiap lantai layanan.',
    documentationNote:
      'Dokumentasi lengkap mencakup diagram topologi berlapis, tabel pengalamatan VLSM, dan ringkasan konfigurasi keamanan jaringan.',
  },
  {
    id: 'mikrotik-vlan-ospf',
    code: 'PRJ-02',
    district: 'SECTOR A2 · ROUTING LAB',
    coords: '7°46′21″S 110°22′44″E',
    title: 'MikroTik VLAN & OSPF',
    category: 'Networking',
    year: '2025',
    image: '/images/projects/mikrotik-ospf.webp',
    accent: '#55DDF5',
    summary:
      'Implementasi multi-router dynamic routing OSPF dan trunking VLAN berbasis MikroTik RouterOS untuk konektivitas antar-divisi dengan konvergensi cepat.',
    overview:
      'Laboratorium dan implementasi langsung jaringan enterprise kecil-menengah menggunakan RouterOS MikroTik. Sistem menghubungkan beberapa cabang virtual dengan routing dinamis Open Shortest Path First (OSPF) serta manajemen segmen jaringan terpusat.',
    problem:
      'Konfigurasi static routing sulit dirawat saat jumlah subnet bertambah dan tidak dapat mengalihkan jalur secara otomatis ketika salah satu link antar-router mengalami gangguan.',
    solution:
      'Membangun multi-area OSPF backbone (Area 0) di atas interface bridge/VLAN trunk, mengatur router ID, passive interface pada port akses, serta pengujian failover link untuk memastikan tabel routing selalu terbarui otomatis.',
    tools: ['MikroTik RouterOS', 'WinBox', 'GNS3 / EVE-NG', 'OSPF', 'VLAN Trunking', 'NAT & Firewall'],
    role: 'Network Engineer (Lab & Configuration)',
    deliverables: [
      'Konfigurasi backup script RouterOS (.rsc) tiap node',
      'Tabel distribusi area OSPF & cost metric',
      'Pengujian konektivitas inter-VLAN dan simulasi putus link',
      'Dokumentasi troubleshooting neighbor adjacency',
    ],
    outcome:
      'Seluruh router mencapai status OSPF Full Adjacency dengan konvergensi ulang jalur otomatis dan pemisahan trafik antar-departemen yang rapi.',
    documentationNote:
      'Diagram jalur dan konfigurasi perintah CLI RouterOS didokumentasikan secara modular untuk keperluan pembelajaran dan portofolio.',
  },
  {
    id: 'smart-food-warmer',
    code: 'PRJ-03',
    district: 'SECTOR B4 · EMBEDDED LAB',
    coords: '7°46′11″S 110°22′33″E',
    title: 'Smart Food Warmer',
    category: 'Embedded System',
    year: '2024',
    image: '/images/projects/smart-food-warmer.webp',
    accent: '#F59E42',
    summary:
      'Prototipe penghangat makanan cerdas berbasis mikrokontroler dengan pembacaan suhu real-time, kontrol elemen pemanas tertutup, dan antarmuka display digital.',
    overview:
      'Perangkat embedded system yang dirancang untuk menjaga suhu makanan tetap hangat dan aman dikonsumsi secara otomatis tanpa memerlukan pemantauan manual terus-menerus.',
    problem:
      'Penghangat konvensional sering mengalami overheating yang menurunkan kualitas makanan atau boros energi karena pemanas terus menyala tanpa umpan balik suhu aktual.',
    solution:
      'Mengintegrasikan sensor suhu presisi (DS18B20) ke mikrokontroler ESP32 dengan logika kontrol tertutup (closed-loop) menuju modul relay/SSR, dilengkapi layar OLED lokal untuk menampilkan suhu aktual, target setpoint, dan status pemanasan.',
    tools: ['ESP32', 'C++ / Arduino IDE', 'DS18B20 Sensor', 'OLED Display', 'Relay / SSR', 'PID Logic'],
    role: 'Embedded Developer & System Integrator',
    deliverables: [
      'Skematik rangkaian sensor, daya, dan aktuator pemanas',
      'Firmware kontrol suhu otomatis dan antarmuka OLED',
      'Pengujian kestabilan suhu terhadap setpoint 60–75 °C',
      'Dokumentasi perakitan prototipe fisik',
    ],
    outcome:
      'Prototipe mampu mempertahankan suhu makanan stabil di dekat setpoint dengan respons pemutus otomatis saat melampaui batas aman.',
    documentationNote:
      'Mencakup diagram termal respons PID, skematik kontrol daya, serta spesifikasi perangkat keras berbasis ESP32 dan sensor DS18B20.',
  },
  {
    id: 'senopati-ugm-2027',
    code: 'PRJ-04',
    district: 'SECTOR C1 · CREATIVE STUDIO',
    coords: '7°46′05″S 110°22′51″E',
    title: 'SENOPATI UGM 2027',
    category: 'Creative Design',
    year: '2025–2026',
    image: '/images/projects/senopati-ugm-2027.webp',
    accent: '#9B87F5',
    summary:
      'Pengembangan identitas visual, sistem grid tipografi, dan aset komunikasi digital untuk mendukung publikasi dan pengalaman audiens SENOPATI UGM 2027.',
    overview:
      'Inisiatif kreatif dan arah visual untuk memastikan setiap materi publikasi — mulai dari poster digital, feed media sosial, presentasi, hingga kebutuhan acara — tampil konsisten, modern, dan mudah dikenali.',
    problem:
      'Publikasi acara berskala besar dengan banyak kontributor desain rentan kehilangan konsistensi warna, tipografi, dan hierarki informasi tanpa pedoman visual yang terstruktur.',
    solution:
      'Menyusun system guide modular mencakup palet warna utama, skala tipografi, template grid 12 kolom, serta komponen grafis yang fleksibel agar tim kreatif dapat memproduksi aset cepat dengan kualitas seragam.',
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Design System', 'Typography Grid'],
    role: 'Creative Designer & Visual Coordinator',
    deliverables: [
      'Panduan identitas visual & sistem warna terpadu',
      'Template poster, carousel, dan kebutuhan konten digital',
      'Arah seni (art direction) untuk kampanye utama',
      'Aset signage dan kebutuhan publikasi kegiatan',
    ],
    outcome:
      'Meningkatkan konsistensi visual lintas kanal publikasi serta mempercepat alur kerja revisi antar-anggota divisi kreatif.',
    documentationNote:
      'Mencakup panduan sistem identitas visual, struktur grid modular, palet warna, dan rangkaian template kampanye digital.',
  },
  {
    id: 'netcomp-5',
    code: 'PRJ-05',
    district: 'SECTOR D3 · CIVIC PLAZA',
    coords: '7°46′28″S 110°22′30″E',
    title: 'NETCOMP 5.0',
    category: 'Event & Organization',
    year: '2025',
    image: '/images/projects/netcomp-5.webp',
    accent: '#2878FF',
    summary:
      'Kontribusi aktif dalam penyelenggaraan kompetisi teknologi dan jaringan tingkat nasional NETCOMP 5.0, memadukan koordinasi teknis, eksekusi acara, dan komunikasi peserta.',
    overview:
      'NETCOMP 5.0 merupakan ajang kompetisi dan kolaborasi di bidang Teknologi Rekayasa Internet yang mempertemukan pelajar dan mahasiswa dari berbagai daerah untuk menguji kemampuan jaringan, pemecahan masalah, dan inovasi digital.',
    problem:
      'Menjalankan rangkaian kompetisi berskala besar membutuhkan sinkronisasi lintas divisi yang presisi antara tim acara, teknis jaringan, publikasi, serta layanan peserta agar setiap sesi berjalan tepat waktu.',
    solution:
      'Menyusun alur koordinasi operasional, mendukung kesiapan teknis dan komunikasi peserta selama tahap pendaftaran hingga final, serta berkolaborasi cepat dalam menyelesaikan dinamika lapangan.',
    tools: ['Project Coordination', 'Event Operations', 'Technical Briefing', 'Team Collaboration', 'Notion'],
    role: 'Organizing Committee',
    deliverables: [
      'Koordinasi kebutuhan operasional & alur pelaksanaan sesi',
      'Dukungan komunikasi peserta dan kolaborasi lintas divisi',
      'Dokumentasi evaluasi kegiatan pasca-acara',
      'Kontribusi pada standar pengalaman peserta yang profesional',
    ],
    outcome:
      'Rangkaian acara utama terlaksana tertib dengan kolaborasi tim yang solid serta pengalaman peserta yang terstruktur dari awal hingga penutupan.',
    documentationNote:
      'Dokumentasi kegiatan mencerminkan koordinasi lintas divisi selama rangkaian penyisihan hingga malam final kompetisi.',
  },
]
