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
      "id": "netflix",
      "name": "NETFLIX",
      "category": "streaming",
      "badge": "Best Seller",
      "mark": "N",
      "color": "#cf4250",
      "domain": "netflix.com",
      "desc": "Streaming 4K UHD tanpa batas, tersedia 1P1U, 1P2U, Semi Private, hingga Private.",
      "variants": [
        {
          "label": "1P1U - 1 Hari",
          "price": 6000
        },
        {
          "label": "1P1U - 3 Hari",
          "price": 11000
        },
        {
          "label": "1P1U - 7 Hari",
          "price": 16000
        },
        {
          "label": "1P1U - 14 Hari",
          "price": 30000
        },
        {
          "label": "1P1U - 1 Bulan",
          "price": 32000
        },
        {
          "label": "1P1U - 2 Bulan",
          "price": 85000
        },
        {
          "label": "1P1U - 3 Bulan",
          "price": 125000
        },
        {
          "label": "1P2U - 1 Hari",
          "price": 5000
        },
        {
          "label": "1P2U - 3 Hari",
          "price": 8000
        },
        {
          "label": "1P2U - 7 Hari",
          "price": 15000
        },
        {
          "label": "1P2U - 14 Hari",
          "price": 25000
        },
        {
          "label": "1P2U - 1 Bulan",
          "price": 22000
        },
        {
          "label": "1P2U - 2 Bulan",
          "price": 55000
        },
        {
          "label": "1P2U - 3 Bulan",
          "price": 85000
        },
        {
          "label": "Semi Private - 1 Bulan",
          "price": 42000
        },
        {
          "label": "Private - 1 Bulan (RVisa)",
          "price": 180000
        },
        {
          "label": "Private - 1 Bulan (Legal)",
          "price": 200000
        },
        {
          "label": "Anti Limit - 1 Bulan",
          "price": 60000
        },
        {
          "label": "Single Screen - 1 Bulan",
          "price": 65000
        }
      ]
    },
    {
      "id": "spotify",
      "name": "SPOTIFY PREMIUM",
      "category": "musik",
      "badge": "Populer",
      "mark": "Sp",
      "color": "#4f9c60",
      "domain": "spotify.com",
      "desc": "Musik bebas iklan, skip tanpa batas, dan download playlist offline.",
      "variants": [
        {
          "label": "Harian - 1 Hari",
          "price": 6000
        },
        {
          "label": "Harian - 3 Hari",
          "price": 10000
        },
        {
          "label": "Harian - 7 Hari",
          "price": 6000
        },
        {
          "label": "Family Plan - 1 Bulan",
          "price": 18000
        },
        {
          "label": "Family Plan - 2 Bulan",
          "price": 50000
        },
        {
          "label": "Family Plan - 3 Bulan",
          "price": 70000
        },
        {
          "label": "Indplan Replace - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Indplan Replace - 2 Bulan",
          "price": 55000
        },
        {
          "label": "Indplan Replace - 3 Bulan",
          "price": 75000
        },
        {
          "label": "Indplan No Replace - 1 Bulan",
          "price": 45000
        },
        {
          "label": "Indplan No Replace - 2 Bulan",
          "price": 58000
        },
        {
          "label": "Indplan No Replace - 3 Bulan",
          "price": 160000
        },
        {
          "label": "Student - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Student - 2 Bulan",
          "price": 70000
        },
        {
          "label": "Student Legal PPJ - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Indplan Legal PPJ - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "canva",
      "name": "CANVA PRO",
      "category": "editing",
      "badge": "Hemat",
      "mark": "Cv",
      "color": "#469ca8",
      "domain": "canva.com",
      "desc": "Invite langsung ke email sendiri, unlock semua elemen pro & Magic Resize.",
      "variants": [
        {
          "label": "Member - 1 Hari",
          "price": 3000
        },
        {
          "label": "Member - 3 Hari",
          "price": 5000
        },
        {
          "label": "Member - 7 Hari",
          "price": 7000
        },
        {
          "label": "Member - 1 Bulan",
          "price": 2000
        },
        {
          "label": "Member - 2 Bulan",
          "price": 14000
        },
        {
          "label": "Member - 3 Bulan",
          "price": 17000
        },
        {
          "label": "Member - 4 Bulan",
          "price": 20000
        },
        {
          "label": "Member - 5 Bulan",
          "price": 24000
        },
        {
          "label": "Member - 6 Bulan",
          "price": 8000
        },
        {
          "label": "Member - 1 Tahun",
          "price": 14000
        },
        {
          "label": "Member - 1 Tahun (Garansi 6 Bulan)",
          "price": 32000
        },
        {
          "label": "Member - 1 Tahun (Full Garansi)",
          "price": 37000
        },
        {
          "label": "Education - Lifetime (Garansi 6B)",
          "price": 34000
        },
        {
          "label": "Education - Lifetime (Garansi 12B)",
          "price": 40000
        }
      ]
    },
    {
      "id": "youtube",
      "name": "YOUTUBE PREMIUM",
      "category": "streaming",
      "badge": "No Ads",
      "mark": "YT",
      "color": "#d44545",
      "domain": "youtube.com",
      "desc": "Nonton bebas iklan + YouTube Music + putar di latar belakang via invite email.",
      "variants": [
        {
          "label": "Family Plan - 1 Bulan",
          "price": 12000
        },
        {
          "label": "Family Plan - 2 Bulan",
          "price": 20000
        },
        {
          "label": "Individual - 1 Bulan",
          "price": 24000
        },
        {
          "label": "Individual - 3 Bulan (Renew)",
          "price": 45000
        },
        {
          "label": "Individual - 3 Bulan (No Renew)",
          "price": 60000
        },
        {
          "label": "Mixplan - 3 Bulan",
          "price": 45000
        },
        {
          "label": "Mixplan - 4 Bulan",
          "price": 55000
        }
      ]
    },
    {
      "id": "capcut",
      "name": "CAPCUT PRO",
      "category": "editing",
      "badge": "Pro Edit",
      "mark": "CC",
      "color": "#55495a",
      "domain": "capcut.com",
      "desc": "Efek pro, auto-caption, template premium, dan ekspor tanpa watermark.",
      "variants": [
        {
          "label": "Sharing 3U - 1 Hari",
          "price": 8000
        },
        {
          "label": "Sharing 3U - 3 Hari",
          "price": 12000
        },
        {
          "label": "Sharing 3U - 7 Hari",
          "price": 17000
        },
        {
          "label": "Sharing 3U - 1 Bulan",
          "price": 18000
        },
        {
          "label": "Private - 1 Hari",
          "price": 10000
        },
        {
          "label": "Private - 3 Hari",
          "price": 18000
        },
        {
          "label": "Private - 7 Hari",
          "price": 25000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 42000
        },
        {
          "label": "Sharing 2U - 1 Hari",
          "price": 9000
        },
        {
          "label": "Sharing 2U - 3 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 2U - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing 2U - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "chatgpt-plus",
      "name": "CHATGPT PLUS",
      "category": "productivity",
      "badge": "Plus AI",
      "mark": "G+",
      "color": "#3f8a77",
      "domain": "chatgpt.com",
      "desc": "Akses penuh model terbaru, analisis file, dan pembuatan gambar.",
      "variants": [
        {
          "label": "Sharing 8U - 1 Hari",
          "price": 10000
        },
        {
          "label": "Sharing 8U - 3 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 8U - 7 Hari",
          "price": 10000
        },
        {
          "label": "Sharing 8U - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing 8U - 3 Bulan",
          "price": 85000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 145000
        },
        {
          "label": "Sharing 5U - 1 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 5U - 3 Hari",
          "price": 20000
        },
        {
          "label": "Sharing 5U - 7 Hari",
          "price": 30000
        },
        {
          "label": "Sharing 5U - 1 Bulan",
          "price": 55000
        },
        {
          "label": "Sharing 3U - 1 Hari",
          "price": 18000
        },
        {
          "label": "Sharing 3U - 3 Hari",
          "price": 25000
        },
        {
          "label": "Sharing 3U - 7 Hari",
          "price": 35000
        },
        {
          "label": "Sharing 3U - 1 Bulan",
          "price": 65000
        }
      ]
    },
    {
      "id": "claude",
      "name": "CLAUDE AI",
      "category": "productivity",
      "badge": "AI Pro",
      "mark": "Cl",
      "color": "#c07452",
      "domain": "claude.ai",
      "desc": "Akses Claude Pro untuk coding, riset panjang, dan penulisan rapi.",
      "variants": [
        {
          "label": "Sharing 5U - 7 Hari",
          "price": 30000
        },
        {
          "label": "Sharing 5U - 1 Bulan",
          "price": 75000
        },
        {
          "label": "Sharing 3U - 7 Hari",
          "price": 65000
        },
        {
          "label": "Sharing 3U - 1 Bulan",
          "price": 170000
        },
        {
          "label": "Private - 7 Hari",
          "price": 140000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 400000
        }
      ]
    },
    {
      "id": "disney",
      "name": "DISNEY+ HOTSTAR",
      "category": "streaming",
      "badge": "Premium",
      "mark": "D+",
      "color": "#4c65a6",
      "domain": "disneyplus.com",
      "desc": "Disney, Pixar, Marvel, Star Wars, dan drakor eksklusif kualitas 4K.",
      "variants": [
        {
          "label": "Premium 6U - 1 Hari",
          "price": 5000
        },
        {
          "label": "Premium 6U - 3 Hari",
          "price": 12000
        },
        {
          "label": "Premium 6U - 5 Hari",
          "price": 15000
        },
        {
          "label": "Premium 6U - 7 Hari",
          "price": 5000
        },
        {
          "label": "Premium 6U - 1 Bulan",
          "price": 22000
        },
        {
          "label": "Private - 1 Bulan (Basic)",
          "price": 85000
        },
        {
          "label": "Private - 1 Bulan (Premium)",
          "price": 160000
        },
        {
          "label": "Premium 3U - 1 Hari",
          "price": 10000
        },
        {
          "label": "Premium 3U - 3 Hari",
          "price": 15000
        },
        {
          "label": "Premium 3U - 5 Hari",
          "price": 20000
        },
        {
          "label": "Premium 3U - 7 Hari",
          "price": 25000
        },
        {
          "label": "Premium 3U - 1 Bulan",
          "price": 60000
        },
        {
          "label": "Premium 5U - 1 Bulan",
          "price": 40000
        },
        {
          "label": "Premium 4U - 1 Bulan",
          "price": 46000
        },
        {
          "label": "Basic 3U - 1 Hari",
          "price": 4000
        },
        {
          "label": "Basic 3U - 3 Hari",
          "price": 9000
        },
        {
          "label": "Basic 3U - 5 Hari",
          "price": 13000
        },
        {
          "label": "Basic 3U - 7 Hari",
          "price": 16000
        },
        {
          "label": "Basic 3U - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Basic 2U - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "viu",
      "name": "VIU PREMIUM",
      "category": "streaming",
      "badge": "Anti Limit",
      "mark": "Viu",
      "color": "#d99e32",
      "domain": "viu.com",
      "desc": "Drakor & variety show terbaru full HD, download offline anti limit.",
      "variants": [
        {
          "label": "Private Anlim - 1 Hari",
          "price": 3000
        },
        {
          "label": "Private Anlim - 3 Hari",
          "price": 6000
        },
        {
          "label": "Private Anlim - 7 Hari",
          "price": 10000
        },
        {
          "label": "Private Anlim - 1 Bulan",
          "price": 3000
        },
        {
          "label": "Private Anlim - 2 Bulan",
          "price": 20000
        },
        {
          "label": "Private Anlim - 3 Bulan",
          "price": 7000
        },
        {
          "label": "Private Anlim - 6 Bulan",
          "price": 40000
        },
        {
          "label": "Private Anlim - 1 Tahun",
          "price": 50000
        },
        {
          "label": "Private Biasa - 1 Hari",
          "price": 2000
        },
        {
          "label": "Private Biasa - 3 Hari",
          "price": 4000
        },
        {
          "label": "Private Biasa - 7 Hari",
          "price": 8000
        },
        {
          "label": "Private Biasa - 1 Bulan",
          "price": 10000
        },
        {
          "label": "Private Biasa - 2 Bulan",
          "price": 15000
        },
        {
          "label": "Private Biasa - 3 Bulan",
          "price": 20000
        },
        {
          "label": "Private Biasa - 6 Bulan",
          "price": 30000
        },
        {
          "label": "Private Biasa - 1 Tahun",
          "price": 18000
        }
      ]
    },
    {
      "id": "amazon-prime",
      "name": "AMAZON PRIME",
      "category": "streaming",
      "badge": "Ready",
      "mark": "P",
      "color": "#4b8bb5",
      "domain": "primevideo.com",
      "desc": "Akses Prime Video original series, film bioskop, dan anime sub Indo.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 4000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 8000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 4000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 11000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 24000
        },
        {
          "label": "Sharing 3U - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing 2U - 1 Bulan",
          "price": 25000
        }
      ]
    },
    {
      "id": "vidio",
      "name": "VIDIO PLATINUM",
      "category": "streaming",
      "badge": "All Device",
      "mark": "V",
      "color": "#d44c63",
      "domain": "vidio.com",
      "desc": "Streaming bola, drakor, dan tayangan TV lokal bebas iklan di semua device.",
      "variants": [
        {
          "label": "Sharing Mobile - 1 Hari",
          "price": 7000
        },
        {
          "label": "Sharing Mobile - 3 Hari",
          "price": 12000
        },
        {
          "label": "Sharing Mobile - 7 Hari",
          "price": 18000
        },
        {
          "label": "Sharing Mobile - 1 Bulan",
          "price": 7000
        },
        {
          "label": "Sharing All Device - 1 Hari",
          "price": 10000
        },
        {
          "label": "Sharing All Device - 3 Hari",
          "price": 15000
        },
        {
          "label": "Sharing All Device - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing All Device - 1 Bulan",
          "price": 14000
        },
        {
          "label": "Private All Device - 1 Hari",
          "price": 12000
        },
        {
          "label": "Private All Device - 3 Hari",
          "price": 18000
        },
        {
          "label": "Private All Device - 7 Hari",
          "price": 25000
        },
        {
          "label": "Private All Device - 1 Bulan",
          "price": 32000
        },
        {
          "label": "Private Mobile - 1 Hari",
          "price": 10000
        },
        {
          "label": "Private Mobile - 3 Hari",
          "price": 15000
        },
        {
          "label": "Private Mobile - 7 Hari",
          "price": 20000
        },
        {
          "label": "Private Mobile - 1 Bulan",
          "price": 40000
        },
        {
          "label": "Sharing TV Only - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing TV Only - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing TV Only - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing TV Only - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Private TV Only - 1 Hari",
          "price": 8000
        },
        {
          "label": "Private TV Only - 3 Hari",
          "price": 12000
        },
        {
          "label": "Private TV Only - 7 Hari",
          "price": 20000
        },
        {
          "label": "Private TV Only - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Platinum Extra - 1 Bulan (Mobile)",
          "price": 50000
        },
        {
          "label": "Platinum Extra - 1 Bulan (All Device)",
          "price": 70000
        },
        {
          "label": "Ultimate Sharing - 1 Bulan (Mobile)",
          "price": 55000
        },
        {
          "label": "Ultimate Sharing - 1 Bulan (All Device)",
          "price": 87000
        },
        {
          "label": "Ultimate Private - 1 Bulan (Mobile)",
          "price": 95000
        },
        {
          "label": "Ultimate Private - 1 Bulan (All Device)",
          "price": 165000
        }
      ]
    },
    {
      "id": "wetv",
      "name": "WETV VIP",
      "category": "streaming",
      "badge": "Hot",
      "mark": "We",
      "color": "#d97e43",
      "domain": "wetv.vip",
      "desc": "Drama China, anime, dan series eksklusif dengan akses fast track.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 7000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 10000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 5000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 22000
        },
        {
          "label": "Sharing 3U / Anlim - 1 Bulan",
          "price": 25000
        }
      ]
    },
    {
      "id": "bstation",
      "name": "BSTATION",
      "category": "streaming",
      "badge": "Anime",
      "mark": "B",
      "color": "#5798c7",
      "domain": "bilibili.com",
      "desc": "Nonton anime simulcast resolusi 1080P60 tanpa iklan dan unlock VIP.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 8000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 11000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 5000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 13000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 45000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 25000
        }
      ]
    },
    {
      "id": "iqiyi",
      "name": "IQIYI VIP",
      "category": "streaming",
      "badge": "Std & Prem",
      "mark": "iQ",
      "color": "#4ea36a",
      "domain": "iq.com",
      "desc": "Drama Asia, C-Drama, dan anime dengan kualitas Dolby & 4K.",
      "variants": [
        {
          "label": "Sharing Standard - 1 Hari",
          "price": 4000
        },
        {
          "label": "Sharing Standard - 3 Hari",
          "price": 8000
        },
        {
          "label": "Sharing Standard - 5 Hari",
          "price": 10000
        },
        {
          "label": "Sharing Standard - 1 Bulan",
          "price": 4000
        },
        {
          "label": "Sharing Standard - 1 Bulan (Anlim)",
          "price": 25000
        },
        {
          "label": "Sharing Standard - 3 Bulan",
          "price": 30000
        },
        {
          "label": "Sharing Standard - 1 Tahun",
          "price": 40000
        },
        {
          "label": "Sharing Premium - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing Premium - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing Premium - 5 Hari",
          "price": 12000
        },
        {
          "label": "Sharing Premium - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing Premium - 1 Bulan",
          "price": 9000
        },
        {
          "label": "Sharing Premium - 1 Bulan (Anlim)",
          "price": 30000
        },
        {
          "label": "Sharing Premium - 3 Bulan",
          "price": 40000
        },
        {
          "label": "Sharing Premium - 1 Tahun",
          "price": 55000
        },
        {
          "label": "Private - 1 Bulan (Standard)",
          "price": 28000
        },
        {
          "label": "Private - 1 Bulan (Premium)",
          "price": 45000
        }
      ]
    },
    {
      "id": "apple-music",
      "name": "APPLE MUSIC",
      "category": "musik",
      "badge": "Lossless",
      "mark": "AM",
      "color": "#fa2d48",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ff5e7e'/%3E%3Cstop offset='1' stop-color='%23fa233b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='14' fill='url(%23g)'/%3E%3Cpath d='M43 16v23.5c0 4.2-3.2 7.5-7.4 7.5-3.4 0-6.1-2.3-6.1-5.4 0-3.2 2.7-5.5 6.3-5.5 1.1 0 2.2.2 3.2.6V24.6l-14 3.4v16.5c0 4.2-3.2 7.5-7.4 7.5-3.4 0-6.1-2.3-6.1-5.4 0-3.2 2.7-5.5 6.3-5.5 1.1 0 2.2.2 3.2.6V20.5c0-1.4.9-2.5 2.3-2.9l16.7-4c1.6-.4 3 .8 3 2.4z' fill='%23fff'/%3E%3C/svg%3E",
      "desc": "Audio Lossless & Spatial Audio, aktif langsung di Apple ID kamu.",
      "variants": [
        {
          "label": "Family Plan - 1 Bulan",
          "price": 23000
        },
        {
          "label": "Family Plan - 2 Bulan",
          "price": 30000
        },
        {
          "label": "Family Plan - 3 Bulan",
          "price": 38000
        },
        {
          "label": "Family Plan - 4 Bulan",
          "price": 43000
        },
        {
          "label": "Individual - 1 Bulan",
          "price": 38000
        }
      ]
    },
    {
      "id": "chatgpt-go",
      "name": "CHATGPT GO",
      "category": "productivity",
      "badge": "AI Go",
      "mark": "Go",
      "color": "#489983",
      "domain": "chatgpt.com",
      "desc": "Paket ringan buat tugas harian, ringkas materi, dan brainstorming cepat.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 6000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 6000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 18000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 80000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 65000
        }
      ]
    },
    {
      "id": "chatgpt-business",
      "name": "CHATGPT BUSINESS",
      "category": "productivity",
      "badge": "Business",
      "mark": "GB",
      "color": "#4d6f8c",
      "domain": "openai.com",
      "desc": "Workspace privat via invite email sendiri dengan limit lebih lega.",
      "variants": [
        {
          "label": "Invite Email - 1 Bulan",
          "price": 52000
        },
        {
          "label": "Invite Email - 3 Bulan",
          "price": 140000
        }
      ]
    },
    {
      "id": "gemini",
      "name": "GEMINI AI",
      "category": "productivity",
      "badge": "AI Invite",
      "mark": "Gm",
      "color": "#677fc4",
      "domain": "gemini.google.com",
      "desc": "Gemini Advanced + Google One storage untuk produktivitas harian.",
      "variants": [
        {
          "label": "Famplan / Invite - 1 Bulan",
          "price": 38000
        },
        {
          "label": "Famplan / Invite - 2 Bulan",
          "price": 40000
        },
        {
          "label": "Famplan / Invite - 3 Bulan",
          "price": 105000
        },
        {
          "label": "Famplan / Invite - 6 Bulan",
          "price": 95000
        },
        {
          "label": "Famplan / Invite - 1 Tahun",
          "price": 120000
        },
        {
          "label": "Sharing 5U - 1 Bulan",
          "price": 25000
        }
      ]
    },
    {
      "id": "m365",
      "name": "MICROSOFT 365",
      "category": "productivity",
      "badge": "1TB Cloud",
      "mark": "M3",
      "color": "#c9684b",
      "domain": "microsoft.com",
      "desc": "Word, Excel, PowerPoint original + 1TB OneDrive di akun pribadi.",
      "variants": [
        {
          "label": "Famplan / Invite - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Famplan / Invite - 2 Bulan",
          "price": 25000
        },
        {
          "label": "Famplan / Invite - 3 Bulan",
          "price": 30000
        },
        {
          "label": "Famplan / Invite - 6 Bulan",
          "price": 55000
        },
        {
          "label": "Famplan / Invite - 1 Tahun",
          "price": 95000
        },
        {
          "label": "Head - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "duolingo",
      "name": "DUOLINGO SUPER",
      "category": "edukasi",
      "badge": "Edukasi",
      "mark": "Du",
      "color": "#6ca644",
      "domain": "duolingo.com",
      "desc": "Belajar bahasa asing dengan nyawa tak terbatas dan bebas iklan.",
      "variants": [
        {
          "label": "Famplan / Invite - 1 Hari",
          "price": 7000
        },
        {
          "label": "Famplan / Invite - 3 Hari",
          "price": 10000
        },
        {
          "label": "Famplan / Invite - 7 Hari",
          "price": 15000
        },
        {
          "label": "Famplan / Invite - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Famplan / Invite - 3 Bulan",
          "price": 40000
        },
        {
          "label": "Famplan / Invite - 6 Bulan",
          "price": 70000
        },
        {
          "label": "Famplan / Invite - 1 Tahun",
          "price": 85000
        },
        {
          "label": "Individual Plan - 14 Hari",
          "price": 18000
        },
        {
          "label": "Individual Plan - 1 Bulan",
          "price": 30000
        },
        {
          "label": "Individual Plan - 3 Bulan",
          "price": 45000
        },
        {
          "label": "Individual Plan - 6 Bulan",
          "price": 60000
        },
        {
          "label": "Head - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "hbo-max",
      "name": "HBO MAX",
      "category": "streaming",
      "badge": "Hot",
      "mark": "HBO",
      "color": "#7962a8",
      "domain": "max.com",
      "desc": "HBO Originals, Warner Bros, DC, dan film box office kualitas tinggi.",
      "variants": [
        {
          "label": "Standar Sharing - 1 Hari",
          "price": 5000
        },
        {
          "label": "Standar Sharing - 3 Hari",
          "price": 8000
        },
        {
          "label": "Standar Sharing - 7 Hari",
          "price": 5000
        },
        {
          "label": "Standar Sharing - 1 Bulan",
          "price": 18000
        },
        {
          "label": "Private - 1 Bulan (Standar)",
          "price": 55000
        },
        {
          "label": "Private - 1 Bulan (Ultimate)",
          "price": 125000
        },
        {
          "label": "Ultimate Sharing - 1 Hari",
          "price": 7000
        },
        {
          "label": "Ultimate Sharing - 3 Hari",
          "price": 12000
        },
        {
          "label": "Ultimate Sharing - 7 Hari",
          "price": 20000
        },
        {
          "label": "Ultimate Sharing - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Ultimate Anlim - 1 Hari",
          "price": 8000
        },
        {
          "label": "Ultimate Anlim - 3 Hari",
          "price": 18000
        },
        {
          "label": "Ultimate Anlim - 7 Hari",
          "price": 25000
        },
        {
          "label": "Ultimate Anlim - 1 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "dramabox",
      "name": "DRAMABOX",
      "category": "streaming",
      "badge": "Drama",
      "mark": "DB",
      "color": "#c95d79",
      "domain": "dramaboxdb.com",
      "desc": "Short drama viral full episode tanpa kunci koin.",
      "variants": [
        {
          "label": "Sharing - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 60000
        }
      ]
    },
    {
      "id": "reelshort",
      "name": "REELSHORT",
      "category": "streaming",
      "badge": "Short Drama",
      "mark": "RS",
      "color": "#cf6582",
      "domain": "reelshort.com",
      "desc": "Nonton episode lengkap drama pendek populer tanpa tunggu iklan.",
      "variants": [
        {
          "label": "Sharing Login App - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing Login App - 1 Bulan",
          "price": 45000
        },
        {
          "label": "Sharing Login App - 3 Bulan",
          "price": 38000
        },
        {
          "label": "Sharing Login App - 6 Bulan",
          "price": 58000
        },
        {
          "label": "Sharing Login App - 1 Tahun",
          "price": 84000
        }
      ]
    },
    {
      "id": "dramawave",
      "name": "DRAMAWAVE",
      "category": "streaming",
      "badge": "Hot",
      "mark": "DW",
      "color": "#b85c8c",
      "domain": "",
      "desc": "Akses VIP semua serial drama pendek eksklusif tanpa batas episode.",
      "variants": [
        {
          "label": "Sharing Login App - 1 Hari",
          "price": 15000
        },
        {
          "label": "Sharing Login App - 7 Hari",
          "price": 55000
        },
        {
          "label": "Sharing Login App - 1 Bulan",
          "price": 65000
        },
        {
          "label": "Private Login Web - 7 Hari",
          "price": 35000
        },
        {
          "label": "Private Login Web - 1 Bulan",
          "price": 70000
        }
      ],
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23e85d9e%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238f3b9e%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpath%20d%3D%22M18%2022c4-5%2010-5%2014%200s10%205%2014%200v20c-4%205-10%205-14%200s-10-5-14%200V22z%22%20fill%3D%22%23fff%22%20opacity%3D%220.92%22%2F%3E%3Cpolygon%20points%3D%2228%2C26%2040%2C32%2028%2C38%22%20fill%3D%22%23a84196%22%2F%3E%3C%2Fsvg%3E"
    },
    {
      "id": "viki",
      "name": "VIKI RAKUTEN",
      "category": "streaming",
      "badge": "Drakor",
      "mark": "Vk",
      "color": "#4d8bc7",
      "domain": "viki.com",
      "desc": "Drama Korea, Jepang, China, dan Taiwan dengan subtitle komunitas rapi.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan (Standard)",
          "price": 18000
        },
        {
          "label": "Sharing - 1 Bulan (Plus)",
          "price": 20000
        },
        {
          "label": "Private - 7 Hari",
          "price": 18000
        },
        {
          "label": "Private - 1 Bulan (Standard)",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan (Plus)",
          "price": 40000
        }
      ]
    },
    {
      "id": "catchplay",
      "name": "CATCHPLAY+",
      "category": "streaming",
      "badge": "Movie",
      "mark": "CP",
      "color": "#cc7845",
      "domain": "catchplay.com",
      "desc": "Katalog film bioskop terbaru dan koleksi cinema pilihan.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        }
      ]
    },
    {
      "id": "gagaoolala",
      "name": "GAGAOOLALA",
      "category": "streaming",
      "badge": "Series",
      "mark": "GG",
      "color": "#c75878",
      "domain": "gagaoolala.com",
      "desc": "Streaming film dan series Asia VIP tanpa iklan resolusi HD.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 7000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 12000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 30000
        }
      ]
    },
    {
      "id": "youku",
      "name": "YOUKU VIP",
      "category": "streaming",
      "badge": "C-Drama",
      "mark": "YK",
      "color": "#2297f3",
      "domain": "youku.tv",
      "desc": "Drama China eksklusif, variety show, dan anime dengan subtitle Indonesia HD.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 4000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 7000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 10000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 25000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 45000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 45000
        },
        {
          "label": "Private - 3 Bulan",
          "price": 85000
        },
        {
          "label": "Private - 1 Tahun",
          "price": 245000
        }
      ]
    },
    {
      "id": "loklok",
      "name": "LOKLOK",
      "category": "streaming",
      "badge": "Drakor",
      "mark": "LK",
      "color": "#1fb874",
      "domain": "loklok.com",
      "desc": "Streaming drama Korea, China, anime, dan film bioskop lengkap sub Indo.",
      "variants": [
        {
          "label": "Basic Sharing - 1 Hari (3U)",
          "price": 5000
        },
        {
          "label": "Basic Sharing - 3 Hari (3U)",
          "price": 8000
        },
        {
          "label": "Basic Sharing - 5 Hari (3U)",
          "price": 11000
        },
        {
          "label": "Basic Sharing - 7 Hari (3U)",
          "price": 15000
        },
        {
          "label": "Basic Sharing - 1 Bulan (4U)",
          "price": 25000
        },
        {
          "label": "Basic Sharing - 1 Bulan (3U)",
          "price": 27000
        },
        {
          "label": "Standard Sharing - 1 Hari",
          "price": 8000
        },
        {
          "label": "Standard Sharing - 3 Hari",
          "price": 12000
        },
        {
          "label": "Standard Sharing - 7 Hari",
          "price": 17000
        },
        {
          "label": "Standard Sharing - 14 Hari",
          "price": 26000
        },
        {
          "label": "Standard Sharing - 1 Bulan",
          "price": 30000
        },
        {
          "label": "Basic Private - 1 Hari",
          "price": 7000
        },
        {
          "label": "Basic Private - 3 Hari",
          "price": 15000
        },
        {
          "label": "Basic Private - 7 Hari",
          "price": 20000
        },
        {
          "label": "Basic Private - 11 Hari",
          "price": 25000
        },
        {
          "label": "Basic Private - 1 Bulan",
          "price": 60000
        },
        {
          "label": "Standard Private - 1 Bulan",
          "price": 80000
        }
      ]
    },
    {
      "id": "crunchyroll",
      "name": "CRUNCHYROLL",
      "category": "streaming",
      "badge": "Anime",
      "mark": "CR",
      "color": "#f47521",
      "domain": "crunchyroll.com",
      "desc": "Nonton ribuan anime simulcast terbaru dari Jepang tanpa iklan.",
      "variants": [
        {
          "label": "Sharing - 7 Hari",
          "price": 12000
        },
        {
          "label": "Sharing - 14 Hari",
          "price": 16000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 35000
        },
        {
          "label": "Private - 7 Hari",
          "price": 18000
        },
        {
          "label": "Private - 14 Hari",
          "price": 24000
        }
      ]
    },
    {
      "id": "rcti-plus",
      "name": "RCTI+",
      "category": "streaming",
      "badge": "TV & Bola",
      "mark": "R+",
      "color": "#e62129",
      "domain": "rctiplus.com",
      "desc": "Live TV nasional, siaran olahraga, sinetron, dan tayangan eksklusif RCTI+.",
      "variants": [
        {
          "label": "Sharing (2U) - 1 Hari",
          "price": 6000
        },
        {
          "label": "Sharing (2U) - 3 Hari",
          "price": 12000
        },
        {
          "label": "Sharing (2U) - 7 Hari",
          "price": 15000
        },
        {
          "label": "Private - 1 Hari",
          "price": 8000
        },
        {
          "label": "Private - 3 Hari",
          "price": 15000
        },
        {
          "label": "Private - 7 Hari",
          "price": 24000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "vision-plus",
      "name": "VISION+",
      "category": "streaming",
      "badge": "PayTV",
      "mark": "V+",
      "color": "#0b5ed7",
      "domain": "visionplus.id",
      "desc": "Channel PayTV premium, original series, dan live sports kualitas HD.",
      "variants": [
        {
          "label": "Sharing PayTV - 1 Hari",
          "price": 6000
        },
        {
          "label": "Sharing PayTV - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing PayTV - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing PayTV - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Private PayTV - 1 Hari",
          "price": 10000
        },
        {
          "label": "Private PayTV - 3 Hari",
          "price": 15000
        },
        {
          "label": "Private PayTV - 7 Hari",
          "price": 20000
        },
        {
          "label": "Private PayTV - 1 Bulan",
          "price": 50000
        }
      ]
    },
    {
      "id": "mango-tv",
      "name": "MANGO TV",
      "category": "streaming",
      "badge": "Variety",
      "mark": "MG",
      "color": "#ff6a00",
      "domain": "mgtv.com",
      "desc": "Variety show Tiongkok populer & C-Drama eksklusif Mango TV VIP.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        }
      ]
    },
    {
      "id": "melolo",
      "name": "MELOLO",
      "category": "streaming",
      "badge": "Short Drama",
      "mark": "ML",
      "color": "#e64a7a",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ff6b9d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23d93870%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2218%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M21%2041V23l11%209%2011-9v18h-5V32l-6%205-6-5v9h-5z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Akses VIP drama pendek populer full episode tanpa iklan dan tanpa koin.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 8000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 30000
        },
        {
          "label": "Sharing - 6 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 40000
        },
        {
          "label": "Private - 7 Hari",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 55000
        }
      ]
    },
    {
      "id": "shortmax",
      "name": "SHORTMAX",
      "category": "streaming",
      "badge": "Short Drama",
      "mark": "SM",
      "color": "#ff3b5c",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ff4d6d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c9184a%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpolygon%20points%3D%2224%2C18%2048%2C32%2024%2C46%22%20fill%3D%22%23fff%22%2F%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2220%22%20r%3D%224%22%20fill%3D%22%23ffe5ec%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Streaming mini series & short drama trending full episode via App atau Web.",
      "variants": [
        {
          "label": "Sharing Login App - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing Login App - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Sharing Login App - 3 Bulan",
          "price": 45000
        },
        {
          "label": "Sharing Login App - 6 Bulan",
          "price": 60000
        },
        {
          "label": "Sharing Login App - 1 Tahun",
          "price": 90000
        },
        {
          "label": "Sharing Login Web - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing Login Web - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Private Login Web - 1 Bulan",
          "price": 75000
        }
      ]
    },
    {
      "id": "netshort",
      "name": "NETSHORT",
      "category": "streaming",
      "badge": "Short Drama",
      "mark": "NS",
      "color": "#e03e52",
      "domain": "netshort.com",
      "desc": "Drama pendek vertikal full episode tanpa kunci koin via login web.",
      "variants": [
        {
          "label": "Sharing Login Web - 7 Hari",
          "price": 25000
        },
        {
          "label": "Sharing Login Web - 1 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "drakor-id",
      "name": "DRAKOR ID",
      "category": "streaming",
      "badge": "Drakor",
      "mark": "DK",
      "color": "#5b6cf9",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236c7bff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23434ce6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2218%22%20width%3D%2236%22%20height%3D%2228%22%20rx%3D%226%22%20fill%3D%22%23fff%22%20opacity%3D%220.92%22%2F%3E%3Cpolygon%20points%3D%2228%2C25%2040%2C32%2028%2C39%22%20fill%3D%22%23434ce6%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Koleksi drama Korea ongoing & tamat sub Indo bebas iklan dan lancar.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 45000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 30000
        },
        {
          "label": "Private - 3 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "grok-ai",
      "name": "GROK AI",
      "category": "productivity",
      "badge": "AI Pro",
      "mark": "Gk",
      "color": "#2a2833",
      "domain": "grok.com",
      "desc": "Asisten AI real-time dari xAI untuk riset cepat, coding, dan kreasi konten.",
      "variants": [
        {
          "label": "Private - 7 Hari",
          "price": 35000
        }
      ]
    },
    {
      "id": "kiro-ai",
      "name": "KIRO AI",
      "category": "productivity",
      "badge": "AI Dev",
      "mark": "Kr",
      "color": "#6b4ce6",
      "domain": "kiro.dev",
      "desc": "AI coding assistant untuk pengembangan software dan otomasi project.",
      "variants": [
        {
          "label": "Private - 14 Hari",
          "price": 50000
        }
      ]
    },
    {
      "id": "perplexity-ai",
      "name": "PERPLEXITY AI",
      "category": "productivity",
      "badge": "AI Search",
      "mark": "Px",
      "color": "#1f8a96",
      "domain": "perplexity.ai",
      "desc": "Mesin pencari AI Pro dengan sitasi sumber akurat dan model riset mendalam.",
      "variants": [
        {
          "label": "Sharing 5U - 1 Hari",
          "price": 8000
        },
        {
          "label": "Sharing 5U - 3 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 5U - 7 Hari",
          "price": 23000
        },
        {
          "label": "Sharing 5U - 1 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "goodnotes",
      "name": "GOODNOTES IOS",
      "category": "edukasi",
      "badge": "iOS Notes",
      "mark": "GN",
      "color": "#3aa0e8",
      "domain": "goodnotes.com",
      "desc": "Aplikasi catatan digital & anotasi PDF terbaik untuk iPad dan iPhone.",
      "variants": [
        {
          "label": "Tahunan - 1 Tahun",
          "price": 30000
        },
        {
          "label": "Lifetime - Garansi 6 Bulan",
          "price": 40000
        },
        {
          "label": "Lifetime - Garansi 12 Bulan",
          "price": 45000
        }
      ]
    },
    {
      "id": "quillbot",
      "name": "QUILLBOT",
      "category": "edukasi",
      "badge": "Paraphrase",
      "mark": "QB",
      "color": "#499557",
      "domain": "quillbot.com",
      "desc": "Parafrase kalimat, grammar checker, dan summarizer premium untuk tugas & skripsi.",
      "variants": [
        {
          "label": "Sharing 8U - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 8U - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Sharing 5U - 1 Hari",
          "price": 5000
        },
        {
          "label": "Sharing 5U - 3 Hari",
          "price": 7000
        },
        {
          "label": "Sharing 5U - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing 5U - 1 Bulan",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 60000
        }
      ]
    },
    {
      "id": "grammarly",
      "name": "GRAMMARLY",
      "category": "edukasi",
      "badge": "Writing",
      "mark": "Gr",
      "color": "#15c39a",
      "domain": "grammarly.com",
      "desc": "Koreksi grammar Inggris otomatis, tone detector, dan cek plagiarisme premium.",
      "variants": [
        {
          "label": "Sharing 5U - 1 Hari",
          "price": 6000
        },
        {
          "label": "Sharing 5U - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing 5U - 7 Hari",
          "price": 25000
        },
        {
          "label": "Sharing 8U - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing 8U - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Sharing 8U - 2 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing 8U - 3 Bulan",
          "price": 65000
        },
        {
          "label": "Sharing 8U - 1 Tahun",
          "price": 75000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 55000
        },
        {
          "label": "Private - 2 Bulan",
          "price": 65000
        },
        {
          "label": "Private - 3 Bulan",
          "price": 75000
        },
        {
          "label": "Private - 6 Bulan",
          "price": 100000
        },
        {
          "label": "Education - 2 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "scribd",
      "name": "SCRIBD",
      "category": "edukasi",
      "badge": "E-Book",
      "mark": "Sc",
      "color": "#1e7b85",
      "domain": "scribd.com",
      "desc": "Akses jutaan dokumen, jurnal, buku digital, dan audiobook tanpa batas.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 2 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 3 Bulan",
          "price": 28000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "wps-office",
      "name": "WPS OFFICE",
      "category": "productivity",
      "badge": "Office Pro",
      "mark": "WP",
      "color": "#eb4d4b",
      "domain": "wps.com",
      "desc": "Edit dokumen Word, Excel, PPT, dan konversi PDF Pro tanpa batas.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "deepl-pro",
      "name": "DEEPL PRO",
      "category": "productivity",
      "badge": "Translator",
      "mark": "DL",
      "color": "#0f2b46",
      "domain": "deepl.com",
      "desc": "Terjemahan dokumen & teks paling natural tanpa batas karakter.",
      "variants": [
        {
          "label": "Sharing - 1 Hari",
          "price": 7000
        },
        {
          "label": "Sharing - 3 Hari",
          "price": 10000
        },
        {
          "label": "Sharing - 7 Hari",
          "price": 15000
        },
        {
          "label": "Sharing - 14 Hari",
          "price": 25000
        },
        {
          "label": "Sharing 3U - 1 Bulan",
          "price": 30000
        },
        {
          "label": "Sharing 3U - 2 Bulan",
          "price": 50000
        },
        {
          "label": "Sharing 3U - 3 Bulan",
          "price": 65000
        },
        {
          "label": "Private - 1 Hari",
          "price": 11000
        },
        {
          "label": "Private - 3 Hari",
          "price": 15000
        },
        {
          "label": "Private - 7 Hari",
          "price": 25000
        },
        {
          "label": "Private - 14 Hari",
          "price": 35000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 40000
        },
        {
          "label": "Private - 2 Bulan",
          "price": 70000
        },
        {
          "label": "Private - 3 Bulan",
          "price": 90000
        }
      ]
    },
    {
      "id": "dazzcam",
      "name": "DAZZCAM IOS",
      "category": "editing",
      "badge": "Vintage Cam",
      "mark": "Dz",
      "color": "#2c2c34",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233a3a45%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231c1c22%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2220%22%20width%3D%2236%22%20height%3D%2226%22%20rx%3D%227%22%20fill%3D%22%23fff%22%20opacity%3D%220.92%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2233%22%20r%3D%228%22%20fill%3D%22%23e85d4a%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2233%22%20r%3D%224%22%20fill%3D%22%2323232b%22%2F%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%2225%22%20r%3D%222.2%22%20fill%3D%22%23f5b841%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Kamera analog retro iOS dengan seluruh lensa & film filter Pro terbuka.",
      "variants": [
        {
          "label": "Lifetime - Garansi 6 Bulan",
          "price": 30000
        },
        {
          "label": "Lifetime - Garansi 1 Tahun",
          "price": 45000
        }
      ]
    },
    {
      "id": "camscanner",
      "name": "CAMSCANNER",
      "category": "editing",
      "badge": "Scanner",
      "mark": "CS",
      "color": "#19b594",
      "domain": "camscanner.com",
      "desc": "Scan dokumen tajam tanpa watermark, OCR teks otomatis, dan ekspor PDF/Word.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 6 Bulan",
          "price": 35000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 40000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 30000
        }
      ]
    },
    {
      "id": "alight-motion",
      "name": "ALIGHT MOTION",
      "category": "editing",
      "badge": "Motion",
      "mark": "AM",
      "color": "#27c281",
      "domain": "alightmotion.com",
      "desc": "Animasi motion graphics, keyframe pro, dan ekspor video tanpa watermark.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 30000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        },
        {
          "label": "Private - 1 Tahun",
          "price": 50000
        }
      ]
    },
    {
      "id": "beautyplus",
      "name": "BEAUTY PLUS",
      "category": "editing",
      "badge": "Retouch",
      "mark": "BP",
      "color": "#ff6b9d",
      "domain": "beautyplus.com",
      "desc": "Filter makeup AI, retouch foto natural, dan hapus objek pro untuk iOS & Android.",
      "variants": [
        {
          "label": "iOS Lifetime - Garansi 6 Bulan",
          "price": 33000
        },
        {
          "label": "Android Lifetime - Garansi 6 Bulan",
          "price": 33000
        },
        {
          "label": "Android Lifetime - Garansi 1 Tahun",
          "price": 40000
        }
      ]
    },
    {
      "id": "picsart",
      "name": "PICSART",
      "category": "editing",
      "badge": "Gold",
      "mark": "PA",
      "color": "#c239b3",
      "domain": "picsart.com",
      "desc": "Edit foto & kolase kreatif dengan jutaan stiker, font, dan AI tools Gold.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 25000
        }
      ]
    },
    {
      "id": "ibis-paint",
      "name": "IBIS PAINT",
      "category": "editing",
      "badge": "Drawing",
      "mark": "iB",
      "color": "#2b7de9",
      "domain": "ibispaint.com",
      "desc": "Aplikasi gambar digital dengan ribuan brush pro, filter, dan bebas iklan.",
      "variants": [
        {
          "label": "Sharing - 6 Bulan",
          "price": 30000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 40000
        }
      ]
    },
    {
      "id": "inshot",
      "name": "INSHOT",
      "category": "editing",
      "badge": "Video Edit",
      "mark": "IS",
      "color": "#f03e6b",
      "domain": "inshot.com",
      "desc": "Edit video cepat untuk Reels & TikTok tanpa watermark dengan efek Pro.",
      "variants": [
        {
          "label": "Sharing Lifetime - Garansi 1 Tahun",
          "price": 40000
        }
      ]
    },
    {
      "id": "lightroom",
      "name": "LIGHTROOM",
      "category": "editing",
      "badge": "Preset Pro",
      "mark": "Lr",
      "color": "#001e36",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23002642%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23001628%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2211%22%20fill%3D%22none%22%20stroke%3D%22%2331a8ff%22%20stroke-width%3D%223%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2242%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2228%22%20fill%3D%22%2331a8ff%22%3ELr%3C%2Ftext%3E%3C%2Fsvg%3E",
      "desc": "Color grading profesional, masking AI, dan cloud sync Adobe Lightroom Premium.",
      "variants": [
        {
          "label": "Sharing - 1 Tahun",
          "price": 40000
        }
      ]
    },
    {
      "id": "meitu",
      "name": "MEITU",
      "category": "editing",
      "badge": "VIP",
      "mark": "MT",
      "color": "#ff4f79",
      "domain": "meitu.com",
      "desc": "Edit foto & video estetik dengan AI Beauty, filter pastel, dan VIP+ tools.",
      "variants": [
        {
          "label": "Sharing - 7 Hari (VIP)",
          "price": 15000
        },
        {
          "label": "Sharing - 7 Hari (VIP+)",
          "price": 25000
        },
        {
          "label": "Private - 7 Hari (VIP)",
          "price": 25000
        },
        {
          "label": "Private - 7 Hari (VIP+)",
          "price": 35000
        }
      ]
    },
    {
      "id": "oldroll",
      "name": "OLDROLL",
      "category": "editing",
      "badge": "Film Cam",
      "mark": "OR",
      "color": "#d97736",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0944d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c45b28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%2213%22%20y%3D%2219%22%20width%3D%2238%22%20height%3D%2227%22%20rx%3D%227%22%20fill%3D%22%23fff%22%20opacity%3D%220.92%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2233%22%20r%3D%229%22%20fill%3D%22%233a2a24%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2233%22%20r%3D%224.5%22%20fill%3D%22%23f0944d%22%2F%3E%3Crect%20x%3D%2219%22%20y%3D%2214%22%20width%3D%2210%22%20height%3D%225%22%20rx%3D%222%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Kamera film analog disposable dengan semua filter vintage terbuka.",
      "variants": [
        {
          "label": "Lifetime - Garansi 6 Bulan",
          "price": 35000
        },
        {
          "label": "Lifetime - Garansi 1 Tahun",
          "price": 45000
        }
      ]
    },
    {
      "id": "procreate",
      "name": "PROCREATE",
      "category": "editing",
      "badge": "iPad Art",
      "mark": "Pc",
      "color": "#5c4ae3",
      "domain": "procreate.com",
      "desc": "Aplikasi ilustrasi & lukis digital profesional favorit kreator iPad.",
      "variants": [
        {
          "label": "Lifetime - Garansi 6 Bulan",
          "price": 35000
        },
        {
          "label": "Lifetime - Garansi 1 Tahun",
          "price": 40000
        }
      ]
    },
    {
      "id": "remini",
      "name": "REMINI",
      "category": "editing",
      "badge": "AI Enhance",
      "mark": "Rm",
      "color": "#e63946",
      "domain": "remini.ai",
      "desc": "Jernihkan foto buram jadi HD tajam & AI photo generator tanpa iklan.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 40000
        },
        {
          "label": "Private - 7 Hari",
          "price": 14000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "vsco",
      "name": "VSCO",
      "category": "editing",
      "badge": "Preset",
      "mark": "VS",
      "color": "#2b2b2b",
      "domain": "vsco.co",
      "desc": "Ratusan preset film klasik & tools editing warna profesional Plus dan Pro.",
      "variants": [
        {
          "label": "Sharing Plus - 6 Bulan",
          "price": 25000
        },
        {
          "label": "Sharing Plus - 1 Tahun",
          "price": 35000
        },
        {
          "label": "Sharing Pro - 1 Tahun",
          "price": 45000
        }
      ]
    },
    {
      "id": "wink",
      "name": "WINK",
      "category": "editing",
      "badge": "Video HD",
      "mark": "Wk",
      "color": "#ff5ea8",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ff7eb6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e03e8c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpath%20d%3D%22M16%2024l6%2018%2010-13%2010%2013%206-18%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Perjernih kualitas video jadi HD/4K dan retouch video otomatis pakai AI.",
      "variants": [
        {
          "label": "Sharing - 7 Hari",
          "price": 20000
        },
        {
          "label": "Sharing - 1 Bulan",
          "price": 38000
        },
        {
          "label": "Private - 7 Hari",
          "price": 25000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 60000
        }
      ]
    },
    {
      "id": "kilonotes",
      "name": "KILONOTES",
      "category": "edukasi",
      "badge": "Notes",
      "mark": "KN",
      "color": "#f28c6b",
      "domain": "",
      "logoUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffab85%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e86f51%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%2217%22%20y%3D%2213%22%20width%3D%2230%22%20height%3D%2238%22%20rx%3D%225%22%20fill%3D%22%23fff%22%20opacity%3D%220.94%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%2224%22%20x2%3D%2241%22%20y2%3D%2224%22%20stroke%3D%22%23e86f51%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%2232%22%20x2%3D%2241%22%20y2%3D%2232%22%20stroke%3D%22%23e86f51%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2223%22%20y1%3D%2240%22%20x2%3D%2234%22%20y2%3D%2240%22%20stroke%3D%22%23e86f51%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E",
      "desc": "Buku catatan estetik dengan stiker lucu, template kertas, dan baca PDF nyaman.",
      "variants": [
        {
          "label": "Lifetime - Garansi 6 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "wattpad",
      "name": "WATTPAD",
      "category": "edukasi",
      "badge": "Reading",
      "mark": "Wp",
      "color": "#ff6122",
      "domain": "wattpad.com",
      "desc": "Baca cerita & novel favorit bebas iklan dengan daftar bacaan offline tak terbatas.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 1 Tahun (Garansi 6 Bulan)",
          "price": 35000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "getcontact",
      "name": "GET CONTACT",
      "category": "productivity",
      "badge": "Premium",
      "mark": "GC",
      "color": "#00a8e8",
      "domain": "getcontact.com",
      "desc": "Cek tag nomor telepon tanpa batas, lihat siapa yang mencari, dan blokir spam.",
      "variants": [
        {
          "label": "Premium - 1 Bulan",
          "price": 15000
        }
      ]
    },
    {
      "id": "hma-vpn",
      "name": "HMA VPN",
      "category": "productivity",
      "badge": "VPN",
      "mark": "HM",
      "color": "#f7941d",
      "domain": "hidemyass.com",
      "desc": "Koneksi VPN cepat dengan server di ratusan negara untuk browsing aman.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "expressvpn",
      "name": "EXPRESS VPN",
      "category": "productivity",
      "badge": "VPN",
      "mark": "EV",
      "color": "#da3940",
      "domain": "expressvpn.com",
      "desc": "VPN super stabil & cepat untuk streaming luar negeri dan privasi maksimal.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 25000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 40000
        }
      ]
    },
    {
      "id": "surfshark-vpn",
      "name": "SURFSHARK VPN",
      "category": "productivity",
      "badge": "VPN",
      "mark": "SS",
      "color": "#1ecad3",
      "domain": "surfshark.com",
      "desc": "VPN ringan dengan CleanWeb pemblokir iklan dan koneksi aman berkecepatan tinggi.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        }
      ]
    },
    {
      "id": "windscribe-vpn",
      "name": "WINDSCRIBE VPN",
      "category": "productivity",
      "badge": "VPN",
      "mark": "WS",
      "color": "#2b6cb0",
      "domain": "windscribe.com",
      "desc": "VPN Pro unlimited bandwidth dengan pemblokir tracker dan banyak lokasi server.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 20000
        }
      ]
    },
    {
      "id": "ilovepdf",
      "name": "ILOVEPDF",
      "category": "productivity",
      "badge": "PDF Pro",
      "mark": "iP",
      "color": "#e5322d",
      "domain": "ilovepdf.com",
      "desc": "Gabung, kompres, edit, OCR, dan konversi file PDF ukuran besar tanpa batas.",
      "variants": [
        {
          "label": "Sharing - 1 Bulan",
          "price": 15000
        },
        {
          "label": "Sharing - 1 Tahun",
          "price": 35000
        },
        {
          "label": "Private - 1 Bulan",
          "price": 35000
        }
      ]
    },
    {
      "id": "zoom",
      "name": "ZOOM PRO",
      "category": "productivity",
      "badge": "Meeting",
      "mark": "Zm",
      "color": "#2d8cff",
      "domain": "zoom.us",
      "desc": "Meeting online tanpa batas 40 menit dengan pilihan kapasitas 100 hingga 1000 peserta.",
      "variants": [
        {
          "label": "100 Peserta - 1 Jam",
          "price": 7000
        },
        {
          "label": "100 Peserta - 1 Hari",
          "price": 15000
        },
        {
          "label": "100 Peserta - 7 Hari",
          "price": 45000
        },
        {
          "label": "100 Peserta - 14 Hari",
          "price": 55000
        },
        {
          "label": "100 Peserta - 1 Bulan",
          "price": 75000
        },
        {
          "label": "300 Peserta - 1 Jam",
          "price": 15000
        },
        {
          "label": "300 Peserta - 1 Hari",
          "price": 35000
        },
        {
          "label": "300 Peserta - 7 Hari",
          "price": 100000
        },
        {
          "label": "300 Peserta - 1 Bulan",
          "price": 185000
        },
        {
          "label": "500 Peserta - 1 Jam",
          "price": 25000
        },
        {
          "label": "500 Peserta - 1 Hari",
          "price": 65000
        },
        {
          "label": "500 Peserta - 7 Hari",
          "price": 250000
        },
        {
          "label": "500 Peserta - 1 Bulan",
          "price": 350000
        },
        {
          "label": "1000 Peserta - 1 Jam",
          "price": 45000
        },
        {
          "label": "1000 Peserta - 1 Hari",
          "price": 115000
        },
        {
          "label": "1000 Peserta - 7 Hari",
          "price": 335000
        },
        {
          "label": "1000 Peserta - 1 Bulan",
          "price": 500000
        }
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
  let adminPinSession = '';
  let apiConnected = false;
  let uploadedLogoDataUrl = '';
  let toastTimer = null;

  async function apiRequest(url, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };
    if (adminPinSession) {
      headers['x-admin-pin'] = adminPinSession;
    }
    const res = await fetch(url, { ...options, headers });
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    if (!res.ok) {
      throw new Error((data && data.error) || `HTTP ${res.status}`);
    }
    return data;
  }

  async function syncFromBackend() {
    try {
      const [prodRes, storeRes, ticketRes] = await Promise.all([
        fetch('/api/products', { cache: 'no-store' }),
        fetch('/api/store', { cache: 'no-store' }),
        fetch('/api/tickets', { cache: 'no-store' })
      ]);
      if (!prodRes.ok || !storeRes.ok) return;

      const [prodData, storeData, ticketData] = await Promise.all([
        prodRes.json(),
        storeRes.json(),
        ticketRes.ok ? ticketRes.json() : Promise.resolve(null)
      ]);

      apiConnected = true;

      if (Array.isArray(prodData)) {
        products = prodData;
        saveJSON('sunkielf_v3_products', products);
      }

      if (storeData && typeof storeData === 'object') {
        const { vouchers: serverVouchers, ...serverStore } = storeData;
        store = { ...DEFAULT_STORE, ...store, ...serverStore };
        saveJSON('sunkielf_v3_store', store);
        if (serverVouchers && typeof serverVouchers === 'object') {
          vouchers = serverVouchers;
          saveJSON('sunkielf_v3_vouchers', vouchers);
        }
      }

      if (ticketData && typeof ticketData === 'object') {
        tickets = ticketData;
        saveJSON('sunkielf_v2_tickets', tickets);
      }

      applyStoreSettings();
      renderCatalog();
      renderCart();
      if (adminUnlocked) {
        renderAdminAll();
      }
    } catch {
      apiConnected = false;
    }
  }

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
        const groups = buildProductPlanGroups(p);
        const previewGroups = groups.slice(0, 3);
        const extraCount = Math.max(0, groups.length - 3);
        const paketChipsHtml = previewGroups
          .map((g) => `<span class="card-paket-chip">${escapeHtml(g.name || 'Standar')}</span>`)
          .join('') + (extraCount > 0 ? `<span class="card-paket-chip is-more">+${extraCount}</span>` : '');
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
              <div class="card-paket-preview">${paketChipsHtml}</div>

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

  // Package List Modal (Structured Pilih Paket + Pilih Durasi Selector)
  let modalActiveProduct = null;
  let modalPlanGroups = [];
  let modalSelectedGroupIdx = 0;
  let modalSelectedDurasiIdx = 0;

  const CATEGORY_LABELS = {
    streaming: 'Streaming',
    productivity: 'Productivity',
    editing: 'Editing',
    musik: 'Musik',
    edukasi: 'Edukasi'
  };

  function parseVariantForModal(label) {
    const raw = String(label || '').trim();
    const parts = raw.split(' - ');
    if (parts.length >= 2) {
      return {
        paket: parts.slice(0, -1).join(' - ').trim(),
        durasi: parts[parts.length - 1].trim()
      };
    }
    const m = raw.match(/^(iOS|Android|Sharing|Private|Education)\s+(Lifetime.*|\d+\s*(?:Jam|Hari|Minggu|Bulan|Tahun).*)$/i);
    if (m) {
      return { paket: m[1].trim(), durasi: m[2].trim() };
    }
    return { paket: '', durasi: raw };
  }

  function buildProductPlanGroups(p) {
    const groupsMap = new Map();
    const groups = [];
    (p.variants || []).forEach((v, variantIdx) => {
      const { paket, durasi } = parseVariantForModal(v.label);
      const key = paket || '__SINGLE__';
      if (!groupsMap.has(key)) {
        const entry = { name: paket, items: [] };
        groupsMap.set(key, entry);
        groups.push(entry);
      }
      groupsMap.get(key).items.push({
        durasi,
        price: v.price,
        label: v.label,
        variantIdx
      });
    });
    return groups;
  }

  function renderPlansModalState() {
    if (!modalActiveProduct || !modalPlanGroups.length) return;
    const p = modalActiveProduct;
    const group = modalPlanGroups[modalSelectedGroupIdx] || modalPlanGroups[0];
    const item = group.items[modalSelectedDurasiIdx] || group.items[0];

    const paketSection = document.getElementById('modal-paket-section');
    const paketPills = document.getElementById('modal-paket-pills');
    const durasiPills = document.getElementById('modal-durasi-pills');

    // Always show Pilih paket so every app has a consistent structured experience
    if (paketSection) {
      paketSection.style.display = 'flex';
    }

    if (paketPills) {
      paketPills.innerHTML = modalPlanGroups
        .map(
          (g, idx) => `
            <button type="button" class="modal-pill paket-pill ${idx === modalSelectedGroupIdx ? 'active' : ''}" data-modal-group="${idx}">
              ${escapeHtml(g.name || 'Standar')}
            </button>
          `
        )
        .join('');
    }

    if (durasiPills) {
      durasiPills.innerHTML = group.items
        .map(
          (it, idx) => `
            <button type="button" class="modal-pill durasi-pill ${idx === modalSelectedDurasiIdx ? 'active' : ''}" data-modal-durasi="${idx}">
              ${escapeHtml(it.durasi)}
            </button>
          `
        )
        .join('');
    }

    const priceEl = document.getElementById('modal-selected-price');
    const metaEl = document.getElementById('modal-selected-meta');
    const addBtn = document.getElementById('btn-modal-add-selected');

    if (priceEl && item) {
      priceEl.textContent = formatRupiah(item.price);
    }
    if (metaEl && item) {
      metaEl.textContent = group.name ? `${group.name} · ${item.durasi}` : item.durasi;
    }
    if (addBtn && item) {
      addBtn.dataset.modalAdd = p.id;
      addBtn.dataset.modalIdx = String(item.variantIdx);
    }
  }

  function openPlansModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;

    modalActiveProduct = p;
    modalPlanGroups = buildProductPlanGroups(p);
    modalSelectedGroupIdx = 0;
    modalSelectedDurasiIdx = 0;

    const logoBox = document.getElementById('modal-plans-logo');
    logoBox.className = `app-logo-tile modal-logo-lg ${getLogoSrc(p) ? '' : 'is-fallback'}`;
    logoBox.innerHTML = renderLogoInner(p);

    document.getElementById('modal-plans-title').textContent = p.name;
    const catName = CATEGORY_LABELS[p.category] || 'Aplikasi';
    const subParts = [catName, 'Full Garansi'];
    if (p.badge) subParts.push(p.badge);
    document.getElementById('modal-plans-sub').textContent = subParts.join(' · ');

    renderPlansModalState();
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
    document.getElementById('modal-plans').addEventListener('click', (e) => {
      if (e.target.id === 'modal-plans') {
        closePlansModal();
        return;
      }
      const groupBtn = e.target.closest('[data-modal-group]');
      if (groupBtn) {
        modalSelectedGroupIdx = Number(groupBtn.dataset.modalGroup);
        modalSelectedDurasiIdx = 0;
        renderPlansModalState();
        return;
      }
      const durasiBtn = e.target.closest('[data-modal-durasi]');
      if (durasiBtn) {
        modalSelectedDurasiIdx = Number(durasiBtn.dataset.modalDurasi);
        renderPlansModalState();
        return;
      }
      const addBtn = e.target.closest('[data-modal-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.modalAdd, Number(addBtn.dataset.modalIdx));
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
    document.getElementById('warranty-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const order = document.getElementById('w-order').value.trim();
      const email = document.getElementById('w-email').value.trim();
      const issue = document.getElementById('w-issue').value.trim();

      const id = 'GRN-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const newTicket = {
        id,
        order,
        email,
        issue,
        stage: 1,
        status: `Tiket dibuat — menunggu kirim ke ${getXHandle()}`,
        createdAt: new Date().toLocaleDateString('id-ID')
      };

      if (apiConnected) {
        try {
          await apiRequest('/api/tickets', { method: 'POST', body: JSON.stringify(newTicket) });
        } catch {
          // fallback to local
        }
      }

      tickets[id] = newTicket;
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

    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = document.getElementById('admin-pin-input').value.trim();
      let valid = false;

      if (apiConnected) {
        try {
          await apiRequest('/api/admin/verify', { method: 'POST', body: JSON.stringify({ pin: entered }) });
          valid = true;
        } catch {
          valid = false;
        }
      } else {
        valid = entered === store.pin;
      }

      if (valid) {
        adminUnlocked = true;
        adminPinSession = entered;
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
        adminPinSession = '';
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

    // Save App (Add / Edit) -> Saves to Express data/products.json
    document.getElementById('admin-app-form').addEventListener('submit', async (e) => {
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

      if (apiConnected) {
        try {
          if (existingId) {
            await apiRequest(`/api/products/${encodeURIComponent(existingId)}`, {
              method: 'PUT',
              body: JSON.stringify(payload)
            });
          } else {
            await apiRequest('/api/products', {
              method: 'POST',
              body: JSON.stringify(payload)
            });
          }
        } catch (err) {
          showToast('Gagal menyimpan ke server: ' + err.message);
          return;
        }
      }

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

    document.getElementById('admin-apps-list').addEventListener('click', async (e) => {
      const editBtn = e.target.closest('[data-admin-edit]');
      if (editBtn) {
        loadAppIntoForm(editBtn.dataset.adminEdit);
        return;
      }
      const delBtn = e.target.closest('[data-admin-delete]');
      if (delBtn) {
        const id = delBtn.dataset.adminDelete;
        if (apiConnected) {
          try {
            await apiRequest(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
          } catch (err) {
            showToast('Gagal menghapus di server: ' + err.message);
            return;
          }
        }
        products = products.filter((p) => p.id !== id);
        saveJSON('sunkielf_v3_products', products);
        renderCatalog();
        renderAdminAppsList();
        showToast('Aplikasi dihapus.');
      }
    });

    // Save Store Settings -> Saves to Express data/store.json
    document.getElementById('admin-store-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const updated = {
        name: document.getElementById('st-name').value.trim() || DEFAULT_STORE.name,
        status: document.getElementById('st-status').value,
        xUser: document.getElementById('st-x').value.trim().replace(/^@/, '') || 'sunkielf',
        waNumber: document.getElementById('st-wa').value.trim().replace(/[^0-9]/g, '') || DEFAULT_STORE.waNumber,
        bio: document.getElementById('st-bio').value.trim() || DEFAULT_STORE.bio
      };
      const newPin = document.getElementById('st-pin').value.trim();
      if (newPin) updated.pin = newPin;

      if (apiConnected) {
        try {
          await apiRequest('/api/store', { method: 'PUT', body: JSON.stringify({ ...updated, vouchers }) });
          if (newPin) adminPinSession = newPin;
        } catch (err) {
          showToast('Gagal menyimpan pengaturan: ' + err.message);
          return;
        }
      }

      store = { ...store, ...updated };
      saveJSON('sunkielf_v3_store', store);
      applyStoreSettings();
      updateAdminStats();
      document.getElementById('st-pin').value = '';
      showToast('Pengaturan toko disimpan!');
    });

    // Save / Delete Vouchers -> Saves to Express data/store.json
    document.getElementById('admin-voucher-form').addEventListener('submit', async (e) => {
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
      if (apiConnected) {
        try {
          await apiRequest('/api/store', { method: 'PUT', body: JSON.stringify({ vouchers }) });
        } catch (err) {
          showToast('Gagal menyimpan voucher: ' + err.message);
          return;
        }
      }
      saveJSON('sunkielf_v3_vouchers', vouchers);
      document.getElementById('vf-code').value = '';
      document.getElementById('vf-value').value = '';
      renderAdminVouchers();
      showToast(`Voucher ${code} ditambahkan!`);
    });

    document.getElementById('admin-vouchers-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-del-voucher]');
      if (!btn) return;
      delete vouchers[btn.dataset.delVoucher];
      if (apiConnected) {
        try {
          await apiRequest('/api/store', { method: 'PUT', body: JSON.stringify({ vouchers }) });
        } catch (err) {
          showToast('Gagal menghapus voucher: ' + err.message);
          return;
        }
      }
      saveJSON('sunkielf_v3_vouchers', vouchers);
      renderAdminVouchers();
      showToast('Voucher dihapus.');
    });

    // Update / Delete Warranty Tickets -> Saves to Express data/tickets.json
    document.getElementById('admin-tickets-list').addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-ticket-stage]');
      if (!sel) return;
      const id = sel.dataset.ticketStage;
      const stage = Number(sel.value);
      if (tickets[id]) {
        const status =
          stage === 1
            ? `Tiket dibuat — menunggu kirim ke ${getXHandle()}`
            : stage === 2
              ? `Sedang dicek admin ${getXHandle()}`
              : 'Garansi selesai diproses';
        if (apiConnected) {
          try {
            await apiRequest(`/api/tickets/${encodeURIComponent(id)}`, {
              method: 'PATCH',
              body: JSON.stringify({ stage, status })
            });
          } catch (err) {
            showToast('Gagal update tiket: ' + err.message);
            return;
          }
        }
        tickets[id].stage = stage;
        tickets[id].status = status;
        saveJSON('sunkielf_v2_tickets', tickets);
        renderTicketStatus(id);
        showToast(`Status ${id} diperbarui!`);
      }
    });

    document.getElementById('admin-tickets-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-del-ticket]');
      if (!btn) return;
      const id = btn.dataset.delTicket;
      if (apiConnected) {
        try {
          await apiRequest(`/api/tickets/${encodeURIComponent(id)}`, { method: 'DELETE' });
        } catch (err) {
          showToast('Gagal menghapus tiket: ' + err.message);
          return;
        }
      }
      delete tickets[id];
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
      reader.onload = async () => {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          if (apiConnected) {
            await apiRequest('/api/import', { method: 'POST', body: JSON.stringify(data) });
          }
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

    document.getElementById('btn-reset-all').addEventListener('click', async () => {
      if (!confirm('Reset semua data aplikasi, toko, voucher, dan tiket ke pengaturan bawaan?')) return;
      store = { ...DEFAULT_STORE };
      products = DEFAULT_PRODUCTS.map((p) => ({ ...p, variants: p.variants.map((v) => ({ ...v })) }));
      vouchers = { ...DEFAULT_VOUCHERS };
      tickets = { ...DEFAULT_TICKETS };
      if (apiConnected) {
        try {
          await apiRequest('/api/import', {
            method: 'POST',
            body: JSON.stringify({ store, products, vouchers, tickets })
          });
        } catch {
          // ignore
        }
      }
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
  syncFromBackend();
})();
