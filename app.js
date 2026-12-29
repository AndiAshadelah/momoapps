(() => {
  'use strict';

  const DEFAULT_STORE = {
    name: "Momo's Shop",
    status: 'Open Order',
    xUser: 'sunkielf',
    waNumber: '6285139938820',
    bio: 'Klik kartu aplikasi yang kamu mau untuk lihat daftar paketnya, masukkan keranjang, lalu kirim format order rapi ke DM X @sunkielf.',
    pin: '1234'
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'netflix',
      name: 'NETFLIX',
      category: 'streaming',
      badge: 'Best Seller',
      mark: 'N',
      color: '#cf4250',
      domain: 'netflix.com',
      desc: 'Streaming 4K UHD tanpa batas, tersedia 1P1U, 1P2U, Semi Private, hingga Private.',
      variants: [
        { label: '1P1U - 1 Hari', price: 6000 },
        { label: '1P1U - 3 Hari', price: 11000 },
        { label: '1P1U - 7 Hari', price: 16000 },
        { label: '1P1U - 1 Bulan', price: 32000 },
        { label: '1P2U - 1 Bulan', price: 22000 },
        { label: 'Semi Private - 1 Bulan', price: 42000 },
        { label: 'Private - 1 Bulan', price: 180000 }
      ]
    },
    {
      id: 'spotify',
      name: 'SPOTIFY PREMIUM',
      category: 'musik',
      badge: 'Populer',
      mark: 'Sp',
      color: '#4f9c60',
      domain: 'spotify.com',
      desc: 'Musik bebas iklan, skip tanpa batas, dan download playlist offline.',
      variants: [
        { label: 'Indiv Plan - 7 Hari', price: 6000 },
        { label: 'Family Plan - 1 Bulan', price: 18000 },
        { label: 'Indiv Plan - 1 Bulan', price: 25000 }
      ]
    },
    {
      id: 'canva',
      name: 'CANVA PRO',
      category: 'editing',
      badge: 'Hemat',
      mark: 'Cv',
      color: '#469ca8',
      domain: 'canva.com',
      desc: 'Invite langsung ke email sendiri, unlock semua elemen pro & Magic Resize.',
      variants: [
        { label: 'Member Invite - 1 Bulan', price: 2000 },
        { label: 'Member Invite - 6 Bulan', price: 8000 },
        { label: 'Member Invite - 1 Tahun', price: 14000 }
      ]
    },
    {
      id: 'youtube',
      name: 'YOUTUBE PREMIUM',
      category: 'streaming',
      badge: 'No Ads',
      mark: 'YT',
      color: '#d44545',
      domain: 'youtube.com',
      desc: 'Nonton bebas iklan + YouTube Music + putar di latar belakang via invite email.',
      variants: [
        { label: 'Family Plan - 1 Bulan', price: 12000 },
        { label: 'Individual - 1 Bulan', price: 24000 }
      ]
    },
    {
      id: 'capcut',
      name: 'CAPCUT PRO',
      category: 'editing',
      badge: 'Pro Edit',
      mark: 'CC',
      color: '#55495a',
      domain: 'capcut.com',
      desc: 'Efek pro, auto-caption, template premium, dan ekspor tanpa watermark.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 18000 },
        { label: 'Private - 1 Bulan', price: 42000 }
      ]
    },
    {
      id: 'chatgpt-plus',
      name: 'CHATGPT PLUS',
      category: 'productivity',
      badge: 'Plus AI',
      mark: 'G+',
      color: '#3f8a77',
      domain: 'chatgpt.com',
      desc: 'Akses penuh model terbaru, analisis file, dan pembuatan gambar.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 10000 },
        { label: 'Sharing - 1 Bulan', price: 35000 },
        { label: 'Private - 1 Bulan', price: 145000 }
      ]
    },
    {
      id: 'claude',
      name: 'CLAUDE AI',
      category: 'productivity',
      badge: 'AI Pro',
      mark: 'Cl',
      color: '#c07452',
      domain: 'claude.ai',
      desc: 'Akses Claude Pro untuk coding, riset panjang, dan penulisan rapi.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 30000 },
        { label: 'Sharing - 1 Bulan', price: 75000 }
      ]
    },
    {
      id: 'disney',
      name: 'DISNEY+ HOTSTAR',
      category: 'streaming',
      badge: 'Premium',
      mark: 'D+',
      color: '#4c65a6',
      domain: 'disneyplus.com',
      desc: 'Disney, Pixar, Marvel, Star Wars, dan drakor eksklusif kualitas 4K.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 5000 },
        { label: 'Sharing - 1 Bulan', price: 22000 },
        { label: 'Private - 1 Bulan', price: 85000 }
      ]
    },
    {
      id: 'viu',
      name: 'VIU PREMIUM',
      category: 'streaming',
      badge: 'Anti Limit',
      mark: 'Viu',
      color: '#d99e32',
      domain: 'viu.com',
      desc: 'Drakor & variety show terbaru full HD, download offline anti limit.',
      variants: [
        { label: 'Anti Limit - 1 Bulan', price: 3000 },
        { label: 'Anti Limit - 3 Bulan', price: 7000 },
        { label: 'Private - 1 Tahun', price: 18000 }
      ]
    },
    {
      id: 'amazon-prime',
      name: 'AMAZON PRIME',
      category: 'streaming',
      badge: 'Ready',
      mark: 'P',
      color: '#4b8bb5',
      domain: 'primevideo.com',
      desc: 'Akses Prime Video original series, film bioskop, dan anime sub Indo.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 4000 },
        { label: 'Sharing - 1 Bulan', price: 11000 },
        { label: 'Private - 1 Bulan', price: 24000 }
      ]
    },
    {
      id: 'vidio',
      name: 'VIDIO PLATINUM',
      category: 'streaming',
      badge: 'All Device',
      mark: 'V',
      color: '#d44c63',
      domain: 'vidio.com',
      desc: 'Streaming bola, drakor, dan tayangan TV lokal bebas iklan di semua device.',
      variants: [
        { label: 'Sharing Mobile - 1 Bulan', price: 7000 },
        { label: 'Sharing All Device - 1 Bulan', price: 14000 },
        { label: 'Private All Device - 1 Bulan', price: 32000 }
      ]
    },
    {
      id: 'wetv',
      name: 'WETV VIP',
      category: 'streaming',
      badge: 'Hot',
      mark: 'We',
      color: '#d97e43',
      domain: 'wetv.vip',
      desc: 'Drama China, anime, dan series eksklusif dengan akses fast track.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 5000 },
        { label: 'Private - 1 Bulan', price: 22000 }
      ]
    },
    {
      id: 'bstation',
      name: 'BSTATION',
      category: 'streaming',
      badge: 'Anime',
      mark: 'B',
      color: '#5798c7',
      domain: 'bilibili.com',
      desc: 'Nonton anime simulcast resolusi 1080P60 tanpa iklan dan unlock VIP.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 5000 },
        { label: 'Sharing - 3 Bulan', price: 13000 },
        { label: 'Private - 1 Bulan', price: 25000 }
      ]
    },
    {
      id: 'iqiyi',
      name: 'IQIYI VIP',
      category: 'streaming',
      badge: 'Std & Prem',
      mark: 'iQ',
      color: '#4ea36a',
      domain: 'iq.com',
      desc: 'Drama Asia, C-Drama, dan anime dengan kualitas Dolby & 4K.',
      variants: [
        { label: 'Standard Sharing - 1 Bulan', price: 4000 },
        { label: 'Premium Sharing - 1 Bulan', price: 9000 },
        { label: 'Private Standard - 1 Bulan', price: 28000 }
      ]
    },
    {
      id: 'apple-music',
      name: 'APPLE MUSIC',
      category: 'musik',
      badge: 'Lossless',
      mark: 'AM',
      color: '#fa2d48',
      domain: '',
      logoUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ff5e7e'/%3E%3Cstop offset='1' stop-color='%23fa233b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='14' fill='url(%23g)'/%3E%3Cpath d='M43 16v23.5c0 4.2-3.2 7.5-7.4 7.5-3.4 0-6.1-2.3-6.1-5.4 0-3.2 2.7-5.5 6.3-5.5 1.1 0 2.2.2 3.2.6V24.6l-14 3.4v16.5c0 4.2-3.2 7.5-7.4 7.5-3.4 0-6.1-2.3-6.1-5.4 0-3.2 2.7-5.5 6.3-5.5 1.1 0 2.2.2 3.2.6V20.5c0-1.4.9-2.5 2.3-2.9l16.7-4c1.6-.4 3 .8 3 2.4z' fill='%23fff'/%3E%3C/svg%3E",
      desc: 'Audio Lossless & Spatial Audio, aktif langsung di Apple ID kamu.',
      variants: [
        { label: 'Family Invite - 1 Bulan', price: 23000 },
        { label: 'Individual - 1 Bulan', price: 38000 }
      ]
    },
    {
      id: 'chatgpt-go',
      name: 'CHATGPT GO',
      category: 'productivity',
      badge: 'AI Go',
      mark: 'Go',
      color: '#489983',
      domain: 'chatgpt.com',
      desc: 'Paket ringan buat tugas harian, ringkas materi, dan brainstorming cepat.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 6000 },
        { label: 'Sharing - 1 Bulan', price: 18000 }
      ]
    },
    {
      id: 'chatgpt-business',
      name: 'CHATGPT BUSINESS',
      category: 'productivity',
      badge: 'Business',
      mark: 'GB',
      color: '#4d6f8c',
      domain: 'openai.com',
      desc: 'Workspace privat via invite email sendiri dengan limit lebih lega.',
      variants: [
        { label: 'Invite Email - 1 Bulan', price: 52000 },
        { label: 'Invite Email - 3 Bulan', price: 140000 }
      ]
    },
    {
      id: 'gemini',
      name: 'GEMINI AI',
      category: 'productivity',
      badge: 'AI Invite',
      mark: 'Gm',
      color: '#677fc4',
      domain: 'gemini.google.com',
      desc: 'Gemini Advanced + Google One storage untuk produktivitas harian.',
      variants: [
        { label: 'Invite Email - 1 Bulan', price: 38000 },
        { label: 'Invite Email - 3 Bulan', price: 105000 }
      ]
    },
    {
      id: 'm365',
      name: 'MICROSOFT 365',
      category: 'productivity',
      badge: '1TB Cloud',
      mark: 'M3',
      color: '#c9684b',
      domain: 'microsoft.com',
      desc: 'Word, Excel, PowerPoint original + 1TB OneDrive di akun pribadi.',
      variants: [
        { label: 'Family Invite - 1 Bulan', price: 15000 },
        { label: 'Family Invite - 1 Tahun', price: 95000 }
      ]
    },
    {
      id: 'duolingo',
      name: 'DUOLINGO SUPER',
      category: 'edukasi',
      badge: 'Edukasi',
      mark: 'Du',
      color: '#6ca644',
      domain: 'duolingo.com',
      desc: 'Belajar bahasa asing dengan nyawa tak terbatas dan bebas iklan.',
      variants: [
        { label: 'Family Invite - 1 Bulan', price: 20000 },
        { label: 'Family Invite - 1 Tahun', price: 85000 }
      ]
    },
    {
      id: 'hbo-max',
      name: 'HBO MAX',
      category: 'streaming',
      badge: 'Hot',
      mark: 'HBO',
      color: '#7962a8',
      domain: 'max.com',
      desc: 'HBO Originals, Warner Bros, DC, dan film box office kualitas tinggi.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 5000 },
        { label: 'Sharing - 1 Bulan', price: 18000 },
        { label: 'Private - 1 Bulan', price: 55000 }
      ]
    },
    {
      id: 'dramabox',
      name: 'DRAMABOX',
      category: 'streaming',
      badge: 'Drama',
      mark: 'DB',
      color: '#c95d79',
      domain: 'dramaboxdb.com',
      desc: 'Short drama viral full episode tanpa kunci koin.',
      variants: [
        { label: 'Sharing - 1 Minggu', price: 15000 },
        { label: 'Sharing - 1 Bulan', price: 35000 }
      ]
    },
    {
      id: 'reelshort',
      name: 'REELSHORT',
      category: 'streaming',
      badge: 'Short Drama',
      mark: 'RS',
      color: '#cf6582',
      domain: 'reelshort.com',
      desc: 'Nonton episode lengkap drama pendek populer tanpa tunggu iklan.',
      variants: [
        { label: 'Sharing - 7 Hari', price: 20000 },
        { label: 'Sharing - 1 Bulan', price: 45000 }
      ]
    },
    {
      id: 'dramawave',
      name: 'DRAMAWAVE',
      category: 'streaming',
      badge: 'Hot',
      mark: 'DW',
      color: '#b85c8c',
      domain: '',
      desc: 'Akses VIP semua serial drama pendek eksklusif tanpa batas episode.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 65000 }
      ]
    },
    {
      id: 'viki',
      name: 'VIKI RAKUTEN',
      category: 'streaming',
      badge: 'Drakor',
      mark: 'Vk',
      color: '#4d8bc7',
      domain: 'viki.com',
      desc: 'Drama Korea, Jepang, China, dan Taiwan dengan subtitle komunitas rapi.',
      variants: [
        { label: 'Viki Pass Plus - 1 Bulan', price: 20000 }
      ]
    },
    {
      id: 'catchplay',
      name: 'CATCHPLAY+',
      category: 'streaming',
      badge: 'Movie',
      mark: 'CP',
      color: '#cc7845',
      domain: 'catchplay.com',
      desc: 'Katalog film bioskop terbaru dan koleksi cinema pilihan.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 15000 }
      ]
    },
    {
      id: 'gagaoolala',
      name: 'GAGAOOLALA',
      category: 'streaming',
      badge: 'Series',
      mark: 'GG',
      color: '#c75878',
      domain: 'gagaoolala.com',
      desc: 'Streaming film dan series Asia VIP tanpa iklan resolusi HD.',
      variants: [
        { label: 'Sharing - 1 Bulan', price: 20000 }
      ]
    }
  ];

  const DEFAULT_VOUCHERS = {
    MOMO5: { type: 'percent', value: 5, label: 'Diskon 5% aktif!' },
    DONGENG: { type: 'flat', value: 2000, label: 'Potongan Rp2.000 aktif!' }
  };

  const DEFAULT_TICKETS = {
    'GRN-MOMO01': {
      id: 'GRN-MOMO01',
      order: 'Netflix 1P1U 1 Bulan',
      email: 'contoh@mail.com',
      issue: 'Profil terkunci PIN',
      stage: 2,
      status: 'Sedang dicek admin @sunkielf',
      createdAt: 'Hari ini'
    }
  };

  // Persistent State
  let store = loadJSON('sunkielf_v3_store', { ...DEFAULT_STORE });
  let products = loadJSON('sunkielf_v3_products', DEFAULT_PRODUCTS.map((p) => ({ ...p, variants: p.variants.map((v) => ({ ...v })) })));
  let vouchers = loadJSON('sunkielf_v3_vouchers', { ...DEFAULT_VOUCHERS });
  let cart = loadJSON('sunkielf_v2_cart', []);
  let tickets = loadJSON('sunkielf_v2_tickets', { ...DEFAULT_TICKETS });
  let favorites = loadJSON('sunkielf_v5_favs', []);

  // UI State
  let currentCategory = 'all';
  let currentSort = 'popular';
  let searchQuery = '';
  let selectedPayment = 'QRIS (All Payment)';
  let appliedVoucher = null;
  let activeStep = 0;
  let adminUnlocked = false;
  let uploadedLogoDataUrl = '';
  let toastTimer = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota issues
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRupiah(n) {
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }

  function getXUrl() {
    return `https://x.com/${store.xUser.replace(/^@/, '')}`;
  }

  function getXHandle() {
    return '@' + store.xUser.replace(/^@/, '');
  }

  function buildWaUrl(message) {
    const cleanNum = String(store.waNumber || '').replace(/[^0-9]/g, '');
    const base = `https://wa.me/${cleanNum}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }

  function getLogoSrc(p) {
    if (p.logoUrl) return p.logoUrl;
    if (p.domain) {
      if (/^https?:\/\//i.test(p.domain) || /^data:image\//i.test(p.domain)) {
        return p.domain;
      }
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(p.domain)}&sz=128`;
    }
    return '';
  }

  function renderLogoInner(p) {
    const src = getLogoSrc(p);
    const mark = escapeHtml(p.mark || (p.name || 'A').slice(0, 2).toUpperCase());
    const bg = escapeHtml(p.color || '#df7fa4');
    if (!src) {
      return `<span class="app-logo-fallback" style="display:flex;background:${bg};">${mark}</span>`;
    }
    return `
      <img
        src="${escapeHtml(src)}"
        alt="Logo ${escapeHtml(p.name)}"
        class="app-logo-img"
        loading="lazy"
        onerror="this.parentElement.classList.add('is-fallback')"
      />
      <span class="app-logo-fallback" style="background:${bg};">${mark}</span>
    `;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(okMsg);
    }
  }

  // Sync Store Profile Settings to DOM
  function applyStoreSettings() {
    const xUrl = getXUrl();
    const xHandle = getXHandle();
    const defaultWaMsg = `Halo ${store.name} (${xHandle}), saya mau tanya / order aplikasi premium~`;

    document.title = `${store.name} (${xHandle}) — Katalog App Premium`;

    const brandNameEl = document.querySelector('.brand-name');
    if (brandNameEl && brandNameEl.firstChild) {
      brandNameEl.firstChild.textContent = `${store.name} `;
    }
    const brandHandleEl = document.querySelector('.topbar .brand-handle');
    if (brandHandleEl) brandHandleEl.textContent = `Buku Milik Momo • ${xHandle}`;

    const topXLabel = document.querySelector('#top-x-link .x-pill-label');
    if (topXLabel) topXLabel.textContent = xHandle;

    document.querySelectorAll('a[href*="x.com/"]').forEach((a) => {
      a.href = xUrl;
    });

    const heroX = document.getElementById('hero-x-link');
    if (heroX && heroX.lastChild) {
      heroX.lastChild.textContent = ` x.com/${store.xUser.replace(/^@/, '')}`;
    }

    const statusBadge = document.querySelector('.tag-sage');
    if (statusBadge) {
      statusBadge.innerHTML = `<span class="tag-dot" aria-hidden="true"></span> ${escapeHtml(store.status)}`;
    }

    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) heroDesc.textContent = store.bio;

    const heroWa = document.getElementById('hero-wa-link');
    const footerWa = document.getElementById('footer-wa-link');
    const navWa = document.getElementById('nav-wa-link');
    if (heroWa) heroWa.href = buildWaUrl(defaultWaMsg);
    if (footerWa) footerWa.href = buildWaUrl(defaultWaMsg);
    if (navWa) navWa.href = buildWaUrl(defaultWaMsg);
  }

  // Opening Curtain Reveal
  function runOpeningCurtain() {
    const curtain = document.getElementById('curtain-intro');
    if (!curtain) return;

    let dismissed = false;
    const triggerOpen = () => {
      if (dismissed) return;
      dismissed = true;
      curtain.classList.add('opening');
      setTimeout(() => curtain.classList.add('done'), 920);
      setTimeout(() => curtain.classList.add('hidden'), 1380);
    };

    curtain.addEventListener('click', triggerOpen);
    setTimeout(triggerOpen, 360);
  }

  function updateFavBadge() {
    const el = document.getElementById('fav-count-pill');
    if (el) el.textContent = favorites.length > 0 ? `(${favorites.length})` : '';
  }

  // Catalog Rendering with Cute Category-Tinted Cards, Real Logos & Wishlist Hearts
  function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    const empty = document.getElementById('catalog-empty');
    const countEl = document.getElementById('catalog-count');
    updateFavBadge();

    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat =
        currentCategory === 'all' ||
        (currentCategory === 'favorites' ? favorites.includes(p.id) : p.category === currentCategory);
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        (p.badge || '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (currentSort === 'cheapest') {
      list = [...list].sort(
        (a, b) => Math.min(...a.variants.map((v) => v.price)) - Math.min(...b.variants.map((v) => v.price))
      );
    } else if (currentSort === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    countEl.textContent = `${list.length} Aplikasi`;

    if (list.length === 0) {
      grid.innerHTML = '';
      grid.style.display = 'none';
      empty.style.display = 'flex';
      return;
    }

    grid.style.display = 'grid';
    empty.style.display = 'none';

    grid.innerHTML = list
      .map((p, idx) => {
        const minPrice = p.variants.length ? Math.min(...p.variants.map((v) => v.price)) : 0;
        const isFav = favorites.includes(p.id);
        const delay = Math.min(idx * 22, 260);
        return `
          <div
            class="app-card"
            role="button"
            tabindex="0"
            data-cat="${escapeHtml(p.category)}"
            data-open-plans="${escapeHtml(p.id)}"
            style="animation-delay: ${delay}ms;"
            aria-label="Lihat daftar paket ${escapeHtml(p.name)}"
          >
            <div class="app-card-banner">
              <div class="app-logo-tile ${getLogoSrc(p) ? '' : 'is-fallback'}">
                ${renderLogoInner(p)}
              </div>
              <svg class="card-sparkle" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.4 5.8L20.5 9l-4.6 4.1 1.3 6.2L12 16.2 6.8 19.3l1.3-6.2L3.5 9l6.1-1.2z"/>
              </svg>
              <div class="card-top-right">
                <button
                  type="button"
                  class="card-fav-btn ${isFav ? 'loved' : ''}"
                  data-toggle-fav="${escapeHtml(p.id)}"
                  aria-label="${isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}"
                  aria-pressed="${isFav ? 'true' : 'false'}"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.3" aria-hidden="true">
                    <path d="M12 21s-7-4.5-9-9.2C1.5 8 4 5 7.3 5c1.9 0 3.6 1 4.7 2.5C13.1 6 14.8 5 16.7 5 20 5 22.5 8 21 11.8 19 16.5 12 21 12 21z"/>
                  </svg>
                </button>
                <span class="app-badge">${escapeHtml(p.badge || 'Ready')}</span>
              </div>
            </div>

            <div class="app-card-body">
              <div class="app-name">${escapeHtml(p.name)}</div>
              <p class="app-desc">${escapeHtml(p.desc)}</p>

              <div class="app-card-foot">
                <div class="price-row">
                  <div>
                    <div class="price-label">Mulai dari</div>
                    <div class="price-amount">${formatRupiah(minPrice)}</div>
                  </div>
                  <span class="plan-count-pill">${p.variants.length} paket</span>
                </div>
                <span class="card-cta-pill">
                  Pilih Paket
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Package List Modal
  function openPlansModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;

    const logoBox = document.getElementById('modal-plans-logo');
    logoBox.className = `app-logo-tile ${getLogoSrc(p) ? '' : 'is-fallback'}`;
    logoBox.innerHTML = renderLogoInner(p);

    document.getElementById('modal-plans-title').textContent = p.name;
    document.getElementById('modal-plans-sub').textContent = `${p.variants.length} pilihan paket tersedia`;

    document.getElementById('modal-plans-list').innerHTML = p.variants
      .map(
        (v, idx) => `
          <div class="modal-plan-row">
            <div>
              <div class="cart-item-title">${escapeHtml(v.label)}</div>
              <div class="cart-item-price">${formatRupiah(v.price)}</div>
            </div>
            <button type="button" class="btn-modal-add" data-modal-add="${escapeHtml(p.id)}" data-modal-idx="${idx}">
              + Tambah
            </button>
          </div>
        `
      )
      .join('');

    document.getElementById('modal-plans').classList.add('open');
  }

  function closePlansModal() {
    document.getElementById('modal-plans').classList.remove('open');
  }

  // Slide-Over Cart Drawer (Shares live #cart-shared-panel with desktop sticky sidebar)
  function openDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const panel = document.getElementById('cart-shared-panel');
    const drawerMount = document.getElementById('drawer-bag-mount');
    if (panel && drawerMount && panel.parentElement !== drawerMount) {
      drawerMount.appendChild(panel);
    }
    document.getElementById('drawer-backdrop').classList.add('open');
    drawer.classList.add('open');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const panel = document.getElementById('cart-shared-panel');
    const sidebarMount = document.getElementById('sidebar-bag-mount');
    document.getElementById('drawer-backdrop').classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('inert', '');
    drawer.setAttribute('aria-hidden', 'true');
    if (panel && sidebarMount && panel.parentElement !== sidebarMount) {
      sidebarMount.appendChild(panel);
    }
  }

  function addToCart(productId, variantIdx) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;
    const v = p.variants[variantIdx] || p.variants[0];
    if (!v) return;
    const key = `${p.id}__${v.label}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        name: p.name,
        variant: v.label,
        price: v.price,
        qty: 1
      });
    }
    saveJSON('sunkielf_v2_cart', cart);
    renderCart();

    const trigger = document.getElementById('btn-open-drawer');
    trigger.classList.remove('bump');
    void trigger.offsetWidth;
    trigger.classList.add('bump');

    showToast(`${p.name} (${v.label}) masuk keranjang!`);
  }

  function updateQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveJSON('sunkielf_v2_cart', cart);
    renderCart();
  }

  function getTotals() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let discount = 0;
    if (appliedVoucher && subtotal > 0) {
      discount =
        appliedVoucher.type === 'percent'
          ? Math.round((subtotal * appliedVoucher.value) / 100)
          : Math.min(subtotal, appliedVoucher.value);
    }
    return { count, subtotal, discount, total: Math.max(0, subtotal - discount) };
  }

  function renderCart() {
    const { count, subtotal, discount, total } = getTotals();

    document.getElementById('top-cart-count').textContent = String(count);
    document.getElementById('top-cart-total').textContent = formatRupiah(total);
    document.getElementById('drawer-subtitle').textContent = `${count} item dipilih`;

    const sideSub = document.getElementById('sidebar-subtitle');
    const sideTot = document.getElementById('sidebar-total-badge');
    const fabCnt = document.getElementById('fab-cart-count');
    if (sideSub) sideSub.textContent = `${count} item dipilih`;
    if (sideTot) sideTot.textContent = formatRupiah(total);
    if (fabCnt) fabCnt.textContent = String(count);

    const emptyEl = document.getElementById('drawer-empty');
    const filledEl = document.getElementById('drawer-filled');
    const listEl = document.getElementById('drawer-cart-list');

    if (cart.length === 0) {
      emptyEl.style.display = 'flex';
      filledEl.style.display = 'none';
      document.getElementById('order-receipt').style.display = 'none';
      return;
    }

    emptyEl.style.display = 'none';
    filledEl.style.display = 'flex';

    listEl.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item-row">
            <div style="min-width: 0; flex: 1;">
              <div class="cart-item-title">${escapeHtml(item.name)}</div>
              <div class="cart-item-sub">${escapeHtml(item.variant)}</div>
              <div class="cart-item-price">${formatRupiah(item.price * item.qty)}</div>
            </div>
            <div class="stepper">
              <button type="button" class="step-qty-btn step-qty-minus" data-qty-key="${escapeHtml(item.key)}" data-delta="-1" aria-label="Kurangi">&minus;</button>
              <span class="step-qty-val">${item.qty}</span>
              <button type="button" class="step-qty-btn step-qty-plus" data-qty-key="${escapeHtml(item.key)}" data-delta="1" aria-label="Tambah">+</button>
            </div>
          </div>
        `
      )
      .join('');

    document.getElementById('sum-subtotal').textContent = formatRupiah(subtotal);
    const discRow = document.getElementById('sum-disc-row');
    if (discount > 0) {
      discRow.style.display = 'flex';
      document.getElementById('sum-disc').textContent = '-' + formatRupiah(discount);
    } else {
      discRow.style.display = 'none';
    }
    document.getElementById('sum-total').textContent = formatRupiah(total);
  }

  function renderTicketStatus(code) {
    const clean = code.trim().toUpperCase();
    const heading = document.getElementById('track-heading');
    const detail = document.getElementById('track-detail');
    const timeline = document.getElementById('track-timeline');

    const found = tickets[clean];
    if (!found) {
      heading.textContent = clean || 'Tiket tidak ditemukan';
      detail.textContent = 'Pastikan ID tiket benar, atau coba GRN-MOMO01 sebagai contoh.';
      timeline.innerHTML = `
        <div class="tl-node"><span class="tl-dot">1</span><span>Tiket Dibuat</span></div>
        <div class="tl-node"><span class="tl-dot">2</span><span>Dicek Admin</span></div>
        <div class="tl-node"><span class="tl-dot">3</span><span>Selesai</span></div>
      `;
      return;
    }

    heading.textContent = found.id;
    detail.textContent = `${found.order} — ${found.status} (${found.createdAt})`;
    const stage = found.stage || 1;
    const labels = ['Tiket Dibuat', 'Dicek Admin', 'Selesai'];
    timeline.innerHTML = labels
      .map((label, i) => {
        const num = i + 1;
        const cls = num < stage ? 'done' : num === stage ? 'current' : '';
        return `<div class="tl-node ${cls}"><span class="tl-dot">${num}</span><span>${label}</span></div>`;
      })
      .join('');
  }

  // =========================================================
  // ADMIN PANEL LOGIC
  // =========================================================
  function openAdminModal() {
    document.getElementById('modal-admin').classList.add('open');
    if (adminUnlocked) {
      renderAdminAll();
    } else {
      document.getElementById('admin-pin-err').textContent = '';
      document.getElementById('admin-pin-input').value = '';
      setTimeout(() => document.getElementById('admin-pin-input').focus(), 60);
    }
  }

  function closeAdminModal() {
    document.getElementById('modal-admin').classList.remove('open');
  }

  function addVariantEditorRow(label = '', price = '') {
    const list = document.getElementById('af-variants-list');
    const row = document.createElement('div');
    row.className = 'variant-editor-row';
    row.innerHTML = `
      <input type="text" class="input vf-label" placeholder="Contoh: Sharing - 1 Bulan" value="${escapeHtml(label)}" required />
      <input type="number" class="input vf-price" placeholder="Harga (Rp)" min="0" value="${escapeHtml(price)}" required />
      <button type="button" class="btn-mini btn-mini-danger" data-remove-vrow aria-label="Hapus paket">&times;</button>
    `;
    list.appendChild(row);
  }

  function updateLogoPreview() {
    const box = document.getElementById('af-logo-preview');
    if (!box) return;
    const name = document.getElementById('af-name').value.trim();
    const domainOrUrl = document.getElementById('af-domain').value.trim();
    const color = document.getElementById('af-color').value || '#df7fa4';
    const mark = name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'AP';
    const temp = {
      name: name || 'Preview',
      mark,
      color,
      domain: /^https?:\/\//i.test(domainOrUrl) ? '' : domainOrUrl,
      logoUrl: uploadedLogoDataUrl || (/^https?:\/\//i.test(domainOrUrl) ? domainOrUrl : '')
    };
    box.className = `app-logo-tile ${getLogoSrc(temp) ? '' : 'is-fallback'}`;
    box.innerHTML = renderLogoInner(temp);
  }

  function updateAdminStats() {
    const sApps = document.getElementById('astat-apps');
    const sVouch = document.getElementById('astat-vouchers');
    const sTick = document.getElementById('astat-tickets');
    const sStat = document.getElementById('astat-status');
    if (sApps) sApps.textContent = String(products.length);
    if (sVouch) sVouch.textContent = String(Object.keys(vouchers).length);
    if (sTick) sTick.textContent = String(Object.keys(tickets).length);
    if (sStat) sStat.textContent = store.status === 'Open Order' ? 'Open' : store.status === 'Slow Respon' ? 'Slow' : 'Closed';
  }

  function resetAppForm() {
    document.getElementById('af-id').value = '';
    document.getElementById('af-name').value = '';
    document.getElementById('af-category').value = 'streaming';
    document.getElementById('af-badge').value = 'Ready';
    document.getElementById('af-domain').value = '';
    document.getElementById('af-logo-file').value = '';
    document.getElementById('af-color').value = '#df7fa4';
    document.getElementById('af-desc').value = '';
    uploadedLogoDataUrl = '';

    document.getElementById('admin-app-form-title').textContent = 'Tambah Aplikasi Baru';
    document.getElementById('btn-cancel-edit').style.display = 'none';
    document.getElementById('btn-save-app').textContent = 'Simpan Aplikasi';

    const vList = document.getElementById('af-variants-list');
    vList.innerHTML = '';
    addVariantEditorRow('Sharing - 1 Bulan', '15000');
    updateLogoPreview();
  }

  function loadAppIntoForm(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;

    document.getElementById('af-id').value = p.id;
    document.getElementById('af-name').value = p.name;
    document.getElementById('af-category').value = p.category;
    document.getElementById('af-badge').value = p.badge || '';
    document.getElementById('af-domain').value = p.logoUrl && !p.logoUrl.startsWith('data:') ? p.logoUrl : p.domain || '';
    document.getElementById('af-logo-file').value = '';
    document.getElementById('af-color').value = p.color || '#df7fa4';
    document.getElementById('af-desc').value = p.desc || '';
    uploadedLogoDataUrl = p.logoUrl && p.logoUrl.startsWith('data:') ? p.logoUrl : '';

    document.getElementById('admin-app-form-title').textContent = `Edit: ${p.name}`;
    document.getElementById('btn-cancel-edit').style.display = 'inline-flex';
    document.getElementById('btn-save-app').textContent = 'Simpan Perubahan';

    const vList = document.getElementById('af-variants-list');
    vList.innerHTML = '';
    p.variants.forEach((v) => addVariantEditorRow(v.label, v.price));
    updateLogoPreview();
    document.getElementById('admin-app-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderAdminAppsList() {
    const q = (document.getElementById('admin-app-search')?.value || '').trim().toLowerCase();
    const list = products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    document.getElementById('admin-apps-count').textContent = String(products.length);
    updateAdminStats();

    document.getElementById('admin-apps-list').innerHTML = list
      .map((p) => {
        const minPrice = p.variants.length ? Math.min(...p.variants.map((v) => v.price)) : 0;
        return `
          <div class="admin-item-row">
            <div class="admin-item-left">
              <div class="app-logo-tile ${getLogoSrc(p) ? '' : 'is-fallback'}" style="width: 38px; height: 38px; border-radius: 12px;">
                ${renderLogoInner(p)}
              </div>
              <div style="min-width: 0;">
                <div class="cart-item-title">${escapeHtml(p.name)}</div>
                <div class="cart-item-sub">${escapeHtml(p.category)} &bull; ${p.variants.length} paket &bull; mulai ${formatRupiah(minPrice)}</div>
              </div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn-mini" data-admin-edit="${escapeHtml(p.id)}">Edit</button>
              <button type="button" class="btn-mini btn-mini-danger" data-admin-delete="${escapeHtml(p.id)}">Hapus</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderAdminStoreForm() {
    document.getElementById('st-name').value = store.name;
    document.getElementById('st-status').value = store.status;
    document.getElementById('st-x').value = store.xUser;
    document.getElementById('st-wa').value = store.waNumber;
    document.getElementById('st-bio').value = store.bio;
    document.getElementById('st-pin').value = '';
  }

  function renderAdminVouchers() {
    const entries = Object.entries(vouchers);
    const el = document.getElementById('admin-vouchers-list');
    updateAdminStats();
    if (entries.length === 0) {
      el.innerHTML = '<p class="panel-sub">Belum ada voucher aktif.</p>';
      return;
    }
    el.innerHTML = entries
      .map(
        ([code, v]) => `
          <div class="admin-item-row">
            <div>
              <div class="cart-item-title">${escapeHtml(code)}</div>
              <div class="cart-item-sub">${v.type === 'percent' ? `Diskon ${v.value}%` : `Potongan ${formatRupiah(v.value)}`}</div>
            </div>
            <button type="button" class="btn-mini btn-mini-danger" data-del-voucher="${escapeHtml(code)}">Hapus</button>
          </div>
        `
      )
      .join('');
  }

  function renderAdminTickets() {
    const entries = Object.values(tickets);
    const el = document.getElementById('admin-tickets-list');
    updateAdminStats();
    if (entries.length === 0) {
      el.innerHTML = '<p class="panel-sub">Belum ada tiket garansi.</p>';
      return;
    }
    el.innerHTML = entries
      .map(
        (t) => `
          <div class="admin-item-row" style="flex-wrap: wrap;">
            <div style="min-width: 180px; flex: 1;">
              <div class="cart-item-title">${escapeHtml(t.id)} &mdash; ${escapeHtml(t.order)}</div>
              <div class="cart-item-sub">${escapeHtml(t.email)} &bull; ${escapeHtml(t.issue)}</div>
            </div>
            <div class="admin-item-actions">
              <select class="select-field" style="width: auto; padding: 5px 10px; font-size: 0.76rem;" data-ticket-stage="${escapeHtml(t.id)}">
                <option value="1" ${t.stage === 1 ? 'selected' : ''}>1: Dibuat</option>
                <option value="2" ${t.stage === 2 ? 'selected' : ''}>2: Dicek Admin</option>
                <option value="3" ${t.stage === 3 ? 'selected' : ''}>3: Selesai</option>
              </select>
              <button type="button" class="btn-mini btn-mini-danger" data-del-ticket="${escapeHtml(t.id)}">Hapus</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderAdminAll() {
    updateAdminStats();
    renderAdminAppsList();
    renderAdminStoreForm();
    renderAdminVouchers();
    renderAdminTickets();
  }

  // Bind Events
  function bindEvents() {
    const stepTips = [
      {
        text: 'Tips: Klik langsung kartu aplikasi mana saja untuk melihat seluruh pilihan paket & harganya.',
        ctaText: 'Ke Katalog',
        action: () => document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' })
      },
      {
        text: 'Tips: Kamu bisa pakai voucher MOMO5 (diskon 5%) atau DONGENG (potongan Rp2.000) di keranjang.',
        ctaText: 'Buka Keranjang',
        action: () => openDrawer()
      },
      {
        text: `Tips: Kirim format order ke ${getXHandle()} atau langsung lewat tombol WhatsApp.`,
        ctaText: `Buka ${getXHandle()}`,
        action: () => window.open(getXUrl(), '_blank', 'noopener,noreferrer')
      },
      {
        text: 'Tips: Simpan bukti transfer & hindari ubah password agar garansi penuh tetap berlaku.',
        ctaText: 'Meja Garansi',
        action: () => document.getElementById('garansi').scrollIntoView({ behavior: 'smooth' })
      }
    ];

    // Drawer open/close
    document.getElementById('btn-open-drawer').addEventListener('click', openDrawer);
    document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
    const mobileFab = document.getElementById('btn-mobile-fab');
    if (mobileFab) mobileFab.addEventListener('click', openDrawer);
    document.querySelectorAll('.mobile-bottom-nav a.bnav-item').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.mobile-bottom-nav .bnav-item').forEach((el) => el.classList.remove('active'));
        link.classList.add('active');
      });
    });
    const drawerBrowse = document.getElementById('btn-drawer-browse');
    if (drawerBrowse) {
      drawerBrowse.addEventListener('click', () => {
        closeDrawer();
        document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Search
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      searchClear.classList.toggle('visible', searchQuery.length > 0);
      renderCatalog();
    });

    searchClear.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderCatalog();
      searchInput.focus();
    });

    // Sort
    document.getElementById('sort-group').addEventListener('click', (e) => {
      const btn = e.target.closest('.sort-btn');
      if (!btn) return;
      currentSort = btn.dataset.sort;
      document.querySelectorAll('.sort-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderCatalog();
    });

    // Category Tabs
    document.getElementById('category-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      currentCategory = btn.dataset.cat;
      document.querySelectorAll('.cat-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderCatalog();
    });

    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      currentCategory = 'all';
      searchQuery = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      document.querySelectorAll('.cat-tab').forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
      renderCatalog();
    });

    // Click wishlist heart OR click card -> Open its Package List Modal
    const catalogGrid = document.getElementById('catalog-grid');
    catalogGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-toggle-fav]');
      if (favBtn) {
        e.stopPropagation();
        const pid = favBtn.dataset.toggleFav;
        if (favorites.includes(pid)) {
          favorites = favorites.filter((id) => id !== pid);
          showToast('Dihapus dari favorit');
        } else {
          favorites.push(pid);
          showToast('Disimpan ke favorit!');
        }
        saveJSON('sunkielf_v5_favs', favorites);
        renderCatalog();
        return;
      }

      const card = e.target.closest('[data-open-plans]');
      if (!card) return;
      openPlansModal(card.dataset.openPlans);
    });

    catalogGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('[data-toggle-fav]')) return;
      const card = e.target.closest('[data-open-plans]');
      if (!card) return;
      e.preventDefault();
      openPlansModal(card.dataset.openPlans);
    });

    // Package List Modal interactions
    document.getElementById('btn-close-plans').addEventListener('click', closePlansModal);
    document.getElementById('btn-modal-dismiss').addEventListener('click', closePlansModal);
    document.getElementById('btn-modal-open-cart').addEventListener('click', () => {
      closePlansModal();
      openDrawer();
    });
    document.getElementById('modal-plans').addEventListener('click', (e) => {
      if (e.target.id === 'modal-plans') closePlansModal();
      const btn = e.target.closest('[data-modal-add]');
      if (btn) {
        addToCart(btn.dataset.modalAdd, Number(btn.dataset.modalIdx));
      }
    });

    // Cart Drawer interactions
    document.getElementById('drawer-cart-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty-key]');
      if (!btn) return;
      updateQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
    });

    document.getElementById('btn-clear-cart').addEventListener('click', () => {
      cart = [];
      appliedVoucher = null;
      saveJSON('sunkielf_v2_cart', cart);
      renderCart();
      showToast('Keranjang dikosongkan');
    });

    document.getElementById('pay-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.pay-chip');
      if (!chip) return;
      selectedPayment = chip.dataset.pay;
      document.querySelectorAll('.pay-chip').forEach((c) => c.classList.toggle('selected', c === chip));
    });

    document.getElementById('btn-apply-voucher').addEventListener('click', () => {
      const code = document.getElementById('cust-voucher').value.trim().toUpperCase();
      const fb = document.getElementById('voucher-feedback');
      if (!code) {
        appliedVoucher = null;
        fb.textContent = '';
        fb.className = 'voucher-feedback';
        renderCart();
        return;
      }
      if (vouchers[code]) {
        appliedVoucher = { code, ...vouchers[code] };
        fb.textContent = vouchers[code].label || 'Voucher aktif!';
        fb.className = 'voucher-feedback ok';
        renderCart();
      } else {
        appliedVoucher = null;
        fb.textContent = 'Kode tidak ditemukan. Coba MOMO5 atau DONGENG.';
        fb.className = 'voucher-feedback err';
        renderCart();
      }
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (cart.length === 0) return;
      const name = document.getElementById('cust-name').value.trim();
      const note = document.getElementById('cust-note').value.trim();
      const { subtotal, discount, total } = getTotals();

      const lines = [
        `ORDER ${store.name.toUpperCase()} (${getXHandle()})`,
        `---------------------------`,
        `Pemesan : ${name}`,
        `Bayar   : ${selectedPayment}`,
        note ? `Catatan : ${note}` : null,
        `---------------------------`,
        ...cart.map((i, idx) => `${idx + 1}. ${i.name} (${i.variant}) x${i.qty} = ${formatRupiah(i.price * i.qty)}`),
        `---------------------------`,
        discount > 0 ? `Subtotal: ${formatRupiah(subtotal)}` : null,
        discount > 0 ? `Voucher : -${formatRupiah(discount)} (${appliedVoucher.code})` : null,
        `Total   : ${formatRupiah(total)}`,
        `DM X    : ${getXUrl()}`
      ].filter(Boolean);

      const receiptText = lines.join('\n');
      document.getElementById('order-receipt-pre').textContent = receiptText;
      const waOrderBtn = document.getElementById('btn-send-order-wa');
      if (waOrderBtn) waOrderBtn.href = buildWaUrl(receiptText);
      const box = document.getElementById('order-receipt');
      box.style.display = 'flex';
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('Struk format order siap dikirim!');
    });

    document.getElementById('btn-copy-order').addEventListener('click', () => {
      copyText(document.getElementById('order-receipt-pre').textContent, 'Format order tersalin!');
    });

    // Stepper
    document.getElementById('order-steps').addEventListener('click', (e) => {
      const card = e.target.closest('.step-card');
      if (!card) return;
      activeStep = Number(card.dataset.step);
      document.querySelectorAll('.step-card').forEach((c) => c.classList.toggle('active', c === card));
      const counter = document.getElementById('guide-step-counter');
      if (counter) counter.textContent = `Langkah ${activeStep + 1} / 4`;
      document.querySelectorAll('.g-dot').forEach((d) => {
        d.classList.toggle('active', Number(d.dataset.gdot) === activeStep);
      });
      const tip = stepTips[activeStep];
      document.getElementById('step-tip-text').textContent = tip.text;
      document.getElementById('step-tip-cta').textContent = tip.ctaText;
      const tipWa = document.getElementById('step-tip-wa');
      if (tipWa) {
        tipWa.style.display = activeStep === 2 ? 'inline-flex' : 'none';
        tipWa.href = buildWaUrl(`Halo ${store.name} (${getXHandle()}), saya mau order aplikasi premium~`);
      }
    });

    document.getElementById('step-tip-cta').addEventListener('click', (e) => {
      e.preventDefault();
      stepTips[activeStep].action();
    });

    // Warranty Form
    document.getElementById('warranty-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const order = document.getElementById('w-order').value.trim();
      const email = document.getElementById('w-email').value.trim();
      const issue = document.getElementById('w-issue').value.trim();

      const id = 'GRN-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      tickets[id] = {
        id,
        order,
        email,
        issue,
        stage: 1,
        status: `Tiket dibuat — menunggu kirim ke ${getXHandle()}`,
        createdAt: new Date().toLocaleDateString('id-ID')
      };
      saveJSON('sunkielf_v2_tickets', tickets);

      const text = [
        `KLAIM GARANSI (${id})`,
        `---------------------------`,
        `Orderan : ${order}`,
        `Email   : ${email}`,
        `Kendala : ${issue}`,
        `Tujuan  : ${getXUrl()}`
      ].join('\n');

      document.getElementById('warranty-receipt-title').textContent = `Tiket ${id} Siap Dikirim`;
      document.getElementById('warranty-receipt-pre').textContent = text;
      const waWarrantyBtn = document.getElementById('btn-send-warranty-wa');
      if (waWarrantyBtn) waWarrantyBtn.href = buildWaUrl(text);
      document.getElementById('warranty-receipt').style.display = 'flex';
      document.getElementById('track-input').value = id;
      renderTicketStatus(id);
      if (adminUnlocked) renderAdminTickets();
      showToast(`Tiket ${id} berhasil dibuat!`);
    });

    document.getElementById('btn-copy-warranty').addEventListener('click', () => {
      copyText(document.getElementById('warranty-receipt-pre').textContent, 'Tiket garansi tersalin!');
    });

    document.getElementById('track-form').addEventListener('submit', (e) => {
      e.preventDefault();
      renderTicketStatus(document.getElementById('track-input').value);
    });

    document.querySelectorAll('[data-demo-ticket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.demoTicket;
        document.getElementById('track-input').value = code;
        renderTicketStatus(code);
      });
    });

    // =========================================================
    // ADMIN EVENTS
    // =========================================================
    document.getElementById('btn-open-admin').addEventListener('click', openAdminModal);
    document.getElementById('btn-close-admin').addEventListener('click', closeAdminModal);
    document.getElementById('modal-admin').addEventListener('click', (e) => {
      if (e.target.id === 'modal-admin') closeAdminModal();
    });

    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = document.getElementById('admin-pin-input').value.trim();
      if (entered === store.pin) {
        adminUnlocked = true;
        document.getElementById('admin-lock').style.display = 'none';
        document.getElementById('admin-workspace').style.display = 'flex';
        const lockBtn = document.getElementById('btn-admin-lock-now');
        if (lockBtn) lockBtn.style.display = 'inline-flex';
        resetAppForm();
        renderAdminAll();
        showToast('Panel Admin terbuka!');
      } else {
        document.getElementById('admin-pin-err').textContent = 'PIN salah. Default PIN adalah 1234.';
      }
    });

    const lockNowBtn = document.getElementById('btn-admin-lock-now');
    if (lockNowBtn) {
      lockNowBtn.addEventListener('click', () => {
        adminUnlocked = false;
        document.getElementById('admin-workspace').style.display = 'none';
        document.getElementById('admin-lock').style.display = 'flex';
        lockNowBtn.style.display = 'none';
        document.getElementById('admin-pin-input').value = '';
        document.getElementById('admin-pin-err').textContent = '';
        showToast('Panel Admin dikunci.');
      });
    }

    // Live logo preview listeners
    ['af-name', 'af-domain', 'af-color'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateLogoPreview);
    });

    // Admin Tabs
    document.getElementById('admin-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-admin-tab]');
      if (!btn) return;
      const target = btn.dataset.adminTab;
      document.querySelectorAll('.admin-tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.admin-pane').forEach((p) => {
        p.classList.toggle('active', p.id === `admin-pane-${target}`);
      });
    });

    // Variant Editor rows
    document.getElementById('btn-add-variant-row').addEventListener('click', () => {
      addVariantEditorRow();
    });

    document.getElementById('af-variants-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-vrow]');
      if (!btn) return;
      const list = document.getElementById('af-variants-list');
      if (list.children.length <= 1) {
        showToast('Minimal harus ada 1 paket.');
        return;
      }
      btn.closest('.variant-editor-row').remove();
    });

    // Logo file upload -> Data URL
    document.getElementById('af-logo-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        uploadedLogoDataUrl = String(reader.result || '');
        updateLogoPreview();
        showToast('Gambar logo siap disimpan!');
      };
      reader.readAsDataURL(file);
    });

    // Save App (Add / Edit)
    document.getElementById('admin-app-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const existingId = document.getElementById('af-id').value.trim();
      const name = document.getElementById('af-name').value.trim();
      const category = document.getElementById('af-category').value;
      const badge = document.getElementById('af-badge').value.trim() || 'Ready';
      const domainOrUrl = document.getElementById('af-domain').value.trim();
      const color = document.getElementById('af-color').value || '#df7fa4';
      const desc = document.getElementById('af-desc').value.trim();

      const variants = [...document.querySelectorAll('#af-variants-list .variant-editor-row')]
        .map((row) => ({
          label: row.querySelector('.vf-label').value.trim(),
          price: Number(row.querySelector('.vf-price').value) || 0
        }))
        .filter((v) => v.label);

      if (variants.length === 0) {
        showToast('Tambahkan minimal 1 paket!');
        return;
      }

      const mark = name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'AP';
      const payload = {
        id: existingId || name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36).slice(-3),
        name,
        category,
        badge,
        mark,
        color,
        domain: /^https?:\/\//i.test(domainOrUrl) ? '' : domainOrUrl,
        logoUrl: uploadedLogoDataUrl || (/^https?:\/\//i.test(domainOrUrl) ? domainOrUrl : ''),
        desc,
        variants
      };

      if (existingId) {
        const idx = products.findIndex((p) => p.id === existingId);
        if (idx !== -1) products[idx] = payload;
        showToast(`${name} berhasil diperbarui!`);
      } else {
        products.unshift(payload);
        showToast(`${name} berhasil ditambahkan!`);
      }

      saveJSON('sunkielf_v3_products', products);
      renderCatalog();
      renderAdminAppsList();
      resetAppForm();
    });

    document.getElementById('btn-cancel-edit').addEventListener('click', resetAppForm);
    document.getElementById('admin-app-search').addEventListener('input', renderAdminAppsList);

    document.getElementById('admin-apps-list').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-admin-edit]');
      if (editBtn) {
        loadAppIntoForm(editBtn.dataset.adminEdit);
        return;
      }
      const delBtn = e.target.closest('[data-admin-delete]');
      if (delBtn) {
        const id = delBtn.dataset.adminDelete;
        products = products.filter((p) => p.id !== id);
        saveJSON('sunkielf_v3_products', products);
        renderCatalog();
        renderAdminAppsList();
        showToast('Aplikasi dihapus.');
      }
    });

    // Save Store Settings
    document.getElementById('admin-store-form').addEventListener('submit', (e) => {
      e.preventDefault();
      store.name = document.getElementById('st-name').value.trim() || DEFAULT_STORE.name;
      store.status = document.getElementById('st-status').value;
      store.xUser = document.getElementById('st-x').value.trim().replace(/^@/, '') || 'sunkielf';
      store.waNumber = document.getElementById('st-wa').value.trim().replace(/[^0-9]/g, '') || DEFAULT_STORE.waNumber;
      store.bio = document.getElementById('st-bio').value.trim() || DEFAULT_STORE.bio;
      const newPin = document.getElementById('st-pin').value.trim();
      if (newPin) store.pin = newPin;

      saveJSON('sunkielf_v3_store', store);
      applyStoreSettings();
      updateAdminStats();
      document.getElementById('st-pin').value = '';
      showToast('Pengaturan toko disimpan!');
    });

    // Save / Delete Vouchers
    document.getElementById('admin-voucher-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('vf-code').value.trim().toUpperCase();
      const type = document.getElementById('vf-type').value;
      const value = Number(document.getElementById('vf-value').value);
      if (!code || !value) return;

      vouchers[code] = {
        type,
        value,
        label: type === 'percent' ? `Diskon ${value}% aktif!` : `Potongan ${formatRupiah(value)} aktif!`
      };
      saveJSON('sunkielf_v3_vouchers', vouchers);
      document.getElementById('vf-code').value = '';
      document.getElementById('vf-value').value = '';
      renderAdminVouchers();
      showToast(`Voucher ${code} ditambahkan!`);
    });

    document.getElementById('admin-vouchers-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-voucher]');
      if (!btn) return;
      delete vouchers[btn.dataset.delVoucher];
      saveJSON('sunkielf_v3_vouchers', vouchers);
      renderAdminVouchers();
      showToast('Voucher dihapus.');
    });

    // Update / Delete Warranty Tickets
    document.getElementById('admin-tickets-list').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-ticket-stage]');
      if (!sel) return;
      const id = sel.dataset.ticketStage;
      const stage = Number(sel.value);
      if (tickets[id]) {
        tickets[id].stage = stage;
        tickets[id].status =
          stage === 1
            ? `Tiket dibuat — menunggu kirim ke ${getXHandle()}`
            : stage === 2
              ? `Sedang dicek admin ${getXHandle()}`
              : 'Garansi selesai diproses';
        saveJSON('sunkielf_v2_tickets', tickets);
        renderTicketStatus(id);
        showToast(`Status ${id} diperbarui!`);
      }
    });

    document.getElementById('admin-tickets-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-ticket]');
      if (!btn) return;
      delete tickets[btn.dataset.delTicket];
      saveJSON('sunkielf_v2_tickets', tickets);
      renderAdminTickets();
      showToast('Tiket dihapus.');
    });

    // Backup Export / Import / Reset
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ store, products, vouchers, tickets }, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'momo-shop-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON berhasil diunduh!');
    });

    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          if (data.store) {
            store = { ...DEFAULT_STORE, ...data.store };
            saveJSON('sunkielf_v3_store', store);
          }
          if (Array.isArray(data.products)) {
            products = data.products;
            saveJSON('sunkielf_v3_products', products);
          }
          if (data.vouchers) {
            vouchers = data.vouchers;
            saveJSON('sunkielf_v3_vouchers', vouchers);
          }
          if (data.tickets) {
            tickets = data.tickets;
            saveJSON('sunkielf_v2_tickets', tickets);
          }
          applyStoreSettings();
          renderCatalog();
          renderAdminAll();
          showToast('Data berhasil di-import!');
        } catch {
          showToast('File JSON tidak valid.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (!confirm('Reset semua data aplikasi, toko, voucher, dan tiket ke pengaturan bawaan?')) return;
      store = { ...DEFAULT_STORE };
      products = DEFAULT_PRODUCTS.map((p) => ({ ...p, variants: p.variants.map((v) => ({ ...v })) }));
      vouchers = { ...DEFAULT_VOUCHERS };
      tickets = { ...DEFAULT_TICKETS };
      saveJSON('sunkielf_v3_store', store);
      saveJSON('sunkielf_v3_products', products);
      saveJSON('sunkielf_v3_vouchers', vouchers);
      saveJSON('sunkielf_v2_tickets', tickets);
      applyStoreSettings();
      renderCatalog();
      renderAdminAll();
      resetAppForm();
      showToast('Semua data dikembalikan ke default.');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closePlansModal();
        closeAdminModal();
      }
    });

    // Support opening #admin directly
    if (window.location.hash === '#admin') {
      setTimeout(openAdminModal, 1450);
    }
  }

  // Silent migration for stale cached logos in localStorage
  (function migrateCachedLogos() {
    let changed = false;
    const defMap = Object.fromEntries(DEFAULT_PRODUCTS.map((p) => [p.id, p]));
    products.forEach((p) => {
      if (p.id === 'bstation' && p.domain === 'bilibili.tv') {
        p.domain = 'bilibili.com';
        changed = true;
      }
      if (p.id === 'apple-music' && p.domain === 'music.apple.com' && defMap['apple-music']) {
        p.domain = '';
        p.logoUrl = defMap['apple-music'].logoUrl;
        changed = true;
      }
      if (p.id === 'dramawave' && p.domain === 'dramawave.com') {
        p.domain = '';
        changed = true;
      }
    });
    if (changed) saveJSON('sunkielf_v3_products', products);
  })();

  // Init
  applyStoreSettings();
  runOpeningCurtain();
  renderCatalog();
  renderCart();
  bindEvents();
})();