(() => {
  if (window.__PEA_NEWYEAR_LOADED__) return;
  window.__PEA_NEWYEAR_LOADED__ = true;

  const style = document.createElement("style");
  style.id = "pea-newyear-style";
  style.textContent = `
    /* สายไฟประดับปีใหม่ด้านบน (Fairy Lights โทนทอง-ม่วง-ขาว) */
    .pea-ny-garland {
      position: sticky;
      top: 0;
      left: 0;
      width: 100%;
      height: 16px;
      z-index: 1001;
      pointer-events: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="16" viewBox="0 0 120 16"><path d="M0,1 Q15,11 30,1 Q45,11 60,1 Q75,11 90,1 Q105,11 120,1" fill="none" stroke="%23f5c928" stroke-width="1.8" opacity="0.85"/><circle cx="15" cy="8.5" r="3" fill="%23ffe066"/><circle cx="30" cy="3" r="2.2" fill="%23ffffff"/><circle cx="45" cy="8.5" r="3" fill="%23c084fc"/><circle cx="60" cy="3" r="2.2" fill="%23f5c928"/><circle cx="75" cy="8.5" r="3" fill="%23ffffff"/><circle cx="90" cy="3" r="2.2" fill="%23ffe066"/><circle cx="105" cy="8.5" r="3" fill="%23c084fc"/></svg>');
      background-repeat: repeat-x;
      opacity: 0.95;
    }

    /* มงกุฎปีใหม่สีทองบนโลโก้ PEA */
    .brand-logo {
      position: relative;
    }
    .brand-logo::before {
      content: "";
      position: absolute;
      top: -13px;
      left: 2px;
      width: 24px;
      height: 18px;
      z-index: 1010;
      pointer-events: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24"><path d="M3,20 L5,6 L12,13 L16,3 L20,13 L27,6 L29,20 Z" fill="%23f5c928" stroke="%23b45309" stroke-width="1.2" stroke-linejoin="round"/><circle cx="5" cy="6" r="1.8" fill="%23fff8d6"/><circle cx="16" cy="3" r="2" fill="%23fff8d6"/><circle cx="27" cy="6" r="1.8" fill="%23fff8d6"/><rect x="4" y="18" width="24" height="3" rx="1.5" fill="%237e22ce"/></svg>');
      background-size: contain;
      background-repeat: no-repeat;
      transform: rotate(-12deg);
    }

    .pea-ny-corner-badge span:first-child {
      font-size: 9px;
      color: #fde047;
      letter-spacing: 0.5px;
    }
    .pea-ny-corner-badge span:last-child {
      font-size: 13px;
      margin-top: 1px;
    }

    /* กล่องของขวัญปีใหม่มีตามีขา ชูมือถือดอกไม้ไฟ */
    .pea-ny-giftbot {
      position: fixed;
      left: 0;
      bottom: 8px;
      width: 104px;
      height: 118px;
      z-index: 995;
      pointer-events: auto;
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      filter: drop-shadow(0 8px 16px rgba(24, 7, 36, 0.28));
      will-change: transform, opacity;
      animation: none !important;
      transition: none !important;
    }

    .pea-ny-giftbot.is-dragging {
      cursor: grabbing;
      filter: drop-shadow(0 16px 26px rgba(24, 7, 36, 0.4));
    }

    .pea-ny-giftbot.is-broken {
      pointer-events: none;
      opacity: 0;
    }

    .pea-ny-giftbot * {
      animation: none !important;
      transition: none !important;
    }

    /* แต่งปฏิทินเต็ม (calendar.html) เป็นธีมปีใหม่ ม่วง-ทอง */
    .calendar-table thead th,
    table[class*="cal"] thead th,
    .fc-col-header-cell {
      background: linear-gradient(135deg, #4c1d95 0%, #2e1065 100%) !important;
      color: #fef08a !important;
      border-color: rgba(245, 201, 40, 0.45) !important;
    }

    .calendar-table tbody td,
    table[class*="cal"] tbody td {
      position: relative;
      background-color: rgba(255, 255, 255, 0.96);
    }

    .calendar-table tbody td:has(.booking-pill),
    .calendar-table tbody td:has(.event-pill),
    .calendar-table tbody td:has([class*="badge"]),
    table[class*="cal"] tbody td:has([class*="booking"]) {
      background: linear-gradient(180deg, #faf5ff 0%, #f3e8ff 100%) !important;
      box-shadow: inset 0 0 0 1px rgba(126, 34, 206, 0.25);
    }

    .calendar-table tbody td.is-today,
    .calendar-table tbody td.today,
    table[class*="cal"] tbody td.today {
      outline: 2px solid #eab308 !important;
      outline-offset: -2px;
      background: linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%) !important;
    }

    .calendar-table tbody td.is-today::after,
    .calendar-table tbody td.today::after {
      content: "✨";
      position: absolute;
      top: 4px;
      right: 6px;
      font-size: 0.72rem;
      pointer-events: none;
    }

    /* แต่ง Mini Calendar บน index.html ให้เข้าธีมปีใหม่ */
    .mini-cal-card {
      border-top: 4px solid #f5c928 !important;
      box-shadow: 0 18px 36px rgba(24, 7, 36, 0.32), 0 0 0 1px rgba(245, 201, 40, 0.5) !important;
    }
    .mini-cal-title::before {
      content: "🎆 ";
    }

    /* Canvas ละอองไฟ + กระดาษโปรย + พลุ */
    #pea-ny-canvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 900;
      display: block !important;
    }

    @media (max-width: 768px) {
      .pea-ny-corner-badge {
        display: none;
      }
      .pea-ny-giftbot {
        width: 82px;
        height: 94px;
        bottom: 6px;
      }
      .brand-logo::before {
        top: -10px;
        left: 0px;
        width: 18px;
        height: 14px;
      }
    }

    @media print {
      .pea-ny-garland,
      .pea-ny-corner-badge,
      .pea-ny-giftbot,
      #pea-ny-canvas,
      .brand-logo::before {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  // ล้างของเก่า (ทั้งของคริสต์มาสและปีใหม่เผื่อรันซ้ำ)
  document.querySelectorAll(
    ".pea-xmas-garland, .pea-xmas-corner-wreath, .pea-xmas-snowman, #pea-xmas-snow, .pea-xmas-toggle, .pea-xmas-badge, .pea-ny-garland, .pea-ny-corner-badge, .pea-ny-mascot, .pea-ny-giftbot, #pea-ny-canvas"
  ).forEach((el) => el.remove());

  // 1. สายไฟประดับปีใหม่ด้านบน
  const garland = document.createElement("div");
  garland.className = "pea-ny-garland";
  garland.setAttribute("aria-hidden", "true");
  document.body.prepend(garland);

  // 2. ตราปีใหม่ 2570 มุมซ้ายบน
  const badge = document.createElement("div");
  badge.className = "pea-ny-corner-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.innerHTML = `<span>HNY</span><span>2570</span>`;
  document.body.appendChild(badge);

  // 3. กล่องของขวัญมีตามีขา ชูมือถือดอกไม้ไฟน่ารักๆ
  const giftbot = document.createElement("div");
  giftbot.className = "pea-ny-giftbot";
  giftbot.setAttribute("aria-label", "กล่องของขวัญปีใหม่ชูมือถือดอกไม้ไฟ ลากยกแล้วหล่น กดรัวๆ แล้วแตก");
  giftbot.innerHTML = `
    <svg viewBox="0 0 140 156" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="boxBodyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8b5cf6"/>
          <stop offset="100%" stop-color="#581c87"/>
        </linearGradient>
        <linearGradient id="boxLidGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </linearGradient>
        <linearGradient id="phoneScreenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </linearGradient>
      </defs>

      <!-- เงาพื้น -->
      <ellipse cx="72" cy="147" rx="34" ry="6" fill="rgba(46, 16, 101, 0.25)"/>

      <!-- ขาซ้าย-ขวา (ขยับเดินได้) -->
      <g id="pea-leg-left">
        <path d="M56 116 L54 139" stroke="#3b0764" stroke-width="6.5" stroke-linecap="round"/>
        <ellipse cx="51" cy="141" rx="8" ry="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
      </g>
      <g id="pea-leg-right">
        <path d="M84 116 L86 139" stroke="#3b0764" stroke-width="6.5" stroke-linecap="round"/>
        <ellipse cx="89" cy="141" rx="8" ry="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
      </g>

      <!-- แขนขวาเล็กๆ -->
      <path d="M100 90 Q114 96 118 105" stroke="#3b0764" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="119" cy="106" r="4.5" fill="#fde047" stroke="#b45309" stroke-width="1.3"/>

      <!-- กล่องของขวัญ -->
      <rect x="36" y="64" width="68" height="54" rx="10" fill="url(#boxBodyGrad)" stroke="#3b0764" stroke-width="2.2"/>
      <!-- ริบบิ้นแนวตั้งบนตัวกล่อง -->
      <rect x="65" y="64" width="10" height="54" fill="#f5c928"/>

      <!-- ฝาปิดกล่อง -->
      <rect x="31" y="53" width="78" height="16" rx="6" fill="url(#boxLidGrad)" stroke="#3b0764" stroke-width="2.2"/>
      <rect x="65" y="53" width="10" height="16" fill="#fde047"/>

      <!-- โบว์ทองด้านบน -->
      <path d="M70 53 C56 36, 40 43, 52 54 Z" fill="#f5c928" stroke="#b45309" stroke-width="1.5"/>
      <path d="M70 53 C84 36, 100 43, 88 54 Z" fill="#f5c928" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="70" cy="52" r="5" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>

      <!-- ใบหน้ากล่องของขวัญ -->
      <g id="pea-gift-face">
        <circle cx="53" cy="88" r="5" fill="#fffbeb"/>
        <circle cx="54.2" cy="88.5" r="2.7" fill="#1e1b4b"/>
        <circle cx="53" cy="86.8" r="1.2" fill="#ffffff"/>

        <circle cx="87" cy="88" r="5" fill="#fffbeb"/>
        <circle cx="85.8" cy="88.5" r="2.7" fill="#1e1b4b"/>
        <circle cx="87" cy="86.8" r="1.2" fill="#ffffff"/>

        <ellipse cx="44" cy="95" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>
        <ellipse cx="96" cy="95" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>

        <path d="M62 97 Q70 105 78 97" stroke="#fffbeb" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- แขนซ้ายชูมือถือดอกไม้ไฟ -->
      <g id="pea-phone-arm">
        <path d="M38 89 Q22 76 23 54" stroke="#3b0764" stroke-width="6" stroke-linecap="round"/>
        <!-- ตัวมือถือ -->
        <rect x="8" y="18" width="28" height="44" rx="5.5" fill="#18181b" stroke="#fde047" stroke-width="2"/>
        <rect x="11" y="22" width="22" height="34" rx="3" fill="url(#phoneScreenGrad)"/>
        <!-- ดอกไม้ไฟบนหน้าจอมือถือ -->
        <g id="pea-phone-firework" transform="translate(22 39)">
          <circle cx="0" cy="0" r="2.8" fill="#fde047"/>
          <line x1="0" y1="-4" x2="0" y2="-11" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="0" y1="4" x2="0" y2="11" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="-4" y1="0" x2="-11" y2="0" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="4" y1="0" x2="11" y2="0" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="-3" y1="-3" x2="-8" y2="-8" stroke="#e879f9" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="3" y1="-3" x2="8" y2="-8" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="-3" y1="3" x2="-8" y2="8" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="3" y1="3" x2="8" y2="8" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <!-- ปุ่มโฮม/ลำโพงเล็กๆ -->
        <circle cx="22" cy="59" r="1.4" fill="#d4d4d8"/>
      </g>
    </svg>
  `;
  document.body.appendChild(giftbot);

  const legLeft = giftbot.querySelector("#pea-leg-left");
  const legRight = giftbot.querySelector("#pea-leg-right");
  const phoneArm = giftbot.querySelector("#pea-phone-arm");
  const phoneFirework = giftbot.querySelector("#pea-phone-firework");

  // 4. Canvas ละอองไฟ + กระดาษโปรย + พลุ
  const canvas = document.createElement("canvas");
  canvas.id = "pea-ny-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];
  let burstParticles = [];
  let lastTime = performance.now();
  let nextAutoFirework = performance.now() + 2600;

  // สถานะฟิสิกส์
  const TAP_BREAK_THRESHOLD = 5;
  const TAP_WINDOW_MS = 1100;
  const RESPAWN_MS = 1600;
  const GRAVITY = 1550;
  const BOUNCE_DAMPING = 0.45;

  let posX = Math.max(20, window.innerWidth - 140);
  let posY = 0;
  let vx = 0;
  let vy = 0;
  let isFalling = false;
  let dir = -1;

  let isDragging = false;
  let activePointerId = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let lastPointerTime = 0;
  let downClientX = 0;
  let downClientY = 0;
  let movedDuringDrag = false;

  let tapTimestamps = [];
  let isBroken = false;
  let respawnAt = 0;
  let respawnAnimStart = 0;
  let squash = 0;

  function getSize() {
    return width < 768 ? { w: 82, h: 94 } : { w: 104, h: 118 };
  }

  function clampPos() {
    const { w, h } = getSize();
    const minX = 12;
    const maxX = Math.max(minX, width - w - 12);
    const minY = -(height - h - 24);
    posX = Math.min(maxX, Math.max(minX, posX));
    posY = Math.min(0, Math.max(minY, posY));
  }

  function spawnFirework(cx, cy, count = 28) {
    const palette = ["#ffe066", "#f5c928", "#ffffff", "#d8b4fe", "#c084fc", "#f472b6", "#38bdf8"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 90 + Math.random() * 240;
      burstParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 60,
        r: 2.5 + Math.random() * 3.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55
      });
    }
  }

  function triggerBreak() {
    if (isBroken) return;
    isBroken = true;
    isDragging = false;
    isFalling = false;
    vx = 0;
    vy = 0;
    activePointerId = null;
    tapTimestamps = [];
    giftbot.classList.remove("is-dragging");
    giftbot.classList.add("is-broken");

    const rect = giftbot.getBoundingClientRect();
    spawnFirework(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
    respawnAt = performance.now() + RESPAWN_MS;
  }

  function registerTap() {
    const now = performance.now();
    tapTimestamps = tapTimestamps.filter((ts) => now - ts <= TAP_WINDOW_MS);
    tapTimestamps.push(now);
    squash = 0.24;

    const rect = giftbot.getBoundingClientRect();
    spawnFirework(rect.left + 22, rect.top + 38, 12);

    if (tapTimestamps.length >= TAP_BREAK_THRESHOLD) {
      triggerBreak();
    }
  }

  giftbot.addEventListener("pointerdown", (e) => {
    if (isBroken) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const rect = giftbot.getBoundingClientRect();
    activePointerId = e.pointerId;
    isDragging = true;
    isFalling = false;
    vx = 0;
    vy = 0;
    movedDuringDrag = false;
    downClientX = e.clientX;
    downClientY = e.clientY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    lastPointerTime = performance.now();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;

    giftbot.setPointerCapture?.(e.pointerId);
    giftbot.classList.add("is-dragging");
  });

  giftbot.addEventListener("pointermove", (e) => {
    if (!isDragging || e.pointerId !== activePointerId || isBroken) return;

    const now = performance.now();
    const dtPtr = Math.max((now - lastPointerTime) / 1000, 0.008);
    vx = Math.max(-900, Math.min(900, (e.clientX - lastPointerX) / dtPtr));
    vy = Math.max(-900, Math.min(900, (e.clientY - lastPointerY) / dtPtr));
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    lastPointerTime = now;

    if (Math.hypot(e.clientX - downClientX, e.clientY - downClientY) > 6) {
      movedDuringDrag = true;
    }

    const { h } = getSize();
    const baseBottomOffset = width < 768 ? 6 : 8;
    const baseTop = height - baseBottomOffset - h;

    posX = e.clientX - dragOffsetX;
    posY = (e.clientY - dragOffsetY) - baseTop;
    clampPos();
  });

  function endDrag(e) {
    if (!isDragging || e.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    giftbot.classList.remove("is-dragging");
    giftbot.releasePointerCapture?.(e.pointerId);

    if (!movedDuringDrag) {
      registerTap();
    } else {
      isFalling = true;
      vx *= 0.35;
      vy = Math.max(-180, vy * 0.35);
      if (Math.abs(vx) > 25) dir = vx >= 0 ? 1 : -1;
    }
  }

  giftbot.addEventListener("pointerup", endDrag);
  giftbot.addEventListener("pointercancel", endDrag);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clampPos();
  }

  function createParticles() {
    const count = width < 768 ? 30 : 60;
    const colors = ["#fde047", "#f5c928", "#ffffff", "#d8b4fe", "#c084fc"];
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.8,
      vy: 0.45 + Math.random() * 1.1,
      vx: -0.25 + Math.random() * 0.5,
      alpha: 0.45 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      isConfetti: Math.random() < 0.35,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.08
    }));
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    ctx.clearRect(0, 0, width, height);

    if (now >= nextAutoFirework) {
      const fx = width * (0.15 + Math.random() * 0.7);
      const fy = height * (0.12 + Math.random() * 0.25);
      spawnFirework(fx, fy, 18);
      nextAutoFirework = now + 3800 + Math.random() * 2800;
    }

    for (const p of particles) {
      p.phase += 0.015;
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.phase) * 0.35;
      p.rot += p.rotSpeed;

      if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x > width + 10) p.x = -10;
      if (p.x < -10) p.x = width + 10;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      if (p.isConfetti) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (burstParticles.length > 0) {
      const next = [];
      for (const b of burstParticles) {
        b.life += dt;
        if (b.life >= b.maxLife) continue;
        b.vy += 320 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.alpha = Math.max(0, 1 - b.life / b.maxLife);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        next.push(b);
      }
      burstParticles = next;
    }

    if (isBroken && now >= respawnAt) {
      isBroken = false;
      posY = 0;
      vx = 0;
      vy = 0;
      isFalling = false;
      clampPos();
      respawnAnimStart = now;
      giftbot.classList.remove("is-broken");
    }

    if (!isBroken) {
      const { w, h } = getSize();
      const minX = 12;
      const maxX = Math.max(minX, width - w - 12);
      const minY = -(height - h - 24);

      if (!isDragging) {
        if (isFalling || posY < -0.5) {
          vy += GRAVITY * dt;
          posX += vx * dt;
          posY += vy * dt;
          vx *= Math.pow(0.85, dt * 60);

          if (posX <= minX) {
            posX = minX;
            vx = Math.abs(vx) * 0.6;
            dir = 1;
          } else if (posX >= maxX) {
            posX = maxX;
            vx = -Math.abs(vx) * 0.6;
            dir = -1;
          }

          if (posY <= minY) {
            posY = minY;
            vy = Math.abs(vy) * 0.25;
          }

          if (posY >= 0) {
            posY = 0;
            if (Math.abs(vy) > 170) {
              vy = -vy * BOUNCE_DAMPING;
              squash = Math.min(0.28, Math.abs(vy) / 1400);
            } else {
              vy = 0;
              vx = 0;
              isFalling = false;
              squash = 0.14;
            }
          }
        } else {
          const speed = width < 768 ? 28 : 40;
          posX += dir * speed * dt;
          if (posX <= minX) {
            posX = minX;
            dir = 1;
          } else if (posX >= maxX) {
            posX = maxX;
            dir = -1;
          }
        }
      }

      squash += (0 - squash) * Math.min(1, dt * 11);

      let spawnScale = 1;
      let spawnAlpha = 1;
      if (respawnAnimStart > 0) {
        const p = Math.min(1, (now - respawnAnimStart) / 420);
        spawnAlpha = p;
        spawnScale = p < 0.7 ? (p / 0.7) * 1.12 : 1.12 - ((p - 0.7) / 0.3) * 0.12;
        if (p >= 1) respawnAnimStart = 0;
      }

      const stretch = !isDragging && isFalling && vy > 220 ? Math.min(0.14, (vy - 220) / 3800) : 0;
      const bounceY = (!isDragging && !isFalling && posY >= -0.5) ? -Math.abs(Math.sin(t * 7.5)) * 4.5 : 0;
      const tilt = isDragging
        ? Math.max(-14, Math.min(14, vx * 0.02))
        : isFalling
          ? Math.max(-18, Math.min(18, vx * 0.035))
          : Math.sin(t * 7.5) * 3;

      const flip = dir === 1 ? -1 : 1;
      const scaleX = flip * spawnScale * (1 + squash - stretch * 0.5);
      const scaleY = spawnScale * (1 - squash + stretch);

      giftbot.style.opacity = String(spawnAlpha);
      giftbot.style.transform = `translate3d(${posX}px, ${posY + bounceY}px, 0) scale(${scaleX}, ${scaleY}) rotate(${tilt}deg)`;

      // ขยับขาเดินเตาะแตะ
      const legSwing = (!isDragging && !isFalling && posY >= -0.5) ? Math.sin(t * 8.5) * 18 : 0;
      if (legLeft) legLeft.setAttribute("transform", `rotate(${legSwing} 56 116)`);
      if (legRight) legRight.setAttribute("transform", `rotate(${-legSwing} 84 116)`);

      // ชูมือถือดอกไม้ไฟโยกเบาๆ + ดอกไม้ไฟบนจอขยาย/หด
      if (phoneArm) {
        const armDeg = isDragging ? 18 : isFalling ? -22 : Math.sin(t * 4.2) * 7;
        phoneArm.setAttribute("transform", `rotate(${armDeg} 38 89)`);
      }
      if (phoneFirework) {
        const fwScale = 0.85 + Math.abs(Math.sin(t * 5.2)) * 0.35;
        phoneFirework.setAttribute("transform", `translate(22 39) scale(${fwScale})`);
      }
    }

    requestAnimationFrame(tick);
  }

  resize();
  createParticles();
  requestAnimationFrame(tick);

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();
