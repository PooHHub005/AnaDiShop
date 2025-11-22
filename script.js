// ==========================
// รายการเรื่อง (แก้ชื่อ-พาธ-รูปได้ตามจริง)
// ==========================
const stories = [
  { id: 1,  title: "เรื่องลับที่ 1",  file: "story1.html",  img: "story1.jpg",  price: 40 },
  { id: 2,  title: "เรื่องลับที่ 2",  file: "story2.html",  img: "story2.jpg",  price: 45 },
  { id: 3,  title: "เรื่องลับที่ 3",  file: "story3.html",  img: "story3.jpg",  price: 50 },
  { id: 4,  title: "เรื่องลับที่ 4",  file: "story4.html",  img: "story4.jpg",  price: 60 },
  { id: 5,  title: "เรื่องลับที่ 5",  file: "story5.html",  img: "story5.jpg",  price: 45 },
  { id: 6,  title: "เรื่องลับที่ 6",  file: "story6.html",  img: "story6.jpg",  price: 50 },
  { id: 7,  title: "เรื่องลับที่ 7",  file: "story7.html",  img: "story7.jpg",  price: 40 },
  { id: 8,  title: "เรื่องลับที่ 8",  file: "story8.html",  img: "story8.jpg",  price: 55 },
  { id: 9,  title: "เรื่องลับที่ 9",  file: "story9.html",  img: "story9.jpg",  price: 60 },
  { id: 10, title: "เรื่องลับที่ 10", file: "story10.html", img: "story10.jpg", price: 50 },

  { id: 11, title: "เรื่องลับที่ 11", file: "Story11.html", img: "Story11.png", price: 45 },
  { id: 12, title: "เรื่องลับที่ 12", file: "Story12.html", img: "Story12.png", price: 50 },
  { id: 13, title: "เรื่องลับที่ 13", file: "Story13.html", img: "Story13.png", price: 55 },
  { id: 14, title: "เรื่องลับที่ 14", file: "Story14.html", img: "Story14.png", price: 60 },
  { id: 15, title: "เรื่องลับที่ 15", file: "Story15.html", img: "Story15.png", price: 40 },
  { id: 16, title: "เรื่องลับที่ 16", file: "Story16.html", img: "Story16.png", price: 45 },
  { id: 17, title: "เรื่องลับที่ 17", file: "Story17.html", img: "Story17.png", price: 50 },
  { id: 18, title: "เรื่องลับที่ 18", file: "Story18.html", img: "Story18.png", price: 55 },
  { id: 19, title: "เรื่องลับที่ 19", file: "Story19.html", img: "Story19.png", price: 60 },
  { id: 20, title: "เรื่องลับที่ 20", file: "Story20.html", img: "Story20.png", price: 40 },

  { id: 21, title: "เรื่องลับที่ 21", file: "story21.html", img: "story21.jpg", price: 45 },
  { id: 22, title: "เรื่องลับที่ 22", file: "story22.html", img: "story22.jpg", price: 50 },
  { id: 23, title: "เรื่องลับที่ 23", file: "story23.html", img: "story23.jpg", price: 55 },
  { id: 24, title: "เรื่องลับที่ 24", file: "story24.html", img: "story24.jpg", price: 60 },
  { id: 25, title: "เรื่องลับที่ 25", file: "story25.html", img: "story25.jpg", price: 40 },
  { id: 26, title: "เรื่องลับที่ 26", file: "story26.html", img: "story26.jpg", price: 45 },
  { id: 27, title: "เรื่องลับที่ 27", file: "story27.html", img: "story27.jpg", price: 50 },
  { id: 28, title: "เรื่องลับที่ 28", file: "story28.html", img: "story28.jpg", price: 55 },
  { id: 29, title: "เรื่องลับที่ 29", file: "story29.html", img: "story29.jpg", price: 60 },
  { id: 30, title: "เรื่องลับที่ 30", file: "story30.html", img: "story30.jpg", price: 50 },
];

// ==========================
// สถานะเรื่องที่ปลดล็อคแล้ว (เก็บใน localStorage)
// ==========================
const STORAGE_KEY = "aandi_purchased";

let purchased = [];
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  try {
    purchased = JSON.parse(saved);
  } catch (e) {
    purchased = [];
  }
}

function savePurchased() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(purchased));
}

function isPurchased(id) {
  return purchased.includes(id);
}

// ==========================
// Render การ์ดเรื่องสั้นในกริด
// ==========================
function renderStories() {
  const grid = document.getElementById("story-grid");
  if (!grid) return;

  grid.innerHTML = "";

  stories.forEach((s) => {
    const purchasedFlag = isPurchased(s.id);

    const card = document.createElement("div");
    card.className = "story-card";

    card.innerHTML = `
      <div class="story-thumb">
        <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none'">
      </div>
      <div class="story-info">
        <h4>${s.title}</h4>
        <p class="story-price">${s.price} บาท</p>
        <p class="story-status ${purchasedFlag ? "unlocked" : "locked"}">
          ${purchasedFlag ? "ปลดล็อคแล้ว" : "ยังไม่ปลดล็อค"}
        </p>
        <button class="btn btn-primary btn-action">
          ${purchasedFlag ? "อ่านเลย" : "ปลดล็อค"}
        </button>
      </div>
    `;

    const btn = card.querySelector(".btn-action");
    btn.addEventListener("click", () => {
      if (isPurchased(s.id)) {
        // ถ้าซื้อแล้ว → เปิดอ่าน
        window.location.href = s.file;
      } else {
        // ยังไม่ซื้อ → เปิด modal
        openPaymentModal(s.id);
      }
    });

    // คลิกที่การ์ด (ไม่ใช่ปุ่ม) ถ้าปลดล็อคแล้ว → อัพเดต feature ด้านบน
    card.addEventListener("click", (e) => {
      if (e.target.tagName.toLowerCase() === "button") return;
      if (isPurchased(s.id)) {
        updateFeatureStory(s);
      }
    });

    grid.appendChild(card);
  });
}

// ==========================
// ส่วน Feature ด้านบน + แนะนำแบบสุ่ม
// ==========================
function updateFeatureStory(s) {
  const img = document.getElementById("feature-img");
  const title = document.getElementById("feature-title");
  const sub = document.getElementById("feature-sub");
  if (!img || !title || !sub) return;

  img.src = s.img;
  title.textContent = "แนะนำ";
  sub.textContent = isPurchased(s.id)
    ? `${s.title} (ปลดล็อคแล้ว)`
    : `${s.title} (ยังไม่ปลดล็อค – คลิกเพื่อปลดล็อคหรืออ่าน)`;

  const feature = document.getElementById("feature");
  if (!feature) return;

  feature.onclick = () => {
    if (isPurchased(s.id)) {
      window.location.href = s.file;
    } else {
      openPaymentModal(s.id);
    }
  };
}

// เลือกเรื่องแนะนำแบบสุ่ม
function pickFeature() {
  const idx = Math.floor(Math.random() * stories.length);
  updateFeatureStory(stories[idx]);
}

// ปรับข้อความอธิบายเว็บ
document.addEventListener("DOMContentLoaded", () => {
  const desc = document.getElementById("desc-text");
  if (desc) {
    desc.textContent =
      "เว็บรวมเรื่องสั้นให้อ่านมากกว่า 30 เรื่อง ซื้อปลดล็อคทีละตอน แล้วอ่านฟิน ๆ ได้ที่ Aandi";
  }
});

// ==========================
// ระบบ MODAL ชำระเงิน / กรอกโค้ด
// ==========================

// โค้ดตัวอย่างปกติ (ต่อเรื่อง)
const VALID_SINGLE_CODES = ["AANDI40", "AANDI50"];
// โค้ดพิเศษปลดล็อคทุกเรื่องฟรี
const MASTER_CODE = "AANDI"; // ผู้ใช้พิมพ์ว่า AanDi ก็ได้, เราแปลงเป็นตัวใหญ่

let currentStoryId = null;

function openPaymentModal(storyId) {
  currentStoryId = storyId;
  const modal = document.getElementById("payment-modal");
  if (!modal) return;

  const story = stories.find((s) => s.id === storyId);
  if (!story) return;

  document.getElementById("pay-story-title").textContent = story.title;
  document.getElementById("pay-story-price").textContent = story.price;

  // reset tab / input
  setActiveTab("qr");
  const input = document.getElementById("code-input");
  const err = document.getElementById("code-error");
  if (input) input.value = "";
  if (err) err.textContent = "";

  modal.classList.remove("hidden");
}

function closePaymentModal() {
  const modal = document.getElementById("payment-modal");
  if (modal) modal.classList.add("hidden");
  currentStoryId = null;
}

function setActiveTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    if (btn.dataset.tab === tabName) btn.classList.add("active");
    else btn.classList.remove("active");
  });

  document.querySelectorAll(".tab-pane").forEach((pane) => {
    if (pane.id === "tab-" + tabName) pane.classList.add("active");
    else pane.classList.remove("active");
  });
}

// ปลดล็อคเรื่องปัจจุบัน
function unlockCurrentStory() {
  if (currentStoryId == null) return;

  if (!isPurchased(currentStoryId)) {
    purchased.push(currentStoryId);
    savePurchased();
  }
  const story = stories.find((s) => s.id === currentStoryId);
  if (story) {
    updateFeatureStory(story);
  }
  renderStories();
  closePaymentModal();
}

// ปลดล็อคทุกเรื่อง (ใช้โค้ด MASTER_CODE)
function unlockAllStories() {
  purchased = stories.map((s) => s.id);
  savePurchased();
  renderStories();
  pickFeature();
  closePaymentModal();
}

// ==========================
// Event listeners หลัก
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  // วาดกริด + เลือกเรื่องแนะนำ
  renderStories();
  pickFeature();

  // ปิด modal
  const closeBtn = document.getElementById("modal-close");
  const modal = document.getElementById("payment-modal");
  if (closeBtn) closeBtn.addEventListener("click", closePaymentModal);
  if (modal) {
    const backdrop = modal.querySelector(".modal-backdrop");
    if (backdrop) backdrop.addEventListener("click", closePaymentModal);
  }

  // ปุ่มเปลี่ยนแท็บ
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
  });

  // ปุ่มยืนยันจ่ายด้วย QR (ปลอม)
  const btnConfirmQr = document.getElementById("btn-confirm-qr");
  if (btnConfirmQr) {
    btnConfirmQr.addEventListener("click", () => {
      alert("ระบบชำระเงินจำลอง: ถือว่าชำระเงินสำเร็จแล้วครับ 🎉");
      unlockCurrentStory();
    });
  }

  // ปุ่มยืนยันโค้ด
  const btnConfirmCode = document.getElementById("btn-confirm-code");
  if (btnConfirmCode) {
    btnConfirmCode.addEventListener("click", () => {
      const input = document.getElementById("code-input");
      const errorEl = document.getElementById("code-error");
      const raw = (input.value || "").trim();

      if (!raw) {
        errorEl.textContent = "กรุณากรอกโค้ดก่อน";
        return;
      }

      const code = raw.toUpperCase();

      // โค้ดปลดล็อคทุกเรื่อง
      if (code === MASTER_CODE) {
        errorEl.textContent = "";
        alert("โค้ดพิเศษ! ปลดล็อคทุกเรื่องสั้นฟรีทั้งหมด 🎉");
        unlockAllStories();
        return;
      }

      // โค้ดปกติ (ต่อเรื่อง)
      if (!VALID_SINGLE_CODES.includes(code)) {
        errorEl.textContent = "โค้ดไม่ถูกต้อง หรือหมดอายุ";
        return;
      }

      errorEl.textContent = "";
      alert("ยืนยันโค้ดสำเร็จ! ปลดล็อคเรื่องนี้แล้ว 🎉");
      unlockCurrentStory();
    });
  }
});
