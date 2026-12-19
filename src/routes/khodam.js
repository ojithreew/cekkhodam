const express = require("express");
const router = express.Router();
const khodamData = require("../data/khodam.json");

function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function acakSkor() {
  return Math.floor(Math.random() * 100) + 1;
}

router.get("/", (req, res) => {
  const nama = req.query.nama;

  if (!nama || nama.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Nama wajib diisi!",
    });
  }

  const list = khodamData.khodam;
  const shuffled = shuffle(list);
  const hasil = shuffled[0];

  res.json({
    success: true,
    data: {
      nama: nama.trim(),
      khodam: hasil.nama,
      arti: hasil.arti,
      kelebihan: hasil.kelebihan,
      kekurangan: hasil.kekurangan,
      id: hasil.id,
      gambar: "/img/result.avif",
    },
  });
});

router.post("/", (req, res) => {
  const { kiri, kanan } = req.body;

  if (!kiri || !kanan || !kiri.trim() || !kanan.trim()) {
    return res.status(400).json({
      success: false,
      message: "Dua nama khodam wajib diisi!",
    });
  }

  if (kiri.trim().toLowerCase() === kanan.trim().toLowerCase()) {
    return res.status(400).json({
      success: false,
      message: "Khodamnya sama, adu yang adil dong 😅",
    });
  }

  let skorKiri = acakSkor();
  let skorKanan = acakSkor();

  while (skorKiri === skorKanan) {
    skorKanan = acakSkor();
  }

  const kiriMenang = skorKiri > skorKanan;
  const pemenang = kiriMenang ? kiri.trim() : kanan.trim();
  const kalah = kiriMenang ? kanan.trim() : kiri.trim();

  const alasanList = [
  `${pemenang} menang tipis karena aura mistisnya lebih terang, sementara ${kalah} auranya lagi redup kayak lampu kos.`,
  `${pemenang} berhasil mengalahkan ${kalah} dengan sekali serangan, ${kalah} bahkan belum sempat pasang kuda-kuda.`,
  `${kalah} kewalahan menghadapi kekuatan ${pemenang}, jurus andalannya malah nyangkut di tengah jalan.`,
  `${pemenang} menang telak, ${kalah} menyerah sebelum bertarung karena lupa bawa perlengkapan perang.`,
  `${pemenang} menang karena ${kalah} kelupaan jurus andalannya, padahal sudah latihan seminggu.`,
  `${pemenang} menang dramatis di detik terakhir, ${kalah} sudah senyum-senyum kemenangan tapi malah keselek.`,
  `${kalah} tergelincir sendiri, ${pemenang} menang tanpa berkeringat dan tanpa mengeluarkan jurus.`,
  `${pemenang} menang karena ${kalah} ketiduran pas lagi meditasi, aura-auranya malah jadi suara dengkuran.`,
  `${kalah} kalah karena lupa bawa jimat, ${pemenang} cuma bermodal nekat dan doa.`,
  `${pemenang} unggul karena ${kalah} salah baca mantra, yang harusnya menyerang malah jadi mantranya lupa.`,
  `${kalah} kalah karena terlalu percaya diri, ${pemenang} menang dengan strategi ala kadarnya tapi ampuh.`,
  `${pemenang} menang karena ${kalah} kelupaan arah pulang, aura-auranya malah muter di tempat.`,
  `${kalah} kalah karena sendal jepitnya patah di tengah pertarungan, ${pemenang} menang tanpa keringat.`,
  `${pemenang} menang karena ${kalah} batuk-batuk pas lagi konsentrasi, jurusnya jadi buyar.`,
  `${kalah} kalah karena kemarin kurang tidur, matanya sayu, ${pemenang} menang dengan mudah.`,
  `${pemenang} unggul karena ${kalah} lupa minum, tenggorokannya kering, mantranya jadi serak.`,
  `${kalah} kalah karena terlalu fokus ke HP, ${pemenang} menang tanpa disadari ${kalah}.`,
  `${pemenang} menang karena ${kalah} keserempet angin, auranya langsung kacau balau.`,
  `${kalah} kalah karena jurus andalannya salah catat di buku, ${pemenang} menang dengan jurus seadanya.`,
  `${pemenang} menang karena ${kalah} kehilangan fokus gara-gara ada lalat lewat di depan hidungnya.`,
  `${kalah} kalah karena lupa bawa air minum, di tengah pertarungan malah minta izin minum dulu.`,
  `${pemenang} menang karena ${kalah} kebelet, aura-auranya malah jadi aura kebelet.`,
  `${kalah} kalah karena salah kostum, ${pemenang} menang dengan percaya diri.`,
  `${pemenang} unggul karena ${kalah} kemarin habis makan mie instan, perutnya kembung pas bertarung.`,
  `${kalah} kalah karena lupa niat, ${pemenang} menang karena niatnya kuat dan sarapannya cukup.`,
  `${pemenang} menang karena ${kalah} ketiduran di tengah membaca mantra, auranya malah jadi dengkuran.`,
  `${kalah} kalah karena batereinya lowbat, ${pemenang} menang karena masih 100%.`,
  `${pemenang} menang karena ${kalah} salah panggil nama khodam sendiri, malah manggil nama tetangga.`,
  `${kalah} kalah karena kemarin lupa bayar utang, auranya jadi tidak tenang, ${pemenang} menang telak.`,
  `${pemenang} menang karena ${kalah} kesandung batu di tengah ritual, auranya langsung buyar.`,
  `${kalah} kalah karena terlalu banyak mikir, ${pemenang} menang karena santai dan percaya diri.`,
  `${pemenang} unggul karena ${kalah} lupa bawa bekal, di tengah pertarungan malah lapar.`,
  `${kalah} kalah karena salah jam, dia datang pas lagi maghrib, ${pemenang} menang karena datang tepat waktu.`,
  `${pemenang} menang karena ${kalah} lupa bawa jimat, auranya jadi aura kosong.`,
  `${kalah} kalah karena kemarin habis begadang, matanya panda, ${pemenang} menang dengan mudah.`,
  `${pemenang} menang karena ${kalah} salah kostum, auranya malah jadi aura malu.`,
  `${kalah} kalah karena lupa bawa doa, ${pemenang} menang karena doanya sudah dihafal di luar kepala.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa makan, perutnya keroncongan pas bertarung.`,
  `${kalah} kalah karena salah pilih jurus, yang harusnya jurus api malah jurus air, ${pemenang} menang tanpa keringat.`,
  `${pemenang} menang karena ${kalah} lupa bawa kacamata, auranya malah jadi aura buram.`,
  `${kalah} kalah karena kemarin habis kena flu, suaranya serak, mantranya jadi tidak jelas.`,
  `${pemenang} menang karena ${kalah} keserempet angin, auranya langsung miring ke kanan.`,
  `${kalah} kalah karena lupa bawa air putih, di tengah pertarungan malah minta izin minum.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa bayar parkir, auranya jadi tidak tenang.`,
  `${kalah} kalah karena terlalu percaya diri, ${pemenang} menang dengan strategi sederhana tapi ampuh.`,
  `${pemenang} menang karena ${kalah} salah baca mantra, yang harusnya menyerang malah jadi mantra tidur.`,
  `${kalah} kalah karena kemarin lupa sholat, auranya jadi tidak karuan, ${pemenang} menang dengan tenang.`,
  `${pemenang} menang karena ${kalah} lupa bawa perlengkapan, auranya malah jadi aura kosong melompong.`,
  `${kalah} kalah karena salah kostum, ${pemenang} menang karena percaya diri dan yakin.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa makan, perutnya keroncongan pas bertarung.`,
  `${kalah} kalah karena terlalu banyak mikir, ${pemenang} menang karena santai dan percaya diri.`,
  `${pemenang} menang karena ${kalah} lupa bawa jimat, auranya jadi aura kosong.`,
  `${kalah} kalah karena kemarin habis begadang, matanya panda, ${pemenang} menang dengan mudah.`,
  `${pemenang} menang karena ${kalah} salah kostum, auranya malah jadi aura malu.`,
  `${kalah} kalah karena lupa bawa doa, ${pemenang} menang karena doanya sudah dihafal di luar kepala.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa makan, perutnya keroncongan pas bertarung.`,
  `${kalah} kalah karena salah pilih jurus, yang harusnya jurus api malah jurus air, ${pemenang} menang tanpa keringat.`,
  `${pemenang} menang karena ${kalah} lupa bawa kacamata, auranya malah jadi aura buram.`,
  `${kalah} kalah karena kemarin habis kena flu, suaranya serak, mantranya jadi tidak jelas.`,
  `${pemenang} menang karena ${kalah} keserempet angin, auranya langsung miring ke kanan.`,
  `${kalah} kalah karena lupa bawa air putih, di tengah pertarungan malah minta izin minum.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa bayar parkir, auranya jadi tidak tenang.`,
  `${kalah} kalah karena terlalu percaya diri, ${pemenang} menang dengan strategi sederhana tapi ampuh.`,
  `${pemenang} menang karena ${kalah} salah baca mantra, yang harusnya menyerang malah jadi mantra tidur.`,
  `${kalah} kalah karena kemarin lupa sholat, auranya jadi tidak karuan, ${pemenang} menang dengan tenang.`,
  `${pemenang} menang karena ${kalah} lupa bawa perlengkapan, auranya malah jadi aura kosong melompong.`,
  `${kalah} kalah karena salah kostum, ${pemenang} menang karena percaya diri dan yakin.`,
  `${pemenang} unggul karena ${kalah} kemarin lupa makan, perutnya keroncongan pas bertarung.`,
  `${kalah} kalah karena terlalu banyak mikir, ${pemenang} menang karena santai dan percaya diri.`,
];

  const alasan = alasanList[Math.floor(Math.random() * alasanList.length)];

  res.json({
    success: true,
    data: {
      kiri: kiri.trim(),
      kanan: kanan.trim(),
      pemenang,
      alasan,
      skorKiri,
      skorKanan,
    },
  });
});

module.exports = router;