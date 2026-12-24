(() => {
  if (window.__PEA_XMAS_LOADED__) return;
  window.__PEA_XMAS_LOADED__ = true;

  const style = document.createElement("style");
  style.id = "pea-xmas-style";
  style.textContent = `
    /* ไฟประดับระย้าด้านบน */
    .pea-xmas-garland {
      position: sticky;
      top: 0;
      left: 0;
      width: 100%;
      height: 14px;
      z-index: 1001;
      pointer-events: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="14" viewBox="0 0 120 14"><path d="M0,0 Q15,10 30,0 Q45,10 60,0 Q75,10 90,0 Q105,10 120,0" fill="none" stroke="%232d6a4f" stroke-width="2.5"/><circle cx="15" cy="8" r="3" fill="%23e63946"/><circle cx="30" cy="2" r="2.2" fill="%23ffb703"/><circle cx="45" cy="8" r="3" fill="%23ffffff"/><circle cx="60" cy="2" r="2.2" fill="%23e63946"/><circle cx="75" cy="8" r="3" fill="%23ffb703"/><circle cx="90" cy="2" r="2.2" fill="%23ffffff"/><circle cx="105" cy="8" r="3" fill="%23e63946"/><path d="M15,8 L15,12 M45,8 L45,12 M75,8 L75,12 M105,8 L105,12" stroke="%23ffb703" stroke-width="0.8"/></svg>');
      background-repeat: repeat-x;
      opacity: 0.95;
    }

    /* หมวกซานต้าจิ๋วบนโลโก้ PEA */
    .brand-logo {
      position: relative;
    }
    .brand-logo::before {
      content: "";
      position: absolute;
      top: -12px;
      left: -4px;
      width: 26px;
      height: 22px;
      z-index: 1010;
      pointer-events: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M26,18 C25,12 18,3 10,6 C6,8 5,12 8,14 C10,15 13,12 15,10 C18,8 21,12 21,15 Z" fill="%23d90429"/><ellipse cx="10" cy="6" rx="2.5" ry="2.5" fill="%23ffffff"/><path d="M6,16 C8,15 15,14 20,16 C22,17 21,19 19,19 C14,19 8,18 6,16" fill="%23ffffff"/></svg>');
      background-size: contain;
      background-repeat: no-repeat;
    }

    /* พวงมาลัยมุมซ้ายบน */
    .pea-xmas-corner-wreath {
      position: fixed;
      top: 10px;
      left: 10px;
      width: 44px;
      height: 44px;
      z-index: 1005;
      pointer-events: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="15" fill="none" stroke="%231b4332" stroke-width="6"/><circle cx="24" cy="24" r="15" fill="none" stroke="%2340916c" stroke-width="4" stroke-dasharray="4 2"/><path d="M24,7 L20,13 L28,13 Z" fill="%23e63946"/><circle cx="20" cy="11" r="2.5" fill="%23e63946"/><circle cx="28" cy="11" r="2.5" fill="%23e63946"/><circle cx="24" cy="14" r="2" fill="%23ffb703"/><circle cx="12" cy="24" r="2" fill="%23e63946"/><circle cx="36" cy="24" r="2" fill="%23e63946"/><circle cx="24" cy="36" r="2" fill="%23ffb703"/><path d="M18,9 C15,12 14,17 17,20 M30,9 C33,12 34,17 31,20" stroke="%23ffb703" stroke-width="1" fill="none"/></svg>');
      background-size: contain;
      background-repeat: no-repeat;
      filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15));
    }

    /* สโนแมนผ้าพันคอคริสต์มาส (ลากยกแล้วหล่น + กดรัวๆ แล้วแตก) */
    .pea-xmas-snowman {
      position: fixed;
      left: 0;
      bottom: 8px;
      width: 92px;
      height: 108px;
      z-index: 995;
      pointer-events: auto;
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      filter: drop-shadow(0 8px 16px rgba(24, 7, 36, 0.22));
      will-change: transform, opacity;
      animation: none !important;
      transition: none !important;
    }

    .pea-xmas-snowman.is-dragging {
      cursor: grabbing;
      filter: drop-shadow(0 16px 26px rgba(24, 7, 36, 0.35));
    }

    .pea-xmas-snowman.is-broken {
      pointer-events: none;
      opacity: 0;
    }

    .pea-xmas-snowman * {
      animation: none !important;
      transition: none !important;
    }

    /* แต่งปฏิทินเต็ม (calendar.html) เป็นธีมคริสต์มาส */
    .calendar-table thead th,
    table[class*="cal"] thead th,
    .fc-col-header-cell {
      background: linear-gradient(135deg, #7f1d1d 0%, #3d0a4e 100%) !important;
      color: #fff8e7 !important;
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
      background: linear-gradient(180deg, #fffdf7 0%, #fef2f2 100%) !important;
      box-shadow: inset 0 0 0 1px rgba(185, 28, 28, 0.25);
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
      content: "✦";
      position: absolute;
      top: 4px;
      right: 6px;
      font-size: 0.72rem;
      color: #b91c1c;
      pointer-events: none;
    }

    /* แต่ง Mini Calendar บน index.html ให้เข้าธีม */
    .mini-cal-card {
      border-top-color: #d90429 !important;
      box-shadow: 0 18px 36px rgba(24, 7, 36, 0.3), 0 0 0 1px rgba(245, 201, 40, 0.45) !important;
    }
    .mini-cal-title::before {
      content: "🎄 ";
    }

    /* Canvas หิมะ + เศษสโนแมนแตก */
    #pea-xmas-snow {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 900;
      display: block !important;
    }

    @media (max-width: 768px) {
      .pea-xmas-corner-wreath {
        display: none;
      }
      .pea-xmas-snowman {
        width: 72px;
        height: 84px;
        bottom: 6px;
      }
      .brand-logo::before {
        top: -10px;
        left: -2px;
        width: 20px;
        height: 17px;
      }
    }

    @media print {
      .pea-xmas-garland,
      .pea-xmas-corner-wreath,
      .pea-xmas-snowman,
      #pea-xmas-snow,
      .brand-logo::before {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  // ล้างของเก่า
  document.querySelectorAll(".pea-xmas-toggle, .pea-xmas-badge, .pea-xmas-snowman").forEach((el) => el.remove());

  // 1. พวงไฟระย้าด้านบน
  const garland = document.createElement("div");
  garland.className = "pea-xmas-garland";
  garland.setAttribute("aria-hidden", "true");
  document.body.prepend(garland);

  // 2. พวงมาลัยมุมซ้ายบน
  const wreath = document.createElement("div");
  wreath.className = "pea-xmas-corner-wreath";
  wreath.setAttribute("aria-hidden", "true");
  document.body.appendChild(wreath);

  // 3. สโนแมนผ้าพันคอคริสต์มาส
  const snowman = document.createElement("div");
  snowman.className = "pea-xmas-snowman";
  snowman.setAttribute("aria-label", "สโนแมนลากยกแล้วหล่น กดรัวๆ แล้วแตก");
  snowman.innerHTML = `
    <svg viewBox="0 0 120 140" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- เงาพื้น -->
      <ellipse cx="62" cy="131" rx="34" ry="6" fill="rgba(61, 10, 78, 0.22)"/>

      <!-- แขนซ้าย -->
      <g id="pea-arm-wave">
        <path d="M36 78 C22 70, 16 57, 21 47" stroke="#5c3a21" stroke-width="5" stroke-linecap="round"/>
        <path d="M21 47 L14 42 M21 47 L24 38 M21 47 L29 44" stroke="#5c3a21" stroke-width="3.5" stroke-linecap="round"/>
      </g>

      <!-- แขนขวา -->
      <path d="M84 82 C99 87, 108 94, 113 102" stroke="#5c3a21" stroke-width="5" stroke-linecap="round"/>
      <path d="M113 102 L119 98 M113 102 L118 109" stroke="#5c3a21" stroke-width="3.5" stroke-linecap="round"/>

      <!-- ลำตัวสโนแมน -->
      <circle cx="62" cy="102" r="28" fill="#ffffff" stroke="#d8e6f3" stroke-width="2"/>
      <circle cx="62" cy="70" r="20" fill="#ffffff" stroke="#d8e6f3" stroke-width="2"/>

      <!-- กระดุม -->
      <circle cx="62" cy="92" r="2.7" fill="#3d0a4e"/>
      <circle cx="62" cy="103" r="2.7" fill="#3d0a4e"/>
      <circle cx="62" cy="114" r="2.7" fill="#3d0a4e"/>

      <!-- ผ้าพันคอแดง-ทอง -->
      <path d="M43 56 Q62 66 82 56 L80 65 Q62 74 44 65 Z" fill="#d90429"/>
      <path d="M44 63 Q62 71 80 63" stroke="#f5c928" stroke-width="2" stroke-dasharray="5 4"/>
      <g id="pea-scarf-tail">
        <path d="M68 63 L75 88 L85 85 L77 62 Z" fill="#d90429"/>
        <line x1="78" y1="86" x2="86" y2="84" stroke="#f5c928" stroke-width="2.5" stroke-linecap="round"/>
      </g>

      <!-- หน้าสโนแมน -->
      <circle cx="55" cy="43" r="2.6" fill="#2b193d"/>
      <circle cx="69" cy="43" r="2.6" fill="#2b193d"/>
      <circle cx="51" cy="48" r="3" fill="#ff8fa3" opacity="0.55"/>
      <circle cx="73" cy="48" r="3" fill="#ff8fa3" opacity="0.55"/>
      <polygon points="62,45 73,48 62,51" fill="#f77f00"/>
      <path d="M55 53 Q62 58 69 53" stroke="#2b193d" stroke-width="2.2" stroke-linecap="round"/>

      <!-- หมวกทรงสูงคริสต์มาส -->
      <rect x="41" y="29" width="42" height="5.5" rx="2.75" fill="#3d0a4e"/>
      <rect x="47" y="10" width="30" height="21" rx="4" fill="#3d0a4e"/>
      <rect x="47" y="24" width="30" height="6" fill="#d90429"/>
      <circle cx="62" cy="27" r="2.2" fill="#f5c928"/>
    </svg>
  `;
  document.body.appendChild(snowman);

  const armWave = snowman.querySelector("#pea-arm-wave");
  const scarfTail = snowman.querySelector("#pea-scarf-tail");

  // 4. Canvas หิมะ + เศษสโนแมนแตก
  const canvas = document.createElement("canvas");
  canvas.id = "pea-xmas-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];
  let burstParticles = [];
  let lastTime = performance.now();

  // สถานะฟิสิกส์การยก/หล่น/เด้ง/แตก/เกิดใหม่
  const TAP_BREAK_THRESHOLD = 5;
  const TAP_WINDOW_MS = 1100;
  const RESPAWN_MS = 1600;
  const GRAVITY = 1550; // px/s^2
  const BOUNCE_DAMPING = 0.42;

  let snowmanX = Math.max(20, window.innerWidth - 130);
  let snowmanY = 0; // 0 = พื้นล่าง, ค่าลบ = ลอยขึ้นด้านบน
  let vx = 0;
  let vy = 0;
  let isFalling = false;
  let snowmanDir = -1;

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
  let squash = 0; // + ยุบตอนกระแทกพื้น, - ยืดตอนร่วงเร็ว

  function getSnowmanSize() {
    return width < 768 ? { w: 72, h: 84 } : { w: 92, h: 108 };
  }

  function clampSnowmanPos() {
    const { w, h } = getSnowmanSize();
    const minX = 12;
    const maxX = Math.max(minX, width - w - 12);
    const minY = -(height - h - 24);
    const maxY = 0;
    snowmanX = Math.min(maxX, Math.max(minX, snowmanX));
    snowmanY = Math.min(maxY, Math.max(minY, snowmanY));
  }

  function spawnBurst(cx, cy) {
    const palette = ["#ffffff", "#e0f2fe", "#bae6fd", "#d90429", "#f5c928", "#f77f00"];
    for (let i = 0; i < 34; i++) {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.35;
      const speed = 110 + Math.random() * 260;
      const isSnowChunk = i % 5 !== 0;
      burstParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        r: isSnowChunk ? 4 + Math.random() * 7 : 3 + Math.random() * 3.5,
        color: isSnowChunk ? palette[i % 3] : palette[3 + (i % 3)],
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
    snowman.classList.remove("is-dragging");
    snowman.classList.add("is-broken");

    const rect = snowman.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    respawnAt = performance.now() + RESPAWN_MS;
  }

  function registerTap() {
    const now = performance.now();
    tapTimestamps = tapTimestamps.filter((ts) => now - ts <= TAP_WINDOW_MS);
    tapTimestamps.push(now);
    squash = 0.24;
    if (tapTimestamps.length >= TAP_BREAK_THRESHOLD) {
      triggerBreak();
    }
  }

  snowman.addEventListener("pointerdown", (e) => {
    if (isBroken) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const rect = snowman.getBoundingClientRect();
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

    snowman.setPointerCapture?.(e.pointerId);
    snowman.classList.add("is-dragging");
  });

  snowman.addEventListener("pointermove", (e) => {
    if (!isDragging || e.pointerId !== activePointerId || isBroken) return;

    const now = performance.now();
    const dtPtr = Math.max((now - lastPointerTime) / 1000, 0.008);
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;

    vx = Math.max(-900, Math.min(900, dx / dtPtr));
    vy = Math.max(-900, Math.min(900, dy / dtPtr));
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    lastPointerTime = now;

    if (Math.hypot(e.clientX - downClientX, e.clientY - downClientY) > 6) {
      movedDuringDrag = true;
    }

    const { h } = getSnowmanSize();
    const baseBottomOffset = width < 768 ? 6 : 8;
    const baseTop = height - baseBottomOffset - h;

    snowmanX = e.clientX - dragOffsetX;
    snowmanY = (e.clientY - dragOffsetY) - baseTop;
    clampSnowmanPos();
  });

  function endDrag(e) {
    if (!isDragging || e.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    snowman.classList.remove("is-dragging");
    snowman.releasePointerCapture?.(e.pointerId);

    if (!movedDuringDrag) {
      registerTap();
    } else {
      // ปล่อยแล้วเริ่มตกตามแรงโน้มถ่วง (มีแรงเหวี่ยงเบาๆ จากตอนลาก)
      isFalling = true;
      vx *= 0.35;
      vy = Math.max(-180, vy * 0.35);
      if (Math.abs(vx) > 25) snowmanDir = vx >= 0 ? 1 : -1;
    }
  }

  snowman.addEventListener("pointerup", endDrag);
  snowman.addEventListener("pointercancel", endDrag);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clampSnowmanPos();
  }

  function createFlakes() {
    const count = width < 768 ? 36 : 75;
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.3 + Math.random() * 2.6,
      vy: 0.55 + Math.random() * 1.25,
      vx: -0.3 + Math.random() * 0.6,
      alpha: 0.45 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    // อัปเดตหิมะและเศษแตก
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.phase += 0.013;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.phase) * 0.32;

      if (f.y > height + 10) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }

    if (burstParticles.length > 0) {
      const nextParticles = [];
      for (const p of burstParticles) {
        p.life += dt;
        if (p.life >= p.maxLife) continue;
        p.vy += 520 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        nextParticles.push(p);
      }
      burstParticles = nextParticles;
    }

    // เกิดใหม่หลังแตก
    if (isBroken && now >= respawnAt) {
      isBroken = false;
      snowmanY = 0;
      vx = 0;
      vy = 0;
      isFalling = false;
      clampSnowmanPos();
      respawnAnimStart = now;
      snowman.classList.remove("is-broken");
    }

    if (!isBroken) {
      const { w, h } = getSnowmanSize();
      const minX = 12;
      const maxX = Math.max(minX, width - w - 12);
      const minY = -(height - h - 24);

      if (!isDragging) {
        if (isFalling || snowmanY < -0.5) {
          // โหมดตกตามแรงโน้มถ่วง + เด้งพื้น
          vy += GRAVITY * dt;
          snowmanX += vx * dt;
          snowmanY += vy * dt;
          vx *= Math.pow(0.85, dt * 60);

          if (snowmanX <= minX) {
            snowmanX = minX;
            vx = Math.abs(vx) * 0.6;
            snowmanDir = 1;
          } else if (snowmanX >= maxX) {
            snowmanX = maxX;
            vx = -Math.abs(vx) * 0.6;
            snowmanDir = -1;
          }

          if (snowmanY <= minY) {
            snowmanY = minY;
            vy = Math.abs(vy) * 0.25;
          }

          if (snowmanY >= 0) {
            snowmanY = 0;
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
          // เดินกลับไปมาตามขอบล่างปกติ
          const speed = width < 768 ? 28 : 40;
          snowmanX += snowmanDir * speed * dt;
          if (snowmanX <= minX) {
            snowmanX = minX;
            snowmanDir = 1;
          } else if (snowmanX >= maxX) {
            snowmanX = maxX;
            snowmanDir = -1;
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
      const waddleY = (!isDragging && !isFalling && snowmanY >= -0.5) ? -Math.abs(Math.sin(t * 2.8)) * 5 : 0;
      const tilt = isDragging
        ? Math.max(-14, Math.min(14, vx * 0.02))
        : isFalling
          ? Math.max(-18, Math.min(18, vx * 0.035))
          : Math.sin(t * 2.8) * 3.5;

      const flip = snowmanDir === 1 ? -1 : 1;
      const scaleX = flip * spawnScale * (1 + squash - stretch * 0.5);
      const scaleY = spawnScale * (1 - squash + stretch);

      snowman.style.opacity = String(spawnAlpha);
      snowman.style.transform = `translate3d(${snowmanX}px, ${snowmanY + waddleY}px, 0) scale(${scaleX}, ${scaleY}) rotate(${tilt}deg)`;

      if (armWave) {
        const waveDeg = isDragging ? 24 : isFalling ? -28 : Math.sin(t * 3.2) * 14;
        armWave.setAttribute("transform", `rotate(${waveDeg} 36 78)`);
      }
      if (scarfTail) {
        const swayDeg = isFalling ? -18 : Math.sin(t * 2.4) * 6;
        scarfTail.setAttribute("transform", `rotate(${swayDeg} 72 63)`);
      }
    }

    requestAnimationFrame(tick);
  }

  resize();
  createFlakes();
  requestAnimationFrame(tick);

  window.addEventListener("resize", () => {
    resize();
    createFlakes();
  });
})();