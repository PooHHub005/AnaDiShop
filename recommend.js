// recommend.js
// รายการเรื่องทั้งหมด (ใช้ชุดเดียวกับหน้าแรก)
const ALL_STORIES = [
  { id: 1, title: "คืนที่ดาวตก",      file: "story1.html",  img: "story1.jpg" },
  { id: 2, title: "ทุ่งดอกเดซี่",     file: "story2.html",  img: "story2.jpg" },
  { id: 3, title: "สายฝนกลางเมือง",  file: "story3.html",  img: "story3.jpg" },
  { id: 4, title: "โต๊ะไม้สีอุ่น",    file: "story4.html",  img: "story4.jpg" },
  { id: 5, title: "สายกีตาร์ยามเย็น", file: "story5.html",  img: "story5.jpg" },
  { id: 6, title: "รอยยิ้มเจ้าหมา",   file: "story6.html",  img: "story6.jpg" },
  { id: 7, title: "ทางเดินยาวในโรงเรียนร้าง", file: "story7.html", img: "story7.jpg" },
  { id: 8, title: "ร่างดินสอ",        file: "story8.html",  img: "story8.jpg" },
  { id: 9, title: "ทุ่งดอกไม้ม่วง",   file: "story9.html",  img: "story9.jpg" },
  { id: 10,title: "หน้ากากปริศนา",    file: "story10.html", img: "story10.jpg" },
];

// สุ่มลำดับ array
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

/**
 * currentId  = id เรื่องที่อ่านอยู่ (จะไม่แนะนำตัวเอง)
 * maxItems   = จำนวนการ์ดสูงสุดที่จะแสดง
 */
function initRecommendCarousel(currentId, maxItems = 8){
  const track   = document.getElementById("recommend-strip");
  const prevBtn = document.querySelector(".works-prev");
  const nextBtn = document.querySelector(".works-next");

  if (!track || !prevBtn || !nextBtn) return;

  // 1) คัดเรื่องอื่นที่ไม่ใช่เรื่องนี้ แล้วสุ่ม
  const others = ALL_STORIES.filter(s => s.id !== currentId);
  const list   = shuffle(others).slice(0, maxItems);

  // 2) เติมการ์ดลงแถบ
  track.innerHTML = "";
  list.forEach(s => {
    const card = document.createElement("div");
    card.className = "recommend-card";
    card.innerHTML = `
      <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none'">
      <div class="recommend-card-body">
        <p class="recommend-card-title">${s.title}</p>
        <p class="recommend-card-sub">คลิกเพื่ออ่านต่อ...</p>
      </div>
    `;
    card.addEventListener("click", () => {
      window.location.href = s.file;
    });
    track.appendChild(card);
  });

  // 3) ปุ่มเลื่อนซ้าย/ขวา
  function getScrollAmount(){
    const firstCard = track.querySelector(".recommend-card");
    if (!firstCard) return 0;
    const rect = firstCard.getBoundingClientRect();
    return rect.width + 12; // ความกว้างการ์ด + gap
  }

  prevBtn.addEventListener("click", () => {
    const dist = getScrollAmount() * 2 || 300;
    track.scrollBy({ left: -dist, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    const dist = getScrollAmount() * 2 || 300;
    track.scrollBy({ left: dist, behavior: "smooth" });
  });
}

// ให้เรียกได้จาก <script> ในหน้า html
window.initRecommendCarousel = initRecommendCarousel;
