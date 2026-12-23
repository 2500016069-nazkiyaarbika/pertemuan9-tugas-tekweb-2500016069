const CATALOG_META = [
  // === 1. WISATA (10 ITEM) ===
  {
    name: 'Candi Borobudur Sunrise Private Access',
    category: 'Wisata',
    location: 'Magelang, Jawa Tengah',
    price: 250000,
    originalPrice: 350000,
    rating: 4.9,
    reviews: 3420,
    duration: 'Berlaku 1 Hari',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=700&q=80',
    facilities: ['Akses area sunrise eksklusif', 'Pemandu sejarah bersertifikat', 'Sarapan ringan', 'Asuransi pengunjung'],
    packages: [{ name: 'Regular Morning Pass', extraPrice: 0 }, { name: 'VIP Sunrise + Breakfast', extraPrice: 175000 }]
  },
  {
    name: 'Dufan Ancol Fast Track Experience',
    category: 'Wisata',
    location: 'Jakarta Utara',
    price: 325000,
    originalPrice: 400000,
    rating: 4.7,
    reviews: 5120,
    duration: 'Berlaku 1 Hari',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=700&q=80',
    facilities: ['Akses semua wahana', 'Jalur prioritas tanpa antre', 'E-ticket instan', 'Asuransi'],
    packages: [{ name: 'Reguler Pass', extraPrice: 0 }, { name: 'Fast Track Priority', extraPrice: 225000 }]
  },
  {
    name: 'Jeep Lava Tour Merapi Sunrise',
    category: 'Wisata',
    location: 'Kaliurang, Yogyakarta',
    price: 450000,
    originalPrice: 550000,
    rating: 4.8,
    reviews: 1890,
    duration: '2.5 Jam (Per Jeep)',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=700&q=80',
    facilities: ['Kapasitas 4 orang', 'Driver sekaligus fotografer', 'Dokumentasi dasar', 'Bunker Kaliadem'],
    packages: [{ name: 'Short Route', extraPrice: 0 }, { name: 'Long Route + Sunrise', extraPrice: 200000 }]
  },
  {
    name: 'Garuda Wisnu Kencana Cultural Park',
    category: 'Wisata',
    location: 'Badung, Bali',
    price: 150000,
    originalPrice: 185000,
    rating: 4.8,
    reviews: 3200,
    duration: 'Berlaku 1 Hari',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&q=80',
    facilities: ['Tiket masuk GWK', 'Pertunjukan Tari Kecak', 'Welcome drink', 'Shuttle area dalam'],
    packages: [{ name: 'Park Admission', extraPrice: 0 }, { name: 'Ultimate + Top of Statue', extraPrice: 175000 }]
  },
  {
    name: 'Labuan Bajo & Komodo One Day Sailing',
    category: 'Wisata',
    location: 'Flores, NTT',
    price: 1350000,
    originalPrice: 1650000,
    rating: 4.9,
    reviews: 1480,
    duration: 'Full Day (06:00 - 17:00)',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=700&q=80',
    facilities: ['Speedboat AC', 'Pulau Padar & Pink Beach', 'Makan siang & alat snorkeling', 'Pemandu lokal'],
    packages: [{ name: 'Open Trip Speedboat', extraPrice: 0 }, { name: 'Private Charter Boat', extraPrice: 1200000 }]
  },
  {
    name: 'Jatim Park 2 & Batu Secret Zoo',
    category: 'Wisata',
    location: 'Batu, Jawa Timur',
    price: 170000,
    originalPrice: 210000,
    rating: 4.8,
    reviews: 2760,
    duration: 'Berlaku 1 Hari',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=700&q=80',
    facilities: ['Akses Batu Secret Zoo', 'Museum Satwa', 'Free Shuttle internal', 'Area parkir luas'],
    packages: [{ name: 'Zoo + Museum Satwa', extraPrice: 0 }, { name: 'Terusan + Eco Green Park', extraPrice: 65000 }]
  },
  {
    name: 'Taman Nasional Bromo Midnight Jeep',
    category: 'Wisata',
    location: 'Probolinggo, Jawa Timur',
    price: 550000,
    originalPrice: 680000,
    rating: 4.9,
    reviews: 4120,
    duration: '12 Jam (Midnight Tour)',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=700&q=80',
    facilities: ['Jeep 4x4 Hardtop', 'Sunrise Penanjakan 1', 'Pasir Berbisik & Bukit Teletubbies', 'Kopi hangat'],
    packages: [{ name: 'Open Trip', extraPrice: 0 }, { name: 'Private Jeep (Maks 5 org)', extraPrice: 650000 }]
  },
  {
    name: 'Nusa Penida West Island Day Tour',
    category: 'Wisata',
    location: 'Klungkung, Bali',
    price: 490000,
    originalPrice: 600000,
    rating: 4.8,
    reviews: 2890,
    duration: 'Full Day (07:30 - 17:00)',
    image: 'https://images.unsplash.com/photo-1573790387438-4da905039392?w=700&q=80',
    facilities: ['Tiket Fast Boat PP', 'Kelingking Beach & Broken Beach', 'Makan siang lokal', 'Mobil AC + Driver'],
    packages: [{ name: 'West Island Only', extraPrice: 0 }, { name: 'West + East Island Mix', extraPrice: 200000 }]
  },
  {
    name: 'Candi Prambanan & Ratu Boko Sunset',
    category: 'Wisata',
    location: 'Sleman, Yogyakarta',
    price: 110000,
    originalPrice: 145000,
    rating: 4.8,
    reviews: 3150,
    duration: 'Berlaku 1 Hari',
    image: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?w=700&q=80',
    facilities: ['Tiket masuk terusan 2 candi', 'Free shuttle Prambanan–Ratu Boko', 'Audio guide', 'Asuransi'],
    packages: [{ name: 'Terusan Reguler', extraPrice: 0 }, { name: 'Include Sendratari Ramayana', extraPrice: 190000 }]
  },
  {
    name: 'Raja Ampat Piaynemo Island Hopping',
    category: 'Wisata',
    location: 'Raja Ampat, Papua Barat',
    price: 1850000,
    originalPrice: 2250000,
    rating: 5.0,
    reviews: 920,
    duration: 'Full Day Sailing',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=700&q=80',
    facilities: ['Speedboat twin engine', 'Puncak Piaynemo & Telaga Bintang', 'Alat snorkeling lengkap', 'Makan siang'],
    packages: [{ name: 'Shared Speedboat', extraPrice: 0 }, { name: 'Private Luxury Boat', extraPrice: 1500000 }]
  },

  // === 2. HOTEL & RESORT (10 ITEM) ===
  {
    name: 'Hotel Tentrem Yogyakarta',
    category: 'Hotel',
    location: 'Sleman, Yogyakarta',
    price: 1850000,
    originalPrice: 2250000,
    rating: 4.9,
    reviews: 1540,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
    facilities: ['Sarapan 2 orang', 'Kolam renang outdoor', 'Wi-Fi cepat', 'Gratis pembatalan'],
    packages: [{ name: 'Deluxe Room', extraPrice: 0 }, { name: 'Executive Suite', extraPrice: 950000 }]
  },
  {
    name: 'The Trans Luxury Hotel Bandung',
    category: 'Hotel',
    location: 'Bandung, Jawa Barat',
    price: 1650000,
    originalPrice: 1980000,
    rating: 4.8,
    reviews: 2110,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80',
    facilities: ['Kamar Deluxe Premier', 'White sandy pool', 'Sarapan 2 orang', 'Resepsionis 24 jam'],
    packages: [{ name: 'Premier Room', extraPrice: 0 }, { name: 'Celebrity Suite', extraPrice: 1100000 }]
  },
  {
    name: 'Ubud Serenity Private Pool Villa',
    category: 'Hotel',
    location: 'Ubud, Bali',
    price: 2400000,
    originalPrice: 3100000,
    rating: 4.9,
    reviews: 980,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80',
    facilities: ['Private pool view sawah', 'Floating breakfast', 'Antar-jemput area Ubud', 'Spa voucher 15%'],
    packages: [{ name: 'One Bedroom Villa', extraPrice: 0 }, { name: 'Two Bedroom + Spa', extraPrice: 1500000 }]
  },
  {
    name: 'Hotel Indonesia Kempinski Jakarta',
    category: 'Hotel',
    location: 'Jakarta Pusat',
    price: 2650000,
    originalPrice: 3200000,
    rating: 4.9,
    reviews: 1730,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
    facilities: ['View Bundaran HI', 'Infinity pool rooftop', 'Akses langsung mall', 'Gym & Sauna'],
    packages: [{ name: 'Deluxe City View', extraPrice: 0 }, { name: 'Executive Grand Room', extraPrice: 850000 }]
  },
  {
    name: 'Bobocabin Ranca Upas Ciwidey',
    category: 'Hotel',
    location: 'Bandung Selatan',
    price: 680000,
    originalPrice: 850000,
    rating: 4.7,
    reviews: 1290,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700&q=80',
    facilities: ['Smart cabin dengan B-Pad', 'View hutan pinus', 'Area api unggun', 'Perlengkapan BBQ'],
    packages: [{ name: 'Standard Cabin', extraPrice: 0 }, { name: 'Deluxe Cabin + BBQ Set', extraPrice: 250000 }]
  },
  {
    name: 'Padma Resort Uluwatu Ocean View',
    category: 'Hotel',
    location: 'Uluwatu, Bali',
    price: 2950000,
    originalPrice: 3500000,
    rating: 4.9,
    reviews: 1120,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
    facilities: ['Infinity pool tebing laut', 'Sunset cocktail', 'Fitness center', 'Kids club'],
    packages: [{ name: 'Premier Ocean View', extraPrice: 0 }, { name: 'Terrace Suite', extraPrice: 1250000 }]
  },
  {
    name: 'The Langham SCBD Jakarta',
    category: 'Hotel',
    location: 'Jakarta Selatan',
    price: 3400000,
    originalPrice: 4100000,
    rating: 4.9,
    reviews: 890,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=80',
    facilities: ['Indoor rooftop infinity pool', 'Afternoon tea lounge', 'Spa mewah', 'Valet parking'],
    packages: [{ name: 'Deluxe Skyline', extraPrice: 0 }, { name: 'Club Room + Lounge', extraPrice: 1300000 }]
  },
  {
    name: 'Garrya Bianti Yogyakarta Resort',
    category: 'Hotel',
    location: 'Sleman, Yogyakarta',
    price: 2150000,
    originalPrice: 2650000,
    rating: 4.9,
    reviews: 640,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=700&q=80',
    facilities: ['Riverfront wellness resort', 'Private plunge pool', 'Sarapan sehat organik', 'Yoga pagi'],
    packages: [{ name: 'Riverfront Villa', extraPrice: 0 }, { name: 'Pool Villa Suite', extraPrice: 800000 }]
  },
  {
    name: 'The Apurva Kempinski Bali',
    category: 'Hotel',
    location: 'Nusa Dua, Bali',
    price: 3850000,
    originalPrice: 4600000,
    rating: 5.0,
    reviews: 2340,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80',
    facilities: ['Pantai privat Nusa Dua', 'Akses restoran bawah laut', 'Butler service', 'Sarapan mewah'],
    packages: [{ name: 'Grand Deluxe Ocean', extraPrice: 0 }, { name: 'Cliff Private Pool Suite', extraPrice: 2100000 }]
  },
  {
    name: 'JW Marriott Hotel Surabaya',
    category: 'Hotel',
    location: 'Surabaya Pusat',
    price: 1350000,
    originalPrice: 1650000,
    rating: 4.8,
    reviews: 1920,
    duration: 'Per Malam',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700&q=80',
    facilities: ['Lokasi pusat kota', 'Kolam renang tropis', 'Gym 24 jam', 'Sarapan prasmanan'],
    packages: [{ name: 'Deluxe Room', extraPrice: 0 }, { name: 'Executive Floor', extraPrice: 550000 }]
  },

  // === 3. TRANSPORTASI (10 ITEM) ===
  {
    name: 'Kereta Eksekutif Argo Dwipangga',
    category: 'Transportasi',
    location: 'Gambir (GMR) → Yogyakarta (YK)',
    price: 490000,
    originalPrice: 550000,
    rating: 4.8,
    reviews: 4320,
    duration: '6 Jam 25 Menit',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=700&q=80',
    facilities: ['Kursi reclining luas', 'Stop kontak tiap kursi', 'AC & selimut', 'Layanan makan di kereta'],
    packages: [{ name: 'Eksekutif Subclass A', extraPrice: 0 }, { name: 'Luxury Sleeper Seat', extraPrice: 550000 }]
  },
  {
    name: 'Penerbangan Jakarta → Bali (Direct)',
    category: 'Transportasi',
    location: 'CGK → DPS',
    price: 1120000,
    originalPrice: 1380000,
    rating: 4.8,
    reviews: 6100,
    duration: '1 Jam 55 Menit',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=700&q=80',
    facilities: ['Bagasi kabin 7 kg', 'Bagasi tercatat 20 kg', 'Snack & minuman', 'Check-in online'],
    packages: [{ name: 'Economy Class', extraPrice: 0 }, { name: 'Business Class', extraPrice: 1650000 }]
  },
  {
    name: 'Kereta Cepat Whoosh Jakarta–Bandung',
    category: 'Transportasi',
    location: 'Halim → Padalarang / Tegalluar',
    price: 250000,
    originalPrice: 300000,
    rating: 4.9,
    reviews: 5200,
    duration: '45 Menit',
    image: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?w=700&q=80',
    facilities: ['Kecepatan 350 km/jam', 'Free Feeder Train ke Bandung', 'Wi-Fi on board', 'Kursi ekstra nyaman'],
    packages: [{ name: 'Premium Economy', extraPrice: 0 }, { name: 'First Class', extraPrice: 350000 }]
  },
  {
    name: 'Penerbangan Jakarta → Singapura',
    category: 'Transportasi',
    location: 'CGK → SIN',
    price: 1450000,
    originalPrice: 1750000,
    rating: 4.9,
    reviews: 4890,
    duration: '1 Jam 45 Menit',
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=700&q=80',
    facilities: ['Full service carrier', 'Bagasi 25 kg', 'In-flight entertainment', 'Meal included'],
    packages: [{ name: 'Economy Flexi', extraPrice: 0 }, { name: 'Business Lounge Access', extraPrice: 1900000 }]
  },
  {
    name: 'Executive Shuttle Jakarta ↔ Bandung',
    category: 'Transportasi',
    location: 'Semanggi → Dipatiukur',
    price: 145000,
    originalPrice: 175000,
    rating: 4.6,
    reviews: 3450,
    duration: '3 Jam Estimasi',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=700&q=80',
    facilities: ['Captain seat ergonomis', 'Air mineral gratis', 'USB charging port', 'Berangkat tiap jam'],
    packages: [{ name: 'Regular Shuttle', extraPrice: 0 }, { name: 'Executive Captain Seat', extraPrice: 45000 }]
  },
  {
    name: 'Private Car Charter & Driver Jogja',
    category: 'Transportasi',
    location: 'Yogyakarta & Sekitarnya',
    price: 450000,
    originalPrice: 550000,
    rating: 4.8,
    reviews: 1640,
    duration: '12 Jam Pemakaian',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=700&q=80',
    facilities: ['Driver berpengalaman', 'Unit bersih & wangi', 'Termasuk BBM dalam kota', 'Jemput stasiun/bandara'],
    packages: [{ name: 'City Car / MPV', extraPrice: 0 }, { name: 'Innova Zenix Hybrid', extraPrice: 350000 }]
  },
  {
    name: 'Penerbangan Yogyakarta → Jakarta',
    category: 'Transportasi',
    location: 'YIA → CGK',
    price: 890000,
    originalPrice: 1100000,
    rating: 4.7,
    reviews: 3820,
    duration: '1 Jam 15 Menit',
    image: 'https://images.unsplash.com/photo-1540339832862-474599807836?w=700&q=80',
    facilities: ['Bagasi kabin 7 kg', 'Bagasi tercatat 20 kg', 'Jadwal pagi–malam', 'Reschedule fleksibel'],
    packages: [{ name: 'Economy Class', extraPrice: 0 }, { name: 'Priority Seat + Meal', extraPrice: 280000 }]
  },
  {
    name: 'Kereta Argo Bromo Anggrek',
    category: 'Transportasi',
    location: 'Gambir (GMR) → Surabaya (SBI)',
    price: 590000,
    originalPrice: 680000,
    rating: 4.8,
    reviews: 2940,
    duration: '8 Jam 5 Menit',
    image: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?w=700&q=80',
    facilities: ['Gerbong eksekutif terbaru', 'Ruang makan modern', 'Toilet bersih', 'Bantal & selimut'],
    packages: [{ name: 'Eksekutif', extraPrice: 0 }, { name: 'Compartment Suite', extraPrice: 1200000 }]
  },
  {
    name: 'Airport Transfer VIP Bandara Ngurah Rai',
    category: 'Transportasi',
    location: 'DPS → Seminyak / Ubud / Nusa Dua',
    price: 220000,
    originalPrice: 280000,
    rating: 4.9,
    reviews: 1750,
    duration: 'Sekali Jalan',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=700&q=80',
    facilities: ['Meet & greet papan nama', 'Free waiting 60 menit', 'Air mineral dingin', 'Driver berbahasa Inggris'],
    packages: [{ name: 'Standard Sedan/MPV', extraPrice: 0 }, { name: 'Toyota Alphard VIP', extraPrice: 950000 }]
  },
  {
    name: 'Fast Boat Sanur → Gili Trawangan',
    category: 'Transportasi',
    location: 'Bali → Lombok',
    price: 420000,
    originalPrice: 520000,
    rating: 4.6,
    reviews: 1410,
    duration: '2 Jam 30 Menit',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80',
    facilities: ['Kabin ber-AC & Sun Deck', 'Jaket pelampung standar internasional', 'Bagasi 20 kg', 'Asuransi laut'],
    packages: [{ name: 'One Way Ticket', extraPrice: 0 }, { name: 'Return Ticket (PP)', extraPrice: 360000 }]
  },

  // === 4. EXPERIENCE & KULINER (10 ITEM) ===
  {
    name: 'Fine Dining Sunset di Jimbaran Bay',
    category: 'Experience',
    location: 'Jimbaran, Bali',
    price: 380000,
    originalPrice: 460000,
    rating: 4.8,
    reviews: 2150,
    duration: '2 Jam Dinner',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
    facilities: ['Seafood platter lengkap', 'Meja tepi pantai', 'Welcome mocktail', 'Live acoustic music'],
    packages: [{ name: 'Couple Set Menu', extraPrice: 0 }, { name: 'Premium Lobster Set', extraPrice: 300000 }]
  },
  {
    name: 'Workshop Membatik Tulis Tradisional',
    category: 'Experience',
    location: 'Kotagede, Yogyakarta',
    price: 185000,
    originalPrice: 230000,
    rating: 4.9,
    reviews: 840,
    duration: '3 Jam Sesi',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=700&q=80',
    facilities: ['Alat canting & malam lengkap', 'Kain mori dibawa pulang', 'Instruktur pengrajin', 'Wedang uwuh'],
    packages: [{ name: 'Sapu Tangan Batik', extraPrice: 0 }, { name: 'Selendang Sutra Batik', extraPrice: 165000 }]
  },
  {
    name: 'Balinese Luxury Herbal Spa Retreat',
    category: 'Experience',
    location: 'Seminyak, Bali',
    price: 420000,
    originalPrice: 520000,
    rating: 4.9,
    reviews: 1320,
    duration: '90 Menit',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700&q=80',
    facilities: ['Aromatherapy massage', 'Flower bath hangat', 'Teh jahe organik', 'Ruang privat'],
    packages: [{ name: '90 Menit Massage', extraPrice: 0 }, { name: '120 Menit + Scrub & Bath', extraPrice: 210000 }]
  },
  {
    name: 'Jakarta Night Heritage Walking Tour',
    category: 'Experience',
    location: 'Kota Tua, Jakarta',
    price: 120000,
    originalPrice: 150000,
    rating: 4.7,
    reviews: 910,
    duration: '2.5 Jam',
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=700&q=80',
    facilities: ['Pemandu sejarah profesional', 'Wireless headset', 'Tiket masuk museum', 'Kopi susu legendaris'],
    packages: [{ name: 'Group Tour', extraPrice: 0 }, { name: 'Private Tour + Dinner', extraPrice: 180000 }]
  },
  {
    name: 'Coffee Tasting & Roasting Class',
    category: 'Experience',
    location: 'Dago, Bandung',
    price: 210000,
    originalPrice: 260000,
    rating: 4.8,
    reviews: 670,
    duration: '2 Jam Workshop',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80',
    facilities: ['Cupping 5 biji kopi Nusantara', 'Seduh V60 & AeroPress', 'Free 100gr roasted beans', 'Pastry'],
    packages: [{ name: 'Basic Tasting Class', extraPrice: 0 }, { name: 'Barista Latte Art Class', extraPrice: 140000 }]
  },
  {
    name: 'Yacht Sunset Cruise Benoa Harbour',
    category: 'Experience',
    location: 'Benoa, Bali',
    price: 890000,
    originalPrice: 1150000,
    rating: 4.9,
    reviews: 1180,
    duration: '3 Jam Cruise',
    image: 'https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=700&q=80',
    facilities: ['Deck lounge mewah', 'Canape & dinner buffet', 'Live DJ acoustic', 'Asuransi laut'],
    packages: [{ name: 'Main Deck Seat', extraPrice: 0 }, { name: 'VIP Upper Deck Sofa', extraPrice: 450000 }]
  },
  {
    name: 'Omakase Japanese Dinner Experience',
    category: 'Experience',
    location: 'Senopati, Jakarta Selatan',
    price: 950000,
    originalPrice: 1200000,
    rating: 4.9,
    reviews: 540,
    duration: '12-Course Tasting',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&q=80',
    facilities: ['12 sajian chef pilihan', 'Bahan impor segar dari Jepang', 'Matcha welcome tea', 'Counter seat'],
    packages: [{ name: 'Lunch Omakase', extraPrice: 0 }, { name: 'Premium Dinner Course', extraPrice: 450000 }]
  },
  {
    name: 'Pottery & Ceramic Wheel Workshop',
    category: 'Experience',
    location: 'Kasongan, Yogyakarta',
    price: 175000,
    originalPrice: 220000,
    rating: 4.8,
    reviews: 760,
    duration: '2 Jam Sesi',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=700&q=80',
    facilities: ['Tanah liat 1 kg & meja putar', 'Apron & alat lengkap', 'Bimbingan pengrajin', 'Pembakaran 1 karya'],
    packages: [{ name: 'Handbuilding Class', extraPrice: 0 }, { name: 'Wheel Throwing + Glazing', extraPrice: 95000 }]
  },
  {
    name: 'Private Cooking Class Kuliner Bali',
    category: 'Experience',
    location: 'Ubud, Bali',
    price: 340000,
    originalPrice: 420000,
    rating: 4.9,
    reviews: 1090,
    duration: '4 Jam (Termasuk Pasar)',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80',
    facilities: ['Tur belanja pasar tradisional', 'Masak 5 menu autentik Bali', 'Buku resep eksklusif', 'Makan hasil masakan'],
    packages: [{ name: 'Morning Session', extraPrice: 0 }, { name: 'Private Family Class', extraPrice: 250000 }]
  },
  {
    name: 'Paragliding Tandem Timbis Cliff',
    category: 'Experience',
    location: 'Uluwatu, Bali',
    price: 750000,
    originalPrice: 950000,
    rating: 4.9,
    reviews: 1430,
    duration: '15-20 Menit Terbang',
    image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=700&q=80',
    facilities: ['Pilot tandem berlisensi', 'Peralatan safety standar', 'GoPro video & foto', 'Asuransi penerbangan'],
    packages: [{ name: 'Standard Flight', extraPrice: 0 }, { name: 'Sunset Flight + Video Edit', extraPrice: 250000 }]
  }
];

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=40';

export const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
};

export async function fetchAllTickets() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Gagal mengambil data katalog dari API');
  const posts = await res.json();

  return posts.map((post, index) => {
    const meta = CATALOG_META[index % CATALOG_META.length];
    return {
      id: post.id,
      name: meta.name,
      category: meta.category,
      location: meta.location,
      price: meta.price,
      originalPrice: meta.originalPrice,
      rating: meta.rating,
      reviews: meta.reviews,
      duration: meta.duration,
      image: meta.image,
      facilities: meta.facilities,
      packages: meta.packages,
      description: `Nikmati pengalaman tak terlupakan bersama ${meta.name}. Terkurasi khusus oleh VOYAGE. dengan konfirmasi instan dan e-ticket resmi. ${post.body.replace(/\n/g, ' ')}.`
    };
  });
}

export async function fetchTicketById(id) {
  const all = await fetchAllTickets();
  return all.find((item) => item.id === Number(id)) || null;
}

export const getSavedBookings = () => {
  try {
    return JSON.parse(localStorage.getItem('voyage_bookings')) || [];
  } catch {
    return [];
  }
};

export const saveBooking = (booking) => {
  const current = getSavedBookings();
  localStorage.setItem('voyage_bookings', JSON.stringify([booking, ...current]));
};

export const deleteBooking = (code) => {
  const updated = getSavedBookings().filter((b) => b.code !== code);
  localStorage.setItem('voyage_bookings', JSON.stringify(updated));
  return updated;
};