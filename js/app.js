/**
 * NEXUS AUTOMATION & IT SOLUTIONS
 * Core Application Engine & Interactions
 */

// ==========================================
// 1. Audio Engine (Futuristic Web Audio API)
// ==========================================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.initAudioContext();
  }

  initAudioContext() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } catch (e) {
      this.enabled = false;
    }
  }

  ensureContext() {
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playBeep(freq = 600, duration = 0.05, type = "sine") {
    if (!this.enabled || !this.ctx) return;
    try {
      this.ensureContext();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (err) {}
  }

  playClick() {
    this.playBeep(1200, 0.03, "sine");
  }

  playSuccess() {
    if (!this.enabled || !this.ctx) return;
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.04, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.15);
      });
    } catch (e) {}
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}

const AudioEngine = new SoundFX();
window.AudioEngine = AudioEngine;


// ==========================================
// 2. 3D Tilt Effect on Mouse Move
// ==========================================
function init3DTilt() {
  const cards = document.querySelectorAll(".tilt-3d");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
  });
}


// ==========================================
// 3. Interactive Modal for Systems Detail
// ==========================================
function openSystemModal(systemId) {
  const data = window.SYSTEMS_DATA[systemId];
  if (!data) return;

  const modal = document.getElementById("system-modal");
  const modalContent = document.getElementById("system-modal-content");
  if (!modal || !modalContent) return;

  AudioEngine.playClick();

  modalContent.innerHTML = `
    <div class="relative bg-slate-900/95 border border-slate-700/80 rounded-2xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl backdrop-blur-2xl">
      <!-- Close Button -->
      <button onclick="closeSystemModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 transition">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <!-- Header -->
      <div class="flex items-center gap-4 mb-5">
        <div class="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-2xl border" style="background: ${data.color}15; border-color: ${data.color}40; color: ${data.color}">
          <i data-lucide="${data.icon}" class="w-7 h-7"></i>
        </div>
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold border" style="background: ${data.color}15; border-color: ${data.color}40; color: ${data.color}">
              ${data.badge}
            </span>
            <span class="text-xs text-slate-400">Enterprise Ready 2026</span>
          </div>
          <h2 class="text-2xl font-extrabold text-white">${data.name}</h2>
          <p class="text-sm text-slate-300">${data.subtitle}</p>
        </div>
      </div>

      <!-- Description -->
      <div class="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 mb-6 text-sm leading-relaxed text-slate-200">
        ${data.shortDesc}
      </div>

      <!-- Key Benefits (3 ta afzallik) -->
      <h3 class="text-sm uppercase tracking-wider font-bold text-sky-400 mb-3 flex items-center gap-2">
        <i data-lucide="check-circle-2" class="w-4 h-4"></i>
        Asosiy 3 Ta Strategik Afzallik
      </h3>
      <div class="space-y-3 mb-6">
        ${data.benefits.map((b, idx) => `
          <div class="flex gap-3 p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/40 hover:border-slate-600 transition">
            <div class="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs" style="background: ${data.color}25; color: ${data.color}">
              0${idx + 1}
            </div>
            <div>
              <h4 class="text-sm font-semibold text-white mb-1">${b.title}</h4>
              <p class="text-xs text-slate-400 leading-normal">${b.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Features Checklist -->
      <h3 class="text-sm uppercase tracking-wider font-bold text-slate-300 mb-3 flex items-center gap-2">
        <i data-lucide="cpu" class="w-4 h-4 text-purple-400"></i>
        Tizim Imkoniyatlari va Funksionallik
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs text-slate-300">
        ${data.features.map(f => `
          <div class="flex items-center gap-2 p-2 rounded-lg bg-slate-800/30">
            <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-sky-400 flex-shrink-0"></i>
            <span>${f}</span>
          </div>
        `).join('')}
      </div>

      <!-- Metrics Highlight -->
      <div class="grid grid-cols-3 gap-3 mb-6">
        <div class="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
          <div class="text-xl font-bold text-white mb-0.5">${data.metrics.metric1.value}</div>
          <div class="text-[11px] text-slate-400">${data.metrics.metric1.label}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
          <div class="text-xl font-bold text-white mb-0.5">${data.metrics.metric2.value}</div>
          <div class="text-[11px] text-slate-400">${data.metrics.metric2.label}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-center">
          <div class="text-xl font-bold text-white mb-0.5">${data.metrics.metric3.value}</div>
          <div class="text-[11px] text-slate-400">${data.metrics.metric3.label}</div>
        </div>
      </div>

      <!-- Bottom CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800">
        <span class="text-xs text-slate-400 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          24 soat ichida demo taqdimot va hisob-kitob
        </span>
        <button onclick="selectSystemAndScroll('${data.code}')" class="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25 transition">
          Ushbu Tizimga Demo Buyurtma Qilish
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  if (window.lucide) window.lucide.createIcons();
}

function closeSystemModal() {
  const modal = document.getElementById("system-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
  AudioEngine.playClick();
}

function selectSystemAndScroll(systemCode) {
  closeSystemModal();
  
  // Activate pill in contact form
  const pills = document.querySelectorAll(".system-pill");
  pills.forEach(p => {
    if (p.getAttribute("data-system") === systemCode) {
      p.classList.add("active");
    }
  });

  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
}

window.openSystemModal = openSystemModal;
window.closeSystemModal = closeSystemModal;
window.selectSystemAndScroll = selectSystemAndScroll;


// ==========================================
// 4. Interactive ROI Calculator
// ==========================================
function initRoiCalculator() {
  const turnoverInput = document.getElementById("roi-turnover");
  const employeesInput = document.getElementById("roi-employees");

  const turnoverValDisplay = document.getElementById("roi-turnover-val");
  const employeesValDisplay = document.getElementById("roi-employees-val");

  const savedHoursDisplay = document.getElementById("roi-saved-hours");
  const savedLossesDisplay = document.getElementById("roi-saved-losses");
  const extraRevenueDisplay = document.getElementById("roi-extra-revenue");
  const netMonthlyDisplay = document.getElementById("roi-net-monthly");
  const paybackDaysDisplay = document.getElementById("roi-payback-days");

  if (!turnoverInput || !employeesInput) return;

  function formatUzbekMoney(amount) {
    if (amount >= 1000000000) {
      return (amount / 1000000000).toFixed(1) + " mlrd UZS";
    }
    return (amount / 1000000).toFixed(0) + " mln UZS";
  }

  function calculate() {
    const turnover = parseFloat(turnoverInput.value); // in mln UZS
    const employees = parseInt(employeesInput.value);

    // Displays
    turnoverValDisplay.textContent = formatUzbekMoney(turnover * 1000000);
    employeesValDisplay.textContent = `${employees} nafar`;

    // Formula heuristics based on Uzbekistan retail/wholesale/manufacturing metrics:
    // 1 employee saves ~22 hours/month on paperwork, reporting, errors
    const savedHours = Math.round(employees * 22);

    // Prevented stock losses / cashier errors (~3.2% of turnover)
    const savedLosses = Math.round((turnover * 1000000) * 0.032);

    // Extra sales from CRM follow-ups, speed, retention (~5.8% increase)
    const extraRevenue = Math.round((turnover * 1000000) * 0.058);

    // Total monthly value generated
    const totalMonthlyBenefit = savedLosses + extraRevenue;

    // Estimated implementation cost amortized -> payback in days
    // Baseline implementation cost is ~45 mln to 90 mln UZS depending on scale
    const implCost = 35000000 + (employees * 600000);
    const paybackDays = Math.max(22, Math.min(65, Math.round((implCost / totalMonthlyBenefit) * 30)));

    savedHoursDisplay.textContent = `${savedHours.toLocaleString()} soat`;
    savedLossesDisplay.textContent = formatUzbekMoney(savedLosses);
    extraRevenueDisplay.textContent = `+${formatUzbekMoney(extraRevenue)}`;
    netMonthlyDisplay.textContent = formatUzbekMoney(totalMonthlyBenefit);
    paybackDaysDisplay.textContent = `${paybackDays} kun`;
  }

  turnoverInput.addEventListener("input", () => {
    calculate();
  });

  employeesInput.addEventListener("input", () => {
    calculate();
  });

  calculate();
}


// ==========================================
// 5. Industries Interactive Tabs
// ==========================================
function initIndustryTabs() {
  const tabs = document.querySelectorAll(".industry-tab-btn");
  const contents = document.querySelectorAll(".industry-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      AudioEngine.playClick();
      const targetId = tab.getAttribute("data-target");

      tabs.forEach(t => {
        t.classList.remove("active", "border-sky-400", "text-sky-400", "bg-sky-500/10");
        t.classList.add("border-slate-800", "text-slate-400");
      });

      tab.classList.add("active", "border-sky-400", "text-sky-400", "bg-sky-500/10");
      tab.classList.remove("border-slate-800", "text-slate-400");

      contents.forEach(content => {
        if (content.id === targetId) {
          content.classList.remove("hidden");
        } else {
          content.classList.add("hidden");
        }
      });
    });
  });
}


// ==========================================
// 6. Lead Capture Form & Validation
// ==========================================
function initLeadForm() {
  const form = document.getElementById("lead-form");
  const phoneInput = document.getElementById("lead-phone");
  const pills = document.querySelectorAll(".system-pill");

  // Phone mask (+998 __ ___-__-__)
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      if (val.startsWith("998")) {
        val = val.substring(3);
      }
      val = val.substring(0, 9); // 9 digits after 998

      let formatted = "+998";
      if (val.length > 0) formatted += " (" + val.substring(0, 2);
      if (val.length >= 2) formatted += ") " + val.substring(2, 5);
      if (val.length >= 5) formatted += "-" + val.substring(5, 7);
      if (val.length >= 7) formatted += "-" + val.substring(7, 9);

      e.target.value = formatted;
    });

    phoneInput.addEventListener("focus", (e) => {
      if (!e.target.value || e.target.value === "") {
        e.target.value = "+998 ";
      }
    });
  }

  // System selection pills toggle
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      AudioEngine.playClick();
      pill.classList.toggle("active");
    });
  });

  // Form submit handler
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("lead-name")?.value.trim();
      const phone = phoneInput?.value.trim();
      const company = document.getElementById("lead-company")?.value.trim();
      const businessType = document.querySelector("input[name='business_type']:checked")?.value || "Belgilanmagan";

      // Selected systems
      const selectedSystems = [];
      document.querySelectorAll(".system-pill.active").forEach(pill => {
        selectedSystems.push(pill.getAttribute("data-system"));
      });

      if (!name || name.length < 2) {
        alert("Iltimos, ismingizni to'liq kiriting!");
        return;
      }

      if (!phone || phone.length < 18) {
        alert("Iltimos, telefon raqamingizni to'liq kiriting: +998 (90) 123-45-67");
        return;
      }

      // Success feedback
      AudioEngine.playSuccess();
      showSuccessModal({
        name,
        phone,
        company: company || "Ko'rsatilmadi",
        businessType,
        systems: selectedSystems.length > 0 ? selectedSystems.join(", ") : "Barcha tizimlar bo'yicha maslahat"
      });

      form.reset();
      if (phoneInput) phoneInput.value = "+998 ";
    });
  }
}

function showSuccessModal(leadData) {
  const modal = document.getElementById("success-modal");
  const details = document.getElementById("success-lead-details");

  if (details) {
    details.innerHTML = `
      <div class="text-left text-xs bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 space-y-1.5 text-slate-300">
        <div><strong class="text-white">Mijoz:</strong> ${leadData.name}</div>
        <div><strong class="text-white">Telefon:</strong> ${leadData.phone}</div>
        <div><strong class="text-white">Kompaniya:</strong> ${leadData.company}</div>
        <div><strong class="text-white">Soha:</strong> ${leadData.businessType}</div>
        <div><strong class="text-white">Tanlangan Tizimlar:</strong> <span class="text-sky-400 font-semibold">${leadData.systems}</span></div>
      </div>
    `;
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
}

function closeSuccessModal() {
  const modal = document.getElementById("success-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "auto";
  }
  AudioEngine.playClick();
}

window.closeSuccessModal = closeSuccessModal;


// ==========================================
// 7. Audio Mute Toggle & Mobile Nav
// ==========================================
function initNavAndAudioToggle() {
  const audioBtn = document.getElementById("sound-toggle-btn");
  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      const isEnabled = AudioEngine.toggle();
      audioBtn.innerHTML = isEnabled 
        ? `<i data-lucide="volume-2" class="w-4 h-4 text-sky-400"></i><span class="hidden sm:inline text-xs text-slate-300">Ovoz: Yoqilgan</span>`
        : `<i data-lucide="volume-x" class="w-4 h-4 text-slate-500"></i><span class="hidden sm:inline text-xs text-slate-500">Ovoz: O'chirilgan</span>`;
      if (window.lucide) window.lucide.createIcons();
    });
  }

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      AudioEngine.playClick();
      mobileMenu.classList.toggle("hidden");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }
}


// ==========================================
// 8. Particle Canvas Background (Subtle)
// ==========================================
function initParticleCanvas() {
  const canvas = document.getElementById("hero-particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.size = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 40; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();
}


// ==========================================
// Initialization on DOM Ready
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  init3DTilt();
  initRoiCalculator();
  initIndustryTabs();
  initLeadForm();
  initNavAndAudioToggle();
  initParticleCanvas();

  // Initialize simulator
  if (window.IntegrationSimulator) {
    window.simulatorInstance = new window.IntegrationSimulator();
  }
});
