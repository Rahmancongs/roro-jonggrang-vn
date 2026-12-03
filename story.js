const storyData = {
  scenes: {
    intro: {
      speaker: "Narator",
      text: "Di tanah Jawa yang subur, nama Bandung Bondowoso dikenal luas sebagai kesatria sakti dengan pasukan makhluk halus yang tunduk pada perintahnya.",
      bg: "assets/bg-keraton.jpg",
      fallbackBg: "radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.22), transparent 55%), linear-gradient(to bottom, #2c190f 0%, #4a2c18 60%, #190f09 100%)",
      candiCount: 0,
      timeLabel: "Senja",
      nextScene: "latar_kerajaan"
    },
    latar_kerajaan: {
      speaker: "Narator",
      text: "Di sisi lain, Roro Jonggrang memikul tanggung jawab besar menjaga ketenteraman rakyat dan martabat keraton dari ancaman konflik berkepanjangan.",
      bg: "assets/bg-keraton.jpg",
      fallbackBg: "radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.22), transparent 55%), linear-gradient(to bottom, #2c190f 0%, #4a2c18 60%, #190f09 100%)",
      candiCount: 0,
      timeLabel: "Senja",
      nextScene: "lamaran"
    },
    lamaran: {
      speaker: "Bandung Bondowoso",
      text: "Putri Roro Jonggrang, kecantikan dan wibawamu memikat hatiku. Terimalah pinanganku agar dua negeri kita menyatu dalam kekuatan besar.",
      bg: "assets/bg-keraton.jpg",
      fallbackBg: "radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.22), transparent 55%), linear-gradient(to bottom, #2c190f 0%, #4a2c18 60%, #190f09 100%)",
      candiCount: 0,
      timeLabel: "Senja",
      nextScene: "dilema_putri"
    },
    dilema_putri: {
      speaker: "Roro Jonggrang",
      text: "Penolakan mentah-mentah hanya akan menyalakan api peperangan. Jika aku mengulur waktu dengan syarat yang nyaris mustahil, mungkin masih ada celah harapan.",
      bg: "assets/bg-keraton.jpg",
      fallbackBg: "radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.22), transparent 55%), linear-gradient(to bottom, #2c190f 0%, #4a2c18 60%, #190f09 100%)",
      candiCount: 0,
      timeLabel: "Senja",
      nextScene: "syarat"
    },
    syarat: {
      speaker: "Roro Jonggrang",
      text: "Baiklah, Bandung Bondowoso. Buatkan aku seribu candi dan sebuah sumur yang amat dalam sebelum fajar menyingsing. Jika tuntas tepat waktu, aku bersedia menjadi permaisurimu.",
      bg: "assets/bg-keraton.jpg",
      fallbackBg: "radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.22), transparent 55%), linear-gradient(to bottom, #2c190f 0%, #4a2c18 60%, #190f09 100%)",
      candiCount: 0,
      timeLabel: "Awal Malam",
      nextScene: "awal_malam"
    },
    awal_malam: {
      speaker: "Narator",
      text: "Malam turun pekat. Batu-batu raksasa melayang di udara, disusun rapi oleh tangan-tangan tak kasatmata. Dalam hitungan jam, ratusan candi sudah berdiri.",
      bg: "assets/bg-sumur.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(148, 163, 184, 0.14), transparent 60%), linear-gradient(to bottom, #111827 0%, #2d1b12 65%, #120b07 100%)",
      candiCount: 350,
      timeLabel: "Tengah Malam",
      nextScene: "penggalian_sumur"
    },
    penggalian_sumur: {
      speaker: "Bandung Bondowoso",
      text: "Sumur Jalatunda kugali langsung dengan kesaktianku! Kau mengira aku akan kehabisan akal, Roro Jonggrang? Candi demi candi terus bertambah!",
      bg: "assets/bg-sumur.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(148, 163, 184, 0.14), transparent 60%), linear-gradient(to bottom, #111827 0%, #2d1b12 65%, #120b07 100%)",
      candiCount: 580,
      timeLabel: "Tengah Malam",
      choices: [
        {
          text: "Tetap pantau pembangunan dari kejauhan dan hitung sisa waktu",
          nextScene: "pantau_membangun"
        },
        {
          text: "Kirim utusan ke desa untuk bersiap menghadapi skenario terburuk",
          nextScene: "siapkan_desa"
        }
      ]
    },
    pantau_membangun: {
      speaker: "Narator",
      text: "Roro Jonggrang mengawasi dari balik bayangan pepohonan. Kecepatan pembangunan jauh melampaui perkiraan siapa pun.",
      bg: "assets/bg-candi-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 35%, rgba(120, 150, 210, 0.16), transparent 60%), linear-gradient(to bottom, #0f172a 0%, #24150d 68%, #120b07 100%)",
      candiCount: 780,
      timeLabel: "Jelang Fajar",
      nextScene: "tengah_malam"
    },
    siapkan_desa: {
      speaker: "Roro Jonggrang",
      text: "Jika kesaktiannya terus melaju seperti ini, kita harus punya rencana cadangan sebelum langit berubah warna.",
      bg: "assets/bg-lesung-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(217, 119, 6, 0.22), transparent 60%), linear-gradient(to bottom, #27150e 0%, #4a2615 60%, #140c07 100%)",
      candiCount: 780,
      timeLabel: "Jelang Fajar",
      nextScene: "tengah_malam"
    },
    tengah_malam: {
      speaker: "Narator",
      text: "Langit mulai memucat di kejauhan. Sembilan ratus sembilan puluh sembilan candi telah rampung! Tinggal satu candi terakhir sebelum fajar tiba.",
      bg: "assets/bg-candi-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 35%, rgba(120, 150, 210, 0.16), transparent 60%), linear-gradient(to bottom, #0f172a 0%, #24150d 68%, #120b07 100%)",
      candiCount: 999,
      timeLabel: "Jelang Fajar",
      choices: [
        {
          text: "Bangunkan warga menumbuk padi & nyalakan api tiruan fajar",
          nextScene: "siasat_lesung"
        },
        {
          text: "Temui Bandung Bondowoso langsung untuk berunding terbuka",
          nextScene: "perundingan_awal"
        },
        {
          text: "Biarkan candi terakhir selesai dan terima takdir perjodohan",
          nextScene: "menyerah_awal"
        }
      ]
    },
    siasat_lesung: {
      speaker: "Roro Jonggrang",
      text: "Cepat bangunkan para gadis desa! Tumbuk lesung berirama dan taburkan bunga harum agar udara pagi terasa tiba lebih awal!",
      bg: "assets/bg-lesung-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(217, 119, 6, 0.22), transparent 60%), linear-gradient(to bottom, #27150e 0%, #4a2615 60%, #140c07 100%)",
      candiCount: 999,
      timeLabel: "Fajar Semu",
      nextScene: "kokok_ayam"
    },
    kokok_ayam: {
      speaker: "Narator",
      text: "Suara alu menumbuk padi menggema bersahutan, disusul cahaya obor kemerahan di ufuk timur. Ayam-ayam jantan pun berkokok menyangka hari telah pagi.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 999,
      timeLabel: "Fajar Menyingsing",
      nextScene: "panik_pasukan"
    },
    panik_pasukan: {
      speaker: "Narator",
      text: "Mendengar kokok ayam dan melihat cahaya pagi, pasukan makhluk halus berhamburan menghilang sebelum sempat meletakkan batu terakhir.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 999,
      timeLabel: "Fajar Menyingsing",
      nextScene: "murka_bondowoso"
    },
    murka_bondowoso: {
      speaker: "Bandung Bondowoso",
      text: "Kurang satu candi saja! Ternyata ini tipu dayamu, Roro Jonggrang! Jika kau begitu menginginkan genap seribu, maka jadilah engkau pelengkapnya!",
      bg: "assets/bg-arca.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(212, 175, 55, 0.14), transparent 55%), linear-gradient(to bottom, #1e140e 0%, #382315 60%, #120b07 100%)",
      candiCount: 999,
      timeLabel: "Fajar Menyingsing",
      nextScene: "ending_arca"
    },
    perundingan_awal: {
      speaker: "Roro Jonggrang",
      text: "Hentikan sejenak, Bandung Bondowoso. Aku mengajukan syarat berat karena takut, bukan karena ingin mempermainkan kesaktianmu.",
      bg: "assets/bg-candi-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 35%, rgba(120, 150, 210, 0.16), transparent 60%), linear-gradient(to bottom, #0f172a 0%, #24150d 68%, #120b07 100%)",
      candiCount: 999,
      timeLabel: "Jelang Fajar",
      nextScene: "perundingan_tengah"
    },
    perundingan_tengah: {
      speaker: "Narator",
      text: "Di hadapan ratusan bangunan batu yang nyaris rampung, keheningan menyelimuti keduanya. Tidak ada teriakan, hanya tatapan saling menimbang.",
      bg: "assets/bg-candi-malam.jpg",
      fallbackBg: "radial-gradient(circle at 50% 35%, rgba(120, 150, 210, 0.16), transparent 60%), linear-gradient(to bottom, #0f172a 0%, #24150d 68%, #120b07 100%)",
      candiCount: 999,
      timeLabel: "Jelang Fajar",
      nextScene: "perundingan_balasan"
    },
    perundingan_balasan: {
      speaker: "Bandung Bondowoso",
      text: "Hampir seribu candi sudah kutegakkan demi pembuktian cinta dan kuasa... namun kata-katamu baru pertama kali terdengar sejujur ini.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 999,
      timeLabel: "Fajar Menyingsing",
      nextScene: "ending_kesepakatan"
    },
    menyerah_awal: {
      speaker: "Roro Jonggrang",
      text: "Jika memang ini jalan yang harus kutempuh demi menyelamatkan rakyat dari perang, aku tidak akan lari dari janji yang telah kuucapkan.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 999,
      timeLabel: "Jelang Fajar",
      nextScene: "menyerah_menanti"
    },
    menyerah_menanti: {
      speaker: "Bandung Bondowoso",
      text: "Keteguhanmu membuatku sadar bahwa kekuasaan sejati bukan soal memaksa tunduk, melainkan menjaga amanah yang sudah terucap.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 999,
      timeLabel: "Fajar Menyingsing",
      nextScene: "candi_keseribu"
    },
    candi_keseribu: {
      speaker: "Narator",
      text: "Batu puncak candi keseribu terpasang tepat sebelum cahaya matahari pertama menyentuh tanah. Sunyi menyelimuti kompleks candi yang kini genap berdiri.",
      bg: "assets/bg-fajar.jpg",
      fallbackBg: "radial-gradient(circle at 50% 30%, rgba(234, 138, 60, 0.28), transparent 60%), linear-gradient(to bottom, #3b1d14 0%, #6b341c 55%, #1d1009 100%)",
      candiCount: 1000,
      timeLabel: "Pagi Hari",
      nextScene: "ending_istana"
    }
  },
  endings: {
    ending_arca: {
      title: "Ending 1: Arca Keseribu",
      description: "Kutukan Bandung Bondowoso mengubah Roro Jonggrang menjadi arca batu yang abadi di antara seribu candi, menjadi legenda yang terus diceritakan lintas generasi.",
      moral: "Pesan moral: Siasat yang lahir dari ketakutan dapat berbalik menjadi bumerang ketika berhadapan dengan amarah."
    },
    ending_kesepakatan: {
      title: "Ending 2: Kesepakatan di Bawah Langit Fajar",
      description: "Bandung Bondowoso menurunkan ego dan menghentikan pembangunan candi terakhir. Keduanya sepakat menata hubungan baru tanpa paksaan maupun kutukan.",
      moral: "Pesan moral: Kejujuran yang disampaikan tepat waktu sering kali lebih ampuh daripada tipu daya."
    },
    ending_istana: {
      title: "Ending 3: Fajar Tanpa Kutukan",
      description: "Seluruh syarat terpenuhi sebelum fajar. Negeri terhindar dari pertumpahan darah, sementara seribu candi berdiri sebagai saksi keteguhan janji.",
      moral: "Pesan moral: Menepati komitmen berat demi kepentingan bersama menuntut keteguhan hati yang besar."
    }
  }
};