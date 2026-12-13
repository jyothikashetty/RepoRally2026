import { TranslationDictionary } from '../types';

export const vi: TranslationDictionary = {
  code: 'vi',
  nativeName: 'Tiếng Việt',
  englishName: 'Vietnamese',
  brandName: 'CareBridge AI',
  languageLabel: 'Ngôn ngữ',
  searchLanguage: 'Tìm trong 26 ngôn ngữ…',
  pauseAnimation: 'Tạm dừng chuyển động',
  resumeAnimation: 'Phát chuyển động',
  backToHome: 'Trang chủ',
  safetyBadge: 'Chỉ Sắp Xếp & Làm Rõ — Không Phải Lời Khuyên Y Tế',
  safetyShort: 'Luôn đối chiếu liều thuốc với giấy ra viện gốc hoặc bác sĩ.',
  home: {
    sentence: 'Biến giấy ra viện phức tạp thành các bước chăm sóc hằng ngày rõ ràng',
    cta: 'Vào Kế Hoạch Chăm Sóc',
    caption: 'Hỗ trợ trực quan nhẹ nhàng khi hồi phục tại nhà',
  },
  aboutLabel: 'Về tính năng này',
  patientChip: 'Mẫu · Ramesh Nair (Ngày 3 tại nhà)',
  features: {
    reader: {
      navLabel: 'Đọc tóm tắt',
      title: 'Đọc tóm tắt ra viện',
      aboutTwoSentences:
        'Chuyển ghi chú bệnh viện thành danh sách dễ hiểu. Tải lên hoặc dán, đối chiếu rồi lưu.',
    },
    medicines: {
      navLabel: 'Lịch uống thuốc',
      title: 'Lịch uống thuốc',
      aboutTwoSentences:
        'Chia thuốc theo Sáng, Trưa và Tối. Nhấn "Đã uống" sau mỗi lần dùng thuốc.',
    },
    checkups: {
      navLabel: 'Dấu hiệu & Tái khám',
      title: 'Dấu hiệu cảnh báo & Tái khám',
      aboutTwoSentences:
        'Hiển thị triệu chứng cần gọi bác sĩ và lịch hẹn sắp tới. Đánh dấu khi đã khám xong.',
    },
    family: {
      navLabel: 'Chia sẻ gia đình',
      title: 'Chia sẻ với gia đình',
      aboutTwoSentences:
        'Tóm tắt tình hình hôm nay thành một tin ngắn. Nhấn "Sao chép" để gửi người thân.',
    },
    ask: {
      navLabel: 'Hỏi đáp',
      title: 'Giải thích từ y tế',
      aboutTwoSentences:
        'Giải thích từ khó bằng 2 ý ngắn gọn. Chọn từ bên dưới hoặc gõ câu hỏi của bạn.',
    },
  },
  reader: {
    uploadBtn: 'Tải tệp lên',
    pastePlaceholder: 'Dán một dòng từ giấy ra viện…',
    simplifyBtn: 'Làm rõ',
    viewOriginalBtn: 'Xem giấy gốc',
    hideOriginalBtn: 'Ẩn giấy gốc',
    originalSample:
      'GIẤY MẪU:\n• Clopidogrel 75mg sáng sau ăn\n• Aspirin 75mg trưa sau ăn\n• Atorvastatin 40mg tối trước khi ngủ\n• Metoprolol 25mg sáng (đo mạch trước — hỏi bác sĩ mức chuẩn)\n• Xét nghiệm máu nhịn ăn trước 15/12',
    unclearTag: 'Hỏi lại bác sĩ',
    confirmCheck: 'Tôi đã kiểm tra thông tin này với giấy bệnh viện gốc',
    saveBtn: 'Lưu vào lịch thuốc',
    savedToast: 'Đã lưu vào lịch uống thuốc!',
    addedTag: 'Đã thêm',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: '1 viên sau ăn trưa · Giúp máu lưu thông',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 viên sáng · Đo mạch trước khi uống',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Buổi sáng',
    afternoon: 'Buổi trưa',
    night: 'Buổi tối',
    takenCountLabel: 'Đã uống hôm nay',
    markTaken: 'Đã uống',
    takenTag: 'Đã uống',
    doctorCheckTag: 'Xác nhận liều',
    noneLabel: 'Không có thuốc lúc này',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Sau ăn sáng · Bảo vệ stent tim',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'Trước khi ngủ · Giảm mỡ máu',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Gọi bác sĩ',
    normalTag: 'Hồi phục bình thường',
    callDoctorTitle: 'Gọi bác sĩ ngay nếu thấy',
    normalTitle: 'Dấu hiệu bình thường',
    warningSigns: [
      'Nặng ngực hoặc đau ngực khi đang nghỉ',
      'Khó thở đột ngột hoặc chóng mặt nhiều',
      'Chảy máu cổ tay, sưng đỏ hoặc sốt',
    ],
    normalSigns: [
      'Hơi mệt trong tuần đầu tiên',
      'Vết bầm nhỏ ở cổ tay mờ dần',
    ],
    upcomingTitle: 'Lịch tái khám sắp tới',
    markDone: 'Xong',
    doneTag: 'Đã xong',
    items: [
      {
        id: 'c-1',
        title: 'Xét nghiệm máu nhịn ăn',
        whenLabel: 'Ngày mai · 7:30 sáng',
        prepTip: 'Chỉ uống nước lọc 12 giờ trước đó',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Tái khám tim mạch',
        whenLabel: '15/12 · 10:30 sáng',
        prepTip: 'Mang kết quả máu và hồ sơ gốc',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Người bệnh',
    caregiverLabel: 'Người thân chăm sóc',
    takenLabel: 'Thuốc đã uống',
    nextVisitLabel: 'Lịch hẹn tới',
    copyBtn: 'Sao chép báo cáo',
    copiedTag: 'Đã sao chép!',
    shareHeader: 'Cập nhật CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Nhập từ y tế (vd: OD, nhịn ăn)…',
    tapPrompt: 'Chạm vào từ để xem 2 ý ngắn:',
    fallbackBullets: [
      'Chưa có trong danh sách nhanh.',
      'Hãy hỏi bác sĩ hoặc dược sĩ cùng giấy gốc.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = ngày 1 lần, BD = ngày 2 lần.',
          'HS = uống buổi tối trước khi ngủ.',
        ],
      },
      {
        id: 'g2',
        term: 'Nhịn ăn xét nghiệm',
        bullets: [
          'Không ăn, uống sữa hay trà trong 12 giờ.',
          'Có thể uống nước lọc bình thường.',
        ],
      },
      {
        id: 'g3',
        term: 'Thuốc loãng máu',
        bullets: [
          'Ngừa cục máu đông trong stent tim.',
          'Không tự ý ngưng khi chưa hỏi bác sĩ.',
        ],
      },
      {
        id: 'g4',
        term: 'Đo mạch',
        bullets: [
          'Một số thuốc làm nhịp tim chậm lại.',
          'Hỏi phòng khám mức mạch an toàn của bạn.',
        ],
      },
    ],
  },
};

export const th: TranslationDictionary = {
  code: 'th',
  nativeName: 'ภาษาไทย',
  englishName: 'Thai',
  brandName: 'CareBridge AI',
  languageLabel: 'ภาษา',
  searchLanguage: 'ค้นหา 26 ภาษา…',
  pauseAnimation: 'หยุดภาพเคลื่อนไหว',
  resumeAnimation: 'เล่นภาพเคลื่อนไหว',
  backToHome: 'หน้าหลัก',
  safetyBadge: 'เพื่อการจัดระเบียบและความชัดเจนเท่านั้น — ไม่ใช่คำแนะนำทางการแพทย์',
  safetyShort: 'ตรวจสอบขนาดยากับเอกสารโรงพยาบาลจริงหรือแพทย์ทุกครั้ง',
  home: {
    sentence: 'เปลี่ยนเอกสารออกจากโรงพยาบาลที่ซับซ้อนให้เป็นขั้นตอนรายวันที่ชัดเจน',
    cta: 'เข้าสู่แผนดูแล',
    caption: 'ตัวช่วยแบบภาพที่เข้าใจง่ายสำหรับการฟื้นตัวที่บ้าน',
  },
  aboutLabel: 'เกี่ยวกับหน้านี้',
  patientChip: 'ตัวอย่าง · ราเมช ไนร์ (วันที่ 3 ที่บ้าน)',
  features: {
    reader: {
      navLabel: 'อ่านสรุปผล',
      title: 'อ่านสรุปการจำหน่าย',
      aboutTwoSentences:
        'เปลี่ยนบันทึกโรงพยาบาลเป็นรายการง่ายๆ อัปโหลดหรือวางข้อความ ตรวจสอบแล้วบันทึก',
    },
    medicines: {
      navLabel: 'ตารางยา',
      title: 'ตารางรับประทานยา',
      aboutTwoSentences:
        'แบ่งยาเป็น เช้า กลางวัน และก่อนนอน กด "กินแล้ว" หลังรับประทานแต่ละมื้อ',
    },
    checkups: {
      navLabel: 'อาการเตือนและนัด',
      title: 'อาการเตือนและนัดหมาย',
      aboutTwoSentences:
        'แสดงอาการที่ต้องรีบติดต่อแพทย์และวันนัดถัดไป กดทำเครื่องหมายเมื่อตรวจเสร็จ',
    },
    family: {
      navLabel: 'แชร์ให้ครอบครัว',
      title: 'แชร์ให้ครอบครัว',
      aboutTwoSentences:
        'สรุปความคืบหน้าวันนี้ในหน้าเดียว กด "คัดลอกข้อความ" เพื่อส่งให้ญาติ',
    },
    ask: {
      navLabel: 'ถามคำถาม',
      title: 'อธิบายคำศัพท์ง่ายๆ',
      aboutTwoSentences:
        'อธิบายคำศัพท์โรงพยาบาลเป็น 2 ข้อสั้นๆ แตะคำด้านล่างหรือพิมพ์คำถามของคุณ',
    },
  },
  reader: {
    uploadBtn: 'อัปโหลดไฟล์',
    pastePlaceholder: 'วางข้อความจากใบสรุปโรงพยาบาล…',
    simplifyBtn: 'ทำให้เข้าใจง่าย',
    viewOriginalBtn: 'ดูเอกสารต้นฉบับ',
    hideOriginalBtn: 'ซ่อนเอกสารต้นฉบับ',
    originalSample:
      'ตัวอย่าง:\n• Clopidogrel 75mg เช้าหลังอาหาร\n• Aspirin 75mg กลางวันหลังอาหาร\n• Atorvastatin 40mg ก่อนนอน\n• Metoprolol 25mg เช้า (วัดชีพจรก่อน — ถามค่าที่ปลอดภัยจากแพทย์)\n• เจาะเลือดงดอาหารก่อน 15 ธ.ค.',
    unclearTag: 'ยืนยันกับแพทย์',
    confirmCheck: 'ฉันได้ตรวจสอบข้อมูลนี้กับเอกสารโรงพยาบาลต้นฉบับแล้ว',
    saveBtn: 'บันทึกลงตารางยา',
    savedToast: 'บันทึกลงตารางยาแล้ว!',
    addedTag: 'เพิ่มแล้ว',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: '1 เม็ดหลังอาหารกลางวัน · ช่วยเลือดไหลเวียนดี',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 เม็ดตอนเช้า · วัดชีพจรก่อนกินยา',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'เช้า',
    afternoon: 'กลางวัน',
    night: 'ก่อนนอน',
    takenCountLabel: 'กินแล้ววันนี้',
    markTaken: 'กินแล้ว',
    takenTag: 'กินแล้ว',
    doctorCheckTag: 'เช็กขนาดยา',
    noneLabel: 'ไม่มียาในช่วงนี้',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'หลังอาหารเช้า · ป้องกันลิ่มเลือดในขดลวด',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'ก่อนนอน · ลดไขมันในเลือด',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'โทรหาแพทย์',
    normalTag: 'ฟื้นตัวปกติ',
    callDoctorTitle: 'รีบโทรหาแพทย์ทันทีหากมี',
    normalTitle: 'อาการปกติที่พบได้',
    warningSigns: [
      'แน่นหรือเจ็บหน้าอกขณะพัก',
      'หายใจลำบากกะทันหันหรือเวียนศีรษะมาก',
      'เลือดออก บวมที่ข้อมือ หรือมีไข้',
    ],
    normalSigns: [
      'อ่อนเพลียเล็กน้อยในสัปดาห์แรก',
      'รอยช้ำเล็กๆ ที่ข้อมือค่อยๆ จางลง',
    ],
    upcomingTitle: 'นัดหมายและตรวจเลือดถัดไป',
    markDone: 'เสร็จแล้ว',
    doneTag: 'เสร็จสิ้น',
    items: [
      {
        id: 'c-1',
        title: 'เจาะเลือดงดอาหาร',
        whenLabel: 'พรุ่งนี้ · 7:30 น.',
        prepTip: 'ดื่มได้เฉพาะน้ำเปล่า 12 ชม. ก่อนตรวจ',
        done: false,
      },
      {
        id: 'c-2',
        title: 'พบแพทย์หัวใจ',
        whenLabel: '15 ธ.ค. · 10:30 น.',
        prepTip: 'นำผลเลือดและแฟ้มเอกสารไปด้วย',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'ผู้ป่วย',
    caregiverLabel: 'ผู้ดูแลในครอบครัว',
    takenLabel: 'ยาที่กินแล้ว',
    nextVisitLabel: 'นัดหมายถัดไป',
    copyBtn: 'คัดลอกอัปเดตให้ครอบครัว',
    copiedTag: 'คัดลอกแล้ว!',
    shareHeader: 'อัปเดต CareBridge — ราเมช ไนร์',
  },
  ask: {
    placeholder: 'พิมพ์คำศัพท์ (เช่น OD, งดอาหาร)…',
    tapPrompt: 'แตะคำเพื่อดูคำอธิบายสั้น 2 ข้อ:',
    fallbackBullets: [
      'ไม่พบในรายการคำศัพท์ย่อ',
      'กรุณาสอบถามแพทย์หรือเภสัชกรพร้อมเอกสารจริง',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = วันละ 1 ครั้ง, BD = วันละ 2 ครั้ง',
          'HS = กินวันละครั้งก่อนนอน',
        ],
      },
      {
        id: 'g2',
        term: 'งดอาหาร 12 ชม.',
        bullets: [
          'งดข้าว นม ชา กาแฟ 12 ชั่วโมงก่อนเจาะเลือด',
          'ดื่มน้ำเปล่าได้ตามปกติ',
        ],
      },
      {
        id: 'g3',
        term: 'ยาละลายลิ่มเลือด',
        bullets: [
          'ช่วยป้องกันลิ่มเลือดอุดตันในขดลวดหัวใจ',
          'ห้ามหยุดยาเองโดยไม่ปรึกษาแพทย์',
        ],
      },
      {
        id: 'g4',
        term: 'วัดชีพจร',
        bullets: [
          'ยาบางชนิดทำให้หัวใจเต้นช้าลง',
          'สอบถามตัวเลขที่ปลอดภัยจากคลินิก',
        ],
      },
    ],
  },
};

export const id: TranslationDictionary = {
  code: 'id',
  nativeName: 'Bahasa Indonesia',
  englishName: 'Indonesian',
  brandName: 'CareBridge AI',
  languageLabel: 'Bahasa',
  searchLanguage: 'Cari 26 bahasa…',
  pauseAnimation: 'Jeda Animasi',
  resumeAnimation: 'Putar Animasi',
  backToHome: 'Beranda',
  safetyBadge: 'Hanya Pengaturan & Kejelasan — Bukan Saran Medis',
  safetyShort: 'Periksa setiap dosis pada kertas asli atau dokter Anda.',
  home: {
    sentence: 'Ubah catatan rumah sakit yang rumit menjadi langkah harian yang jelas',
    cta: 'Masuk Rencana Perawatan',
    caption: 'Dukungan visual sederhana untuk pemulihan di rumah',
  },
  aboutLabel: 'Tentang Fitur Ini',
  patientChip: 'Contoh · Ramesh Nair (Hari ke-3 di Rumah)',
  features: {
    reader: {
      navLabel: 'Baca Ringkasan',
      title: 'Baca Ringkasan Pulang',
      aboutTwoSentences:
        'Mengubah catatan rumah sakit menjadi daftar rapi. Unggah atau tempel, cek, lalu simpan.',
    },
    medicines: {
      navLabel: 'Jadwal Obat',
      title: 'Jadwal Obat',
      aboutTwoSentences:
        'Mengelompokkan obat ke Pagi, Siang, dan Malam. Ketuk "Sudah Diminum" setelah minum.',
    },
    checkups: {
      navLabel: 'Tanda Bahaya & Kontrol',
      title: 'Tanda Bahaya & Kontrol',
      aboutTwoSentences:
        'Menampilkan gejala darurat dan jadwal kontrol berikutnya. Tandai kunjungan yang selesai.',
    },
    family: {
      navLabel: 'Bagikan Keluarga',
      title: 'Bagikan ke Keluarga',
      aboutTwoSentences:
        'Merangkum status hari ini dalam satu pesan singkat. Ketuk "Salin" untuk kirim ke keluarga.',
    },
    ask: {
      navLabel: 'Tanya Kata',
      title: 'Tanya Istilah Medis',
      aboutTwoSentences:
        'Menjelaskan istilah medis dalam 2 poin singkat. Ketuk kata atau ketik pertanyaan Anda.',
    },
  },
  reader: {
    uploadBtn: 'Unggah File',
    pastePlaceholder: 'Tempel satu baris catatan rumah sakit…',
    simplifyBtn: 'Sederhanakan',
    viewOriginalBtn: 'Lihat Kertas Asli',
    hideOriginalBtn: 'Sembunyikan Kertas Asli',
    originalSample:
      'CONTOH CATATAN:\n• Clopidogrel 75mg pagi setelah sarapan\n• Aspirin 75mg siang setelah makan\n• Atorvastatin 40mg malam sebelum tidur\n• Metoprolol 25mg pagi (cek nadi — tanya batas dokter)\n• Tes darah puasa sebelum kontrol 15 Des',
    unclearTag: 'Tanyakan ke Dokter',
    confirmCheck: 'Saya sudah memeriksa ini dengan dokumen asli rumah sakit',
    saveBtn: 'Simpan ke Jadwal Obat',
    savedToast: 'Tersimpan di Jadwal Obat!',
    addedTag: 'Ditambahkan',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: '1 tablet siang · Melancarkan aliran darah',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 tablet pagi · Cek denyut nadi dahulu',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Pagi',
    afternoon: 'Siang',
    night: 'Malam',
    takenCountLabel: 'Diminum hari ini',
    markTaken: 'Sudah Diminum',
    takenTag: 'Diminum',
    doctorCheckTag: 'Cek Dosis',
    noneLabel: 'Tidak ada obat di sini',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Setelah sarapan · Melindungi ring jantung',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'Sebelum tidur · Menurunkan kolesterol',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Hubungi Dokter',
    normalTag: 'Pemulihan Normal',
    callDoctorTitle: 'Segera Hubungi Dokter Jika Ada',
    normalTitle: 'Tanda Pemulihan Wajar',
    warningSigns: [
      'Dada terasa sesak atau nyeri saat istirahat',
      'Sesak napas mendadak atau pusing berat',
      'Perdarahan, bengkak di pergelangan, atau demam',
    ],
    normalSigns: [
      'Sedikit lelah di minggu pertama',
      'Memar kecil perlahan memudar',
    ],
    upcomingTitle: 'Jadwal Kontrol & Tes',
    markDone: 'Selesai',
    doneTag: 'Selesai',
    items: [
      {
        id: 'c-1',
        title: 'Tes Darah Puasa',
        whenLabel: 'Besok · 07:30',
        prepTip: 'Hanya air putih 12 jam sebelumnya',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Kontrol Klinik Jantung',
        whenLabel: '15 Des · 10:30',
        prepTip: 'Bawa hasil lab dan map asli',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Pasien',
    caregiverLabel: 'Keluarga Pendamping',
    takenLabel: 'Obat diminum',
    nextVisitLabel: 'Kontrol berikutnya',
    copyBtn: 'Salin Kabar Keluarga',
    copiedTag: 'Disalin!',
    shareHeader: 'Kabar CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Ketik kata medis (mis. OD, puasa)…',
    tapPrompt: 'Ketuk kata untuk penjelasan 2 poin:',
    fallbackBullets: [
      'Belum ada di daftar cepat.',
      'Tanyakan pada dokter atau apoteker Anda.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 1 kali sehari, BD = 2 kali sehari.',
          'HS = malam sebelum tidur.',
        ],
      },
      {
        id: 'g2',
        term: 'Tes Puasa',
        bullets: [
          'Tidak makan, minum susu, atau teh selama 12 jam.',
          'Minum air putih biasa tetap boleh.',
        ],
      },
      {
        id: 'g3',
        term: 'Pengencer Darah',
        bullets: [
          'Mencegah bekuan darah di ring jantung.',
          'Jangan berhenti tanpa izin dokter.',
        ],
      },
      {
        id: 'g4',
        term: 'Cek Nadi',
        bullets: [
          'Sebagian obat memperlambat detak jantung.',
          'Tanyakan batas aman nadi ke klinik Anda.',
        ],
      },
    ],
  },
};

export const sw: TranslationDictionary = {
  code: 'sw',
  nativeName: 'Kiswahili',
  englishName: 'Swahili',
  brandName: 'CareBridge AI',
  languageLabel: 'Lugha',
  searchLanguage: 'Tafuta lugha 26…',
  pauseAnimation: 'Simamisha Mwendo',
  resumeAnimation: 'Endeleza Mwendo',
  backToHome: 'Nyumbani',
  safetyBadge: 'Mpangilio na Uwazi Pekee — Si Ushauri wa Kitabibu',
  safetyShort: 'Hakiki kila kipimo na karatasi yako halisi au daktari.',
  home: {
    sentence: 'Badilisha karatasi ngumu za hospitali kuwa hatua rahisi za kila siku',
    cta: 'Fungua Mpango wa Huduma',
    caption: 'Msaada rahisi wa kuona kwa kupona nyumbani',
  },
  aboutLabel: 'Kuhusu Sehemu Hii',
  patientChip: 'Mfano · Ramesh Nair (Siku ya 3 Nyumbani)',
  features: {
    reader: {
      navLabel: 'Soma Muhtasari',
      title: 'Soma Muhtasari wa Hospitali',
      aboutTwoSentences:
        'Hugeuzi maelezo ya hospitali kuwa orodha safi. Pakia au bandika, hakiki kisha hifadhi.',
    },
    medicines: {
      navLabel: 'Ratiba ya Dawa',
      title: 'Ratiba ya Dawa',
      aboutTwoSentences:
        'Hupanga vidonge kwa Asubuhi, Mchana na Usiku. Gusa "Imemezwa" baada ya kila dozi.',
    },
    checkups: {
      navLabel: 'Dalili na Miadi',
      title: 'Dalili za Tahadhari na Miadi',
      aboutTwoSentences:
        'Huonyesha dalili za hatari na tarehe za kliniki. Weka alama baada ya kumaliza.',
    },
    family: {
      navLabel: 'Shirikisha Familia',
      title: 'Shirikisha Familia',
      aboutTwoSentences:
        'Hufupisha hali ya leo kwa ujumbe mmoja. Gusa "Nakili" kutuma kwa ndugu.',
    },
    ask: {
      navLabel: 'Uliza Swali',
      title: 'Uliza Maana Rahisi',
      aboutTwoSentences:
        'Huelezwa maneno ya hospitali kwa nukta 2 fupi. Gusa neno au andika swali.',
    },
  },
  reader: {
    uploadBtn: 'Pakia Faili',
    pastePlaceholder: 'Bandika mstari wa karatasi ya hospitali…',
    simplifyBtn: 'Rahisisha',
    viewOriginalBtn: 'Ona Karatasi Halisi',
    hideOriginalBtn: 'Ficha Karatasi Halisi',
    originalSample:
      'MFANO WA HOSPITALI:\n• Clopidogrel 75mg asubuhi baada ya kifungua kinywa\n• Aspirin 75mg mchana baada ya chakula\n• Atorvastatin 40mg usiku kabla ya kulala\n• Metoprolol 25mg asubuhi (pima mapigo — uliza daktari)\n• Kipimo cha damu bila kula kabla ya 15 Des',
    unclearTag: 'Thibitisha na Daktari',
    confirmCheck: 'Nimehakiki hii na karatasi zangu halisi za hospitali',
    saveBtn: 'Hifadhi Kwenye Ratiba',
    savedToast: 'Imehifadhiwa kwenye ratiba!',
    addedTag: 'Imeongezwa',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: 'Kidonge 1 mchana · Husaidia mzunguko wa damu',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: 'Kidonge 1 asubuhi · Pima mapigo kwanza',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Asubuhi',
    afternoon: 'Mchana',
    night: 'Usiku',
    takenCountLabel: 'Zilizomezwa leo',
    markTaken: 'Imemezwa',
    takenTag: 'Imemezwa',
    doctorCheckTag: 'Uliza Kipimo',
    noneLabel: 'Hakuna dawa hapa',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Baada ya kifungua kinywa · Hulinda moyo',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'Wakati wa kulala · Hupunguza kolesteroli',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Piga Daktari',
    normalTag: 'Uponyaji wa Kawaida',
    callDoctorTitle: 'Piga Daktari Mara Moja',
    normalTitle: 'Dalili za Kawaida',
    warningSigns: [
      'Maumivu au kubana kifuani ukipumzika',
      'Shida ya ghafla ya kupumua au kizunguzungu',
      'Kutoka damu mkononi, uvimbe au homa',
    ],
    normalSigns: [
      'Uchovu kidogo katika wiki ya kwanza',
      'Alama ndogo mkononi ikipungua polepole',
    ],
    upcomingTitle: 'Miadi Ijayo',
    markDone: 'Imekamilika',
    doneTag: 'Imekamilika',
    items: [
      {
        id: 'c-1',
        title: 'Kipimo cha Damu Bila Kula',
        whenLabel: 'Kesho · 7:30 Asubuhi',
        prepTip: 'Maji tu kwa saa 12 kabla',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Kliniki ya Moyo',
        whenLabel: '15 Des · 10:30 Asubuhi',
        prepTip: 'Beba majibu ya damu na faili',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Mgonjwa',
    caregiverLabel: 'Familia Wasaidizi',
    takenLabel: 'Dawa zilizomezwa',
    nextVisitLabel: 'Miadi ijayo',
    copyBtn: 'Nakili Taarifa',
    copiedTag: 'Imenakiliwa!',
    shareHeader: 'Taarifa ya CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Andika neno la hospitali (mf. OD)…',
    tapPrompt: 'Gusa neno kuona nukta 2 fupi:',
    fallbackBullets: [
      'Halikupatikana kwenye orodha ya haraka.',
      'Uliza daktari au mfamasia ukiwa na karatasi yako.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = mara 1 kwa siku, BD = mara 2.',
          'HS = usiku kabla ya kulala.',
        ],
      },
      {
        id: 'g2',
        term: 'Kipimo Bila Kula',
        bullets: [
          'Usile chakula, maziwa au chai kwa saa 12.',
          'Maji safi ya kunywa yanaruhusiwa.',
        ],
      },
      {
        id: 'g3',
        term: 'Dawa ya Damu',
        bullets: [
          'Huzuia damu kuganda kwenye moyo.',
          'Usiache bila kumwambia daktari.',
        ],
      },
      {
        id: 'g4',
        term: 'Pima Mapigo',
        bullets: [
          'Dawa zingine hupunguza kasi ya moyo.',
          'Uliza kliniki namba yako salama.',
        ],
      },
    ],
  },
};
