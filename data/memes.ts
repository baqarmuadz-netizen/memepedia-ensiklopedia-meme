import type { Meme } from '@/lib/types'

// Konten utama ditulis dalam ID + EN. PT/ES otomatis jatuh ke EN sampai diterjemahkan.
export const memes: Meme[] = [
  {
    id: 'tung-tung-tung-sahur',
    nama: 'Tung Tung Tung Sahur',
    tahun: 2025,
    kategori: ['global', 'hiburan', 'meme-daerah'],
    genre: ['absurd', 'audio', 'global'],
    gambar_url: '/images/tung-tung-tung-sahur.png',
    kredit: 'Ilustrasi pengganti oleh Memepedia. Karakter asli: kreator TikTok anonim, tren "Italian Brainrot" (2025).',
    arsip_teks: {
      id: 'Sosok balok kayu berwajah datar dengan mata bulat besar, memegang pemukul kayu, berdiri di jalan kampung saat dini hari.',
      en: 'A blank-faced wooden log figure with big round eyes, holding a wooden bat, standing on a village street before dawn.',
    },
    asal_usul: {
      id: 'Muncul di TikTok awal 2025 sebagai bagian dari gelombang karakter AI "Italian Brainrot". Bedanya, suaranya mengambil tradisi Indonesia: membangunkan warga untuk sahur dengan memukul kentongan sambil berteriak "tung tung tung… sahur!".',
      en: 'Appeared on TikTok in early 2025 as part of the AI-generated "Italian Brainrot" character wave. Unlike the others, its audio borrows an Indonesian Ramadan tradition: waking neighbors for the pre-dawn meal (sahur) by beating a wooden drum and chanting "tung tung tung… sahur!".',
    },
    konteks: {
      id: 'Karakter ini viral global, tapi akarnya sangat lokal. Banyak penonton luar negeri tidak tahu soal sahur, sehingga meme ini sering jadi pintu masuk orang mengenal tradisi Ramadan di Indonesia.',
      en: 'The character went global, but its roots are very local. Many international viewers had never heard of sahur, so the meme often became their first introduction to Indonesian Ramadan customs.',
    },
    makna_gaul: {
      id: 'Pure brainrot, bestie. Gak ada maknanya dan justru itu intinya — makin random makin nempel di kepala. Bonus: jadi soundtrack resmi bangunin temen yang ketiduran.',
      en: 'Pure brainrot, bestie. It means nothing and that is the whole point — the more random, the more it sticks. Bonus: the official soundtrack for waking up a sleepy friend.',
    },
    makna_ortu: {
      id: 'Ini lelucon yang sengaja dibuat aneh dan tidak masuk akal. Anak-anak menyukainya karena bunyinya berulang dan mudah ditiru, mirip lagu anak-anak. Suaranya meniru tradisi membangunkan orang untuk sahur.',
      en: 'This is a joke that is intentionally strange and nonsensical. Kids enjoy it because the sound is repetitive and easy to copy, like a nursery rhyme. The audio imitates the tradition of waking people for the pre-dawn Ramadan meal.',
    },
    kapan_dipakai: [
      { id: 'Membangunkan teman atau keluarga, terutama saat bulan puasa.', en: 'Waking up friends or family, especially during Ramadan.' },
      { id: 'Merespons sesuatu yang sangat random atau tidak masuk akal.', en: 'Reacting to something extremely random or nonsensical.' },
      { id: 'Sebagai sound latar video lucu di TikTok/Reels.', en: 'As a background sound for funny TikTok/Reels videos.' },
    ],
    variasi: [
      { id: 'Versi "battle" melawan karakter brainrot lain seperti Tralalero Tralala.', en: '"Battle" edits against other brainrot characters like Tralalero Tralala.' },
      { id: 'Remix musik dan versi dubbing berbagai bahasa.', en: 'Music remixes and dubbed versions in many languages.' },
      { id: 'Mainan, gantungan kunci, dan karakter game buatan penggemar.', en: 'Fan-made toys, keychains, and game characters.' },
    ],
    status: 'aktif',
    tag: ['brainrot', 'ramadan', 'sahur', 'ai', 'tiktok', 'indonesia'],
    terkait: ['rickroll', 'doge'],
    trending: 98,
  },
  {
    id: 'doge',
    nama: 'Doge',
    tahun: 2013,
    kategori: ['hewan', 'global'],
    genre: ['wholesome', 'global'],
    gambar_url: '/images/doge.jpg',
    kredit: 'Foto: Atsuko Sato, blog Kabosu (2010). Anjing: Kabosu (2005–2024).',
    arsip_teks: {
      id: 'Anjing Shiba Inu bernama Kabosu duduk di sofa, melirik ke samping kamera dengan ekspresi curiga sekaligus lucu.',
      en: 'A Shiba Inu named Kabosu sitting on a couch, side-eyeing the camera with a suspicious yet adorable expression.',
    },
    asal_usul: {
      id: 'Foto Kabosu diunggah pemiliknya, guru TK asal Jepang Atsuko Sato, di blog pribadinya pada 2010. Pada 2013 foto itu meledak di Tumblr dan Reddit dengan tambahan teks berwarna-warni berfont Comic Sans.',
      en: 'The photo of Kabosu was posted by her owner, Japanese kindergarten teacher Atsuko Sato, on her personal blog in 2010. In 2013 it exploded on Tumblr and Reddit with colorful Comic Sans captions added.',
    },
    konteks: {
      id: 'Doge melahirkan gaya bahasa "such wow, very amaze" yang meniru isi kepala anjing. Meme ini bahkan menginspirasi mata uang kripto Dogecoin. Kabosu wafat pada Mei 2024 dan dikenang sebagai salah satu hewan paling terkenal di internet.',
      en: 'Doge created the "such wow, very amaze" speech style, imitating a dog\'s inner monologue. It even inspired the Dogecoin cryptocurrency. Kabosu passed away in May 2024 and is remembered as one of the internet\'s most famous animals.',
    },
    makna_gaul: {
      id: 'Very meme. Much legend. Wow. Ini OG-nya meme hewan — side-eye paling ikonik sepanjang masa. Respect buat Kabosu, rest in pupper.',
      en: 'Very meme. Much legend. Wow. The OG animal meme — the most iconic side-eye of all time. Respect to Kabosu, rest in pupper.',
    },
    makna_ortu: {
      id: 'Foto anjing lucu yang ditambahi kalimat pendek dengan tata bahasa sengaja dibuat salah, seolah-olah anjingnya sedang berbicara. Tujuannya sekadar menghibur dan terasa hangat.',
      en: 'A cute dog photo with short phrases in deliberately broken grammar, as if the dog were talking. It is simply meant to be fun and heartwarming.',
    },
    kapan_dipakai: [
      { id: 'Mengekspresikan kekaguman secara jenaka ("wow, keren sekali").', en: 'Expressing amazement playfully ("wow, so cool").' },
      { id: 'Menanggapi sesuatu yang lucu tanpa nada sinis.', en: 'Responding to something funny without being sarcastic.' },
    ],
    variasi: [
      { id: 'Cheems & Swole Doge — versi lemah vs. kekar.', en: 'Cheems & Swole Doge — the weak vs. buff versions.' },
      { id: 'Logo Dogecoin.', en: 'The Dogecoin logo.' },
      { id: 'Teks "such X, very Y, wow" di berbagai foto.', en: '"such X, very Y, wow" captions on all kinds of photos.' },
    ],
    status: 'klasik',
    tag: ['shiba-inu', 'anjing', 'kabosu', 'comic-sans', 'dogecoin'],
    terkait: ['woman-yelling-at-cat', 'tung-tung-tung-sahur'],
    trending: 74,
  },
  {
    id: 'this-is-fine',
    nama: 'This Is Fine',
    tahun: 2016,
    kategori: ['global', 'hiburan', 'politik'],
    genre: ['dark-humor', 'reaction', 'global'],
    gambar_url: '/images/this-is-fine.jpg',
    kredit: 'Komik "On Fire" karya KC Green, seri Gunshow (2013).',
    arsip_teks: {
      id: 'Dua panel kartun: seekor anjing bertopi duduk di meja dengan secangkir kopi di ruangan yang terbakar, lalu tersenyum dan berkata "This is fine."',
      en: 'Two cartoon panels: a dog in a hat sits at a table with a cup of coffee in a burning room, then smiles and says "This is fine."',
    },
    asal_usul: {
      id: 'Berasal dari komik "On Fire" karya KC Green di webkomik Gunshow (2013). Dua panel pertamanya mulai menyebar luas sebagai meme sekitar 2016.',
      en: 'Comes from KC Green\'s comic "On Fire" in the webcomic Gunshow (2013). Its first two panels spread widely as a meme around 2016.',
    },
    konteks: {
      id: 'Pada 2016 meme ini dipakai untuk menggambarkan suasana politik dan berita yang terasa kacau. Sejak itu ia jadi simbol universal untuk "pura-pura tenang saat semuanya berantakan".',
      en: 'In 2016 it was used to describe a political and news climate that felt chaotic. It has since become a universal symbol of "pretending to be calm while everything falls apart".',
    },
    makna_gaul: {
      id: 'Deadline numpuk, grup chat chaos, saldo tinggal 12 ribu — tapi kita senyum aja. Copium level dewa.',
      en: 'Deadlines piling up, group chat in chaos, bank balance near zero — but we just smile. God-tier copium.',
    },
    makna_ortu: {
      id: 'Menggambarkan seseorang yang berpura-pura baik-baik saja padahal situasinya sedang buruk. Biasanya dipakai sebagai sindiran halus atau menertawakan diri sendiri.',
      en: 'Shows someone pretending everything is okay when the situation is clearly bad. Usually used as gentle irony or to laugh at oneself.',
    },
    kapan_dipakai: [
      { id: 'Saat pekerjaan atau tugas menumpuk tapi kamu memilih santai.', en: 'When work piles up but you choose to stay chill.' },
      { id: 'Mengomentari situasi kacau secara satir.', en: 'Commenting satirically on a chaotic situation.' },
    ],
    variasi: [
      { id: 'Versi lanjutan di mana anjingnya meleleh — komik aslinya.', en: 'The continuation where the dog melts — the original comic.' },
      { id: 'Edit dengan ruangan diganti kantor, sekolah, atau dunia.', en: 'Edits replacing the room with an office, school, or the planet.' },
    ],
    status: 'klasik',
    tag: ['api', 'anjing', 'kc-green', 'stres', 'denial'],
    terkait: ['roll-safe', 'expanding-brain'],
    trending: 81,
  },
  {
    id: 'rickroll',
    nama: 'Rickroll',
    tahun: 2007,
    kategori: ['hiburan', 'global'],
    genre: ['audio', 'video', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Lagu "Never Gonna Give You Up" oleh Rick Astley (1987), diproduksi Stock Aitken Waterman.',
    arsip_teks: {
      id: 'Cuplikan video musik 1987: Rick Astley berjaket trench coat menari di bawah jembatan.',
      en: 'A still from the 1987 music video: Rick Astley in a trench coat dancing under a bridge.',
    },
    asal_usul: {
      id: 'Pada 2007 pengguna forum 4chan mulai menipu orang dengan tautan palsu — misalnya "trailer GTA IV" — yang ternyata membuka video "Never Gonna Give You Up" milik Rick Astley.',
      en: 'In 2007 users on the 4chan forum began tricking people with fake links — such as a "GTA IV trailer" — that actually opened Rick Astley\'s "Never Gonna Give You Up" video.',
    },
    konteks: {
      id: 'Rickroll adalah lelucon "jebakan tautan" paling terkenal di internet. Rick Astley sendiri menerimanya dengan senang hati, dan video resminya kini ditonton lebih dari satu miliar kali.',
      en: 'Rickrolling is the internet\'s most famous bait-and-switch prank. Rick Astley embraced it, and the official video now has more than a billion views.',
    },
    makna_gaul: {
      id: 'Klik link "bocoran jawaban ujian", eh malah Rick Astley joget. Kena mental, tapi lagunya enak, jadi ya udahlah.',
      en: 'You click the "leaked exam answers" link and get Rick Astley dancing. Emotional damage, but the song slaps, so whatever.',
    },
    makna_ortu: {
      id: 'Keisengan dengan cara mengirim tautan yang dijanjikan berisi sesuatu, tetapi ternyata membuka video musik lama Rick Astley. Ini lelucon ringan yang tidak berbahaya.',
      en: 'A prank where someone sends a link promising one thing, but it opens an old Rick Astley music video instead. It is a light, harmless joke.',
    },
    kapan_dipakai: [
      { id: 'Iseng ke teman lewat tautan jebakan.', en: 'Pranking friends with a disguised link.' },
      { id: 'Kode QR atau kejutan di presentasi.', en: 'Hidden in QR codes or as a presentation surprise.' },
    ],
    variasi: [
      { id: 'Duckroll — pendahulunya, gambar bebek beroda.', en: 'Duckroll — its predecessor, a picture of a duck on wheels.' },
      { id: 'Rickroll lewat lirik yang disembunyikan di teks.', en: 'Rickrolls via lyrics hidden inside text.' },
    ],
    status: 'klasik',
    tag: ['rick-astley', 'prank', 'musik', '80an', '4chan'],
    terkait: ['tung-tung-tung-sahur', 'drake-hotline-bling'],
    trending: 66,
  },
  {
    id: 'distracted-boyfriend',
    nama: 'Distracted Boyfriend',
    tahun: 2017,
    kategori: ['global', 'hiburan'],
    genre: ['reaction', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Foto stok oleh Antonio Guillem (2015).',
    arsip_teks: {
      id: 'Seorang pria berjalan dengan pacarnya, menoleh mengagumi perempuan lain yang lewat, sementara pacarnya menatapnya dengan kesal.',
      en: 'A man walking with his girlfriend turns to admire another woman passing by, while his girlfriend glares at him in disbelief.',
    },
    asal_usul: {
      id: 'Foto stok karya fotografer Spanyol Antonio Guillem yang dipotret di Girona pada 2015. Viral sebagai meme berlabel pada Agustus 2017.',
      en: 'A stock photo by Spanish photographer Antonio Guillem, shot in Girona in 2015. It went viral as a labeled meme in August 2017.',
    },
    konteks: {
      id: 'Tiga orang dalam foto diberi label untuk menggambarkan godaan: hal lama yang setia, hal baru yang menarik perhatian, dan kita yang plin-plan.',
      en: 'The three people get labels to illustrate temptation: the loyal old thing, the shiny new thing, and our fickle selves.',
    },
    makna_gaul: {
      id: 'Kamu: "fokus skripsi". Otakmu: noleh ke hobi baru, drakor baru, game baru. Skripsimu: 😐',
      en: 'You: "focusing on my thesis." Your brain: turns to a new hobby, new show, new game. Your thesis: unimpressed.',
    },
    makna_ortu: {
      id: 'Gambar ini dipakai untuk menggambarkan seseorang yang tergoda oleh pilihan baru padahal sudah punya pilihan lama. Bukan soal pacaran sungguhan, melainkan perumpamaan.',
      en: 'This picture shows someone tempted by a new option while already having an old one. It is not really about dating — it is a metaphor.',
    },
    kapan_dipakai: [
      { id: 'Menggambarkan godaan beralih ke hal baru.', en: 'Showing the temptation to switch to something new.' },
      { id: 'Membandingkan dua pilihan dengan humor.', en: 'Comparing two choices with humor.' },
    ],
    variasi: [
      { id: 'Label teks di atas tiap orang.', en: 'Text labels over each person.' },
      { id: 'Foto lanjutan dari sesi foto yang sama (pasangan bertukar peran).', en: 'Follow-up photos from the same shoot (the couple switching roles).' },
    ],
    status: 'klasik',
    tag: ['foto-stok', 'godaan', 'label', 'pilihan'],
    terkait: ['drake-hotline-bling', 'expanding-brain'],
    trending: 77,
  },
  {
    id: 'drake-hotline-bling',
    nama: 'Drake Hotline Bling',
    tahun: 2015,
    kategori: ['hiburan', 'tokoh-publik', 'global'],
    genre: ['reaction', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Cuplikan video musik "Hotline Bling" oleh Drake (2015), sutradara Director X.',
    arsip_teks: {
      id: 'Dua panel: Drake berjaket oranye menolak sesuatu dengan tangan, lalu menunjuk sambil tersenyum setuju.',
      en: 'Two panels: Drake in an orange jacket rejecting something with his hand, then pointing approvingly with a smile.',
    },
    asal_usul: {
      id: 'Diambil dari video musik "Hotline Bling" yang dirilis Oktober 2015. Gerakan tari Drake yang canggung langsung jadi bahan meme.',
      en: 'Taken from the "Hotline Bling" music video released in October 2015. Drake\'s awkward dance moves instantly became meme material.',
    },
    konteks: {
      id: 'Format dua panel "tidak / iya" ini jadi salah satu template paling serbaguna untuk menunjukkan preferensi.',
      en: 'This two-panel "no / yes" format became one of the most versatile templates for showing preferences.',
    },
    makna_gaul: {
      id: 'Bangun pagi buat olahraga: ❌. Rebahan sambil scroll: ✅. Simple, jujur, relate.',
      en: 'Waking up early to work out: nope. Lying down and scrolling: yes. Simple, honest, relatable.',
    },
    makna_ortu: {
      id: 'Panel atas menunjukkan hal yang tidak disukai, panel bawah menunjukkan hal yang lebih disukai. Cara jenaka untuk membandingkan dua pilihan.',
      en: 'The top panel shows something disliked, the bottom panel shows what is preferred. A playful way to compare two options.',
    },
    kapan_dipakai: [
      { id: 'Menunjukkan pilihan yang kamu sukai dibanding yang lain.', en: 'Showing which option you prefer over another.' },
      { id: 'Membandingkan cara "benar" vs. cara yang lebih santai.', en: 'Comparing the "proper" way vs. the lazier way.' },
    ],
    variasi: [
      { id: 'Versi dengan tokoh atau hewan lain dalam pose serupa.', en: 'Versions with other people or animals in the same poses.' },
      { id: 'Versi tiga panel atau lebih untuk gradasi pilihan.', en: 'Three-or-more panel versions for a scale of choices.' },
    ],
    status: 'aktif',
    tag: ['drake', 'musik', 'pilihan', 'dua-panel', 'preferensi'],
    terkait: ['distracted-boyfriend', 'expanding-brain'],
    trending: 84,
  },
  {
    id: 'woman-yelling-at-cat',
    nama: 'Woman Yelling at Cat',
    tahun: 2019,
    kategori: ['hewan', 'hiburan', 'global'],
    genre: ['reaction', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Cuplikan "The Real Housewives of Beverly Hills" (Bravo, 2011) & foto kucing Smudge (2018).',
    arsip_teks: {
      id: 'Gambar gabungan: kiri, seorang wanita berteriak sambil menunjuk dan ditahan temannya; kanan, kucing putih duduk di depan piring salad dengan wajah bingung.',
      en: 'A composite image: left, a woman yelling and pointing while held back by a friend; right, a white cat sitting at a dinner table in front of a salad, looking confused.',
    },
    asal_usul: {
      id: 'Pada 2019, pengguna Twitter menggabungkan cuplikan reality show "The Real Housewives of Beverly Hills" (2011) dengan foto kucing bernama Smudge dari Tumblr (2018).',
      en: 'In 2019, Twitter users combined a clip from the reality show "The Real Housewives of Beverly Hills" (2011) with a 2018 Tumblr photo of a cat named Smudge.',
    },
    konteks: {
      id: 'Dua gambar yang tak berhubungan ini justru cocok: satu pihak marah-marah dramatis, pihak lain tidak peduli atau tidak paham.',
      en: 'Two unrelated images fit perfectly: one side dramatically angry, the other indifferent or clueless.',
    },
    makna_gaul: {
      id: 'Kamu ngomel panjang lebar, dia cuma "hah? apa sih?" sambil makan salad. Debat kusir in a nutshell.',
      en: 'You rant for ages, they just go "huh? what?" while eating salad. Pointless arguments in a nutshell.',
    },
    makna_ortu: {
      id: 'Menggambarkan pertengkaran lucu di mana satu orang sangat emosional dan lawan bicaranya tenang atau bingung. Dipakai untuk menertawakan perdebatan sehari-hari.',
      en: 'Shows a funny argument where one person is very emotional and the other is calm or confused. Used to laugh at everyday disagreements.',
    },
    kapan_dipakai: [
      { id: 'Menggambarkan perdebatan dengan pihak yang tidak nyambung.', en: 'Depicting an argument with someone who just does not get it.' },
      { id: 'Membandingkan reaksi berlebihan vs. reaksi santai.', en: 'Contrasting an overreaction with a calm reaction.' },
    ],
    variasi: [
      { id: 'Hanya panel kucing sebagai reaksi "hah?".', en: 'Just the cat panel as a "huh?" reaction.' },
      { id: 'Tokoh dan kucing diganti karakter kartun atau anime.', en: 'The women and cat swapped for cartoon or anime characters.' },
    ],
    status: 'aktif',
    tag: ['kucing', 'smudge', 'reality-show', 'debat', 'teriak'],
    terkait: ['doge', 'mocking-spongebob'],
    trending: 88,
  },
  {
    id: 'expanding-brain',
    nama: 'Expanding Brain',
    tahun: 2017,
    kategori: ['bahasa', 'global'],
    genre: ['satir', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Pembuat awal tidak diketahui; menyebar di Reddit & Twitter (2017).',
    arsip_teks: {
      id: 'Beberapa panel bertingkat: otak kecil biasa, lalu otak makin besar dan bercahaya, hingga sosok bersinar kosmik di panel terakhir.',
      en: 'Stacked panels: a small ordinary brain, then increasingly larger glowing brains, ending with a cosmic radiant figure.',
    },
    asal_usul: {
      id: 'Template "otak membesar" mulai ramai di Reddit dan Twitter awal 2017, juga dikenal sebagai "Galaxy Brain".',
      en: 'The "expanding brain" template took off on Reddit and Twitter in early 2017, also known as "Galaxy Brain".',
    },
    konteks: {
      id: 'Polanya ironis: ide di panel paling "tercerahkan" justru yang paling konyol. Ini satire terhadap orang yang merasa paling pintar.',
      en: 'The pattern is ironic: the most "enlightened" panel holds the silliest idea. It satirizes people who think they are the smartest.',
    },
    makna_gaul: {
      id: 'Level 1: belajar. Level 2: belajar pakai musik. Level 3: nonton video "cara belajar efektif". Level galaksi: tidur, berharap ilmu masuk lewat mimpi.',
      en: 'Level 1: studying. Level 2: studying with music. Level 3: watching "how to study" videos. Galaxy level: sleeping and hoping knowledge enters via dreams.',
    },
    makna_ortu: {
      id: 'Gambar otak yang makin besar seolah menunjukkan ide yang makin pintar, padahal maksudnya terbalik: ide terakhir biasanya yang paling aneh. Ini sindiran yang jenaka.',
      en: 'The growing brains seem to show smarter and smarter ideas, but the joke is reversed: the last idea is usually the strangest. It is playful sarcasm.',
    },
    kapan_dipakai: [
      { id: 'Menyindir ide yang "terlalu kreatif" sampai konyol.', en: 'Mocking ideas that are "so creative" they become absurd.' },
      { id: 'Membuat urutan tingkatan secara ironis.', en: 'Making an ironic ranking of options.' },
    ],
    variasi: [
      { id: 'Versi 3 panel hingga 10+ panel.', en: 'Versions from 3 panels to 10+.' },
      { id: 'Versi "otak mengecil" yang kebalikannya.', en: 'The opposite "shrinking brain" version.' },
    ],
    status: 'redup',
    tag: ['otak', 'galaxy-brain', 'ironi', 'tingkatan'],
    terkait: ['drake-hotline-bling', 'this-is-fine'],
    trending: 52,
  },
  {
    id: 'mocking-spongebob',
    nama: 'Mocking SpongeBob',
    tahun: 2017,
    kategori: ['hiburan', 'bahasa', 'global'],
    genre: ['reaction', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Cuplikan "SpongeBob SquarePants" episode "Little Yellow Book" (Nickelodeon, 2012).',
    arsip_teks: {
      id: 'SpongeBob membungkuk seperti ayam dengan mata setengah tertutup, disertai teks berhuruf besar-kecil acak.',
      en: 'SpongeBob hunched over like a chicken with half-closed eyes, paired with text in alternating upper and lower case.',
    },
    asal_usul: {
      id: 'Gambar diambil dari episode "Little Yellow Book" (2012). Pada Mei 2017 gambar ini dipadukan dengan teks bergaya "sPoNgEbOb cAsE" dan langsung viral.',
      en: 'The image comes from the 2012 episode "Little Yellow Book". In May 2017 it was paired with "sPoNgEbOb cAsE" text and went viral.',
    },
    konteks: {
      id: 'Huruf besar-kecil acak meniru nada suara mengejek. Meme ini memengaruhi cara orang mengetik sindiran di internet hingga sekarang.',
      en: 'The random capitalization imitates a mocking tone of voice. It changed how people type sarcasm online to this day.',
    },
    makna_gaul: {
      id: '"jAnGaN lUpA bAwA pAyUnG yA" — buat ngulang omongan orang dengan nada nyinyir maksimal.',
      en: '"dOn\'T fOrGeT yOuR uMbReLlA" — repeating someone\'s words with maximum sass.',
    },
    makna_ortu: {
      id: 'Dipakai untuk mengulang ucapan orang lain dengan nada mengejek. Huruf besar-kecil yang acak menandakan suara yang dibuat-buat. Sebaiknya dipakai hanya di antara teman yang saling paham bercanda.',
      en: 'Used to repeat what someone said in a mocking tone. The random capital letters signal a silly, exaggerated voice. Best used only among friends who know it is a joke.',
    },
    kapan_dipakai: [
      { id: 'Membalas pernyataan yang dianggap klise atau menggurui.', en: 'Replying to a statement that feels cliché or preachy.' },
      { id: 'Bercanda dengan teman dekat.', en: 'Joking around with close friends.' },
    ],
    variasi: [
      { id: 'Teks "sPoNgEbOb cAsE" saja tanpa gambar.', en: '"sPoNgEbOb cAsE" text alone without the image.' },
      { id: 'Versi live-action yang meniru pose ayam.', en: 'Live-action recreations of the chicken pose.' },
    ],
    status: 'aktif',
    tag: ['spongebob', 'kartun', 'sarkas', 'huruf-acak', 'nickelodeon'],
    terkait: ['woman-yelling-at-cat', 'roll-safe'],
    trending: 70,
  },
  {
    id: 'roll-safe',
    nama: 'Roll Safe',
    tahun: 2017,
    kategori: ['hiburan', 'tokoh-publik', 'global'],
    genre: ['relatable', 'reaction', 'template', 'global'],
    gambar_url: '/placeholder.svg',
    kredit: 'Kayode Ewumi dalam web series "#HoodDocumentary" (BBC Three, 2016).',
    arsip_teks: {
      id: 'Seorang pria tersenyum penuh percaya diri sambil mengetuk pelipisnya dengan jari, seolah baru punya ide jenius.',
      en: 'A man grinning confidently while tapping his temple with a finger, as if he just had a genius idea.',
    },
    asal_usul: {
      id: 'Diambil dari web series komedi "#HoodDocumentary" (2016) yang dibintangi Kayode Ewumi sebagai karakter Reece Simpson alias "Roll Safe". Viral awal 2017.',
      en: 'Taken from the comedy web series "#HoodDocumentary" (2016), starring Kayode Ewumi as Reece Simpson aka "Roll Safe". Went viral in early 2017.',
    },
    konteks: {
      id: 'Dipasangkan dengan "logika" yang terdengar cerdas tapi sebenarnya keliru — misalnya menghindari masalah dengan cara yang konyol.',
      en: 'Paired with "logic" that sounds clever but is actually flawed — like avoiding a problem in a ridiculous way.',
    },
    makna_gaul: {
      id: '"Gak bakal telat kalau gak berangkat." Big brain move yang sebenernya zonk total.',
      en: '"You can\'t be late if you never leave." A big-brain move that is actually a total flop.',
    },
    makna_ortu: {
      id: 'Menunjukkan seseorang yang merasa pintar karena menemukan "solusi", padahal solusinya tidak masuk akal. Ini cara lucu menertawakan logika yang keliru.',
      en: 'Shows someone who feels smart for finding a "solution" that does not actually make sense. A funny way to laugh at faulty logic.',
    },
    kapan_dipakai: [
      { id: 'Menyampaikan "tips" yang jelas-jelas ngawur.', en: 'Sharing obviously ridiculous "life hacks".' },
      { id: 'Menertawakan alasan atau pembenaran diri sendiri.', en: 'Laughing at your own excuses.' },
    ],
    variasi: [
      { id: 'Format "Can\'t X if you don\'t Y".', en: 'The "Can\'t X if you don\'t Y" format.' },
      { id: 'Edit dengan tokoh kartun yang mengetuk kepala.', en: 'Edits with cartoon characters tapping their heads.' },
    ],
    status: 'klasik',
    tag: ['logika', 'kayode-ewumi', 'bbc', 'big-brain', 'life-hack'],
    terkait: ['this-is-fine', 'mocking-spongebob'],
    trending: 63,
  },
]
