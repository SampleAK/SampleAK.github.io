(() => {
  "use strict";
  document.documentElement.classList.add("is-js");

  /* ---------- ヘッダー：スクロールで背景を付ける ---------- */
  // ページ上部200px地点に目印を置き、それが画面外に出たら背景を付ける
  const header = document.getElementById("header");
  const sentinel = document.createElement("div");
  sentinel.style.cssText =
    "position:absolute;top:200px;left:0;width:1px;height:1px;pointer-events:none;";
  document.body.prepend(sentinel);
  const setScrolled = (on) => header.classList.toggle("is-scrolled", on);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    }).observe(sentinel);
  }
  window.addEventListener("scroll", () => setScrolled(window.scrollY > 200), {
    passive: true,
  });
  setScrolled(window.scrollY > 200);

  /* ---------- メニュー開閉 ---------- */
  const gnav = document.getElementById("gnav");
  const openBtn = document.getElementById("menuOpen");
  const closeBtn = document.getElementById("menuClose");

  const setMenu = (open) => {
    gnav.classList.toggle("is-open", open);
    gnav.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-menu-open", open);
    (open ? closeBtn : openBtn).focus({ preventScroll: true });
  };
  openBtn.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  gnav
    .querySelectorAll('a[href^="#"]')
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && gnav.classList.contains("is-open"))
      setMenu(false);
  });

  /* ---------- スクロールでフェードイン ---------- */
  const targets = document.querySelectorAll(".js-fade");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-show");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("is-show"));
  }

  /* ---------- 温泉ギャラリー：無限ループ ---------- */
  const track = document.getElementById("galleryTrack");
  if (track) {
    const items = Array.from(track.children);
    items.forEach((li) => {
      const clone = li.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelector("img").alt = "";
      track.appendChild(clone);
    });
    // 1セット分（画像500px + 余白50px）× 枚数 だけ流してループさせる
    const setLoop = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 50;
      const distance = items.reduce((sum, li) => sum + li.offsetWidth + gap, 0);
      track.style.setProperty("--loop-distance", `-${distance}px`);
    };
    setLoop();
    window.addEventListener("resize", setLoop);
  }

  /* ---------- 動きを減らす設定の方へ ---------- */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach((el) => el.classList.add("is-show"));
    if (track) track.style.animation = "none";
  }
})();
