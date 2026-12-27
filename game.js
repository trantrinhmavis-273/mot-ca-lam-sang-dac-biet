/**
 * ============================================================================
 * MỘT CA LÂM SÀNG ĐẶC BIỆT — WEB GAME QUÀ TẶNG SINH NHẬT 23 TUỔI
 * Nền tảng: Phaser 3 (Arcade Physics + Cozy Pixel Art phong cách Peggy's Post)
 * Cập nhật: Tạo hình theo ảnh thực tế, Thẻ tên nhân vật, Phụ cảnh chi tiết,
 *           Thanh chờ BN + BS Mũ đỏ nhắc nhở, Hoạt cảnh khám & Tap giữ ống hút
 * ============================================================================
 */

/* ============================================================================
 * 1. KHỐI CẤU HÌNH DỄ TÙY BIẾN (GAME_CONFIG)
 * ============================================================================ */
const GAME_CONFIG = {
  gameTitle: 'Một Ca Lâm Sàng Đặc Biệt',

  characters: {
    player: 'tnnhngccc 👩‍⚕️',
    patient: '2209/26 🐦',
    receptionist: 'Chị Lễ tân',
    supplyStaff: 'Anh Trực vật tư',
    resident: 'Hòa Văn 🥴',
    peer1: 'Tú Trinh 🙌',
    peer2: 'Haye 🫣'
  },

  // Số tim mặc định (nếu về 0 tim thì thua)
  defaultHearts: 2,

  // Thời gian thanh "Mức độ mỏi mồm" tăng từ 0% -> 100% (giây)
  jawFatigueSeconds: 10,

  // Thanh "Thời gian chờ của bệnh nhân" tăng từ 0% -> 100% (% / giây)
  // Giữ nguyên tốc độ 4%/giây; 85%: nhắc nhở; 100%: mất 1 tim!
  patientWaitRisePerSec: 4,
  patientWaitWarnThreshold: 85,

  // Câu hỏi trắc nghiệm ở Khu Cấp phát Vật tư (Sự kiện 2.2)
  quiz: {
    question:
      'Trước khi mượn Bộ gương – thám trâm – gắp, cho hỏi nhỏ xíu:\nRăng cối lớn thứ nhất hàm dưới vĩnh viễn theo hệ thống FDI mang số mấy?',
    options: ['Số 36 / 46', 'Số 16 / 26', 'Số 34 / 44'],
    correctIndex: 0,
    wrongReply: 'Sinh viên năm cuối rồi mà quên bài à, chọn lại đi nhé! 😉',
    rightReply: 'Chuẩn không cần chỉnh! Bộ gương – thám trâm – gắp vô khuẩn của bạn đây!'
  },

  // 2 Câu hỏi lâm sàng từ Bạn học 1 (Tú Trinh) & Bạn học 2 (Haye) (Sự kiện 2.3)
  peerQuizzes: [
    {
      question:
        'Giữ ống hút chuẩn quá! Tiện xem giúp mình phiếu này:\nBệnh nhân chỉ ê buốt thoáng qua khi uống nước lạnh, hết kích thích là hết đau ngay — nghĩ nhiều đến chẩn đoán nào?',
      options: [
        'Viêm tủy có hồi phục',
        'Viêm tủy không hồi phục cấp',
        'Hoại tử tủy có biến chứng quanh chóp'
      ],
      correctIndex: 0,
      wrongReply: 'Chưa chuẩn rồi! Đau thoáng qua hết ngay khi ngừng kích thích cơ mà (+8% mỏi mồm bệnh nhân của bà kìa!).',
      rightReply: 'Chính xác! Viêm tủy có hồi phục. Cảm ơn bà đã hỗ trợ ca 1!'
    },
    {
      question:
        'Bà ơi, ca bên mình chuẩn bị làm thủ thuật ở vùng răng cối lớn hàm dưới, theo bà cần gây tê vùng dây thần kinh nào để tê sâu toàn bộ nửa cung hàm dưới?',
      options: [
        'Gây tê gai Spix (thần kinh xương ổ dưới)',
        'Gây tê lỗ khẩu cái trước',
        'Gây tê thần kinh dưới ổ mắt'
      ],
      correctIndex: 0,
      wrongReply: 'Nhầm vị trí giải phẫu rồi bà ơi! Chọn lại nhanh lên (+8% mỏi mồm bệnh nhân của bà kìa!).',
      rightReply: 'Chuẩn bài luôn! Gây tê gai Spix! Cảm ơn bà nhiều, chạy về với bệnh nhân mau!'
    }
  ],

  // Nội dung thiệp chúc mừng sinh nhật ở Giai đoạn 4
  birthdayCard: {
    title: 'Chúc Mừng Sinh Nhật Tuổi 23! 🎂',
    intro: 'Chúc mừng bác sĩ đã hoàn thành xuất sắc ca lâm sàng đặc biệt nhất hôm nay!',
    message:
      'Chúc mừng sinh nhật tuổi 23!\n\n' +
      'Hy vọng tuổi mới, bác sĩ đạt được thành quả như mong đợi\n\n' +
      'Vì chặng đường còn dài và vì ngày mai là không thể biết trước, nỗ lực hôm nay là trái ngọt ngày mai\n\n' +
      'Ăn ngon, mặc ấm, về nhà cần',
    signature: '— 2209/26 💖'
  },

  // Cấu hình gửi Email Voucher quà tặng khi người chơi bấm "Mở quà" ở màn hình Ending
  emailReward: {
    recipientEmail: 'trantrinh9a3@gmail.com',
    recipientName: 'Ngọc Trân',
    subject: '🎂 Chúc Mừng Sinh Nhật Tuổi 23 — Món Quà Đặc Biệt Từ Ca Lâm Sàng!',
    shortWish:
      'Chúc mừng sinh nhật tuổi 23 rực rỡ! Chúc em luôn xinh đẹp, vững vàng tay nghề Răng Hàm Mặt và thật nhiều niềm vui mỗi ngày. Dưới đây là đường dẫn Voucher quà tặng dành riêng cho em!',
    voucherUrl: 'https://your-voucher-link.example.com/qua-sinh-nhat-23',
    // Điền 3 mã lấy từ https://www.emailjs.com để gửi email thật tự động:
    emailjsPublicKey: 'OdHJRdpU1XMJKdRIR',
    emailjsServiceId: 'service_qwa79m1',
    emailjsTemplateId: 'template_j0wfuco'
  }
};

/* ============================================================================
 * 2. BỘ TỔNG HỢP ÂM THANH 8-BIT (WEB AUDIO API)
 * ============================================================================ */
class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.birthdayTimer = null;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stopBirthdaySong();
    return this.muted;
  }

  playTone(freq, duration = 0.1, type = 'square', volume = 0.08, delay = 0) {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  sfxTap() {
    this.playTone(540, 0.045, 'triangle', 0.055);
  }

  sfxSuctionPump(pct) {
    this.playTone(420 + pct * 4, 0.055, 'triangle', 0.06);
  }

  sfxDoor() {
    this.playTone(392, 0.07, 'triangle', 0.06, 0);
    this.playTone(523.25, 0.09, 'triangle', 0.06, 0.06);
  }

  sfxDialog() {
    this.playTone(620, 0.06, 'square', 0.04);
    this.playTone(830, 0.07, 'square', 0.04, 0.05);
  }

  sfxSuccess() {
    this.playTone(523.25, 0.09, 'square', 0.055, 0);
    this.playTone(659.25, 0.09, 'square', 0.055, 0.08);
    this.playTone(783.99, 0.14, 'square', 0.065, 0.16);
  }

  sfxAlert() {
    this.playTone(740, 0.1, 'sawtooth', 0.045, 0);
    this.playTone(587.33, 0.14, 'sawtooth', 0.045, 0.11);
  }

  sfxError() {
    this.playTone(220, 0.13, 'sawtooth', 0.055, 0);
    this.playTone(174.61, 0.18, 'sawtooth', 0.055, 0.13);
  }

  sfxHeart() {
    this.playTone(784, 0.08, 'triangle', 0.07, 0);
    this.playTone(1046.5, 0.14, 'triangle', 0.07, 0.08);
  }

  playHappyBirthday() {
    this.stopBirthdaySong();
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0,
      A4: 440.0, Bb4: 466.16, C5: 523.25,
      C3: 130.81, F3: 174.61, G3: 196.0
    };

    const melody = [
      [N.C4, 0.25, N.C3], [N.C4, 0.15, null], [N.D4, 0.4, null], [N.C4, 0.4, N.G3], [N.F4, 0.4, N.F3], [N.E4, 0.75, N.C3],
      [N.C4, 0.25, N.C3], [N.C4, 0.15, null], [N.D4, 0.4, null], [N.C4, 0.4, N.G3], [N.G4, 0.4, N.G3], [N.F4, 0.75, N.F3],
      [N.C4, 0.25, N.C3], [N.C4, 0.15, null], [N.C5, 0.4, N.F3], [N.A4, 0.4, null], [N.F4, 0.4, N.F3], [N.E4, 0.4, N.C3], [N.D4, 0.75, N.G3],
      [N.Bb4, 0.25, N.F3], [N.Bb4, 0.15, null], [N.A4, 0.4, N.F3], [N.F4, 0.4, N.C3], [N.G4, 0.4, N.G3], [N.F4, 0.9, N.F3]
    ];

    const playCycle = () => {
      if (this.muted) return;
      let t = 0.05;
      melody.forEach(([freq, dur, bass]) => {
        this.playTone(freq, dur * 0.88, 'square', 0.05, t);
        if (bass) this.playTone(bass, dur * 0.95, 'triangle', 0.055, t);
        t += dur;
      });
    };

    playCycle();
    this.birthdayTimer = window.setInterval(playCycle, 10800);
  }

  stopBirthdaySong() {
    if (this.birthdayTimer) {
      window.clearInterval(this.birthdayTimer);
      this.birthdayTimer = null;
    }
  }
}

const audio = new RetroAudio();

/* ============================================================================
 * 3. ĐỒ HỌA PIXEL ART COZY (NHÂN VẬT THIẾT KẾ THEO ẢNH THỰC TẾ + PHỤ CẢNH)
 * ----------------------------------------------------------------------------
 * [SPRITE SWAP GUIDE]: Nếu thay bằng spritesheet PNG ngoài, chỉ cần load
 * vào cùng texture key trong preload(), hàm generateClinicTextures tự bỏ qua.
 * ============================================================================ */

function drawPixelMatrix(scene, key, matrix, palette, pixelScale = 3) {
  if (scene.textures.exists(key)) return;
  const h = matrix.length;
  const w = matrix[0].length;
  const tex = scene.textures.createCanvas(key, w * pixelScale, h * pixelScale);
  const ctx = tex.getContext();
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < h; y++) {
    const row = matrix[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      if (ch === '.' || !palette[ch]) continue;
      ctx.fillStyle = palette[ch];
      ctx.fillRect(x * pixelScale, y * pixelScale, pixelScale, pixelScale);
    }
  }
  tex.refresh();
}

function makeCanvasTex(scene, key, w, h, drawFn) {
  if (scene.textures.exists(key)) return;
  const tex = scene.textures.createCanvas(key, w, h);
  const ctx = tex.getContext();
  ctx.imageSmoothingEnabled = false;
  drawFn(ctx, w, h);
  tex.refresh();
}

function generateClinicTextures(scene) {
  const PAL = {
    O: '#2e221b', // viền nâu đen ấm
    S: '#f9d3be', // da sáng hồng hào
    s: '#e2ae92', // bóng da
    H: '#18181b', // tóc đen tự nhiên (giống ảnh thật)
    h: '#3f3f46', // highlight tóc đen
    K: '#111827', // mắt đen
    W: '#ffffff', // áo blouse / mũ scrub trắng / khẩu trang trắng
    w: '#e2e8f0', // bóng trắng xám nhẹ
    D: '#1d4ed8', // sọc xanh navy đậm trên vai áo blouse Khoa RHM (ảnh 1)
    d: '#1e3a8a', // viền xanh đậm logo / bảng tên
    B: '#38bdf8', // găng tay xanh y tế / đồng phục lễ tân
    b: '#0284c7',
    // Mũ scrub y tế bo tròn ôm đầu
    R: '#d94862', // mũ scrub ĐỎ (bác sĩ nội trú)
    r: '#9f1239', // viền bo mũ scrub đỏ
    M: '#34d399', // mũ scrub xanh lá (bạn học)
    m: '#059669',
    U: '#60a5fa', // mũ scrub xanh dương (người trực vật tư)
    u: '#2563eb',
    // Trang phục Khách hàng theo ảnh 2
    P: '#93c5fd', // sơ mi xanh dương nhạt
    p: '#dbeafe', // sọc trắng/nhạt trên áo sơ mi
    V: '#1f2937', // đồng hồ dây da đen / vòng cổ đen
    G: '#cbd5e1', // gọng kính mảnh bạc
    N: '#18181b', // quần tây đen
    n: '#334155', // giày tối
    Y: '#fbbf24'  // huy hiệu / vàng
  };

  // --- 1. NHÂN VẬT CHÍNH: SV RHM theo Ảnh 1 ---
  // Mũ scrub TRẮNG bo tròn, tóc đen buộc gọn, khẩu trang 3D TRẮNG,
  // áo blouse trắng có mảng xanh navy ở hai vai, logo + thẻ tên ngực trái!
  const playerFrame0 = [
    '......OOOOOO........',
    '.....OWWWWWWO.......',
    '....OWWWWWWWWO......',
    '....OWWwwwwWWOO.....',
    '....OHSSSSSSSSHO....',
    '....OHSOKSSKOSHO....',
    '.....OSWWWWWWsO.....',
    '.....OWWWWWWWwO.....',
    '......OOWWWWOO......',
    '....OODWWWWWWDOO....',
    '...ODDDWWWWWWDDDO...',
    '..ODWWWWWbDdWWWWDO..',
    '..OggWWWWWbWWWWggO..',
    '..OggOWWWWWWWWOggO..',
    '..OggOWWWWWWWWOggO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......'
  ];

  const playerFrame1 = [
    '......OOOOOO........',
    '.....OWWWWWWO.......',
    '....OWWWWWWWWO......',
    '....OWWwwwwWWOO.....',
    '....OHSSSSSSSSHO....',
    '....OHSOKSSKOSHO....',
    '.....OSWWWWWWsO.....',
    '.....OWWWWWWWwO.....',
    '......OOWWWWOO......',
    '....OODWWWWWWDOO....',
    '...ODDDWWWWWWDDDO...',
    '..ODWWWWWbDdWWWWDO..',
    '..OggWWWWWbWWWWggO..',
    '..OggOWWWWWWWWOggO..',
    '.....OWWWWWWWWOggO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '.....ONNO..ONNO.....',
    '.....ONNO..ONNO.....',
    '.....OnnO..OnnO.....',
    '.....OOOO..OOOO.....',
    '....................'
  ];

  drawPixelMatrix(scene, 'player_normal_0', playerFrame0, { ...PAL, g: '#f9d3be' }, 3);
  drawPixelMatrix(scene, 'player_normal_1', playerFrame1, { ...PAL, g: '#f9d3be' }, 3);
  drawPixelMatrix(scene, 'player_gloved_0', playerFrame0, { ...PAL, g: '#38bdf8' }, 3);
  drawPixelMatrix(scene, 'player_gloved_1', playerFrame1, { ...PAL, g: '#38bdf8' }, 3);

  // --- 2. KHÁCH HÀNG (BỆNH NHÂN) theo Ảnh 2 ---
  // Tóc đen dài buộc nửa, kính gọng mảnh, vòng cổ đen mảnh,
  // áo sơ mi xanh dương nhạt kẻ sọc xắn tay áo, đồng hồ đen cổ tay, quần tây đen!
  const patientStand = [
    '......OOOOOO........',
    '.....OHHHHHHO.......',
    '....OHhHHHHHHO......',
    '....OHHHHHHHHO......',
    '....OHSSSSSSHO......',
    '....OHGKGGKGHO......',
    '....OHSSSSSSHO......',
    '....OHOSSSSOHO......',
    '.....OOOVVOOO.......',
    '....OOPpPPpPPOO.....',
    '...OPpPpPPpPpPPO....',
    '..OHPpPPpPPPpPPHO...',
    '..OSSOPpPPpPPOSSO...',
    '..OSVOPpPPpPPOSSO...',
    '....OOPPPpPPPOO.....',
    '.....ONNNNNNNO......',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......',
    '....................'
  ];
  drawPixelMatrix(scene, 'patient_stand', patientStand, PAL, 3);

  const patientWalk1 = [
    '......OOOOOO........',
    '.....OHHHHHHO.......',
    '....OHhHHHHHHO......',
    '....OHHHHHHHHO......',
    '....OHSSSSSSHO......',
    '....OHGKGGKGHO......',
    '....OHSSSSSSHO......',
    '....OHOSSSSOHO......',
    '.....OOOVVOOO.......',
    '....OOPpPPpPPOO.....',
    '...OPpPpPPpPpPPO....',
    '..OHPpPPpPPPpPPHO...',
    '..OSSOPpPPpPPOSSO...',
    '.....OPpPPpPPOSSO...',
    '....OOPPPpPPPO.O....',
    '.....ONNNNNNNO......',
    '.....ONNO..ONNO.....',
    '.....ONNO..ONNO.....',
    '.....OnnO..OnnO.....',
    '.....OOOO..OOOO.....',
    '....................',
    '....................'
  ];
  drawPixelMatrix(scene, 'patient_walk_1', patientWalk1, PAL, 3);

  const patientSit = [
    '......OOOOOO........',
    '.....OHHHHHHO.......',
    '....OHhHHHHHHO......',
    '....OHHHHHHHHO......',
    '....OHSSSSSSHO......',
    '....OHGKGGKGHO......',
    '....OHSSSSSSHO......',
    '....OHOSSSSOHO......',
    '.....OOOVVOOO.......',
    '....OOPpPPpPPOO.....',
    '...OPpPpPPpPpPPO....',
    '..OHPpPPpPPPpPPHO...',
    '..OSVONNNNNNNOSSO...',
    '.....ONNNNNNNO......',
    '.....ONNNOONNNO.....',
    '.....OnnOOOnnOO.....',
    '.....OOOO..OOOO.....',
    '....................'
  ];
  drawPixelMatrix(scene, 'patient_sit', patientSit, PAL, 3);

  // --- 3. LỄ TÂN ---
  const receptionistMat = [
    '......OOOOOO........',
    '.....OHHHHHHO.......',
    '....OHHhHHHHHO......',
    '....OHSSSSSSHO......',
    '....OHSOKSSKOSHO....',
    '.....OSSSSSSSSO.....',
    '......OOSSSSOO......',
    '....OOBBBBBBBBOO....',
    '...OBBBBYBBBBBBBO...',
    '..OSBBBBBBBBBBBBSO..',
    '..OSSOBBBBBBBBOSSO..',
    '.....OBBBbbBBBO.....',
    '.....OBBBbbBBBO.....',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......'
  ];
  drawPixelMatrix(scene, 'receptionist', receptionistMat, PAL, 3);

  // --- 4. NGƯỜI TRỰC KHU VẬT TƯ (Đội mũ scrub xanh dương + khẩu trang) ---
  const supplyStaffMat = [
    '......OOOOOO........',
    '.....OUUUUUUO.......',
    '....OUUUUUUUUO......',
    '....OuuuuuuuuO......',
    '....OSSSSSSSSO......',
    '....OSOKSSKOSO......',
    '.....OSWWWWWSO......',
    '.....OSWWWWWSO......',
    '......OOSSOO........',
    '....OOWWWWWWWWOO....',
    '...OWWWWYWWWWWWWO...',
    '..OBWWWWWWWWWWWWBO..',
    '..OBBOWWWWWWWWOBBO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......'
  ];
  drawPixelMatrix(scene, 'supply_staff', supplyStaffMat, PAL, 3);

  // --- 5. BÁC SĨ NỘI TRÚ TRỰC (ĐỘI MŨ SCRUB ĐỎ + KHẨU TRANG + BLOUSE) ---
  const residentFrame0 = [
    '......OOOOOO........',
    '.....ORRRRRRO.......',
    '....ORRRRRRRRO......',
    '....ORRrRRrRRO......',
    '....OrrrrrrrrO......',
    '....OSSSSSSSSO......',
    '....OSOKSSKOSO......',
    '.....OSWWWWWSO......',
    '.....OSWWWWWSO......',
    '......OOSSOO........',
    '....OOWWWWWWWWOO....',
    '...OWWWWYWWWWWWWO...',
    '..OSWWWWWWbWWWWWSO..',
    '..OSSOWWWWWWWWOSSO..',
    '..OSSOWWWWWWWWOSSO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......'
  ];
  const residentFrame1 = [
    '......OOOOOO........',
    '.....ORRRRRRO.......',
    '....ORRRRRRRRO......',
    '....ORRrRRrRRO......',
    '....OrrrrrrrrO......',
    '....OSSSSSSSSO......',
    '....OSOKSSKOSO......',
    '.....OSWWWWWSO......',
    '.....OSWWWWWSO......',
    '......OOSSOO........',
    '....OOWWWWWWWWOO....',
    '...OWWWWYWWWWWWWO...',
    '..OSWWWWWWbWWWWWSO..',
    '..OSSOWWWWWWWWOSSO..',
    '.....OWWWWWWWWOSSO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '.....ONNO..ONNO.....',
    '.....ONNO..ONNO.....',
    '.....OnnO..OnnO.....',
    '.....OOOO..OOOO.....',
    '....................'
  ];
  drawPixelMatrix(scene, 'resident_0', residentFrame0, PAL, 3);
  drawPixelMatrix(scene, 'resident_1', residentFrame1, PAL, 3);

  // --- 6. SV RHM ĐỒNG MÔN (Đội mũ scrub xanh lá + khẩu trang) ---
  const peerMat = [
    '......OOOOOO........',
    '.....OMMMMMMO.......',
    '....OMMMMMMMMO......',
    '....OmmmmmmmmO......',
    '....OSSSSSSSSO......',
    '....OSOKSSKOSO......',
    '.....OSWWWWWSO......',
    '......OOSSOO........',
    '....OOWWWWWWWWOO....',
    '...OWWWWYWWWWWWWO...',
    '..OBWWWWWWWWWWWWBO..',
    '..OBBOWWWWWWWWOBBO..',
    '.....OWWWwwWWWO.....',
    '.....OWWWwwWWWO.....',
    '......ONNOONNO......',
    '......ONNOONNO......',
    '......OnnOOnnO......',
    '......OOOOOOOO......'
  ];
  drawPixelMatrix(scene, 'peer_student', peerMat, PAL, 3);

  // --- SÀN & NỘI THẤT COZY ---
  makeCanvasTex(scene, 'tile_wood', 64, 64, (c) => {
    c.fillStyle = '#e7cfa8';
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = '#dec296';
    c.fillRect(0, 15, 64, 2);
    c.fillRect(0, 31, 64, 2);
    c.fillRect(0, 47, 64, 2);
    c.fillRect(0, 63, 64, 1);
    c.fillStyle = '#cfa977';
    c.fillRect(20, 0, 2, 16);
    c.fillRect(48, 16, 2, 16);
    c.fillRect(14, 32, 2, 16);
    c.fillRect(42, 48, 2, 16);
  });

  makeCanvasTex(scene, 'tile_clinic', 64, 64, (c) => {
    c.fillStyle = '#f3efe4';
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = '#e7e1d1';
    c.fillRect(0, 0, 32, 32);
    c.fillRect(32, 32, 32, 32);
    c.fillStyle = '#d7cfbc';
    c.fillRect(0, 31, 64, 1);
    c.fillRect(31, 0, 1, 64);
  });

  makeCanvasTex(scene, 'dental_unit_base', 220, 190, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.16)';
    c.fillRect(62, 24, 108, 156);
    c.fillStyle = '#4a3222';
    c.fillRect(72, 114, 76, 46);
    c.fillStyle = '#e5e0d5';
    c.fillRect(76, 118, 68, 38);
    c.fillStyle = '#cbd5e1';
    c.fillRect(82, 122, 56, 10);

    c.fillStyle = '#3b2a1e';
    c.fillRect(74, 22, 72, 144);
    c.fillStyle = '#38bdf8';
    c.fillRect(78, 26, 64, 136);
    c.fillStyle = '#7dd3fc';
    c.fillRect(84, 36, 52, 54);
    c.fillRect(84, 96, 52, 58);

    c.fillStyle = '#0284c7';
    c.fillRect(88, 12, 44, 24);
    c.fillStyle = '#bae6fd';
    c.fillRect(92, 16, 36, 14);

    c.fillStyle = '#3b2a1e';
    c.fillRect(64, 62, 14, 54);
    c.fillRect(142, 62, 14, 54);
    c.fillStyle = '#e2e8f0';
    c.fillRect(67, 65, 8, 48);
    c.fillRect(145, 65, 8, 48);

    // Bồn súc miệng gắn liền bên phải
    c.fillStyle = '#3b2a1e';
    c.fillRect(156, 46, 42, 46);
    c.fillStyle = '#faf8f2';
    c.fillRect(160, 50, 34, 38);
    c.fillStyle = '#90e0ef';
    c.fillRect(166, 56, 22, 22);
    c.fillStyle = '#64748b';
    c.fillRect(174, 44, 6, 12);

    // Cần xoay nối khay dụng cụ bên trái
    c.fillStyle = '#3b2a1e';
    c.fillRect(28, 78, 40, 12);
    c.fillStyle = '#94a3b8';
    c.fillRect(30, 81, 38, 6);
  });

  makeCanvasTex(scene, 'tray_attached_empty', 84, 66, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 8, 76, 50);
    c.fillStyle = '#e5e0d5';
    c.fillRect(8, 12, 68, 42);
    c.fillStyle = '#f8f6f0';
    c.fillRect(12, 16, 60, 34);
    c.fillStyle = '#64748b';
    c.fillRect(14, 46, 56, 4);
    c.fillStyle = '#38bdf8';
    c.fillRect(18, 18, 8, 4);
    c.fillStyle = '#f59e0b';
    c.fillRect(30, 18, 8, 4);
  });

  makeCanvasTex(scene, 'tray_attached_full', 84, 66, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 8, 76, 50);
    c.fillStyle = '#e5e0d5';
    c.fillRect(8, 12, 68, 42);
    c.fillStyle = '#38a3a5';
    c.fillRect(12, 16, 60, 34);
    c.fillStyle = '#e2e8f0';
    c.fillRect(20, 20, 4, 24);
    c.fillStyle = '#ffffff';
    c.fillRect(18, 18, 8, 8);
    c.fillStyle = '#cbd5e1';
    c.fillRect(36, 20, 3, 24);
    c.fillRect(48, 20, 5, 24);
    c.fillRect(58, 22, 4, 22);
  });

  makeCanvasTex(scene, 'lamp_off', 74, 58, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(33, 0, 8, 22);
    c.fillStyle = '#94a3b8';
    c.fillRect(35, 2, 4, 18);
    c.fillStyle = '#3b2a1e';
    c.fillRect(12, 18, 50, 28);
    c.fillStyle = '#cbd5e1';
    c.fillRect(16, 22, 42, 20);
    c.fillStyle = '#64748b';
    c.fillRect(22, 26, 30, 12);
  });

  makeCanvasTex(scene, 'lamp_on', 74, 58, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(33, 0, 8, 22);
    c.fillStyle = '#94a3b8';
    c.fillRect(35, 2, 4, 18);
    c.fillStyle = '#3b2a1e';
    c.fillRect(12, 18, 50, 28);
    c.fillStyle = '#faf8f2';
    c.fillRect(16, 22, 42, 20);
    c.fillStyle = '#fef08a';
    c.fillRect(20, 25, 34, 14);
    c.fillStyle = '#ffffff';
    c.fillRect(26, 28, 22, 8);
  });

  makeCanvasTex(scene, 'doctor_stool', 40, 40, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.2)';
    c.fillRect(6, 10, 28, 26);
    c.fillStyle = '#3b2a1e';
    c.fillRect(6, 4, 28, 28);
    c.fillStyle = '#2a9d8f';
    c.fillRect(9, 7, 22, 22);
    c.fillStyle = '#52b7aa';
    c.fillRect(12, 10, 16, 12);
  });

  makeCanvasTex(scene, 'reception_desk_cozy', 300, 88, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.2)';
    c.fillRect(6, 14, 290, 74);
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 300, 82);
    c.fillStyle = '#b07d4f';
    c.fillRect(4, 38, 292, 40);
    c.fillStyle = '#8c5d36';
    c.fillRect(4, 62, 292, 16);
    c.fillStyle = '#f5e6cc';
    c.fillRect(4, 4, 292, 36);
    c.fillStyle = '#3b2a1e';
    c.fillRect(36, 8, 48, 28);
    c.fillStyle = '#7cd4c8';
    c.fillRect(40, 12, 40, 20);
    c.fillStyle = '#f2b84b';
    c.fillRect(120, 10, 38, 22);
    c.fillStyle = '#d94862';
    c.fillRect(180, 10, 34, 24);
    c.fillStyle = '#ffffff';
    c.fillRect(186, 14, 22, 14);
    c.fillStyle = '#d97706';
    c.fillRect(246, 18, 22, 16);
    c.fillStyle = '#3d9970';
    c.fillRect(242, 6, 30, 14);
  });

  makeCanvasTex(scene, 'waiting_sofa', 150, 58, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.18)';
    c.fillRect(6, 10, 140, 48);
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 150, 52);
    c.fillStyle = '#e07a5f';
    c.fillRect(4, 4, 142, 44);
    c.fillStyle = '#f29b82';
    c.fillRect(12, 14, 38, 28);
    c.fillRect(56, 14, 38, 28);
    c.fillRect(100, 14, 38, 28);
  });

  makeCanvasTex(scene, 'supply_counter_cozy', 340, 84, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.2)';
    c.fillRect(6, 12, 330, 72);
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 340, 78);
    c.fillStyle = '#2a9d8f';
    c.fillRect(4, 38, 332, 36);
    c.fillStyle = '#f5f1e6';
    c.fillRect(4, 4, 332, 36);
    c.fillStyle = '#94a3b8';
    c.fillRect(160, 10, 56, 22);
    c.fillStyle = '#e2e8f0';
    c.fillRect(164, 14, 48, 14);
    c.fillStyle = '#52b788';
    c.fillRect(244, 10, 44, 22);
  });

  makeCanvasTex(scene, 'glove_box_cozy', 64, 48, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 12, 56, 32);
    c.fillStyle = '#2b77a8';
    c.fillRect(8, 16, 48, 24);
    c.fillStyle = '#e0f2fe';
    c.fillRect(14, 22, 36, 12);
    c.fillStyle = '#4cc9f0';
    c.fillRect(20, 4, 24, 14);
    c.fillRect(18, 0, 6, 8);
    c.fillRect(28, 0, 6, 8);
    c.fillRect(38, 2, 5, 7);
  });

  makeCanvasTex(scene, 'autoclave_cozy', 92, 106, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.2)';
    c.fillRect(6, 10, 82, 96);
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 92, 100);
    c.fillStyle = '#e5e0d5';
    c.fillRect(4, 4, 84, 92);
    c.fillStyle = '#475569';
    c.fillRect(14, 14, 64, 42);
    c.fillStyle = '#94a3b8';
    c.fillRect(20, 20, 52, 30);
    c.fillStyle = '#22c55e';
    c.fillRect(18, 70, 12, 10);
    c.fillStyle = '#f59e0b';
    c.fillRect(36, 70, 12, 10);
  });

  makeCanvasTex(scene, 'plant_cozy', 48, 58, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.18)';
    c.fillRect(8, 36, 32, 20);
    c.fillStyle = '#3b2a1e';
    c.fillRect(12, 30, 24, 24);
    c.fillStyle = '#c26d38';
    c.fillRect(14, 32, 20, 20);
    c.fillStyle = '#2d6a4f';
    c.fillRect(8, 10, 32, 24);
    c.fillStyle = '#52b788';
    c.fillRect(14, 4, 20, 22);
    c.fillRect(4, 16, 12, 12);
    c.fillRect(32, 16, 12, 12);
  });

  // --- PHỤ CẢNH TRANG TRÍ MỚI THÊM ---
  // 1. Đèn đọc phim X-quang nha khoa treo tường (76x54)
  makeCanvasTex(scene, 'xray_lightbox', 76, 54, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 76, 54);
    c.fillStyle = '#e0f2fe';
    c.fillRect(4, 4, 68, 46);
    c.fillStyle = '#0f172a';
    c.fillRect(12, 10, 52, 34);
    // Hình răng trắng trên phim X-quang
    c.fillStyle = '#e2e8f0';
    c.fillRect(24, 15, 10, 14);
    c.fillRect(25, 29, 3, 9);
    c.fillRect(30, 29, 3, 9);
    c.fillRect(42, 15, 10, 14);
    c.fillRect(43, 29, 3, 9);
    c.fillRect(48, 29, 3, 9);
  });

  // 2. Cây nước nóng lạnh khu Lễ tân (46x76)
  makeCanvasTex(scene, 'water_dispenser', 46, 76, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.16)';
    c.fillRect(6, 54, 34, 20);
    // Bình nước xanh trên đỉnh
    c.fillStyle = '#3b2a1e';
    c.fillRect(10, 2, 26, 26);
    c.fillStyle = '#38bdf8';
    c.fillRect(13, 5, 20, 20);
    c.fillStyle = '#bae6fd';
    c.fillRect(16, 8, 6, 12);
    // Thân máy
    c.fillStyle = '#3b2a1e';
    c.fillRect(7, 26, 32, 44);
    c.fillStyle = '#faf8f2';
    c.fillRect(10, 29, 26, 38);
    c.fillStyle = '#ef4444';
    c.fillRect(14, 38, 6, 6);
    c.fillStyle = '#3b82f6';
    c.fillRect(26, 38, 6, 6);
  });

  // 3. Bàn trà & tạp chí phòng chờ (74x46)
  makeCanvasTex(scene, 'magazine_table', 74, 46, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.16)';
    c.fillRect(6, 10, 64, 34);
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 4, 66, 36);
    c.fillStyle = '#c89b6b';
    c.fillRect(8, 8, 58, 28);
    c.fillStyle = '#fbbf24';
    c.fillRect(14, 12, 18, 14);
    c.fillStyle = '#f472b6';
    c.fillRect(22, 16, 18, 14);
    c.fillStyle = '#ffffff';
    c.fillRect(46, 14, 12, 12);
  });

  // 4. Xe đẩy dụng cụ inox di động (64x56)
  makeCanvasTex(scene, 'rolling_cart', 64, 56, (c) => {
    c.fillStyle = 'rgba(59, 42, 30, 0.16)';
    c.fillRect(6, 36, 52, 18);
    c.fillStyle = '#3b2a1e';
    c.fillRect(6, 6, 52, 40);
    c.fillStyle = '#cbd5e1';
    c.fillRect(9, 9, 46, 34);
    c.fillStyle = '#f1f5f9';
    c.fillRect(12, 12, 40, 14);
    // Hũ bông gòn & lọ thuốc sát khuẩn
    c.fillStyle = '#38bdf8';
    c.fillRect(16, 14, 10, 10);
    c.fillStyle = '#34d399';
    c.fillRect(30, 14, 8, 10);
    c.fillStyle = '#fbbf24';
    c.fillRect(42, 15, 8, 9);
  });

  // 5. Thùng rác y tế phân loại (36x44)
  makeCanvasTex(scene, 'trash_bin', 36, 44, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 4, 28, 36);
    c.fillStyle = '#eab308';
    c.fillRect(7, 12, 22, 25);
    c.fillStyle = '#ca8a04';
    c.fillRect(6, 6, 24, 8);
    c.fillStyle = '#1f2937';
    c.fillRect(14, 20, 8, 8);
  });

  // 6. Kệ tủ vật tư treo tường (140x50)
  makeCanvasTex(scene, 'wall_shelf', 140, 50, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(0, 0, 140, 50);
    c.fillStyle = '#d4a373';
    c.fillRect(4, 34, 132, 12);
    c.fillStyle = '#faf8f2';
    c.fillRect(4, 4, 132, 30);
    c.fillStyle = '#38bdf8';
    c.fillRect(12, 10, 26, 20);
    c.fillStyle = '#52b788';
    c.fillRect(46, 12, 24, 18);
    c.fillStyle = '#f472b6';
    c.fillRect(78, 10, 24, 20);
    c.fillStyle = '#fbbf24';
    c.fillRect(108, 12, 20, 18);
  });

  // 7. Đồng hồ treo tường (42x42)
  makeCanvasTex(scene, 'wall_clock', 42, 42, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(6, 2, 30, 38);
    c.fillRect(2, 6, 38, 30);
    c.fillStyle = '#fffdf7';
    c.fillRect(8, 8, 26, 26);
    c.fillStyle = '#2d2016';
    c.fillRect(20, 11, 2, 11);
    c.fillRect(20, 20, 9, 2);
  });

  // 8. Hạt lấp lánh hoạt cảnh khám răng & giọt nước hút (16x16)
  makeCanvasTex(scene, 'sparkle_star', 16, 16, (c) => {
    c.fillStyle = '#fef08a';
    c.fillRect(7, 1, 2, 14);
    c.fillRect(1, 7, 14, 2);
    c.fillStyle = '#ffffff';
    c.fillRect(5, 5, 6, 6);
  });

  makeCanvasTex(scene, 'suction_drop', 14, 14, (c) => {
    c.fillStyle = '#38bdf8';
    c.fillRect(5, 1, 4, 4);
    c.fillRect(3, 5, 8, 6);
    c.fillStyle = '#e0f2fe';
    c.fillRect(5, 6, 3, 3);
  });

  makeCanvasTex(scene, 'gift_box', 38, 38, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(4, 10, 30, 26);
    c.fillStyle = '#d94862';
    c.fillRect(7, 13, 24, 20);
    c.fillStyle = '#f472b6';
    c.fillRect(4, 10, 30, 8);
    c.fillStyle = '#fbbf24';
    c.fillRect(16, 10, 6, 23);
    c.fillRect(7, 19, 24, 4);
    c.fillRect(10, 4, 7, 6);
    c.fillRect(21, 4, 7, 6);
  });

  ['#f472b6', '#fbbf24', '#38bdf8', '#34d399', '#a78bfa', '#fb7185'].forEach((col, idx) => {
    makeCanvasTex(scene, `confetti_${idx}`, 10, 10, (c) => {
      c.fillStyle = col;
      c.fillRect(1, 2, 8, 5);
    });
  });
}

/* ============================================================================
 * 3B. ĐỒ HỌA PIXEL ART MÀN HÌNH OPENING — CỔNG TRƯỜNG ĐHYD TP.HCM (217 HỒNG BÀNG)
 * Vẽ trên lưới pixel 256x192 rồi phóng 4x (nearest-neighbor) lên 1024x768
 * để đồng bộ hoàn toàn với phong cách pixel art của game.
 * ============================================================================ */
function generateOpeningTextures(scene) {
  if (!scene.textures.exists('ump_gate_bg')) {
    const tex = scene.textures.createCanvas('ump_gate_bg', 1024, 768);
    const ctx = tex.getContext();
    ctx.imageSmoothingEnabled = false;

    const S = 4; // 1 pixel ảo = 4x4 px thật (lưới 256x192)
    const p = (x, y, w, h, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x * S, y * S, w * S, h * S);
    };

    // 1. Bầu trời sáng sớm Sài Gòn (dải màu pixel ấm áp)
    p(0, 0, 256, 28, '#7dd3fc');
    p(0, 28, 256, 24, '#bae6fd');
    p(0, 52, 256, 28, '#e0f2fe');
    p(0, 80, 256, 30, '#fef3c7');

    // Mặt trời buổi sáng ấm áp góc trên trái
    p(28, 18, 18, 18, '#fde68a');
    p(31, 21, 12, 12, '#fef08a');
    p(34, 24, 6, 6, '#ffffff');

    // 2. Tòa nhà trung tâm ĐHYD TP.HCM phía sau (Kiến trúc Modernist Ngô Viết Thụ)
    // Khối chính bê tông đá rửa màu kem xám nhạt
    p(42, 34, 172, 92, '#e7e2d8');
    p(42, 34, 172, 4, '#f8fafc'); // mái hiên trên cùng
    p(42, 38, 172, 3, '#b8b0a2'); // bóng mái

    // Tháp sảnh trung tâm cao hơn (x: 108..148)
    p(108, 22, 40, 104, '#dcd6ca');
    p(108, 22, 40, 4, '#f8fafc');
    p(112, 29, 32, 8, '#0e7490'); // dải kính/biển cyan trên tòa nhà
    p(114, 31, 28, 4, '#22d3ee');

    // Hệ thống lam gió dọc đặc trưng (Vertical Brise-Soleil) hai cánh tòa nhà
    for (let x = 46; x <= 102; x += 4) {
      p(x, 44, 2, 76, '#f5f2eb');
      p(x + 2, 44, 2, 76, '#64748b');
    }
    for (let x = 154; x <= 210; x += 4) {
      p(x, 44, 2, 76, '#f5f2eb');
      p(x + 2, 44, 2, 76, '#64748b');
    }
    // Các băng tầng ngang cắt qua lam gió
    [60, 78, 96, 114].forEach((fy) => {
      p(44, fy, 62, 3, '#cfc8ba');
      p(150, fy, 62, 3, '#cfc8ba');
      p(110, fy, 36, 3, '#94a3b8');
    });
    // Ô cửa kính sảnh trung tâm
    for (let fy = 44; fy < 110; fy += 18) {
      for (let fx = 114; fx <= 138; fx += 8) {
        p(fx, fy, 5, 11, '#38bdf8');
        p(fx + 1, fy + 1, 2, 4, '#bae6fd');
      }
    }

    // 3. Hàng cây xanh nhiệt đới rợp bóng đường Hồng Bàng (trái, phải & sau hàng rào)
    const drawTreeCluster = (cx, cy, r) => {
      p(cx - r, cy - r + 2, r * 2, r * 2 - 4, '#166534');
      p(cx - r + 2, cy - r, r * 2 - 4, r * 2, '#15803d');
      p(cx - r + 4, cy - r + 2, r * 2 - 8, r + 2, '#22c55e');
      p(cx - r + 6, cy - r + 3, r - 2, 4, '#4ade80');
    };
    drawTreeCluster(16, 76, 20);
    drawTreeCluster(38, 86, 16);
    drawTreeCluster(240, 74, 21);
    drawTreeCluster(218, 88, 15);
    // Thân cây
    p(13, 94, 6, 48, '#5c4033');
    p(237, 94, 6, 48, '#5c4033');

    // 4. Hàng rào khuôn viên trường (tường đá rửa thấp + song sắt xanh đậm)
    p(0, 126, 66, 16, '#d6d0c4');
    p(0, 124, 66, 2, '#f8fafc');
    p(190, 126, 66, 16, '#d6d0c4');
    p(190, 124, 66, 2, '#f8fafc');
    // Song sắt hàng rào
    p(0, 102, 66, 2, '#1e293b');
    p(190, 102, 66, 2, '#1e293b');
    for (let fx = 4; fx < 64; fx += 5) p(fx, 102, 2, 22, '#334155');
    for (let fx = 194; fx < 254; fx += 5) p(fx, 102, 2, 22, '#334155');

    // 5. CỔNG TRƯỜNG ĐẠI HỌC Y DƯỢC TP.HCM (Trụ đá rửa + Mái cổng ngang Cyan/Navy)
    // Sân trường bên trong nhìn qua cổng mở
    p(84, 122, 88, 22, '#e2d8c5');
    p(100, 124, 56, 20, '#efe8d8');

    // Hai trụ cổng bề thế (đá rửa ghi sáng + viền tối)
    p(64, 78, 22, 66, '#cbd5e1');
    p(66, 80, 18, 62, '#e2e8f0');
    p(64, 138, 22, 6, '#94a3b8');
    // Bảng địa chỉ "217 HỒNG BÀNG" trên trụ trái
    p(68, 106, 14, 10, '#0e7490');
    p(69, 107, 12, 8, '#155e75');

    p(170, 78, 22, 66, '#cbd5e1');
    p(172, 80, 18, 62, '#e2e8f0');
    p(170, 138, 22, 6, '#94a3b8');
    // Ô kính nhỏ phòng bảo vệ cạnh trụ phải
    p(174, 104, 14, 12, '#0f172a');
    p(176, 106, 10, 8, '#38bdf8');

    // Dầm mái cổng ngang & Bảng hiệu trường màu xanh Cyan đặc trưng của UMP
    p(54, 54, 148, 26, '#334155'); // viền đổ bóng
    p(54, 52, 148, 25, '#f1f5f9'); // mái bê tông trắng xám
    p(56, 56, 144, 19, '#0e7490'); // nền bảng hiệu Cyan đậm
    p(58, 58, 140, 15, '#155e75');
    p(58, 57, 140, 1, '#22d3ee'); // viền sáng Cyan
    p(58, 72, 140, 1, '#22d3ee');

    // Logo hình thoi đặc trưng của ĐHYD TP.HCM bên trái bảng hiệu
    p(64, 63, 7, 5, '#ffffff');
    p(66, 61, 3, 9, '#ffffff');
    p(65, 62, 5, 7, '#06b6d4');
    p(67, 63, 1, 5, '#fef08a'); // biểu tượng y khoa vàng ở tâm

    // Hai cánh cổng sắt đang mở rộng đón chào
    p(86, 88, 10, 54, '#1e293b');
    p(88, 92, 6, 46, '#334155');
    p(160, 88, 10, 54, '#1e293b');
    p(162, 92, 6, 46, '#334155');

    // 6. Vỉa hè lát gạch ấm & Mặt đường Hồng Bàng phía trước
    p(0, 144, 256, 26, '#e7cfa8');
    p(0, 144, 256, 2, '#c8ab80');
    // Vân gạch lát vỉa hè
    for (let gx = 0; gx < 256; gx += 16) {
      p(gx, 146, 1, 24, '#d6b88d');
    }
    p(0, 157, 256, 1, '#d6b88d');

    // Lề đường & Mặt đường nhựa
    p(0, 170, 256, 3, '#94a3b8');
    p(0, 173, 256, 19, '#334155');
    p(0, 173, 256, 2, '#1e293b');
    for (let dx = 10; dx < 250; dx += 26) {
      p(dx, 182, 14, 2, '#e2e8f0');
    }

    tex.refresh();
  }

  // Mây pixel trôi trên bầu trời
  makeCanvasTex(scene, 'ump_cloud', 88, 32, (c) => {
    c.fillStyle = '#ffffff';
    c.fillRect(16, 12, 56, 16);
    c.fillRect(28, 4, 32, 12);
    c.fillRect(8, 18, 72, 10);
    c.fillStyle = '#e0f2fe';
    c.fillRect(12, 24, 64, 4);
  });

  // Cánh hoa / lá rơi nhẹ nhàng
  makeCanvasTex(scene, 'ump_petal', 8, 8, (c) => {
    c.fillStyle = '#fbcfe8';
    c.fillRect(2, 1, 4, 6);
    c.fillStyle = '#f472b6';
    c.fillRect(3, 2, 2, 4);
  });
}

/* ============================================================================
 * 3C. ĐỒ HỌA PIXEL ART MÀN HÌNH ENDING (TIỆC SINH NHẬT 23 TUỔI)
 * ============================================================================ */
function generateEndingTextures(scene) {
  if (!scene.textures.exists('ending_bg')) {
    const tex = scene.textures.createCanvas('ending_bg', 1024, 768);
    const ctx = tex.getContext();
    ctx.imageSmoothingEnabled = false;
    const S = 4;
    const p = (x, y, w, h, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x * S, y * S, w * S, h * S);
    };

    // Bầu trời hoàng hôn / tối ấm áp lung linh
    p(0, 0, 256, 36, '#1e1b4b');
    p(0, 36, 256, 36, '#312e81');
    p(0, 72, 256, 34, '#4c1d95');
    p(0, 106, 256, 26, '#831843');

    // Trăng tròn & các vì sao nhỏ
    p(206, 18, 16, 16, '#fef08a');
    p(209, 21, 10, 10, '#fef9c3');
    [[24, 22], [58, 14], [92, 32], [134, 16], [174, 28], [238, 42], [44, 54], [156, 48]].forEach(([sx, sy]) => {
      p(sx, sy, 2, 2, '#fef9c3');
    });

    // Dây đèn vàng trang trí giăng ngang sân trường
    p(0, 48, 256, 2, '#292524');
    for (let lx = 12; lx < 250; lx += 22) {
      const dip = Math.round(Math.sin((lx / 256) * Math.PI) * 8);
      p(lx, 50 + dip, 4, 5, '#fef08a');
      p(lx + 1, 51 + dip, 2, 3, '#ffffff');
    }

    // Bóng dáng tòa nhà ĐHYD ấm áp phía xa (ánh đèn cửa sổ vàng)
    p(38, 66, 180, 66, '#27273f');
    for (let fx = 48; fx <= 198; fx += 14) {
      p(fx, 76, 8, 10, '#fde68a');
      p(fx, 96, 8, 10, '#f59e0b');
    }

    // Hàng cây xanh đậm hai bên
    p(0, 76, 34, 56, '#14532d');
    p(222, 76, 34, 56, '#14532d');

    // Sân gạch tiệc sinh nhật ấm cúng + Thảm lễ hội
    p(0, 132, 256, 60, '#e7cfa8');
    p(0, 132, 256, 2, '#b07d4f');
    for (let gx = 0; gx < 256; gx += 16) p(gx, 134, 1, 58, '#d6b88d');

    // Thảm đỏ hồng nổi bật ở giữa sân
    p(64, 142, 128, 36, '#be123c');
    p(66, 144, 124, 32, '#e11d48');
    p(68, 146, 120, 28, '#fda4af');
    p(70, 148, 116, 24, '#ffe4e6');

    // Bàn tiệc gỗ đặt bánh kem ở giữa
    p(108, 136, 40, 16, '#5c4033');
    p(110, 134, 36, 10, '#fdf6e7');
    p(112, 136, 32, 4, '#f472b6');

    tex.refresh();
  }

  // Bánh kem sinh nhật 2 tầng pixel (68x68)
  makeCanvasTex(scene, 'ending_cake', 68, 68, (c) => {
    c.fillStyle = '#3b2a1e';
    c.fillRect(10, 36, 48, 24);
    c.fillStyle = '#fef3c7';
    c.fillRect(13, 39, 42, 18);
    c.fillStyle = '#f472b6';
    c.fillRect(13, 39, 42, 6);
    // Tầng trên
    c.fillStyle = '#3b2a1e';
    c.fillRect(18, 20, 32, 18);
    c.fillStyle = '#fffdf7';
    c.fillRect(21, 23, 26, 13);
    c.fillStyle = '#fb7185';
    c.fillRect(21, 23, 26, 5);
    // 2 ngọn nến số 2 & 3
    c.fillStyle = '#38bdf8';
    c.fillRect(26, 10, 4, 10);
    c.fillRect(38, 10, 4, 10);
    c.fillStyle = '#fde047';
    c.fillRect(26, 4, 4, 6);
    c.fillRect(38, 4, 4, 6);
    c.fillStyle = '#f97316';
    c.fillRect(27, 6, 2, 3);
    c.fillRect(39, 6, 2, 3);
  });

  // Bóng bay nhiều màu
  ['#f472b6', '#38bdf8', '#fbbf24'].forEach((col, i) => {
    makeCanvasTex(scene, `ending_balloon_${i}`, 28, 44, (c) => {
      c.fillStyle = '#3b2a1e';
      c.fillRect(4, 2, 20, 24);
      c.fillStyle = col;
      c.fillRect(6, 4, 16, 20);
      c.fillStyle = '#ffffff';
      c.fillRect(9, 7, 4, 5);
      c.fillStyle = '#94a3b8';
      c.fillRect(13, 26, 2, 18);
    });
  });
}

/* ============================================================================
 * 4. THAM CHIẾU DOM OVERLAY
 * ============================================================================ */
const UI = {
  hudBar: document.getElementById('hud-bar'),
  openingUi: document.getElementById('opening-ui'),
  btnOpeningStart: document.getElementById('btn-opening-start'),

  phaseBadge: document.getElementById('hud-phase'),
  roomBadge: document.getElementById('hud-room'),
  missionText: document.getElementById('hud-mission'),
  chipHearts: document.getElementById('chip-hearts'),
  chipGloves: document.getElementById('chip-gloves'),
  chipChart: document.getElementById('chip-chart'),
  chipTools: document.getElementById('chip-tools'),
  chipHeart: document.getElementById('chip-heart'),
  btnMode: document.getElementById('btn-mode'),
  btnSound: document.getElementById('btn-sound'),
  toastBox: document.getElementById('toast-box'),

  patientWaitBar: document.getElementById('patient-wait-bar'),
  waitFill: document.getElementById('wait-fill'),
  waitPct: document.getElementById('wait-pct'),
  globalFatigueBar: document.getElementById('global-fatigue-bar'),
  gfFill: document.getElementById('gf-fill'),
  gfPct: document.getElementById('gf-pct'),

  arrowUp: document.getElementById('arrow-up'),
  arrowDown: document.getElementById('arrow-down'),
  arrowLeft: document.getElementById('arrow-left'),
  arrowRight: document.getElementById('arrow-right'),

  deviceOverlay: document.getElementById('device-overlay'),
  chooseLaptop: document.getElementById('choose-laptop'),
  chooseIpad: document.getElementById('choose-ipad'),

  touchControls: document.getElementById('touch-controls'),
  joystickZone: document.getElementById('joystick-zone'),
  joystickKnob: document.getElementById('joystick-knob'),
  btnInteractTouch: document.getElementById('btn-interact-touch'),
  laptopHints: document.getElementById('laptop-hints'),

  dialogOverlay: document.getElementById('dialog-overlay'),
  dialogSpeaker: document.getElementById('dialog-speaker'),
  dialogTag: document.getElementById('dialog-tag'),
  dialogText: document.getElementById('dialog-text'),
  dialogFeedback: document.getElementById('dialog-feedback'),
  dialogActions: document.getElementById('dialog-actions'),

  assistOverlay: document.getElementById('assist-overlay'),
  assistAnimStage: document.getElementById('assist-anim-stage'),
  assistIconMid: document.getElementById('assist-icon-mid'),
  assistProgress: document.getElementById('assist-progress'),
  assistPctLabel: document.getElementById('assist-pct-label'),
  assistTapBtn: document.getElementById('assist-tap-btn'),

  gameoverOverlay: document.getElementById('gameover-overlay'),
  gameoverReason: document.getElementById('gameover-reason'),
  btnGameoverRetry: document.getElementById('btn-gameover-retry'),

  birthdayOverlay: document.getElementById('birthday-overlay'),
  bdayTitle: document.getElementById('bday-title'),
  bdayIntro: document.getElementById('bday-intro'),
  bdayLetter: document.getElementById('bday-letter'),
  bdayBody: document.getElementById('bday-message-body'),
  bdaySignature: document.getElementById('bday-signature'),
  btnOpenCard: document.getElementById('btn-open-card'),
  btnGoGift: document.getElementById('btn-go-gift'),
  btnReplay: document.getElementById('btn-replay'),

  giftClaimOverlay: document.getElementById('gift-claim-overlay'),
  giftUnopenedBox: document.getElementById('gift-unopened-box'),
  giftSentBox: document.getElementById('gift-sent-box'),
  btnClaimGift: document.getElementById('btn-claim-gift'),
  btnGiftReplay: document.getElementById('btn-gift-replay'),
  giftTargetEmail: document.getElementById('gift-target-email'),
  giftSendStatus: document.getElementById('gift-send-status')
};

let toastTimer = null;
function showToast(msg, duration = 2700) {
  UI.toastBox.textContent = msg;
  UI.toastBox.classList.add('visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    UI.toastBox.classList.remove('visible');
  }, duration);
}

/* ============================================================================
 * 5. CẤU HÌNH 4 PHÂN KHU TOÀN MÀN HÌNH
 * ============================================================================ */
const ROOM_META = {
  ROOM_RECEPTION: {
    name: 'Khu Lễ tân & Cửa vào',
    arrows: {
      up: { to: 'ROOM_TREATMENT', label: 'Vào Khoang Điều trị Chính', spawn: { x: 512, y: 645 } }
    }
  },
  ROOM_TREATMENT: {
    name: 'Khoang Điều trị Chính',
    arrows: {
      down: { to: 'ROOM_RECEPTION', label: 'Về Khu Lễ tân', spawn: { x: 512, y: 185 } },
      up: { to: 'ROOM_SUPPLY', label: 'Sang Khu Vật tư & Tiệt trùng', spawn: { x: 512, y: 635 } },
      right: { to: 'ROOM_NEIGHBOR', label: 'Sang Khoang Lân cận', spawn: { x: 115, y: 430 } }
    }
  },
  ROOM_SUPPLY: {
    name: 'Khu Vật tư & Tiệt trùng',
    arrows: {
      down: { to: 'ROOM_TREATMENT', label: 'Về Khoang Điều trị Chính', spawn: { x: 512, y: 185 } }
    }
  },
  ROOM_NEIGHBOR: {
    name: 'Khoang Điều trị Lân cận',
    arrows: {
      left: { to: 'ROOM_TREATMENT', label: 'Về Khoang Điều trị Chính', spawn: { x: 895, y: 430 } }
    }
  }
};

/* ============================================================================
 * 5B. MÀN HÌNH OPENING (OpeningScene) — CỔNG TRƯỜNG ĐHYD TP.HCM
 * ============================================================================ */
class OpeningScene extends Phaser.Scene {
  constructor() {
    super('OpeningScene');
  }

  create() {
    generateClinicTextures(this);
    generateOpeningTextures(this);

    // Ẩn HUD & thanh trạng thái khi đang ở màn hình Opening
    UI.hudBar.classList.remove('active');
    UI.patientWaitBar.classList.remove('show');
    UI.globalFatigueBar.classList.remove('show');
    UI.touchControls.classList.remove('active');
    UI.laptopHints.classList.remove('active');
    UI.openingUi.classList.remove('hidden');

    // Nền cổng trường ĐHYD TP.HCM
    this.add.image(512, 384, 'ump_gate_bg').setDepth(0);

    // Dòng chữ bảng hiệu chính thức trên cổng trường
    this.add
      .text(538, 260, 'ĐẠI HỌC Y DƯỢC TP. HỒ CHÍ MINH', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#ffffff',
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(5);

    this.add
      .text(300, 444, '217\nHỒNG BÀNG', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '9px',
        fontStyle: 'bold',
        align: 'center',
        color: '#fef08a'
      })
      .setOrigin(0.5)
      .setDepth(5);

    // Mây trôi chậm trên bầu trời
    this.clouds = [
      this.add.image(180, 118, 'ump_cloud').setDepth(2).setAlpha(0.92),
      this.add.image(760, 146, 'ump_cloud').setDepth(2).setScale(1.15).setAlpha(0.88)
    ];

    // Lá & hoa rơi nhẹ nhàng tạo không khí sáng sớm Sài Gòn
    for (let i = 0; i < 16; i++) {
      const petal = this.add
        .image(Phaser.Math.Between(40, 980), Phaser.Math.Between(120, 620), 'ump_petal')
        .setDepth(12)
        .setAlpha(0.85);
      this.tweens.add({
        targets: petal,
        y: petal.y + 180,
        x: petal.x + Phaser.Math.Between(-50, 50),
        angle: 360,
        duration: Phaser.Math.Between(3600, 6200),
        repeat: -1,
        onRepeat: () => {
          petal.setPosition(Phaser.Math.Between(40, 980), Phaser.Math.Between(100, 260));
        }
      });
    }

    // Hai nhân vật chính đứng trước cổng trường ĐHYD TP.HCM
    this.heroPlayer = this.add.image(452, 568, 'player_normal_0').setDepth(10).setScale(1.25);
    this.heroPatient = this.add.image(574, 572, 'patient_stand').setDepth(10).setScale(1.25);

    this.add
      .text(452, 508, GAME_CONFIG.characters.player, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: '#1d4ed8',
        padding: { x: 8, y: 4 }
      })
      .setOrigin(0.5)
      .setDepth(11);

    this.add
      .text(574, 512, GAME_CONFIG.characters.patient, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: '#0284c7',
        padding: { x: 8, y: 4 }
      })
      .setOrigin(0.5)
      .setDepth(11);

    // Nhịp thở / nhún nhẹ dễ thương + trái tim nhỏ lấp lánh ở giữa
    this.tweens.add({
      targets: [this.heroPlayer, this.heroPatient],
      y: '-=4',
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    const heartTxt = this.add
      .text(513, 554, '💖', { fontSize: '20px', padding: { x: 4, y: 4 } })
      .setOrigin(0.5)
      .setDepth(12);
    this.tweens.add({
      targets: heartTxt,
      y: 542,
      scale: 1.18,
      duration: 850,
      yoyo: true,
      repeat: -1
    });

    // Nút Bắt đầu -> Mở bảng chọn thiết bị (Laptop / iPad) -> Vào ClinicScene
    const openDeviceChoice = () => {
      audio.unlock();
      audio.sfxSuccess();
      UI.deviceOverlay.classList.remove('hidden');
    };

    UI.btnOpeningStart.onclick = openDeviceChoice;

    UI.chooseLaptop.onclick = () => this.startClinic('laptop');
    UI.chooseIpad.onclick = () => this.startClinic('ipad');

    this.input.keyboard.once('keydown-SPACE', openDeviceChoice);
    this.input.keyboard.once('keydown-ENTER', openDeviceChoice);
  }

  startClinic(mode) {
    if (this._starting) return;
    this._starting = true;
    audio.unlock();
    audio.sfxTap();
    window.__selectedControlMode = mode;
    UI.deviceOverlay.classList.add('hidden');
    UI.openingUi.classList.add('hidden');

    this.cameras.main.fadeOut(260, 43, 33, 26);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('ClinicScene');
    });
  }

  update(time, delta) {
    const dt = delta / 1000;
    this.clouds.forEach((cl, idx) => {
      cl.x += (idx === 0 ? 18 : 12) * dt;
      if (cl.x > 1100) cl.x = -80;
    });
  }
}

/* ============================================================================
 * 5C. MÀN HÌNH ENDING (EndingScene) — TIỆC SINH NHẬT, THƯ & NHẬN QUÀ QUA EMAIL
 * ============================================================================ */
class EndingScene extends Phaser.Scene {
  constructor() {
    super('EndingScene');
  }

  create() {
    generateClinicTextures(this);
    generateEndingTextures(this);

    // Ẩn toàn bộ HUD & nút điều khiển trong màn hình Ending
    UI.hudBar.classList.remove('active');
    UI.patientWaitBar.classList.remove('show');
    UI.globalFatigueBar.classList.remove('show');
    UI.touchControls.classList.remove('active');
    UI.laptopHints.classList.remove('active');
    UI.openingUi.classList.add('hidden');
    [UI.arrowUp, UI.arrowDown, UI.arrowLeft, UI.arrowRight].forEach((el) => el.classList.remove('visible', 'pulse-target'));

    this.cameras.main.fadeIn(350, 43, 33, 26);

    // Nền sân tiệc sinh nhật pixel art
    this.add.image(512, 384, 'ending_bg').setDepth(0);

    // Bóng bay lơ lửng hai bên
    [
      [185, 290, 0],
      [245, 250, 1],
      [780, 255, 2],
      [840, 295, 0]
    ].forEach(([bx, by, type], idx) => {
      const bal = this.add.image(bx, by, `ending_balloon_${type}`).setDepth(4).setScale(1.3);
      this.tweens.add({
        targets: bal,
        y: by - 16,
        duration: 1300 + idx * 200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    });

    // Bánh kem 23 tuổi + hộp quà đặt trên bàn giữa sân
    this.add.image(512, 520, 'ending_cake').setDepth(12);
    const giftProp = this.add.image(576, 540, 'gift_box').setDepth(12);
    this.tweens.add({ targets: giftProp, y: 534, duration: 550, yoyo: true, repeat: -1 });

    // Hai nhân vật chính đứng cạnh bàn tiệc sinh nhật
    const p1 = this.add.image(422, 548, 'player_normal_0').setDepth(11).setScale(1.25);
    const p2 = this.add.image(616, 550, 'patient_stand').setDepth(11).setScale(1.25);
    this.tweens.add({ targets: [p1, p2], y: '-=4', duration: 680, yoyo: true, repeat: -1 });

    this.add
      .text(422, 492, GAME_CONFIG.characters.player, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: '#1d4ed8',
        padding: { x: 7, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(13);

    this.add
      .text(616, 494, GAME_CONFIG.characters.patient, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: '#0284c7',
        padding: { x: 7, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(13);

    this.spawnEndingConfetti(100);

    // Đổ dữ liệu Thiệp chúc mừng & Reset trạng thái các nút
    UI.bdayTitle.textContent = GAME_CONFIG.birthdayCard.title;
    UI.bdayIntro.textContent = GAME_CONFIG.birthdayCard.intro;
    UI.bdayBody.textContent = GAME_CONFIG.birthdayCard.message;
    UI.bdaySignature.textContent = GAME_CONFIG.birthdayCard.signature;
    UI.bdayLetter.classList.remove('open');
    UI.btnOpenCard.style.display = 'inline-block';
    UI.btnGoGift.classList.remove('show');
    UI.giftClaimOverlay.classList.remove('open');

    this.time.delayedCall(600, () => {
      UI.birthdayOverlay.classList.add('open');
    });

    // Bước 1 -> Mở thư chúc mừng & hiện nút đi tới Nhận Quà
    UI.btnOpenCard.onclick = () => {
      audio.sfxHeart();
      UI.bdayLetter.classList.add('open');
      UI.btnOpenCard.style.display = 'none';
      UI.btnGoGift.classList.add('show');
    };

    // Bước 2 -> Chuyển sang Màn hình Nhận Quà
    UI.btnGoGift.onclick = () => {
      audio.sfxTap();
      UI.birthdayOverlay.classList.remove('open');
      UI.giftUnopenedBox.style.display = 'block';
      UI.giftSentBox.classList.remove('show');
      UI.btnClaimGift.disabled = false;
      UI.btnClaimGift.textContent = '🎉 MỞ QUÀ NGAY!';
      UI.giftTargetEmail.textContent = GAME_CONFIG.emailReward.recipientEmail;
      UI.giftSendStatus.textContent = '';
      UI.giftClaimOverlay.classList.add('open');
    };

    // Bước 3 -> Bấm Mở Quà -> Bắn pháo hoa + Gửi Email Voucher về địa chỉ cá nhân
    UI.btnClaimGift.onclick = () => this.handleClaimGift();

    const replayFn = () => {
      audio.stopBirthdaySong();
      UI.birthdayOverlay.classList.remove('open');
      UI.giftClaimOverlay.classList.remove('open');
      UI.bdayLetter.classList.remove('open');
      UI.btnOpenCard.style.display = 'inline-block';
      UI.btnGoGift.classList.remove('show');
      this.scene.start('ClinicScene');
    };

    UI.btnReplay.onclick = replayFn;
    UI.btnGiftReplay.onclick = replayFn;
  }

  async handleClaimGift() {
    UI.btnClaimGift.disabled = true;
    UI.btnClaimGift.textContent = '⏳ Đang mở quà & gửi thư...';
    audio.sfxSuccess();
    this.spawnEndingConfetti(70);

    const cfg = GAME_CONFIG.emailReward;
    const hasEmailJS =
      typeof window.emailjs !== 'undefined' &&
      cfg.emailjsPublicKey &&
      cfg.emailjsServiceId &&
      cfg.emailjsTemplateId;

    let statusNote = '';
    if (hasEmailJS) {
      try {
        await window.emailjs.send(
          cfg.emailjsServiceId,
          cfg.emailjsTemplateId,
          {
            to_email: cfg.recipientEmail,
            to_name: cfg.recipientName,
            subject: cfg.subject,
            message: cfg.shortWish,
            voucher_url: cfg.voucherUrl
          },
          { publicKey: cfg.emailjsPublicKey }
        );
        statusNote = '✅ Hệ thống đã gửi email thành công qua EmailJS.';
      } catch (err) {
        console.error('Lỗi gửi EmailJS:', err);
        statusNote = '⚠️ Không thể kết nối máy chủ EmailJS lúc này (hãy kiểm tra lại cấu hình EmailJS hoặc mạng).';
      }
    } else {
      statusNote =
        'ℹ️ Chế độ xem trước: Để gửi email thật tự động, hãy điền EmailJS IDs trong GAME_CONFIG.emailReward.';
    }

    audio.sfxHeart();
    UI.giftUnopenedBox.style.display = 'none';
    UI.giftTargetEmail.textContent = cfg.recipientEmail;
    UI.giftSendStatus.textContent = statusNote;
    UI.giftSentBox.classList.add('show');
  }

  spawnEndingConfetti(count = 90) {
    const keys = ['confetti_0', 'confetti_1', 'confetti_2', 'confetti_3', 'confetti_4', 'confetti_5'];
    for (let i = 0; i < count; i++) {
      const key = keys[i % keys.length];
      const startX = Phaser.Math.Between(40, 984);
      const startY = Phaser.Math.Between(-90, -10);
      const piece = this.add.image(startX, startY, key).setDepth(50);
      piece.setScale(Phaser.Math.FloatBetween(0.9, 1.7));
      this.tweens.add({
        targets: piece,
        y: 820,
        x: startX + Phaser.Math.Between(-120, 120),
        angle: Phaser.Math.Between(180, 720),
        duration: Phaser.Math.Between(2400, 4800),
        delay: Phaser.Math.Between(0, 1400),
        repeat: -1
      });
    }
  }
}

/* ============================================================================
 * 6. SCENE CHÍNH (ClinicScene)
 * ============================================================================ */
class ClinicScene extends Phaser.Scene {
  constructor() {
    super('ClinicScene');
  }

  preload() {}

  create() {
    generateClinicTextures(this);
    UI.openingUi.classList.add('hidden');
    UI.hudBar.classList.add('active');

    this.initGameState();
    this.setupInputs();
    this.buildWorldContainers();
    this.buildPlayer();
    this.buildWorldIndicators();
    this.bindUIEvents();

    this.enterRoom('ROOM_RECEPTION', { x: 512, y: 580 }, false);
    this.refreshHUD();

    if (window.__selectedControlMode) {
      this.setControlMode(window.__selectedControlMode);
    }
  }

  initGameState() {
    this.state = {
      controlMode: null,
      started: false,
      isGameOver: false,
      currentRoom: 'ROOM_RECEPTION',
      phase: 'PHASE_1_RECEPTION',
      subState: 'GREET_PATIENT',
      isDialogOpen: false,
      isAnimatingAction: false,
      isGloved: false,
      lampOn: false,
      hasChart: false,
      chartSigned: false,
      hasTools: false,
      hearts: GAME_CONFIG.defaultHearts,
      maxHearts: GAME_CONFIG.defaultHearts,
      affection: 0,
      patientFollowing: false,
      patientWaitValue: 0,
      waitWarned: false,
      jawFatigueActive: false,
      jawFatigueValue: 0,
      peer1Helped: false,
      peer2Helped: false,
      assistBarActive: false,
      assistValue: 25
    };

    // Bác sĩ nội trú mũ scrub đỏ di chuyển mượt mà & có xu hướng né tránh người chơi
    this.residentInfo = {
      room: 'ROOM_NEIGHBOR',
      x: 520,
      y: 560,
      vx: 0,
      vy: 0,
      targetX: 740,
      targetY: 560,
      pauseTimer: 0,
      roomSwitchTimer: 8,
      evadeSign: 1,
      evadeFlipCooldown: 0,
      animTimer: 0,
      frame: 0,
      patrolSpeed: 250,
      evadeSpeed: 300
    };

    this.joyVec = { x: 0, y: 0 };
    this.walkAnimTimer = 0;
    this.walkFrame = 0;
    this.patientAnimTimer = 0;
    this.patientWalkFrame = 0;
    this.nearestInteractable = null;
  }

  setupInputs() {
    this.keys = this.input.keyboard.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.UP,
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      down: Phaser.Input.Keyboard.KeyCodes.DOWN,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT
    });

    this.input.keyboard.on('keydown-SPACE', () => {
      if (this.state.assistBarActive) {
        this.triggerAssistTap();
        return;
      }
      if (!this.state.started || this.state.isDialogOpen || this.state.isAnimatingAction) return;
      this.triggerNearestInteraction();
    });

    this.input.keyboard.on('keydown-E', () => {
      if (!this.state.started || this.state.isDialogOpen || this.state.isAnimatingAction) return;
      this.triggerNearestInteraction();
    });
  }

  buildWorldContainers() {
    this.collidersGroup = this.physics.add.staticGroup();
    this.roomLayer = this.add.container(0, 0).setDepth(1);
    this.interactables = [];
  }

  buildPlayer() {
    this.player = this.physics.add.sprite(512, 580, 'player_normal_0').setDepth(20);
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(34, 24);
    this.player.body.setOffset(13, 38);
    this.physics.add.collider(this.player, this.collidersGroup);

    // Thẻ tên cho Nhân vật chính (luôn đi theo người chơi)
    this.playerNameTag = this.createNameTag(512, 534, GAME_CONFIG.characters.player, '#1d4ed8', '#ffffff', 30);
  }

  createNameTag(x, y, text, bgColor = '#fdf6e7', textColor = '#2d2016', depth = 25, addToRoom = false) {
    const tag = this.add
      .text(x, y, text, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: textColor,
        backgroundColor: bgColor,
        padding: { x: 6, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(depth);
    if (addToRoom) this.roomLayer.add(tag);
    return tag;
  }

  buildWorldIndicators() {
    this.interactHint = this.add
      .text(0, 0, '[Space] Tương tác', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#2d2016',
        backgroundColor: '#fef3c7',
        padding: { x: 8, y: 4 }
      })
      .setOrigin(0.5)
      .setDepth(35)
      .setVisible(false);

    this.markerBg = this.add.circle(0, 0, 14, 0xe9a825, 1).setDepth(32);
    this.markerBg.setStrokeStyle(2.5, 0x3b2a1e, 1);
    this.markerText = this.add
      .text(0, 0, '!', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#2d2016'
      })
      .setOrigin(0.5)
      .setDepth(33);

    // Marker phụ khi có cả 2 bạn học cùng cần hỗ trợ ở Khoang Lân cận
    this.marker2Bg = this.add.circle(0, 0, 14, 0xd94862, 1).setDepth(32).setVisible(false);
    this.marker2Bg.setStrokeStyle(2.5, 0x3b2a1e, 1);
    this.marker2Text = this.add
      .text(0, 0, '!', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#ffffff'
      })
      .setOrigin(0.5)
      .setDepth(33)
      .setVisible(false);

    this.fatigueContainer = this.add.container(0, 0).setDepth(34).setVisible(false);
    const fBg = this.add.rectangle(0, 0, 140, 24, 0xfdf6e7, 0.96).setStrokeStyle(2.5, 0x6f4e37);
    this.fatigueFill = this.add.rectangle(-64, 0, 0, 14, 0x34d399, 1).setOrigin(0, 0.5);
    this.fatigueLabel = this.add
      .text(0, -22, 'Mỏi mồm: 0%', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#9f1239',
        backgroundColor: '#fdf6e7',
        padding: { x: 7, y: 2 }
      })
      .setOrigin(0.5);
    this.fatigueContainer.add([fBg, this.fatigueFill, this.fatigueLabel]);
  }

  /* ==========================================================================
   * 7. DỰNG 4 PHÂN KHU TOÀN MÀN HÌNH VỚI NHIỀU PHỤ CẢNH & THẺ TÊN
   * ========================================================================== */
  addStaticBlock(x, y, w, h) {
    const rect = this.add.rectangle(x, y, w, h, 0x000000, 0);
    this.physics.add.existing(rect, true);
    this.collidersGroup.add(rect);
    this.roomLayer.add(rect);
  }

  drawCozyRoomShell(floorKey, wallColor, trimColor, titleText) {
    const floor = this.add.tileSprite(512, 384, 1024, 768, floorKey);
    this.roomLayer.add(floor);

    const g = this.add.graphics();
    g.fillStyle(wallColor, 1);
    g.fillRect(0, 0, 1024, 126);
    g.fillStyle(trimColor, 1);
    g.fillRect(0, 118, 1024, 12);

    g.fillStyle(trimColor, 1);
    g.fillRect(0, 126, 20, 642);
    g.fillRect(1004, 126, 20, 642);
    g.fillRect(0, 748, 1024, 20);

    // Cửa sổ nắng ấm (giống hành lang gỗ trong ảnh 1)
    [130, 800].forEach((wx) => {
      g.fillStyle(0x6f4e37, 1);
      g.fillRect(wx, 52, 98, 56);
      g.fillStyle(0xdbeafe, 1);
      g.fillRect(wx + 5, 57, 42, 46);
      g.fillRect(wx + 51, 57, 42, 46);
      g.fillStyle(0xfef3c7, 0.14);
      g.fillTriangle(wx, 126, wx + 98, 126, wx + 140, 250);
    });

    g.fillStyle(0x6f4e37, 1);
    g.fillRoundedRect(352, 64, 320, 40, 8);
    g.fillStyle(0xfdf6e7, 1);
    g.fillRoundedRect(356, 68, 312, 32, 6);
    this.roomLayer.add(g);

    const title = this.add
      .text(512, 84, titleText, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#2d2016'
      })
      .setOrigin(0.5);
    this.roomLayer.add(title);

    // Đồng hồ treo tường ở tất cả các phòng
    this.roomLayer.add(this.add.image(305, 84, 'wall_clock'));

    this.addStaticBlock(512, 64, 1024, 128);
    this.addStaticBlock(10, 384, 20, 768);
    this.addStaticBlock(1014, 384, 20, 768);
    this.addStaticBlock(512, 758, 1024, 20);
  }

  enterRoom(roomKey, spawnPos, playFade = true) {
    this.state.currentRoom = roomKey;
    if (playFade) this.cameras.main.fadeIn(180, 43, 33, 26);

    this.roomLayer.removeAll(true);
    this.collidersGroup.clear(true, true);
    this.interactables = [];
    this.patientSprite = null;
    this.patientTag = null;
    this.residentSprite = null;
    this.residentTag = null;
    this.receptionistSprite = null;
    this.supplyStaffSprite = null;
    this.gloveBoxSprite = null;
    this.mainChairSprite = null;
    this.traySprite = null;
    this.lampSprite = null;
    this.lampGlow = null;
    this.peer1Sprite = null;
    this.peer2Sprite = null;
    this.giftSprite = null;

    if (spawnPos) this.player.setPosition(spawnPos.x, spawnPos.y);

    if (roomKey === 'ROOM_RECEPTION') this.buildRoomReception();
    else if (roomKey === 'ROOM_TREATMENT') this.buildRoomTreatment();
    else if (roomKey === 'ROOM_SUPPLY') this.buildRoomSupply();
    else if (roomKey === 'ROOM_NEIGHBOR') this.buildRoomNeighbor();

    // Bác sĩ nội trú mũ scrub đỏ nếu đang ở phòng này
    if (this.residentInfo.room === roomKey) {
      this.residentSprite = this.add.image(this.residentInfo.x, this.residentInfo.y, `resident_${this.residentInfo.frame}`).setDepth(18);
      this.roomLayer.add(this.residentSprite);
      this.residentTag = this.createNameTag(this.residentInfo.x, this.residentInfo.y - 44, GAME_CONFIG.characters.resident, '#be123c', '#ffffff', 28, true);

      this.registerInteractable({
        id: 'resident',
        label: '✍ Xin ký bệnh án đi!!',
        radius: 100,
        getPos: () => this.residentSprite,
        onInteract: () => this.handleInteractResident()
      });
    }

    this.updateArrowButtons();
    this.refreshHUD();
  }

  // --- PHÂN KHU 1: LỄ TÂN & CỬA VÀO ---
  buildRoomReception() {
    this.drawCozyRoomShell('tile_wood', 0xf6ead4, 0x8c5d36, 'KHU CỬA RA VÀO & QUẦY LỄ TÂN');

    const g = this.add.graphics();
    g.fillStyle(0xd8e2dc, 0.78);
    g.fillRoundedRect(202, 330, 620, 290, 20);
    g.lineStyle(4, 0x84a98c, 0.75);
    g.strokeRoundedRect(202, 330, 620, 290, 20);

    // Cửa kính ra vào
    g.fillStyle(0x90e0ef, 0.65);
    g.fillRect(422, 742, 180, 26);
    g.lineStyle(4, 0x3b2a1e, 1);
    g.strokeRect(422, 742, 90, 24);
    g.strokeRect(512, 742, 90, 24);
    g.fillStyle(0x2a9d8f, 1);
    g.fillRoundedRect(432, 690, 160, 44, 8);
    this.roomLayer.add(g);

    this.roomLayer.add(
      this.add.text(512, 712, 'CỬA VÀO', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ffffff'
      }).setOrigin(0.5)
    );

    // Quầy lễ tân & Chị Lễ tân + Thẻ tên
    const desk = this.add.image(280, 260, 'reception_desk_cozy').setDepth(10);
    this.roomLayer.add(desk);
    this.addStaticBlock(280, 260, 296, 76);

    this.receptionistSprite = this.add.image(280, 202, 'receptionist').setDepth(9);
    this.roomLayer.add(this.receptionistSprite);
    this.createNameTag(280, 158, GAME_CONFIG.characters.receptionist, '#0284c7', '#ffffff', 25, true);

    this.registerInteractable({
      id: 'reception',
      label: '📋 Làm thủ tục nè',
      radius: 130,
      getPos: () => ({ x: 280, y: 295 }),
      onInteract: () => this.handleInteractReception()
    });

    // Phụ cảnh: Sofa chờ, bàn trà tạp chí, cây nước nóng lạnh, kệ đồ & cây xanh
    const sofa = this.add.image(800, 246, 'waiting_sofa').setDepth(10);
    const magTable = this.add.image(670, 252, 'magazine_table').setDepth(10);
    const water = this.add.image(930, 232, 'water_dispenser').setDepth(10);
    const trash = this.add.image(102, 246, 'trash_bin').setDepth(10);
    const shelf = this.add.image(715, 84, 'wall_shelf').setDepth(5);
    this.roomLayer.add([sofa, magTable, water, trash, shelf]);

    this.addStaticBlock(800, 246, 146, 50);
    this.addStaticBlock(670, 252, 68, 40);
    this.addStaticBlock(930, 236, 38, 56);
    this.addStaticBlock(102, 248, 30, 36);

    [[78, 178], [932, 675], [78, 675]].forEach(([px, py]) => {
      const p = this.add.image(px, py, 'plant_cozy').setDepth(10);
      this.roomLayer.add(p);
      this.addStaticBlock(px, py + 8, 36, 32);
    });

    // Bệnh nhân (Khách hàng) + Thẻ tên
    if (this.state.phase === 'PHASE_1_RECEPTION') {
      const px = this.state.patientFollowing ? this.player.x - 48 : 512;
      const py = this.state.patientFollowing ? this.player.y + 42 : 655;
      this.patientSprite = this.add.image(px, py, 'patient_stand').setDepth(16);
      this.roomLayer.add(this.patientSprite);
      this.patientTag = this.createNameTag(px, py - 44, GAME_CONFIG.characters.patient, '#0284c7', '#ffffff', 28, true);

      this.registerInteractable({
        id: 'patient',
        label: '💬 Nói chuyện với bệnh nhân nè',
        radius: 95,
        getPos: () => this.patientSprite,
        onInteract: () => this.handleInteractPatient()
      });
    } else if (this.state.phase === 'PHASE_3_RESIDENT_SIGN' || this.state.phase === 'PHASE_4_ENDING') {
      this.patientSprite = this.add.image(795, 320, 'patient_stand').setDepth(16);
      this.roomLayer.add(this.patientSprite);
      this.patientTag = this.createNameTag(795, 276, GAME_CONFIG.characters.patient, '#0284c7', '#ffffff', 28, true);

      this.registerInteractable({
        id: 'patient',
        label: this.state.phase === 'PHASE_4_ENDING' ? '🎁 Gặp Bệnh nhân sau buổi điều trị' : '💬 Hỏi thăm Bệnh nhân',
        radius: 95,
        getPos: () => this.patientSprite,
        onInteract: () => this.handleInteractPatient()
      });

      if (this.state.phase === 'PHASE_4_ENDING') {
        this.giftSprite = this.add.image(848, 332, 'gift_box').setDepth(17).setVisible(false);
        this.roomLayer.add(this.giftSprite);
      }
    }
  }

  // --- PHÂN KHU 2: KHOANG ĐIỀU TRỊ CHÍNH ---
  buildRoomTreatment() {
    this.drawCozyRoomShell('tile_clinic', 0xe8f3ee, 0x52796f, 'KHOANG ĐIỀU TRỊ CHÍNH');

    const g = this.add.graphics();
    g.fillStyle(0xd7f3ef, 0.65);
    g.fillRoundedRect(292, 235, 440, 340, 22);
    g.lineStyle(4, 0x2a9d8f, 0.5);
    g.strokeRoundedRect(292, 235, 440, 340, 22);

    // Tủ bồn rửa tay sát tường sau
    g.fillStyle(0x3b2a1e, 1);
    g.fillRect(110, 128, 220, 44);
    g.fillStyle(0xfaf8f2, 1);
    g.fillRect(114, 132, 212, 36);
    g.fillStyle(0x90e0ef, 1);
    g.fillRect(130, 138, 46, 24);
    g.fillStyle(0x2a9d8f, 1);
    g.fillRect(194, 138, 120, 24);
    this.roomLayer.add(g);
    this.addStaticBlock(220, 150, 220, 44);

    // Phụ cảnh trang trí phòng điều trị: Đèn đọc phim X-quang, Kệ tủ, Xe đẩy inox, Thùng rác y tế
    const xray = this.add.image(725, 84, 'xray_lightbox').setDepth(5);
    const cart = this.add.image(825, 225, 'rolling_cart').setDepth(10);
    const trash = this.add.image(765, 232, 'trash_bin').setDepth(10);
    const shelf = this.add.image(180, 232, 'rolling_cart').setDepth(10);
    this.roomLayer.add([xray, cart, trash, shelf]);
    this.addStaticBlock(825, 225, 56, 44);
    this.addStaticBlock(765, 232, 30, 36);
    this.addStaticBlock(180, 232, 56, 44);

    // Ghế nha khoa chính & Khay dụng cụ gắn sát bên cạnh ghế
    this.mainChairSprite = this.add.image(520, 390, 'dental_unit_base').setDepth(10);
    this.roomLayer.add(this.mainChairSprite);
    this.addStaticBlock(524, 390, 122, 148);

    const trayKey = this.state.hasTools ? 'tray_attached_full' : 'tray_attached_empty';
    this.traySprite = this.add.image(408, 372, trayKey).setDepth(14);
    this.roomLayer.add(this.traySprite);
    this.addStaticBlock(408, 372, 76, 58);

    this.roomLayer.add(this.add.image(436, 294, 'doctor_stool').setDepth(9));

    this.lampGlow = this.add.circle(520, 385, 138, 0xfef08a, this.state.lampOn ? 0.28 : 0).setDepth(3);
    this.roomLayer.add(this.lampGlow);
    this.lampSprite = this.add.image(520, 286, this.state.lampOn ? 'lamp_on' : 'lamp_off').setDepth(22);
    this.roomLayer.add(this.lampSprite);

    [[84, 650], [932, 650], [932, 200]].forEach(([px, py]) => {
      const p = this.add.image(px, py, 'plant_cozy').setDepth(10);
      this.roomLayer.add(p);
      this.addStaticBlock(px, py + 8, 36, 32);
    });

    if (this.state.phase === 'PHASE_2_TREATMENT') {
      this.patientSprite = this.add.image(520, 366, 'patient_sit').setDepth(13);
      this.roomLayer.add(this.patientSprite);
      this.patientTag = this.createNameTag(520, 322, GAME_CONFIG.characters.patient, '#0284c7', '#ffffff', 28, true);
    }

    this.registerInteractable({
      id: 'main_chair',
      label: '🦷 Khám trên Ghế nha khoa',
      radius: 135,
      getPos: () => ({ x: 520, y: 390 }),
      onInteract: () => this.handleInteractMainChair()
    });

    this.registerInteractable({
      id: 'tray',
      label: '🔧 Kiểm tra Khay dụng cụ',
      radius: 105,
      getPos: () => ({ x: 408, y: 372 }),
      onInteract: () => this.handleInteractTray()
    });
  }

  // --- PHÂN KHU 3: KHU CẤP PHÁT VẬT TƯ & TIỆT TRÙNG ---
  buildRoomSupply() {
    this.drawCozyRoomShell('tile_clinic', 0xf6efd8, 0x8c6d46, 'KHU CẤP PHÁT VẬT TƯ & TIỆT TRÙNG');

    const counter = this.add.image(500, 310, 'supply_counter_cozy').setDepth(10);
    this.roomLayer.add(counter);
    this.addStaticBlock(500, 310, 336, 74);

    this.gloveBoxSprite = this.add.image(380, 294, 'glove_box_cozy').setDepth(13);
    this.roomLayer.add(this.gloveBoxSprite);

    const auto1 = this.add.image(760, 270, 'autoclave_cozy').setDepth(10);
    const auto2 = this.add.image(865, 270, 'autoclave_cozy').setDepth(10);
    const shelf = this.add.image(725, 84, 'wall_shelf').setDepth(5);
    const cart = this.add.image(205, 295, 'rolling_cart').setDepth(10);
    const trash = this.add.image(135, 305, 'trash_bin').setDepth(10);
    this.roomLayer.add([auto1, auto2, shelf, cart, trash]);

    this.addStaticBlock(812, 276, 200, 88);
    this.addStaticBlock(205, 295, 56, 44);
    this.addStaticBlock(135, 305, 30, 36);

    // Người trực khu dụng cụ + Thẻ tên
    this.supplyStaffSprite = this.add.image(545, 248, 'supply_staff').setDepth(9);
    this.roomLayer.add(this.supplyStaffSprite);
    this.createNameTag(545, 202, GAME_CONFIG.characters.supplyStaff, '#2563eb', '#ffffff', 25, true);

    [[94, 210], [928, 650], [94, 650]].forEach(([px, py]) => {
      const p = this.add.image(px, py, 'plant_cozy').setDepth(10);
      this.roomLayer.add(p);
      this.addStaticBlock(px, py + 8, 36, 32);
    });

    this.registerInteractable({
      id: 'glove_box',
      label: '🧤 Đeo Găng tay vô khuẩn',
      radius: 115,
      getPos: () => ({ x: 380, y: 318 }),
      onInteract: () => this.handleInteractGloveBox()
    });

    this.registerInteractable({
      id: 'supply_staff',
      label: '🧰 Xin Bộ dụng cụ khám',
      radius: 125,
      getPos: () => ({ x: 550, y: 318 }),
      onInteract: () => this.handleInteractSupplyStaff()
    });
  }

  // --- PHÂN KHU 4: KHOANG ĐIỀU TRỊ LÂN CẬN ---
  buildRoomNeighbor() {
    this.drawCozyRoomShell('tile_clinic', 0xedeaf6, 0x6d597a, 'KHOANG ĐIỀU TRỊ LÂN CẬN');

    const xray = this.add.image(725, 84, 'xray_lightbox').setDepth(5);
    const cart1 = this.add.image(160, 232, 'rolling_cart').setDepth(10);
    const trash = this.add.image(555, 232, 'trash_bin').setDepth(10);
    this.addStaticBlock(160, 232, 56, 44);
    this.addStaticBlock(555, 232, 30, 36);

    const c1 = this.add.image(370, 390, 'dental_unit_base').setDepth(10);
    const t1 = this.add.image(258, 372, 'tray_attached_full').setDepth(13);
    const l1 = this.add.image(370, 286, 'lamp_on').setDepth(15);
    this.addStaticBlock(374, 390, 122, 148);
    this.addStaticBlock(258, 372, 76, 58);

    const c2 = this.add.image(760, 390, 'dental_unit_base').setDepth(10);
    const t2 = this.add.image(648, 372, 'tray_attached_full').setDepth(13);
    const l2 = this.add.image(760, 286, 'lamp_on').setDepth(15);
    this.addStaticBlock(764, 390, 122, 148);
    this.addStaticBlock(648, 372, 76, 58);

    this.peer1Sprite = this.add.image(275, 298, 'peer_student').setDepth(14);
    this.peer2Sprite = this.add.image(665, 298, 'peer_student').setDepth(14);
    const p1 = this.add.image(930, 210, 'plant_cozy').setDepth(10);
    this.addStaticBlock(930, 218, 36, 32);

    this.roomLayer.add([xray, cart1, trash, c1, t1, l1, c2, t2, l2, this.peer1Sprite, this.peer2Sprite, p1]);

    // Thẻ tên cho 2 bạn học đồng môn
    this.createNameTag(275, 252, GAME_CONFIG.characters.peer1, '#059669', '#ffffff', 25, true);
    this.createNameTag(665, 252, GAME_CONFIG.characters.peer2, '#059669', '#ffffff', 25, true);

    this.registerInteractable({
      id: 'peer_1',
      label: `🤝 Cứu ${GAME_CONFIG.characters.peer1} (Ống hút)`,
      radius: 105,
      getPos: () => this.peer1Sprite,
      onInteract: () => this.handleInteractPeer1()
    });

    this.registerInteractable({
      id: 'peer_2',
      label: `🩺 Cứu ${GAME_CONFIG.characters.peer2} (Lâm sàng)`,
      radius: 105,
      getPos: () => this.peer2Sprite,
      onInteract: () => this.handleInteractPeer2()
    });
  }

  registerInteractable(cfg) {
    this.interactables.push(cfg);
    return cfg;
  }

  /* ==========================================================================
   * 8. MŨI TÊN CHUYỂN CẢNH, CHỌN THIẾT BỊ & JOYSTICK
   * ========================================================================== */
  updateArrowButtons() {
    const meta = ROOM_META[this.state.currentRoom];
    const map = [
      ['up', UI.arrowUp, '⬆️'],
      ['down', UI.arrowDown, '⬇️'],
      ['left', UI.arrowLeft, '⬅️'],
      ['right', UI.arrowRight, '➡️']
    ];
    const targetRoom = this.getPriorityTargetRoom();

    map.forEach(([dir, el, icon]) => {
      const link = meta.arrows[dir];
      if (!link) {
        el.classList.remove('visible', 'pulse-target');
        el.onclick = null;
        return;
      }

      const isResidentHere = this.state.phase === 'PHASE_3_RESIDENT_SIGN' && this.residentInfo.room === link.to;
      const isPriority = targetRoom === link.to || isResidentHere;

      el.querySelector('.arrow-icon').textContent = icon;
      el.querySelector('.arrow-label').textContent = isResidentHere
        ? `${link.label} (🔴 BS Mũ Đỏ!)`
        : link.label;

      el.classList.add('visible');
      el.classList.toggle('pulse-target', isPriority);
      el.onclick = () => {
        if (!this.state.started || this.state.isDialogOpen || this.state.isAnimatingAction || this.state.isGameOver) return;
        audio.sfxDoor();
        this.enterRoom(link.to, link.spawn, true);
      };
    });
  }

  getPriorityTargetRoom() {
    const s = this.state;
    if (s.phase === 'PHASE_1_RECEPTION') return 'ROOM_RECEPTION';
    if (s.phase === 'PHASE_2_TREATMENT') {
      if (s.subState === 'NEED_REGLOVE' || s.subState === 'EVENT_2_2_QUIZ') return 'ROOM_SUPPLY';
      if (s.subState === 'EVENT_2_3_HELP_PEER') return 'ROOM_NEIGHBOR';
      return 'ROOM_TREATMENT';
    }
    if (s.phase === 'PHASE_3_RESIDENT_SIGN') return this.residentInfo.room;
    if (s.phase === 'PHASE_4_ENDING') return 'ROOM_RECEPTION';
    return null;
  }

  setControlMode(mode) {
    window.__selectedControlMode = mode;
    this.state.controlMode = mode;
    this.state.started = true;
    UI.deviceOverlay.classList.add('hidden');
    UI.patientWaitBar.classList.add('show');

    if (mode === 'ipad') {
      UI.touchControls.classList.add('active');
      UI.laptopHints.classList.remove('active');
      UI.btnMode.textContent = '📱';
      showToast('Chế độ Cảm ứng: Dùng núm xoay trái để đi & nút bên phải để tương tác!', 3200);
    } else {
      UI.touchControls.classList.remove('active');
      UI.laptopHints.classList.add('active');
      UI.btnMode.textContent = '💻';
      showToast('Chế độ Laptop: Dùng W A S D để đi & Space / E để tương tác!', 3200);
    }
  }

  bindUIEvents() {
    UI.chooseLaptop.onclick = () => {
      audio.unlock();
      audio.sfxTap();
      this.setControlMode('laptop');
    };

    UI.chooseIpad.onclick = () => {
      audio.unlock();
      audio.sfxTap();
      this.setControlMode('ipad');
    };

    UI.btnMode.onclick = () => {
      const next = this.state.controlMode === 'ipad' ? 'laptop' : 'ipad';
      this.setControlMode(next);
    };

    UI.btnSound.onclick = () => {
      const muted = audio.toggleMute();
      UI.btnSound.textContent = muted ? '🔇' : '🔊';
    };

    UI.btnInteractTouch.onclick = () => {
      audio.unlock();
      if (!this.state.started || this.state.isDialogOpen || this.state.isAnimatingAction) return;
      this.triggerNearestInteraction();
    };

    this.input.on('pointerdown', (pointer) => {
      audio.unlock();
      if (!this.state.started || this.state.isDialogOpen || this.state.isAnimatingAction) return;
      if (this.state.assistBarActive) return;
      if (this.nearestInteractable) {
        const pos = this.nearestInteractable.getPos();
        if (pos && Phaser.Math.Distance.Between(pointer.worldX, pointer.worldY, pos.x, pos.y) <= 90) {
          this.nearestInteractable.onInteract();
        }
      }
    });

    this.setupVirtualJoystick();

    UI.assistTapBtn.onclick = () => this.triggerAssistTap();

    UI.btnOpenCard.onclick = () => {
      audio.sfxHeart();
      UI.bdayLetter.classList.add('open');
      UI.btnOpenCard.style.display = 'none';
    };

    UI.btnReplay.onclick = () => {
      this.restartFullGame();
    };

    UI.btnGameoverRetry.onclick = () => {
      this.restartFullGame();
    };
  }

  restartFullGame() {
    audio.stopBirthdaySong();
    UI.birthdayOverlay.classList.remove('open');
    UI.giftClaimOverlay.classList.remove('open');
    UI.gameoverOverlay.classList.remove('open');
    UI.assistOverlay.classList.remove('open');
    UI.dialogOverlay.classList.remove('open');
    UI.globalFatigueBar.classList.remove('show');
    UI.bdayLetter.classList.remove('open');
    UI.btnOpenCard.style.display = 'inline-block';
    UI.btnGoGift.classList.remove('show');
    this.scene.restart();
  }

  setupVirtualJoystick() {
    const zone = UI.joystickZone;
    const knob = UI.joystickKnob;
    let activeTouchId = null;

    const updateStick = (clientX, clientY) => {
      const rect = zone.getBoundingClientRect();
      const maxRadius = Math.max(24, (rect.width - (knob.offsetWidth || 48)) / 2);
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joyVec.x = dx / maxRadius;
      this.joyVec.y = dy / maxRadius;
    };

    const resetStick = () => {
      activeTouchId = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.joyVec.x = 0;
      this.joyVec.y = 0;
    };

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.unlock();
      activeTouchId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeTouchId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointerup', (e) => {
      if (e.pointerId !== activeTouchId) return;
      resetStick();
    });
    zone.addEventListener('pointercancel', resetStick);
  }

  /* ==========================================================================
   * 9. HOẠT CẢNH XỬ LÝ CA BỆNH & HỖ TRỢ BẠN BÈ (THANH TỤT LIÊN TỤC)
   * ========================================================================== */
  playTreatmentAnimation(labelText, onComplete) {
    this.state.isAnimatingAction = true;
    this.player.setVelocity(0, 0);

    const statusBadge = this.add
      .text(520, 304, labelText, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#0f172a',
        backgroundColor: '#fef08a',
        padding: { x: 10, y: 4 }
      })
      .setOrigin(0.5)
      .setDepth(42);

    // Nhịp thao tác nghiêng người khám của SV RHM
    this.tweens.add({
      targets: this.player,
      y: this.player.y - 8,
      duration: 240,
      yoyo: true,
      repeat: 4
    });

    // Bắn các hạt lấp lánh quanh ghế nha khoa
    for (let i = 0; i < 8; i++) {
      this.time.delayedCall(i * 170, () => {
        audio.sfxTap();
        const sx = 520 + Phaser.Math.Between(-45, 45);
        const sy = 365 + Phaser.Math.Between(-25, 25);
        const star = this.add.image(sx, sy, 'sparkle_star').setDepth(41).setScale(0.6);
        this.tweens.add({
          targets: star,
          y: sy - 26,
          scale: 1.35,
          alpha: 0,
          duration: 500,
          onComplete: () => star.destroy()
        });
      });
    }

    this.time.delayedCall(1450, () => {
      statusBadge.destroy();
      this.state.isAnimatingAction = false;
      onComplete();
    });
  }

  playPeerAssistSuccessAnimation(onComplete, cx = 330, cy = 355, msgText = '✨ Hút sạch & hỗ trợ chuẩn!') {
    this.state.isAnimatingAction = true;
    const badge = this.add
      .text(cx, cy - 95, msgText, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#065f46',
        backgroundColor: '#dcfce7',
        padding: { x: 10, y: 4 }
      })
      .setOrigin(0.5)
      .setDepth(42);

    for (let i = 0; i < 6; i++) {
      this.time.delayedCall(i * 140, () => {
        const dx = cx + Phaser.Math.Between(-35, 35);
        const dy = cy + Phaser.Math.Between(-20, 20);
        const drop = this.add.image(dx, dy, i % 2 === 0 ? 'suction_drop' : 'sparkle_star').setDepth(41);
        this.tweens.add({
          targets: drop,
          y: dy - 32,
          alpha: 0,
          duration: 480,
          onComplete: () => drop.destroy()
        });
      });
    }

    this.time.delayedCall(1050, () => {
      badge.destroy();
      this.state.isAnimatingAction = false;
      onComplete();
    });
  }

  triggerAssistTap() {
    if (!this.state.assistBarActive || this.state.isGameOver) return;
    this.state.assistValue = Math.min(100, this.state.assistValue + 17);
    const pct = Math.round(this.state.assistValue);
    audio.sfxSuctionPump(pct);

    // Kích hoạt hoạt cảnh nhịp bơm hút trên popup
    UI.assistAnimStage.classList.remove('pulse');
    void UI.assistAnimStage.offsetWidth;
    UI.assistAnimStage.classList.add('pulse');
    UI.assistIconMid.textContent = pct > 65 ? '✨💨✨' : '💨💧';

    UI.assistProgress.style.width = `${pct}%`;
    UI.assistPctLabel.textContent = `Độ ổn định ống hút: ${pct}%`;

    if (this.state.assistValue >= 100) {
      this.state.assistBarActive = false;
      UI.assistOverlay.classList.remove('open');
      audio.sfxSuccess();

      this.playPeerAssistSuccessAnimation(() => {
        // Sau khi giữ ống hút xong, Bạn học 1 hỏi thêm câu hỏi lâm sàng!
        this.openPeerClinicalQuiz(0, GAME_CONFIG.characters.peer1, () => {
          this.state.peer1Helped = true;
          this.checkBothPeersHelped();
        });
      }, 330, 355, '✨ Hút sạch & hỗ trợ chuẩn!');
    }
  }

  openPeerClinicalQuiz(quizIdx, speakerName, onSuccess) {
    const q = GAME_CONFIG.peerQuizzes[quizIdx];
    this.openDialog({
      speaker: speakerName,
      tag: `Câu hỏi lâm sàng #${quizIdx + 1}`,
      text: q.question,
      buttons: q.options.map((opt, idx) => ({
        label: `${String.fromCharCode(65 + idx)}. ${opt}`,
        keepOpen: idx !== q.correctIndex,
        onClick: () => {
          if (idx === q.correctIndex) {
            audio.sfxSuccess();
            this.openDialog({
              speaker: speakerName,
              tag: 'Trả lời chính xác! ✅',
              text: q.rightReply,
              buttons: [{ label: 'Tiếp tục 👍', style: 'primary', onClick: onSuccess }]
            });
          } else {
            audio.sfxError();
            if (this.state.jawFatigueActive) {
              this.state.jawFatigueValue = Math.min(99, this.state.jawFatigueValue + 8);
            }
            UI.dialogFeedback.textContent = q.wrongReply;
            UI.dialogFeedback.classList.add('show');
          }
        }
      }))
    });
  }

  checkBothPeersHelped() {
    if (this.state.peer1Helped && this.state.peer2Helped) {
      this.state.subState = 'EVENT_2_3_RETURN_PATIENT';
      this.updateArrowButtons();
      this.refreshHUD();
      showToast('Đã hỗ trợ xong cả 2 bạn! Bấm mũi tên ⬅️ chạy về với bệnh nhân ngay!', 3400);
    } else {
      this.refreshHUD();
      const missing = !this.state.peer1Helped ? GAME_CONFIG.characters.peer1 : GAME_CONFIG.characters.peer2;
      showToast(`Còn ${missing} đang cần giúp nữa, chạy sang ngay kẻo bệnh nhân mỏi mồm!`, 3200);
    }
  }

  triggerNearestInteraction() {
    if (!this.nearestInteractable) {
      showToast('Hãy bước lại gần nhân vật hoặc thiết bị để tương tác nhé!', 1800);
      return;
    }
    this.nearestInteractable.onInteract();
  }

  /* ==========================================================================
   * 10. HỘP THOẠI & MÁY TRẠNG THÁI 4 GIAI ĐOẠN
   * ========================================================================== */
  openDialog({ speaker, tag = 'Phòng khám RHM', text, buttons = [] }) {
    this.state.isDialogOpen = true;
    this.player.setVelocity(0, 0);
    audio.sfxDialog();

    UI.dialogSpeaker.textContent = speaker;
    UI.dialogTag.textContent = tag;
    UI.dialogText.textContent = text;
    UI.dialogFeedback.textContent = '';
    UI.dialogFeedback.classList.remove('show');
    UI.dialogActions.innerHTML = '';

    buttons.forEach((btnCfg) => {
      const btn = document.createElement('button');
      btn.className = `choice-btn ${btnCfg.style || ''}`;
      btn.innerHTML = `<span>${btnCfg.label}</span>`;
      btn.onclick = () => {
        if (btnCfg.keepOpen) {
          btnCfg.onClick();
          return;
        }
        this.closeDialog();
        if (btnCfg.onClick) btnCfg.onClick();
      };
      UI.dialogActions.appendChild(btn);
    });

    UI.dialogOverlay.classList.add('open');
  }

  closeDialog() {
    this.state.isDialogOpen = false;
    UI.dialogOverlay.classList.remove('open');
  }

  reducePatientWaitStress(amount = 28) {
    this.state.patientWaitValue = Math.max(0, this.state.patientWaitValue - amount);
    if (this.state.patientWaitValue < GAME_CONFIG.patientWaitWarnThreshold) {
      this.state.waitWarned = false;
    }
  }

  loseHeart(reasonText, sourceType) {
    if (this.state.isGameOver) return;
    this.state.hearts = Math.max(0, this.state.hearts - 1);
    audio.sfxError();
    this.cameras.main.shake(260, 0.01);
    this.refreshHUD();

    this.state.assistBarActive = false;
    UI.assistOverlay.classList.remove('open');

    if (this.state.hearts <= 0) {
      this.state.isGameOver = true;
      this.player.setVelocity(0, 0);
      this.closeDialog();
      UI.patientWaitBar.classList.remove('show');
      UI.globalFatigueBar.classList.remove('show');
      UI.gameoverReason.textContent = reasonText;
      UI.gameoverOverlay.classList.add('open');
      return;
    }

    if (sourceType === 'wait') {
      this.state.patientWaitValue = 45;
      this.state.waitWarned = false;
    } else if (sourceType === 'fatigue') {
      this.state.jawFatigueValue = 0;
    }

    this.openDialog({
      speaker: GAME_CONFIG.characters.resident,
      tag: `💔 Mất 1 tim! (Còn ${this.state.hearts}/${this.state.maxHearts} ❤️)`,
      text: `${reasonText}\n"Đây là lần cảnh cáo cuối cùng! Còn ${this.state.hearts} tim thôi, tập trung hoàn thành ca bệnh ngay!"`,
      buttons: [{ label: 'Dạ em sẽ tập trung ngay! 😰', style: 'warm', onClick: () => {} }]
    });
  }

  handleInteractPatient() {
    const { phase, subState } = this.state;

    if (phase === 'PHASE_1_RECEPTION') {
      if (subState === 'GREET_PATIENT') {
        this.openDialog({
          speaker: GAME_CONFIG.characters.patient,
          tag: 'Cửa phòng khám',
          text: '"Chào bác sĩ tương lai, hôm nay mình có lịch hẹn khám răng!"',
          buttons: [
            {
              label: 'Hi! Lại làm thủ tục, đóng tiền này nọ này kia đuy bà ơi 📋',
              style: 'primary',
              onClick: () => {
                audio.sfxSuccess();
                this.reducePatientWaitStress(30);
                this.state.subState = 'LEAD_TO_RECEPTION';
                this.state.patientFollowing = true;
                this.refreshHUD();
                showToast('Hãy đi lên Quầy Lễ tân bên trái để nhận Bệnh án!');
              }
            }
          ]
        });
      } else {
        showToast('Bệnh nhân đang đi theo bạn, hãy tiến lại Quầy Lễ tân nhé!');
      }
      return;
    }

    if (phase === 'PHASE_3_RESIDENT_SIGN') {
      showToast('Hãy tìm Bác sĩ Nội trú (Mũ scrub đỏ) để xin chữ ký xác nhận trước nhé!');
      return;
    }

    if (phase === 'PHASE_4_ENDING') {
      this.triggerBirthdayEnding();
    }
  }

  handleInteractReception() {
    const { phase, subState } = this.state;
    if (phase === 'PHASE_1_RECEPTION') {
      if (subState === 'GREET_PATIENT') {
        showToast('Hãy xuống cửa đón Bệnh nhân đang chờ trước đã nhé!');
        return;
      }
      this.openDialog({
        speaker: GAME_CONFIG.characters.receptionist,
        tag: 'Quầy Lễ tân',
        text: 'Chị đã lập xong Bệnh án rồi nè. Em bấm mũi tên ⬆️ phía trên để vào khu điều trị nhé!',
        buttons: [
          {
            label: 'Nhận Bệnh án & Vào Khoang Điều trị Chính 🦷',
            style: 'primary',
            onClick: () => {
              audio.sfxSuccess();
              this.reducePatientWaitStress(35);
              this.state.hasChart = true;
              this.state.patientFollowing = false;
              this.state.phase = 'PHASE_2_TREATMENT';
              this.state.subState = 'EVENT_2_1_LAMP';
              if (this.patientSprite) {
                this.playPatientWalkTween(this.patientSprite, 512, 165, 700);
              }
              if (this.patientTag) this.patientTag.setVisible(false);
              this.updateArrowButtons();
              this.refreshHUD();
              showToast('Đã nhận Bệnh án! Bấm mũi tên ⬆️ để sang Khoang Điều trị Chính.');
            }
          }
        ]
      });
      return;
    }
    showToast('Hồ sơ bệnh án đã được tiếp nhận tại quầy!');
  }

  handleInteractMainChair() {
    const { phase, subState, isGloved, lampOn } = this.state;
    if (phase !== 'PHASE_2_TREATMENT') {
      showToast(phase === 'PHASE_1_RECEPTION' ? 'Hoàn tất thủ tục ở Khu Lễ tân trước nhé!' : 'Ca điều trị đã hoàn tất!');
      return;
    }

    if (subState === 'EVENT_2_1_LAMP') {
      this.equipGloves(true);
      audio.sfxAlert();
      this.openDialog({
        speaker: GAME_CONFIG.characters.player,
        tag: 'Sự cố 2.1 — Quy tắc vô khuẩn',
        text: 'Bạn vừa đeo găng tay xanh vô khuẩn để chuẩn bị khám...\n"Trời tối quá, bạn quên bật đèn khám rồi! Nhưng tay bạn đang đeo găng vô khuẩn..."',
        buttons: [
          {
            label: 'A. Cởi găng tay để tự bật công tắc (Đúng vô khuẩn, phải sang Khu Vật tư lấy găng mới)',
            style: 'warm',
            onClick: () => {
              this.turnLampOn();
              this.equipGloves(false);
              this.reducePatientWaitStress(25);
              this.state.subState = 'NEED_REGLOVE';
              this.updateArrowButtons();
              this.refreshHUD();
              showToast('Đèn đã sáng! Bấm mũi tên ⬆️ sang Khu Vật tư đeo găng tay mới nhé.', 3400);
            }
          },
          {
            label: 'B. Nhờ bệnh nhân giơ tay bật dùm (Giữ nguyên găng vô khuẩn +1 💖)',
            style: 'green',
            onClick: () => {
              this.turnLampOn();
              this.addAffection(1);
              this.reducePatientWaitStress(30);
              this.state.subState = 'EVENT_2_2_CHECK_TRAY';
              this.updateArrowButtons();
              this.refreshHUD();
              this.openDialog({
                speaker: GAME_CONFIG.characters.patient,
                tag: 'Điểm thiện cảm +1 💖',
                text: '"Để mình bật giúp bác sĩ nhé! Nhớ giữ tay sạch nè 😊"\nĐèn đã sáng! Bây giờ hãy kiểm tra Khay dụng cụ ngay bên cạnh ghế.',
                buttons: [{ label: 'Kiểm tra Khay dụng cụ bên cạnh 🔍', style: 'primary', onClick: () => {} }]
              });
            }
          }
        ]
      });
      return;
    }

    if (subState === 'NEED_REGLOVE' || !isGloved) {
      audio.sfxError();
      showToast('Tay bạn đang trần! Hãy bấm mũi tên ⬆️ sang Khu Vật tư đeo găng mới trước.');
      return;
    }

    if (!lampOn) return;

    if (subState === 'EVENT_2_2_CHECK_TRAY') {
      this.handleInteractTray();
      return;
    }

    if (subState === 'EVENT_2_2_QUIZ') {
      showToast('Chưa có Bộ gương – thám trâm – gắp! Hãy sang Khu Vật tư (mũi tên ⬆️).');
      return;
    }

    if (subState === 'EVENT_2_3_START_EXAM') {
      this.playTreatmentAnimation('🦷 Đang soi gương & khám răng...', () => {
        this.triggerPeerHelpCall();
      });
      return;
    }

    if (subState === 'EVENT_2_3_HELP_PEER') {
      showToast('Bạn học ở Khoang Lân cận (mũi tên ➡️) đang gọi nhờ giúp đỡ kìa!');
      return;
    }

    if (subState === 'EVENT_2_3_RETURN_PATIENT') {
      this.playTreatmentAnimation('✨ Đang xử lý nhẹ nhàng & hoàn tất ca...', () => {
        this.finishEvent23AtChair();
      });
    }
  }

  handleInteractTray() {
    const { phase, subState, isGloved } = this.state;
    if (phase !== 'PHASE_2_TREATMENT') return;

    if (subState === 'EVENT_2_1_LAMP') {
      this.handleInteractMainChair();
      return;
    }

    if (subState === 'NEED_REGLOVE' || !isGloved) {
      audio.sfxError();
      showToast('Tay đang trần! Hãy bấm mũi tên ⬆️ sang Khu Vật tư đeo găng tay mới trước.');
      return;
    }

    if (subState === 'EVENT_2_2_CHECK_TRAY') {
      audio.sfxAlert();
      this.openDialog({
        speaker: GAME_CONFIG.characters.player,
        tag: 'Sự cố 2.2 — Thiếu dụng cụ',
        text: 'Ôi, khay dụng cụ cạnh ghế đang trống trơn! Mình thiếu mất Bộ gương – thám trâm – gắp rồi.\nHãy bấm mũi tên ⬆️ để sang Khu Cấp phát Vật tư xin bộ đồ khám nhé!',
        buttons: [
          {
            label: 'Đã hiểu! Sang Khu Vật tư ngay',
            style: 'primary',
            onClick: () => {
              this.state.subState = 'EVENT_2_2_QUIZ';
              this.updateArrowButtons();
              this.refreshHUD();
            }
          }
        ]
      });
      return;
    }

    this.handleInteractMainChair();
  }

  handleInteractGloveBox() {
    if (this.state.phase !== 'PHASE_2_TREATMENT') {
      showToast('Hộp găng tay y tế vô khuẩn.');
      return;
    }
    if (this.state.isGloved) {
      showToast('Bạn đang đeo găng tay vô khuẩn rồi!');
      return;
    }

    this.equipGloves(true);
    audio.sfxSuccess();
    this.reducePatientWaitStress(20);
    if (this.state.subState === 'NEED_REGLOVE') {
      this.state.subState = 'EVENT_2_2_CHECK_TRAY';
      this.updateArrowButtons();
      this.refreshHUD();
      showToast('Đã đeo găng mới! Hãy bấm mũi tên ⬇️ quay về Khoang Điều trị Chính.');
    } else {
      showToast('Đã đeo găng tay vô khuẩn!');
    }
  }

  handleInteractSupplyStaff() {
    const { phase, subState, isGloved } = this.state;
    if (phase !== 'PHASE_2_TREATMENT') {
      showToast('Anh trực vật tư: "Cần dụng cụ vô khuẩn cứ ghé quầy anh nhé!"');
      return;
    }

    if (subState === 'NEED_REGLOVE' || !isGloved) {
      audio.sfxAlert();
      showToast('Anh trực: "Đeo găng tay mới ở hộp xanh bên trái trước rồi anh phát đồ khám cho!"');
      return;
    }

    if (subState !== 'EVENT_2_2_QUIZ') {
      showToast(this.state.hasTools ? 'Đã nhận bộ dụng cụ rồi, bấm ⬇️ về Khoang Chính thôi!' : 'Kiểm tra khay dụng cụ ở Khoang Chính trước nhé!');
      return;
    }

    const q = GAME_CONFIG.quiz;
    this.openDialog({
      speaker: GAME_CONFIG.characters.supplyStaff,
      tag: 'Mini-game Kiến thức RHM',
      text: q.question,
      buttons: q.options.map((opt, idx) => ({
        label: `${String.fromCharCode(65 + idx)}. ${opt}`,
        keepOpen: idx !== q.correctIndex,
        onClick: () => {
          if (idx === q.correctIndex) {
            audio.sfxSuccess();
            this.reducePatientWaitStress(30);
            this.state.hasTools = true;
            this.state.subState = 'EVENT_2_3_START_EXAM';
            this.updateArrowButtons();
            this.refreshHUD();
            this.openDialog({
              speaker: GAME_CONFIG.characters.supplyStaff,
              tag: 'Nhận dụng cụ thành công',
              text: q.rightReply,
              buttons: [{ label: 'Cảm ơn anh! Quay về Khoang Điều trị Chính 🦷', style: 'primary', onClick: () => {} }]
            });
          } else {
            audio.sfxError();
            UI.dialogFeedback.textContent = q.wrongReply;
            UI.dialogFeedback.classList.add('show');
          }
        }
      }))
    });
  }

  triggerPeerHelpCall() {
    audio.sfxAlert();
    this.openDialog({
      speaker: `${GAME_CONFIG.characters.peer1} & ${GAME_CONFIG.characters.peer2}`,
      tag: 'Sự cố 2.3 — Cả 2 đồng môn nhờ hỗ trợ!',
      text: `Đang khám thì cả 2 bạn học ở Khoang Điều trị Lân cận (mũi tên ➡️) đều gọi với sang:\n• ${GAME_CONFIG.characters.peer1}: "Qua giữ hộ mình cái ống hút & xem giúp ca này!"\n• ${GAME_CONFIG.characters.peer2}: "Hỗ trợ trả lời câu hỏi lâm sàng giúp mình nữa nhé!"`,
      buttons: [
        {
          label: 'Chạy sang Khoang Lân cận giúp cả 2 bạn (Cẩn thận tim ❤️!) ⏱️',
          style: 'warm',
          onClick: () => {
            this.state.subState = 'EVENT_2_3_HELP_PEER';
            this.state.peer1Helped = false;
            this.state.peer2Helped = false;
            this.state.jawFatigueActive = true;
            this.state.jawFatigueValue = 0;
            UI.globalFatigueBar.classList.add('show');
            this.updateArrowButtons();
            this.refreshHUD();
          }
        }
      ]
    });
  }

  handleInteractPeer1() {
    if (this.state.phase === 'PHASE_2_TREATMENT' && this.state.subState === 'EVENT_2_3_HELP_PEER') {
      if (this.state.peer1Helped) {
        showToast(`Đã giúp ${GAME_CONFIG.characters.peer1} xong! Sang giúp ${GAME_CONFIG.characters.peer2} hoặc quay về Khoang Chính nhé.`);
        return;
      }
      this.state.assistValue = 25;
      this.state.assistBarActive = true;
      UI.assistProgress.style.width = '25%';
      UI.assistPctLabel.textContent = 'Độ ổn định ống hút: 25%';
      UI.assistOverlay.classList.add('open');
      return;
    }
    showToast(`${GAME_CONFIG.characters.peer1}: "Chúc cậu trực lâm sàng thật suôn sẻ nha!"`);
  }

  handleInteractPeer2() {
    if (this.state.phase === 'PHASE_2_TREATMENT' && this.state.subState === 'EVENT_2_3_HELP_PEER') {
      if (this.state.peer2Helped) {
        showToast(`Đã giúp ${GAME_CONFIG.characters.peer2} xong! Kiểm tra ${GAME_CONFIG.characters.peer1} hoặc quay về Khoang Chính.`);
        return;
      }
      this.openPeerClinicalQuiz(1, GAME_CONFIG.characters.peer2, () => {
        this.playPeerAssistSuccessAnimation(() => {
          this.state.peer2Helped = true;
          this.checkBothPeersHelped();
        }, 720, 355, '✨ Tư vấn chuẩn lâm sàng!');
      });
      return;
    }
    showToast(`${GAME_CONFIG.characters.peer2}: "Hôm nay ca lâm sàng bận rộn quá cậu nhỉ!"`);
  }

  finishEvent23AtChair() {
    this.state.jawFatigueActive = false;
    this.fatigueContainer.setVisible(false);
    UI.globalFatigueBar.classList.remove('show');

    audio.sfxSuccess();
    this.addAffection(1);
    this.openDialog({
      speaker: GAME_CONFIG.characters.patient,
      tag: 'Kịp giờ! (+1 💖)',
      text: '"May quá, suýt thì trẹo quai hàm! Cảm ơn bác sĩ quay lại kịp lúc nha 😊"',
      buttons: [{ label: 'Hoàn tất thủ thuật chữa răng ✨', style: 'primary', onClick: () => this.completeTreatmentPhase() }]
    });
  }

  completeTreatmentPhase() {
    audio.sfxSuccess();
    this.state.phase = 'PHASE_3_RESIDENT_SIGN';
    this.state.subState = 'FIND_RESIDENT';
    this.residentInfo.roomSwitchTimer = 8;
    UI.patientWaitBar.classList.remove('show');

    if (this.patientSprite) {
      this.playPatientWalkTween(this.patientSprite, 512, 660, 850);
    }
    if (this.patientTag) this.patientTag.setVisible(false);

    this.updateArrowButtons();
    this.refreshHUD();
    showToast('Chữa răng xong! Hãy theo dõi mũi tên 🔴 để bắt kịp cha Hòa xin chữ ký!', 3800);
  }

  handleInteractResident() {
    if (this.state.phase !== 'PHASE_3_RESIDENT_SIGN') {
      showToast('Bác sĩ nội trú đang đi kiểm tra các khoang điều trị.');
      return;
    }

    audio.sfxSuccess();
    this.openDialog({
      speaker: GAME_CONFIG.characters.resident,
      tag: 'Xác nhận chỉ tiêu lâm sàng',
      text: '"Ca này xử lý tốt lắm, vô khuẩn chuẩn và rất tận tâm, đủ tiêu chuẩn rồi.\nChúc mừng sinh nhật tuổi 23 nhé!"',
      buttons: [
        {
          label: 'Nhận Bệnh án đã ký xác nhận ✅',
          style: 'green',
          onClick: () => {
            this.state.chartSigned = true;
            this.state.phase = 'PHASE_4_ENDING';
            this.state.subState = 'RETURN_TO_PATIENT';
            this.updateArrowButtons();
            this.refreshHUD();
            showToast('Đã có chữ ký! Hãy bấm mũi tên về Khu Lễ tân gặp bệnh nhần đang chờ.');
          }
        }
      ]
    });
  }

  triggerResidentWaitReminder() {
    audio.sfxAlert();
    this.state.waitWarned = true;

    const gx = this.player.x > 840 ? this.player.x - 76 : this.player.x + 76;
    const gy = Phaser.Math.Clamp(this.player.y - 10, 180, 680);
    const ghostRes = this.add.image(gx, gy, 'resident_0').setDepth(38);
    const ghostTag = this.createNameTag(gx, gy - 44, GAME_CONFIG.characters.resident, '#be123c', '#ffffff', 39, false);

    this.openDialog({
      speaker: GAME_CONFIG.characters.resident,
      tag: '⚠️ Cảnh báo Thời gian chờ (85%)',
      text: '"Này sinh viên! Bệnh nhân chờ lâu lắm rồi đấy!\nNếu thanh thời gian chờ chạm 100% là em bị mất 1 tim ngay đấy nhé, khẩn trương lên!"',
      buttons: [
        {
          label: 'Dạ em rõ rồi ạ! Em sẽ làm ngay! 🙇‍♀️',
          style: 'warm',
          onClick: () => {
            ghostRes.destroy();
            ghostTag.destroy();
          }
        }
      ]
    });
  }

  triggerBirthdayEnding() {
    audio.sfxHeart();
    if (this.giftSprite) {
      this.giftSprite.setVisible(true);
      this.tweens.add({ targets: this.giftSprite, y: this.giftSprite.y - 10, duration: 450, yoyo: true, repeat: -1 });
    }

    this.openDialog({
      speaker: GAME_CONFIG.characters.patient,
      tag: 'Khoảnh khắc đặc biệt 🎁',
      text: '"Cảm ơn bác sĩ đã chữa răng rất tận tâm. Nhờ buổi khám ngày hôm đó mà tụi mình mới quen nhau.\nHôm nay là sinh nhật 23 tuổi của bạn, mình có món quà nhỏ này..."',
      buttons: [{ label: 'Nhận Hộp Quà Sinh Nhật 🎂🎁', style: 'warm', onClick: () => this.launchBirthdayClimax() }]
    });
  }

  launchBirthdayClimax() {
    audio.playHappyBirthday();
    this.spawnConfettiBurst();

    this.time.delayedCall(650, () => {
      this.cameras.main.fadeOut(350, 43, 33, 26);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('EndingScene');
      });
    });
  }

  spawnConfettiBurst() {
    const keys = ['confetti_0', 'confetti_1', 'confetti_2', 'confetti_3', 'confetti_4', 'confetti_5'];
    for (let i = 0; i < 110; i++) {
      const key = keys[i % keys.length];
      const startX = Phaser.Math.Between(60, 964);
      const startY = Phaser.Math.Between(-90, -10);
      const piece = this.add.image(startX, startY, key).setDepth(50);
      piece.setScale(Phaser.Math.FloatBetween(0.9, 1.7));
      this.tweens.add({
        targets: piece,
        y: 820,
        x: startX + Phaser.Math.Between(-120, 120),
        angle: Phaser.Math.Between(180, 720),
        duration: Phaser.Math.Between(2400, 4800),
        delay: Phaser.Math.Between(0, 1600),
        repeat: -1
      });
    }
  }

  /* ==========================================================================
   * 11. CẬP NHẬT TRẠNG THÁI, HUD & VÒNG LẶP
   * ========================================================================== */
  equipGloves(on) {
    this.state.isGloved = on;
    const prefix = on ? 'player_gloved_' : 'player_normal_';
    this.player.setTexture(`${prefix}${this.walkFrame}`);
    this.refreshHUD();
  }

  turnLampOn() {
    this.state.lampOn = true;
    if (this.lampSprite) this.lampSprite.setTexture('lamp_on');
    if (this.lampGlow) this.lampGlow.setFillStyle(0xfef08a, 0.28);
  }

  addAffection(pts) {
    this.state.affection += pts;
    audio.sfxHeart();
    const heart = this.add
      .text(this.player.x, this.player.y - 46, `+${pts} 💖`, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '19px',
        fontStyle: 'bold',
        color: '#d94862'
      })
      .setOrigin(0.5)
      .setDepth(40);
    this.tweens.add({ targets: heart, y: heart.y - 36, alpha: 0, duration: 1100, onComplete: () => heart.destroy() });
    this.refreshHUD();
  }

  refreshHUD() {
    const s = this.state;
    const phaseMap = {
      PHASE_1_RECEPTION: 'Giai đoạn 1/4',
      PHASE_2_TREATMENT: 'Giai đoạn 2/4',
      PHASE_3_RESIDENT_SIGN: 'Giai đoạn 3/4',
      PHASE_4_ENDING: 'Giai đoạn 4/4'
    };
    UI.phaseBadge.textContent = phaseMap[s.phase];
    UI.roomBadge.textContent = ROOM_META[s.currentRoom].name;

    let mission = '';
    if (s.phase === 'PHASE_1_RECEPTION') {
      mission =
        s.subState === 'GREET_PATIENT'
          ? 'Bước tới đón Khách hàng đang chờ ở cửa'
          : 'Dẫn Khách hàng lại Quầy Lễ tân để nhận Bệnh án';
    } else if (s.phase === 'PHASE_2_TREATMENT') {
      if (s.subState === 'EVENT_2_1_LAMP') mission = 'Vào Khoang Chính (⬆️) & tương tác Ghế nha khoa';
      else if (s.subState === 'NEED_REGLOVE') mission = 'Sang Khu Vật tư (⬆️) đeo găng vô khuẩn mới';
      else if (s.subState === 'EVENT_2_2_CHECK_TRAY') mission = 'Kiểm tra Khay dụng cụ gắn sát bên Ghế nha khoa';
      else if (s.subState === 'EVENT_2_2_QUIZ') mission = 'Sang Khu Vật tư (⬆️) gặp Anh trực xin bộ dụng cụ';
      else if (s.subState === 'EVENT_2_3_START_EXAM') mission = 'Về Khoang Chính tương tác Ghế nha khoa để khám';
      else if (s.subState === 'EVENT_2_3_HELP_PEER') {
        const done = (s.peer1Helped ? 1 : 0) + (s.peer2Helped ? 1 : 0);
        mission = `Sang Khoang Lân cận (➡️) giúp cả 2 bạn học (${done}/2)`;
      }
      else if (s.subState === 'EVENT_2_3_RETURN_PATIENT') mission = 'Về Khoang Chính ngay trước khi mỏi mồm 100%!';
    } else if (s.phase === 'PHASE_3_RESIDENT_SIGN') {
      mission = `Đuổi theo BS Mũ Đỏ đang ở: ${ROOM_META[this.residentInfo.room].name}`;
    } else {
      mission = 'Về Khu Lễ tân gặp Khách hàng để kết thúc ca khám!';
    }
    UI.missionText.textContent = mission;

    UI.chipGloves.textContent = s.isGloved ? '🧤 Đã đeo găng' : '🖐️ Tay trần';
    UI.chipGloves.className = s.isGloved ? 'inv-chip gloved' : 'inv-chip bare';

    if (s.chartSigned) {
      UI.chipChart.textContent = '📋 Bệnh án (Đã ký)';
      UI.chipChart.className = 'inv-chip signed';
    } else if (s.hasChart) {
      UI.chipChart.textContent = '📋 Đã có bệnh án';
      UI.chipChart.className = 'inv-chip active';
    } else {
      UI.chipChart.textContent = '📋 Chưa có bệnh án';
      UI.chipChart.className = 'inv-chip';
    }

    UI.chipTools.textContent = s.hasTools ? '🦷 Có bộ dụng cụ' : '🦷 Chưa có dụng cụ';
    UI.chipTools.className = s.hasTools ? 'inv-chip active' : 'inv-chip';
    UI.chipHeart.textContent = `💖 ${s.affection}`;

    const fullHearts = '❤️'.repeat(s.hearts);
    const emptyHearts = '🤍'.repeat(Math.max(0, s.maxHearts - s.hearts));
    UI.chipHearts.textContent = `${fullHearts}${emptyHearts} ${s.hearts}/${s.maxHearts}`;
  }

  update(time, delta) {
    const dt = delta / 1000;
    if (!this.state.started || this.state.isGameOver) return;

    this.updatePlayerMovement(dt);
    this.playerNameTag.setPosition(this.player.x, this.player.y - 44);

    this.updatePatientFollow(dt);
    this.updateResidentPatrol(dt);
    this.updateNearestInteractable();
    this.updatePatientWaitTimer(dt);
    this.updateJawFatigue(dt);
    this.updateAssistDecay(dt);
    this.updateWorldMarker();
  }

  updatePlayerMovement(dt) {
    if (this.state.isDialogOpen || this.state.isAnimatingAction || this.state.assistBarActive) {
      this.player.setVelocity(0, 0);
      return;
    }

    let vx = 0;
    let vy = 0;
    if (this.keys.a.isDown || this.keys.left.isDown) vx -= 1;
    if (this.keys.d.isDown || this.keys.right.isDown) vx += 1;
    if (this.keys.w.isDown || this.keys.up.isDown) vy -= 1;
    if (this.keys.s.isDown || this.keys.down.isDown) vy += 1;

    if (Math.abs(this.joyVec.x) > 0.12 || Math.abs(this.joyVec.y) > 0.12) {
      vx = this.joyVec.x;
      vy = this.joyVec.y;
    }

    const mag = Math.hypot(vx, vy);
    const speed = 265;

    if (mag > 0.08) {
      const norm = mag > 1 ? 1 / mag : 1;
      this.player.setVelocity(vx * norm * speed, vy * norm * speed);

      this.walkAnimTimer += dt;
      if (this.walkAnimTimer >= 0.15) {
        this.walkAnimTimer = 0;
        this.walkFrame = 1 - this.walkFrame;
        const prefix = this.state.isGloved ? 'player_gloved_' : 'player_normal_';
        this.player.setTexture(`${prefix}${this.walkFrame}`);
      }
    } else {
      this.player.setVelocity(0, 0);
    }
  }

  playPatientWalkTween(sprite, targetX, targetY, duration) {
    let stepFrame = 0;
    const stepTimer = this.time.addEvent({
      delay: 150,
      loop: true,
      callback: () => {
        if (!sprite || !sprite.scene) return;
        stepFrame = 1 - stepFrame;
        sprite.setTexture(stepFrame === 0 ? 'patient_stand' : 'patient_walk_1');
      }
    });
    this.tweens.add({
      targets: sprite,
      x: targetX,
      y: targetY,
      alpha: 0,
      duration,
      onComplete: () => {
        stepTimer.remove(false);
      }
    });
  }

  updatePatientFollow(dt) {
    if (!this.state.patientFollowing || !this.patientSprite || this.state.currentRoom !== 'ROOM_RECEPTION') return;
    const dist = Phaser.Math.Distance.Between(this.patientSprite.x, this.patientSprite.y, this.player.x, this.player.y);
    if (dist > 64) {
      const ang = Phaser.Math.Angle.Between(this.patientSprite.x, this.patientSprite.y, this.player.x, this.player.y);
      this.patientSprite.x += Math.cos(ang) * 170 * dt;
      this.patientSprite.y += Math.sin(ang) * 170 * dt;
      if (this.patientTag) this.patientTag.setPosition(this.patientSprite.x, this.patientSprite.y - 44);

      this.patientAnimTimer += dt;
      if (this.patientAnimTimer >= 0.17) {
        this.patientAnimTimer = 0;
        this.patientWalkFrame = 1 - this.patientWalkFrame;
        this.patientSprite.setTexture(this.patientWalkFrame === 0 ? 'patient_stand' : 'patient_walk_1');
      }
    } else if (this.patientWalkFrame !== 0) {
      this.patientWalkFrame = 0;
      this.patientSprite.setTexture('patient_stand');
    }
  }

  updateResidentPatrol(dt) {
    if (this.state.isDialogOpen || this.state.isAnimatingAction) return;
    const ri = this.residentInfo;

    ri.roomSwitchTimer -= dt;
    if (ri.roomSwitchTimer <= 0) {
      ri.roomSwitchTimer = ri.room === this.state.currentRoom ? 14 : 6;
      const rooms = ['ROOM_TREATMENT', 'ROOM_SUPPLY', 'ROOM_NEIGHBOR', 'ROOM_RECEPTION'];
      const nextRoom = rooms[Phaser.Math.Between(0, rooms.length - 1)];
      if (nextRoom !== ri.room) {
        ri.room = nextRoom;
        ri.x = Phaser.Math.Between(220, 800);
        ri.y = Phaser.Math.Between(520, 645);
        ri.vx = 0;
        ri.vy = 0;
        if (this.state.currentRoom === ri.room || this.residentSprite) {
          this.enterRoom(this.state.currentRoom, null, false);
        } else {
          this.updateArrowButtons();
          if (this.state.phase === 'PHASE_3_RESIDENT_SIGN') this.refreshHUD();
        }
        return;
      }
    }

    const inSameRoom = ri.room === this.state.currentRoom;
    const distToPlayer = inSameRoom
      ? Phaser.Math.Distance.Between(this.player.x, this.player.y, ri.x, ri.y)
      : Infinity;

    if (ri.evadeFlipCooldown > 0) ri.evadeFlipCooldown -= dt;

    let desiredVx = 0;
    let desiredVy = 0;

    // HÀNH VI TRÁNH NÉ MƯỢT MÀ (dùng lực đẩy liên tục + quán tính vận tốc để không bị giật/rung)
    if (inSameRoom && distToPlayer < 255) {
      ri.pauseTimer = 0;
      const safeDist = Math.max(1, distToPlayer);
      const ax = (ri.x - this.player.x) / safeDist;
      const ay = (ri.y - this.player.y) / safeDist;

      // Lực tiếp tuyến nhẹ giúp bác sĩ lượn vòng tránh bị dồn thẳng vào tường
      const tx = -ay * ri.evadeSign;
      const ty = ax * ri.evadeSign;

      let steerX = ax + tx * 0.48;
      let steerY = ay + ty * 0.48;

      // Lực đẩy mềm từ 4 mép tường để bác sĩ lượn mượt mà dọc hành lang
      const margin = 125;
      if (ri.x < 72 + margin) steerX += ((72 + margin - ri.x) / margin) * 1.6;
      if (ri.x > 952 - margin) steerX -= ((ri.x - (952 - margin)) / margin) * 1.6;
      if (ri.y < 200 + margin) steerY += ((200 + margin - ri.y) / margin) * 1.6;
      if (ri.y > 680 - margin) steerY -= ((ri.y - (680 - margin)) / margin) * 1.6;

      // Đẩy mềm tránh cụm ghế giữa phòng nếu đang ở gần
      if ((ri.room === 'ROOM_TREATMENT' || ri.room === 'ROOM_NEIGHBOR') && ri.y < 515 && ri.x > 240 && ri.x < 820) {
        steerY += 1.4;
      }
      if (ri.room === 'ROOM_RECEPTION' && ri.y < 350) steerY += 1.4;
      if (ri.room === 'ROOM_SUPPLY' && ri.y < 400) steerY += 1.4;

      // Đổi chiều lượn có độ trễ (cooldown 1.6s) khi chạm góc để không rung lắc qua lại
      const atCorner = (ri.x < 120 || ri.x > 904) && (ri.y < 245 || ri.y > 635);
      if (atCorner && ri.evadeFlipCooldown <= 0) {
        ri.evadeSign *= -1;
        ri.evadeFlipCooldown = 1.6;
      }

      const sMag = Math.hypot(steerX, steerY) || 1;
      desiredVx = (steerX / sMag) * ri.evadeSpeed;
      desiredVy = (steerY / sMag) * ri.evadeSpeed;
    } else if (ri.pauseTimer > 0) {
      ri.pauseTimer -= dt;
      desiredVx = 0;
      desiredVy = 0;
    } else {
      const dx = ri.targetX - ri.x;
      const dy = ri.targetY - ri.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 16) {
        if (Math.random() < 0.45) ri.pauseTimer = 1.1;
        ri.targetX = Phaser.Math.Between(140, 880);
        ri.targetY = Phaser.Math.Between(505, 650);
      } else {
        // Giảm tốc êm khi sắp tới điểm dừng
        const ease = Math.min(1, dist / 60);
        desiredVx = (dx / dist) * ri.patrolSpeed * (0.4 + 0.6 * ease);
        desiredVy = (dy / dist) * ri.patrolSpeed * (0.4 + 0.6 * ease);
      }
    }

    // Nội suy vận tốc mượt (smooth steering) tránh đổi hướng đột ngột 60 lần/giây
    const smooth = 1 - Math.exp(-6.5 * dt);
    ri.vx += (desiredVx - ri.vx) * smooth;
    ri.vy += (desiredVy - ri.vy) * smooth;

    ri.x = Phaser.Math.Clamp(ri.x + ri.vx * dt, 76, 948);
    ri.y = Phaser.Math.Clamp(ri.y + ri.vy * dt, 195, 680);

    const currentSpeed = Math.hypot(ri.vx, ri.vy);
    if (currentSpeed > 25) {
      ri.animTimer += dt;
      if (ri.animTimer >= 0.18) {
        ri.animTimer = 0;
        ri.frame = 1 - ri.frame;
      }
    } else {
      ri.frame = 0;
    }

    if (this.residentSprite && inSameRoom) {
      this.residentSprite.setPosition(ri.x, ri.y);
      this.residentSprite.setTexture(`resident_${ri.frame}`);
      if (this.residentTag) this.residentTag.setPosition(ri.x, ri.y - 44);
    }
  }

  updateNearestInteractable() {
    let best = null;
    let bestDist = Infinity;

    for (const item of this.interactables) {
      const pos = item.getPos();
      if (!pos) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, pos.x, pos.y);
      if (d <= item.radius && d < bestDist) {
        bestDist = d;
        best = item;
      }
    }

    this.nearestInteractable = best;

    if (best && !this.state.isDialogOpen && !this.state.isAnimatingAction) {
      const pos = best.getPos();
      const keyTxt = this.state.controlMode === 'ipad' ? best.label : `[Space / E] ${best.label}`;
      this.interactHint.setText(keyTxt);
      this.interactHint.setPosition(pos.x, pos.y - 68);
      this.interactHint.setVisible(true);

      UI.btnInteractTouch.classList.add('ready');
      UI.btnInteractTouch.textContent = best.label;
    } else {
      this.interactHint.setVisible(false);
      UI.btnInteractTouch.classList.remove('ready');
      UI.btnInteractTouch.textContent = 'TƯƠNG TÁC';
    }
  }

  updatePatientWaitTimer(dt) {
    const s = this.state;
    if (s.phase !== 'PHASE_1_RECEPTION' && s.phase !== 'PHASE_2_TREATMENT') return;
    if (s.isDialogOpen || s.isAnimatingAction || s.assistBarActive || s.isGameOver) return;

    s.patientWaitValue = Math.min(100, s.patientWaitValue + GAME_CONFIG.patientWaitRisePerSec * dt);
    const pct = Math.round(s.patientWaitValue);
    UI.waitPct.textContent = `${pct}%`;
    UI.waitFill.style.width = `${pct}%`;
    UI.waitFill.style.background = pct < 50 ? '#22c55e' : pct < 85 ? '#f59e0b' : '#ef4444';

    if (s.patientWaitValue >= GAME_CONFIG.patientWaitWarnThreshold && !s.waitWarned) {
      this.triggerResidentWaitReminder();
      return;
    }

    if (s.patientWaitValue >= 100) {
      this.loseHeart('Thời gian chờ của bệnh nhân đã chạm mốc 100%!', 'wait');
    }
  }

  updateJawFatigue(dt) {
    if (!this.state.jawFatigueActive || this.state.isGameOver) return;
    if (!this.state.isDialogOpen && !this.state.isAnimatingAction) {
      const rate = 100 / GAME_CONFIG.jawFatigueSeconds;
      this.state.jawFatigueValue = Math.min(100, this.state.jawFatigueValue + rate * dt);
    }

    const pct = Math.round(this.state.jawFatigueValue);
    UI.gfPct.textContent = `${pct}%`;
    UI.gfFill.style.width = `${pct}%`;
    UI.gfFill.style.background = pct < 50 ? '#34d399' : pct < 85 ? '#fbbf24' : '#f43f5e';

    if (this.state.currentRoom === 'ROOM_TREATMENT' && this.patientSprite) {
      this.fatigueContainer.setVisible(true);
      this.fatigueContainer.setPosition(this.patientSprite.x, this.patientSprite.y - 72);
      this.fatigueFill.width = 1.28 * pct;
      this.fatigueFill.setFillStyle(pct < 50 ? 0x34d399 : pct < 85 ? 0xfbbf24 : 0xf43f5e, 1);
      this.fatigueLabel.setText(`Mỏi mồm: ${pct}%`);
    } else {
      this.fatigueContainer.setVisible(false);
    }

    if (pct >= 100) {
      this.loseHeart('Bệnh nhân bị mỏi mồm chạm mốc 100% vì phải há miệng chờ quá lâu!', 'fatigue');
    }
  }

  updateAssistDecay(dt) {
    if (!this.state.assistBarActive) return;
    // Thanh hỗ trợ luôn có xu hướng tụt liên tục (~24%/giây)
    this.state.assistValue = Math.max(0, this.state.assistValue - 24 * dt);
    const pct = Math.round(this.state.assistValue);
    UI.assistProgress.style.width = `${pct}%`;
    UI.assistPctLabel.textContent = `Độ ổn định ống hút: ${pct}%`;
    if (pct < 20) UI.assistIconMid.textContent = '⚠️💧';
  }

  updateWorldMarker() {
    const s = this.state;
    let tx = null;
    let ty = null;
    let sym = '!';
    let col = 0xe9a825;

    if (s.phase === 'PHASE_1_RECEPTION' && s.currentRoom === 'ROOM_RECEPTION') {
      if (s.subState === 'GREET_PATIENT' && this.patientSprite) {
        tx = this.patientSprite.x;
        ty = this.patientSprite.y - 68;
      } else if (this.receptionistSprite) {
        tx = this.receptionistSprite.x;
        ty = this.receptionistSprite.y - 68;
      }
    } else if (s.phase === 'PHASE_2_TREATMENT') {
      if (s.currentRoom === 'ROOM_TREATMENT') {
        if ((s.subState === 'EVENT_2_1_LAMP' || s.subState === 'EVENT_2_3_START_EXAM') && this.mainChairSprite) {
          tx = this.mainChairSprite.x;
          ty = this.mainChairSprite.y - 96;
        } else if (s.subState === 'EVENT_2_2_CHECK_TRAY' && this.traySprite) {
          tx = this.traySprite.x;
          ty = this.traySprite.y - 46;
        } else if (s.subState === 'EVENT_2_3_RETURN_PATIENT' && this.patientSprite) {
          tx = this.patientSprite.x;
          ty = this.patientSprite.y - 112;
          col = 0x34d399;
        }
      } else if (s.currentRoom === 'ROOM_SUPPLY') {
        if (s.subState === 'NEED_REGLOVE' && this.gloveBoxSprite) {
          tx = this.gloveBoxSprite.x;
          ty = this.gloveBoxSprite.y - 42;
          col = 0x38bdf8;
        } else if (s.subState === 'EVENT_2_2_QUIZ' && this.supplyStaffSprite) {
          tx = this.supplyStaffSprite.x;
          ty = this.supplyStaffSprite.y - 68;
          sym = '?';
        }
      } else if (s.currentRoom === 'ROOM_NEIGHBOR' && s.subState === 'EVENT_2_3_HELP_PEER') {
        if (!s.peer1Helped && this.peer1Sprite) {
          tx = this.peer1Sprite.x;
          ty = this.peer1Sprite.y - 68;
          col = 0xd94862;
        }
        if (!s.peer2Helped && this.peer2Sprite) {
          const bob2 = Math.sin(this.time.now / 180) * 4;
          if (tx === null) {
            tx = this.peer2Sprite.x;
            ty = this.peer2Sprite.y - 68;
            col = 0xd94862;
          } else {
            this.marker2Bg.setVisible(true).setPosition(this.peer2Sprite.x, this.peer2Sprite.y - 68 + bob2);
            this.marker2Text.setVisible(true).setPosition(this.peer2Sprite.x, this.peer2Sprite.y - 68 + bob2);
          }
        }
      }
    } else if (s.phase === 'PHASE_3_RESIDENT_SIGN' && this.residentSprite) {
      tx = this.residentSprite.x;
      ty = this.residentSprite.y - 68;
      sym = '✍';
      col = 0xd94862;
    } else if (s.phase === 'PHASE_4_ENDING' && s.currentRoom === 'ROOM_RECEPTION' && this.patientSprite) {
      tx = this.patientSprite.x;
      ty = this.patientSprite.y - 68;
      sym = '🎁';
      col = 0xf472b6;
    }

    if (s.phase !== 'PHASE_2_TREATMENT' || s.currentRoom !== 'ROOM_NEIGHBOR' || s.subState !== 'EVENT_2_3_HELP_PEER' || s.peer1Helped || s.peer2Helped) {
      this.marker2Bg.setVisible(false);
      this.marker2Text.setVisible(false);
    }

    if (tx !== null && !UI.birthdayOverlay.classList.contains('open')) {
      const bob = Math.sin(this.time.now / 180) * 4;
      this.markerBg.setVisible(true).setFillStyle(col, 1).setPosition(tx, ty + bob);
      this.markerText.setVisible(true).setText(sym).setPosition(tx, ty + bob);
    } else {
      this.markerBg.setVisible(false);
      this.markerText.setVisible(false);
    }
  }
}

/* ============================================================================
 * 12. KHỞI TẠO PHASER 3 (1024x768, 4:3, PIXEL ART)
 * ============================================================================ */
const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 1024,
  height: 768,
  backgroundColor: '#2b211a',
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [OpeningScene, ClinicScene, EndingScene]
};

const game = new Phaser.Game(config);

const gameContainerEl = document.getElementById('game-container');
if (typeof ResizeObserver !== 'undefined' && gameContainerEl) {
  new ResizeObserver(() => {
    game.scale.refresh();
  }).observe(gameContainerEl);
}
window.addEventListener('resize', () => game.scale.refresh());

const dismissRotateBtn = document.getElementById('btn-dismiss-rotate');
const rotateHintEl = document.getElementById('rotate-hint');
if (dismissRotateBtn && rotateHintEl) {
  dismissRotateBtn.onclick = () => {
    rotateHintEl.classList.add('dismissed');
    game.scale.refresh();
  };
}
