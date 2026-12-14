export const PROYEK = [
  {
    id: 'watched', no: '01', judul: 'Watched', sub: 'a.k.a. ReviewIn', kategori: 'Flutter / Mobile',
    accent: '#38bdf8', ikon: 'assets/tech/flutter.svg',
    ringkas: 'Aplikasi mobile pelacak film dan serial berbasis Flutter dengan penyimpanan lokal SQLite, antarmuka gelap modern, dan katalog personal.',
    tags: ['Flutter', 'Dart', 'SQLite'],
    detail: ['Pencatatan film atau serial dan rating pribadi.', 'Katalog personal yang tersimpan lokal di perangkat lewat SQLite (sqflite).', 'UI gelap modern yang nyaman dipakai lama.'],
    pembuka: 'Aplikasi pencatat tontonan film dan serial berbasis Flutter dengan antarmuka gelap.',
    url: 'https://github.com/RhaDar12/watched'
  },
  {
    id: 'roblox', no: '02', judul: 'Roblox Experience', sub: 'dan Gamepass Bot', kategori: 'Bot / Web API',
    accent: '#818cf8', ikon: 'assets/tech/discord.svg',
    ringkas: 'Bot Discord untuk komunitas pengembang Roblox: inspect Place ID, render avatar 3D, jumlah pemain aktif, dan katalog gamepass otomatis.',
    tags: ['Discord.js', 'Node.js', 'Roblox API'],
    detail: ['Inspect Place ID dan Universe ID sebuah game.', 'Render avatar 3D dan info jumlah pemain aktif.', 'Katalog gamepass lengkap dengan auto-pagination.'],
    pembuka: 'Bot Discord untuk komunitas pengembang Roblox yang menarik data langsung dari API resmi Roblox.',
    url: 'https://github.com/RhaDar12/roblox-discord-bot'
  },
  {
    id: 'jenny', no: '03', judul: 'Jenny Tools', sub: 'MCP Server', kategori: 'AI Protocol / MCP',
    accent: '#facc15', ikon: 'assets/tech/python.svg',
    ringkas: 'Server Model Context Protocol berbasis Python yang memberi agen AI kemampuan otomasi browser, screen capture, dan manipulasi clipboard.',
    tags: ['Python', 'MCP SDK', 'Automation'],
    detail: ['Otomasi browser, screenshot, dan OCR.', 'Manipulasi clipboard.', 'Integrasi GitHub dan Roblox Studio.'],
    pembuka: 'Server Model Context Protocol (MCP) lokal berbasis Python (stdio) yang memberi agen AI akses ke komputer Windows.',
    url: 'https://github.com/RhaDar12/jenny-mcp-server'
  },
  {
    id: 'aiagent', no: '04', judul: 'Ai-Agent-Tools', sub: 'Automation Suite', kategori: 'CLI / Tooling',
    accent: '#a3e635', ikon: 'assets/tech/github.svg',
    ringkas: 'Kumpulan perkakas modular untuk orkestrasi agen AI, testing endpoint LLM, dan otomasi skrip harian di Windows.',
    tags: ['Shell', 'Python', 'Workflows'],
    detail: ['Orkestrasi agen dan testing endpoint LLM.', 'Integrasi pipeline otomatis dan manajemen sistem.', 'Otomasi skrip harian di lingkungan Windows.'],
    pembuka: 'Kumpulan perkakas dan skrip otomasi untuk mendukung alur kerja agen AI.',
    url: 'https://github.com/RhaDar12/Ai-Agent-Tools'
  }
];

const t = (nama, file) => ({ name: nama, src: 'assets/tech/' + file + '.svg' });

export const TECH_INTI = [
  t('Flutter', 'flutter'), t('Dart', 'dart'), t('Python', 'python'), t('JavaScript', 'javascript'),
  t('Node.js', 'nodejs'), t('SQLite', 'sqlite'), t('React', 'react'), t('HTML5', 'html')
];

export const TECH_ALAT = [
  t('Discord API', 'discord'), t('Git', 'git'), t('GitHub', 'github'), t('Android Studio', 'androidstudio'),
  t('Electron', 'electron'), t('VS Code', 'vscode'), t('Figma', 'figma'), t('CSS3', 'css')
];

export const PENGALAMAN = [
  {
    jenis: 'Magang', tempat: 'Cilegon, Banten', judul: 'Intern di PDAM Cilegon',
    isi: ['Pemetaan teknis menggunakan ', { b: 'AutoCAD' }, ', serta otomasi pengolahan dokumen administrasi dan rekap data dengan ', { b: 'Microsoft Office' }, ' (Excel, Word).'],
    tags: ['AutoCAD', 'Excel', 'Technical Drafting', 'Data Entry']
  },
  {
    jenis: 'Game Development', tempat: 'Independen', judul: 'Developing Roblox Game',
    isi: ['Membangun game interaktif di ', { b: 'Roblox Studio' }, ' dengan ', { b: 'Lua' }, ': merancang mekanika game, sistem gamepass, dan integrasi aset 3D.'],
    tags: ['Roblox Studio', 'Lua', 'Game Mechanics', 'Gamepass']
  },
  {
    jenis: 'Founder', tempat: 'E-Commerce Digital', judul: 'Bisnis TopUp Game',
    isi: ['Merintis dan menjalankan usaha top-up mata uang in-game dan voucher digital, dengan alur transaksi yang cepat, aman, dan mengutamakan pelanggan.'],
    tags: ['Digital Product', 'Payment Flow', 'Order Management', 'Customer Support']
  },
  {
    jenis: 'Growth dan Ads', tempat: 'Media Sosial', judul: 'Marketing Digital',
    isi: ['Menjalankan pemasaran bisnis top-up lewat TikTok dan Instagram: konten promosi, engagement audiens, dan kampanye penawaran.'],
    tags: ['TikTok', 'Instagram Ads', 'Content Creation', 'Brand Awareness']
  }
];

export const PENDIDIKAN = [
  { jenis: 'SMK, Vokasi', nama: 'SMKN 1 Cilegon', jurusan: 'Teknik dan dasar komputasi', tags: ['Cilegon, Banten', 'Rekayasa Dasar'], sekarang: false },
  { jenis: 'S1, Sarjana', nama: 'Universitas Pamulang', jurusan: 'Sistem Informasi', tags: ['Serang, Banten', 'Database', 'Mobile dan Web', 'AI'], sekarang: true }
];

export const KONTAK = [
  { nama: 'WhatsApp', handle: '+62 821-1322-5857', url: 'https://wa.me/6282113225857?text=Halo%20Rhafadarma,%20saya%20tertarik%20dengan%20portofolio%20Anda' },
  { nama: 'GitHub', handle: '@RhaDar12', url: 'https://github.com/RhaDar12' },
  { nama: 'Instagram', handle: '@rhafadarma_12', url: 'https://www.instagram.com/rhafadarma_12' },
  { nama: 'TikTok', handle: '@rha____r', url: 'https://www.tiktok.com/@rha____r' }
];

export const EMAIL = 'rha.darrr@gmail.com';
