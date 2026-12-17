import { Title } from "@/types/moviesta";

export const ALL_GENRES: string[] = [
  "Action",
  "Sci-Fi",
  "Drama",
  "Thriller",
  "Crime",
  "Mystery",
  "Adventure",
  "Fantasy",
  "Animation",
  "Horror",
  "Comedy",
  "Romance",
];

export const INITIAL_TITLES: Title[] = [
  {
    id: "eclipse-of-neo-jakarta",
    title: "Eclipse of Neo Jakarta",
    type: "movie",
    synopsis:
      "Di tahun 2084, seorang mantan peretas jaringan bawah tanah harus menyusup ke menara korporasi terapung untuk memulihkan memori adiknya sebelum gerhana matahari buatan memadamkan seluruh kota.",
    posterUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    genres: ["Sci-Fi", "Action", "Thriller"],
    releaseYear: 2025,
    rating: 8.9,
    duration: "2j 18m",
    cast: ["Reza Rahadian", "Tara Basro", "Iko Uwais", "Marsha Timothy"],
    featured: true,
    popularity: 98,
    createdAt: "2025-11-10T08:00:00.000Z",
  },
  {
    id: "the-silent-harbor",
    title: "The Silent Harbor",
    type: "series",
    synopsis:
      "Ketika kapal kargo tanpa awak berlabuh di pelabuhan kecil yang diselimuti kabut abadi, seorang detektif pesisir menemukan konspirasi puluhan tahun yang menghubungkan seluruh penduduk kota.",
    posterUrl:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80",
    genres: ["Mystery", "Crime", "Drama"],
    releaseYear: 2025,
    rating: 9.1,
    duration: "2 Season",
    cast: ["Nicholas Saputra", "Putri Marino", "Abimana Aryasatya", "Christine Hakim"],
    featured: true,
    popularity: 95,
    createdAt: "2025-10-28T10:00:00.000Z",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Kabut Pelabuhan",
        episodes: [
          {
            id: "sh-s1-e1",
            episodeNumber: 1,
            title: "Kapal Tanpa Nama",
            duration: "52m",
            synopsis:
              "Sebuah kapal kargo muncul di dermaga tua tanpa kru. Detektif Ardi menemukan buku harian misterius di ruang kapten.",
          },
          {
            id: "sh-s1-e2",
            episodeNumber: 2,
            title: "Jejak di Mercusuar",
            duration: "48m",
            synopsis:
              "Penjaga mercusuar mengaku melihat sinyal cahaya aneh seminggu sebelum kapal berlabuh.",
          },
          {
            id: "sh-s1-e3",
            episodeNumber: 3,
            title: "Arsip Tahun 1998",
            duration: "55m",
            synopsis:
              "Penyelidikan membawa Ardi dan Rina ke arsip kota yang terbakar sebagian dua dekade lalu.",
          },
          {
            id: "sh-s1-e4",
            episodeNumber: 4,
            title: "Pasang Surut",
            duration: "58m",
            synopsis:
              "Rahasia terbesar walikota terungkap saat badai memutus akses jalan menuju pelabuhan.",
          },
        ],
      },
      {
        seasonNumber: 2,
        title: "Season 2: Gema Samudra",
        episodes: [
          {
            id: "sh-s2-e1",
            episodeNumber: 1,
            title: "Kembali ke Dermaga",
            duration: "50m",
            synopsis:
              "Enam bulan setelah tragedi, pesan radio misterius kembali terdengar dari frekuensi laut dalam.",
          },
          {
            id: "sh-s2-e2",
            episodeNumber: 2,
            title: "Saksi Bisu",
            duration: "49m",
            synopsis:
              "Seorang penyintas yang lama dianggap hilang muncul di kota dengan membawa kunci brankas.",
          },
          {
            id: "sh-s2-e3",
            episodeNumber: 3,
            title: "Titik Nol",
            duration: "61m",
            synopsis:
              "Pertarungan terakhir untuk membongkar jaringan penyelundupan di bawah laut utara.",
          },
        ],
      },
    ],
  },
  {
    id: "crimson-orbit",
    title: "Crimson Orbit",
    type: "movie",
    synopsis:
      "Misi penyelamatan stasiun luar angkasa berubah menjadi perlombaan melawan waktu ketika badai radiasi memutus komunikasi dengan Bumi dan oksigen hanya tersisa untuk delapan jam.",
    posterUrl:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    genres: ["Sci-Fi", "Thriller", "Adventure"],
    releaseYear: 2024,
    rating: 8.5,
    duration: "2j 04m",
    cast: ["Clara Vance", "Marcus Chen", "Elena Rostova"],
    featured: false,
    popularity: 91,
    createdAt: "2025-09-15T12:00:00.000Z",
  },
  {
    id: "chronicles-of-veloria",
    title: "Chronicles of Veloria",
    type: "series",
    synopsis:
      "Di kerajaan yang terpecah oleh sihir kuno, seorang pembuat peta muda menemukan kompas yang menunjuk ke benteng hilang dan membangkitkan aliansi lama para penjaga langit.",
    posterUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    genres: ["Fantasy", "Adventure", "Drama"],
    releaseYear: 2025,
    rating: 8.7,
    duration: "1 Season",
    cast: ["Anya Geraldine", "Bryan Domani", "Lukman Sardi"],
    featured: true,
    popularity: 89,
    createdAt: "2025-11-02T09:30:00.000Z",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Kompas Aether",
        episodes: [
          {
            id: "cv-s1-e1",
            episodeNumber: 1,
            title: "Peta yang Terlarang",
            duration: "54m",
            synopsis:
              "Lira menemukan gulungan peta kuno di perpustakaan istana yang seharusnya sudah musnah.",
          },
          {
            id: "cv-s1-e2",
            episodeNumber: 2,
            title: "Penyeberangan Kabut",
            duration: "51m",
            synopsis:
              "Perjalanan melintasi Lembah Abu mempertemukan Lira dengan kesatria pengasingan.",
          },
          {
            id: "cv-s1-e3",
            episodeNumber: 3,
            title: "Api di Menara Timur",
            duration: "57m",
            synopsis:
              "Pasukan bayangan mengepung kota perbatasan tepat saat gerbang langit mulai terbuka.",
          },
        ],
      },
    ],
  },
  {
    id: "midnight-atelier",
    title: "Midnight Atelier",
    type: "movie",
    synopsis:
      "Seorang pelukis restorasi menemukan pesan tersembunyi di balik kanvas abad ke-19 yang menyeretnya ke dunia lelang seni ilegal di Paris dan Roma.",
    posterUrl:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1600&q=80",
    genres: ["Mystery", "Drama", "Thriller"],
    releaseYear: 2024,
    rating: 8.1,
    duration: "1j 56m",
    cast: ["Dian Sastrowardoyo", "Adipati Dolken", "Laurent Moreau"],
    featured: false,
    popularity: 82,
    createdAt: "2025-08-20T14:00:00.000Z",
  },
  {
    id: "neon-drift-protocol",
    title: "Neon Drift Protocol",
    type: "movie",
    synopsis:
      "Pembalap jalanan di sirkuit bawah tanah Tokyo dipaksa menjadi kurir untuk sindikat teknologi setelah mobil modifikasinya menjadi satu-satunya kunci enkripsi data militer.",
    posterUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    genres: ["Action", "Crime", "Thriller"],
    releaseYear: 2025,
    rating: 8.4,
    duration: "1j 59m",
    cast: ["Kenji Sato", "Joe Taslim", "Rina Sawayama"],
    featured: false,
    popularity: 94,
    createdAt: "2025-11-18T11:15:00.000Z",
  },
  {
    id: "echoes-of-autumn",
    title: "Echoes of Autumn",
    type: "movie",
    synopsis:
      "Dua musisi yang berpisah satu dekade lalu kembali bertemu di sebuah festival musik independen di Kyoto, membuka kembali kenangan dan lagu yang belum pernah selesai mereka tulis.",
    posterUrl:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
    genres: ["Romance", "Drama"],
    releaseYear: 2023,
    rating: 8.3,
    duration: "1j 48m",
    cast: ["Maudy Ayunda", "Chicco Jerikho", "Haruka Takahashi"],
    featured: false,
    popularity: 76,
    createdAt: "2025-07-12T16:00:00.000Z",
  },
  {
    id: "glass-syndicate",
    title: "Glass Syndicate",
    type: "series",
    synopsis:
      "Serial drama kriminal tentang tiga saudara yang mewarisi perusahaan logistik keluarga, hanya untuk mengetahui bahwa pelabuhan mereka adalah pusat pencucian uang terbesar di Asia Tenggara.",
    posterUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80",
    genres: ["Crime", "Drama", "Thriller"],
    releaseYear: 2024,
    rating: 8.8,
    duration: "1 Season",
    cast: ["Oka Antara", "Hannah Al Rashid", "Ario Bayu"],
    featured: false,
    popularity: 88,
    createdAt: "2025-10-05T10:00:00.000Z",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Kontainer 44",
        episodes: [
          {
            id: "gs-s1-e1",
            episodeNumber: 1,
            title: "Warisan Berdarah",
            duration: "50m",
            synopsis:
              "Pembacaan surat wasiat berubah kacau ketika auditor independen menemukan rekening bayangan.",
          },
          {
            id: "gs-s1-e2",
            episodeNumber: 2,
            title: "Kesepakatan Malam",
            duration: "47m",
            synopsis:
              "Raka mencoba menutup jalur ilegal tanpa memicu perang terbuka dengan kartel mitra.",
          },
          {
            id: "gs-s1-e3",
            episodeNumber: 3,
            title: "Retak di Menara Kaca",
            duration: "53m",
            synopsis:
              "Pengkhianatan dari dalam keluarga memaksa mereka memilih antara keselamatan atau kekuasaan.",
          },
        ],
      },
    ],
  },
  {
    id: "starlight-express-99",
    title: "Starlight Express 99",
    type: "movie",
    synopsis:
      "Film animasi penuh warna tentang seorang gadis mekanik dan robot kecilnya yang menaiki kereta antar-bintang untuk mengembalikan suara lonceng kota mereka yang hilang.",
    posterUrl:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1600&q=80",
    genres: ["Animation", "Adventure", "Fantasy"],
    releaseYear: 2024,
    rating: 8.6,
    duration: "1j 42m",
    cast: ["Sherina Munaf", "Ringgo Agus Rahman", "Isyana Sarasvati"],
    featured: false,
    popularity: 85,
    createdAt: "2025-09-01T08:00:00.000Z",
  },
  {
    id: "hollow-sanctuary",
    title: "Hollow Sanctuary",
    type: "movie",
    synopsis:
      "Tim dokumenter yang menginap di bekas sanatorium pegunungan menyadari bahwa rekaman suara mereka menangkap percakapan yang memprediksi kejadian beberapa jam ke depan.",
    posterUrl:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    genres: ["Horror", "Mystery", "Thriller"],
    releaseYear: 2025,
    rating: 7.9,
    duration: "1j 51m",
    cast: ["Asmara Abigail", "Morgan Oey", "Shareefa Daanish"],
    featured: false,
    popularity: 84,
    createdAt: "2025-11-22T15:00:00.000Z",
  },
  {
    id: "coffee-shop-alibi",
    title: "Coffee Shop Alibi",
    type: "series",
    synopsis:
      "Komedi detektif ringan tentang barista yang kelewat observatif dan sering membantu polisi memecahkan kasus-kasus aneh di lingkungan sekitar kedai kopinya.",
    posterUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80",
    genres: ["Comedy", "Mystery", "Crime"],
    releaseYear: 2025,
    rating: 8.2,
    duration: "1 Season",
    cast: ["Ernest Prakasa", "Sissy Priscillia", "Gading Marten"],
    featured: false,
    popularity: 81,
    createdAt: "2025-11-05T13:00:00.000Z",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Espresso & Bukti",
        episodes: [
          {
            id: "csa-s1-e1",
            episodeNumber: 1,
            title: "Kasus Cangkir Retak",
            duration: "34m",
            synopsis:
              "Pelanggan tetap menghilang setelah meninggalkan catatan pesanan kopi dengan kode aneh.",
          },
          {
            id: "csa-s1-e2",
            episodeNumber: 2,
            title: "Pencuri Biji Kopi",
            duration: "32m",
            synopsis:
              "Gudang roastery lokal kebobolan tepat sebelum kompetisi barista nasional.",
          },
          {
            id: "csa-s1-e3",
            episodeNumber: 3,
            title: "Alibi Jam Sembilan",
            duration: "36m",
            synopsis:
              "Kamera CCTV kedai menjadi satu-satunya bukti untuk membebaskan seorang seniman jalanan.",
          },
        ],
      },
    ],
  },
  {
    id: "iron-horizon",
    title: "Iron Horizon",
    type: "movie",
    synopsis:
      "Pasukan penjaga perbatasan harus mempertahankan bendungan strategis selama 24 jam penuh di tengah badai salju melawan tentara bayaran bersenjata berat.",
    posterUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
    genres: ["Action", "Adventure", "Drama"],
    releaseYear: 2023,
    rating: 8.0,
    duration: "2j 11m",
    cast: ["Yayan Ruhian", "Rio Dewanto", "Julie Estelle"],
    featured: false,
    popularity: 79,
    createdAt: "2025-06-15T10:00:00.000Z",
  },
  {
    id: "quantum-archive",
    title: "Quantum Archive",
    type: "series",
    synopsis:
      "Sekelompok fisikawan menemukan cara mengirim pesan teks sejauh 48 jam ke masa lalu, memicu efek domino yang mengubah nasib kota mereka secara tak terduga.",
    posterUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
    genres: ["Sci-Fi", "Mystery", "Drama"],
    releaseYear: 2024,
    rating: 8.9,
    duration: "1 Season",
    cast: ["Vino G. Bastian", "Laura Basuki", "Dion Wiyoko"],
    featured: false,
    popularity: 92,
    createdAt: "2025-10-19T09:00:00.000Z",
    seasons: [
      {
        seasonNumber: 1,
        title: "Season 1: Paradoks 48 Jam",
        episodes: [
          {
            id: "qa-s1-e1",
            episodeNumber: 1,
            title: "Pesan dari Selasa",
            duration: "49m",
            synopsis:
              "Sebuah pesan peringatan muncul di terminal laboratorium sebelum eksperimen dijalankan.",
          },
          {
            id: "qa-s1-e2",
            episodeNumber: 2,
            title: "Variabel Manusia",
            duration: "51m",
            synopsis:
              "Salah satu anggota tim diam-diam memakai mesin untuk menyelamatkan keluarganya.",
          },
          {
            id: "qa-s1-e3",
            episodeNumber: 3,
            title: "Garis Waktu Baru",
            duration: "56m",
            synopsis:
              "Konsekuensi perubahan masa lalu mulai menghapus jejak keberadaan laboratorium itu sendiri.",
          },
        ],
      },
    ],
  },
  {
    id: "paper-lantern-street",
    title: "Paper Lantern Street",
    type: "movie",
    synopsis:
      "Kisah hangat tentang seorang koki muda yang mencoba mempertahankan restoran mie warisan neneknya di gang tua dari penggusuran proyek apartemen mewah.",
    posterUrl:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    genres: ["Drama", "Comedy", "Romance"],
    releaseYear: 2024,
    rating: 8.4,
    duration: "1j 49m",
    cast: ["Ernest Prakasa", "Meira Anastasia", "Titi Kamal"],
    featured: false,
    popularity: 77,
    createdAt: "2025-08-03T12:00:00.000Z",
  },
];
