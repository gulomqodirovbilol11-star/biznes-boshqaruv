/**
 * NEXUS AUTOMATION - Integration Flow Simulator
 * Visualizes POS -> WMS -> 1C -> CRM -> ERP -> SCM interconnected architecture
 */

class IntegrationSimulator {
  constructor() {
    this.currentStep = 0;
    this.isPlaying = false;
    this.timer = null;
    this.steps = [
      {
        id: "step-1",
        activeNode: "node-pos",
        targetNode: "node-wms",
        title: "1-Bosqich: POS Kassada Savdo Amalga Oshdi",
        system: "POS Kassa Tizimi",
        badge: "01. Savdo boshlanishi",
        badgeColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
        message: "Xaridor do'kondan 1,200,000 UZS ga tovar xarid qildi. Click QR orqali to'lov 2 soniyada o'tdi va fiskal chek chop etildi.",
        payload: {
          event: "SALE_COMPLETED",
          receiptId: "#4892",
          amount: "1,200,000 UZS",
          paymentType: "CLICK_QR_FISCAL",
          items: ["SKU-84920 (1 dona)"]
        }
      },
      {
        id: "step-2",
        activeNode: "node-wms",
        targetNode: "node-1c",
        title: "2-Bosqich: WMS Omborda Tovar Qoldig'i Kamaytirildi",
        system: "WMS Omborxona Tizimi",
        badge: "02. Zaxira hisobi",
        badgeColor: "text-purple-400 border-purple-500/40 bg-purple-500/10",
        message: "WMS tizimi xabarni qabul qildi va A-zonadagi 14-yacheykadan mahsulotni chiqardi. Tovar qoldig'i real vaqtda yangilandi.",
        payload: {
          event: "STOCK_DEDUCTED",
          sku: "SKU-84920",
          location: "Zone-A / Cell-14",
          newQuantity: "24 dona qoldi",
          status: "SYNC_OK"
        }
      },
      {
        id: "step-3",
        activeNode: "node-1c",
        targetNode: "node-crm",
        title: "3-Bosqich: 1C da Buxgalteriya Provodkalari Shakllandi",
        system: "1C:Buxgalteriya & Soliq",
        badge: "03. Soliq & Moliyaviy hisob",
        badgeColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
        message: "Didox va Soliq.uz ga fiskal chek ma'lumotlari uzatildi. Buxgalteriya balansida tushum, QQS va tovar tan-narxi provodkasi avtomatik yozildi.",
        payload: {
          event: "ACCOUNTING_ENTRY",
          debit: "5110 (Hisob-kitob hisobvarag'i)",
          credit: "9010 (Sotishdan daromad)",
          didoxStatus: "Elektron chek tasdiqlandi"
        }
      },
      {
        id: "step-4",
        activeNode: "node-crm",
        targetNode: "node-erp",
        title: "4-Bosqich: CRM da Mijoz Tarixi va Keshbek Yangilandi",
        system: "CRM Tizimi",
        badge: "04. Mijozlar sodiqligi",
        badgeColor: "text-rose-400 border-rose-500/40 bg-rose-500/10",
        message: "Xaridor profiliga xarid summasi biriktirildi. 3% (36,000 UZS) keshbek hisoblandi va mijozga 'Xaridingiz uchun rahmat!' SMS yuborildi.",
        payload: {
          event: "CUSTOMER_REWARD",
          customer: "Sardor Alimov (+998 90 *** ** 45)",
          cashbackEarned: "36,000 UZS",
          smsStatus: "Delivered (PlayMobile API)"
        }
      },
      {
        id: "step-5",
        activeNode: "node-erp",
        targetNode: "node-scm",
        title: "5-Bosqich: ERP Boshqaruv Panelida Jonli Natija Aks Etdi",
        system: "ERP & Rahbar Paneli",
        badge: "05. Rahbariyat P&L tahlili",
        badgeColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
        message: "Korxona rahbarining mobil kabinetida kunlik sof foyda, rentabellik va umumiy kassa balansi grafigi bir soniyada ko'tarildi.",
        payload: {
          event: "DASHBOARD_UPDATED",
          dailyRevenue: "148,250,000 UZS (+14%)",
          grossMargin: "34.8%",
          ceoDigest: "Push notification sent"
        }
      },
      {
        id: "step-6",
        activeNode: "node-scm",
        targetNode: "node-pos",
        title: "6-Bosqich: SCM Tizimi Yetkazib Beruvchiga Avto-Xarid Yubordi",
        system: "SCM Ta'minot Zanjiri",
        badge: "06. Avtomatik to'ldirish",
        badgeColor: "text-cyan-400 border-cyan-500/40 bg-cyan-500/10",
        message: "Ombordagi qoldiq kritik me'yordan (25 dona) pastga tushgani uchun, SCM zavodga avtomatik 100 dona yangi partiyaga xarid buyurtmasini yubordi.",
        payload: {
          event: "PURCHASE_ORDER_GENERATED",
          supplier: "Textile Factory LLC",
          quantity: "100 dona",
          expectedDelivery: "Ertaga 11:00"
        }
      }
    ];

    this.init();
  }

  init() {
    this.renderControls();
    this.showStep(0);
  }

  renderControls() {
    const playBtn = document.getElementById("sim-play-btn");
    const nextBtn = document.getElementById("sim-next-btn");
    const prevBtn = document.getElementById("sim-prev-btn");

    if (playBtn) {
      playBtn.addEventListener("click", () => this.togglePlay());
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        this.pause();
        this.nextStep();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        this.pause();
        this.prevStep();
      });
    }

    // Node click handlers
    const nodes = document.querySelectorAll(".flow-node");
    nodes.forEach(node => {
      node.addEventListener("click", (e) => {
        const nodeId = node.getAttribute("data-node-id");
        this.handleNodeClick(nodeId);
      });
    });
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    this.isPlaying = true;
    const playBtn = document.getElementById("sim-play-btn");
    if (playBtn) {
      playBtn.innerHTML = `
        <i data-lucide="pause" class="w-4 h-4"></i>
        <span>Pauza</span>
      `;
      if (window.lucide) window.lucide.createIcons();
    }

    if (window.AudioEngine) {
      window.AudioEngine.playSuccess();
    }

    this.timer = setInterval(() => {
      this.nextStep();
    }, 3500);
  }

  pause() {
    this.isPlaying = false;
    clearInterval(this.timer);
    const playBtn = document.getElementById("sim-play-btn");
    if (playBtn) {
      playBtn.innerHTML = `
        <i data-lucide="play" class="w-4 h-4"></i>
        <span>Jonli Simulyatsiyani Boshlash</span>
      `;
      if (window.lucide) window.lucide.createIcons();
    }
  }

  nextStep() {
    this.currentStep = (this.currentStep + 1) % this.steps.length;
    this.showStep(this.currentStep);
  }

  prevStep() {
    this.currentStep = (this.currentStep - 1 + this.steps.length) % this.steps.length;
    this.showStep(this.currentStep);
  }

  showStep(index) {
    this.currentStep = index;
    const step = this.steps[index];

    // Highlight nodes
    document.querySelectorAll(".flow-node").forEach(node => {
      node.classList.remove("node-active", "ring-2", "ring-sky-400", "scale-105");
      node.classList.add("opacity-60");
    });

    const activeEl = document.getElementById(step.activeNode);
    if (activeEl) {
      activeEl.classList.remove("opacity-60");
      activeEl.classList.add("node-active", "ring-2", "ring-sky-400", "scale-105");
    }

    // Play subtle audio tick
    if (window.AudioEngine) {
      window.AudioEngine.playBeep(440 + index * 60, 0.08);
    }

    // Update log display
    const badgeEl = document.getElementById("sim-badge");
    const titleEl = document.getElementById("sim-title");
    const descEl = document.getElementById("sim-desc");
    const jsonEl = document.getElementById("sim-json");
    const progressEl = document.getElementById("sim-progress-bar");

    if (badgeEl) {
      badgeEl.className = `px-3 py-1 text-xs font-semibold rounded-full border ${step.badgeColor}`;
      badgeEl.textContent = step.badge;
    }
    if (titleEl) titleEl.textContent = step.title;
    if (descEl) descEl.textContent = step.message;
    if (jsonEl) {
      jsonEl.textContent = JSON.stringify(step.payload, null, 2);
    }
    if (progressEl) {
      const percentage = ((index + 1) / this.steps.length) * 100;
      progressEl.style.width = `${percentage}%`;
    }

    // Update step counter pill
    const stepCounter = document.getElementById("sim-step-counter");
    if (stepCounter) {
      stepCounter.textContent = `${index + 1} / ${this.steps.length}`;
    }
  }

  handleNodeClick(nodeId) {
    const stepIndex = this.steps.findIndex(s => s.activeNode === nodeId);
    if (stepIndex !== -1) {
      this.pause();
      this.showStep(stepIndex);
    }
  }
}

window.IntegrationSimulator = IntegrationSimulator;
