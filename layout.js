(function () {
  const currentPage = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  const isHome = currentPage === "" || currentPage === "index.html";

  const navItems = [
    {
      key: "products",
      label: "Về Sản Phẩm",
      href: "./",
      match: ["", "index.html", "d2-6", "d2-6.html", "d4-1", "d4-1.html"],
    },
    {
      key: "about",
      label: "Về chúng tôi",
      href: "./about",
      match: ["about", "about.html"],
    },
    {
      key: "partners",
      label: "Về Đối Tác",
      href: "./partners",
      match: ["partners", "partners.html"],
    },
  ];
  const activeCls =
    "bg-[#0B2863]/10 text-[#0B2863] font-bold ring-1 ring-[#0B2863]/20";
  const idleCls = "text-slate-700 hover:bg-[#0B2863]/10 hover:text-[#0B2863]";

  function renderDesktopNav() {
    return navItems
      .map((item) => {
        const active = item.match.includes(currentPage);
        return `
          <a
            href="${item.href}"
            data-nav-link="${item.key}"
            ${active ? 'aria-current="page"' : ""}
            class="nav-link min-w-[122px] text-center whitespace-nowrap px-4 py-2.5 rounded-lg transition-all ${active ? activeCls : idleCls}"
          >
            ${item.label}
          </a>`;
      })
      .join("");
  }

  function renderMobileNav() {
    return navItems
      .map((item) => {
        const active = item.match.includes(currentPage);
        return `
          <a
            href="${item.href}"
            data-nav-link="${item.key}"
            ${active ? 'aria-current="page"' : ""}
            class="nav-link block px-3 py-2.5 rounded-lg transition-colors ${active ? activeCls : idleCls}"
          >
            ${item.label}
          </a>`;
      })
      .join("");
  }

  const headerHTML = `
    <header class="sticky top-0 z-40 bg-white text-slate-900 border-b border-slate-200 shadow-sm">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
        <a href="./index.html" class="flex items-center shrink-0" aria-label="Trang chủ FASTGO">
          <img src="./assets/logo-fastgo.jpg" alt="FASTGO" class="h-10 sm:h-11 w-auto object-contain" />
        </a>

        <nav class="hidden md:flex items-center gap-2 lg:gap-3 text-sm font-semibold" aria-label="Điều hướng chính">
          ${renderDesktopNav()}
          <button
            type="button"
            data-open-popup
            class="ml-2 whitespace-nowrap px-5 py-2.5 rounded-lg bg-[#F37021] text-white font-semibold shadow-sm hover:bg-[#d95f18] transition-all cursor-pointer"
          >
            Đăng ký nhận tư vấn
          </button>
        </nav>

        <button
          id="mobileMenuBtn"
          type="button"
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-100"
          aria-expanded="false"
          aria-controls="mobileNav"
          aria-label="Mở menu điều hướng"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <nav
        id="mobileNav"
        class="hidden md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5 text-sm font-semibold shadow-lg"
        aria-label="Menu di động"
      >
        ${renderMobileNav()}
        <button
          type="button"
          data-open-popup
          class="w-full mt-2 px-4 py-2.5 rounded-lg bg-[#F37021] text-white text-center font-semibold hover:bg-[#d95f18] transition-colors cursor-pointer"
        >
          Đăng ký nhận tư vấn
        </button>
      </nav>
    </header>`;

  const footerHTML = `
    <footer class="bg-[#0B2863] text-white text-xs sm:text-sm py-5 border-t border-white/10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div class="space-y-0.5">
          <p class="font-bold tracking-wide">CÔNG TY CỔ PHẦN TƯ VẤN DU HỌC TOÀN CẦU FASTGO</p>
          <p class="text-white/80">
            VA03B-6 Villa Hoàng Thành, Khu Đô Thị Mới Mỗ Lao, Tổ 12, Phường Đại Mỗ, Thành phố Hà Nội, Việt Nam
          </p>
        </div>
        <a
          href="https://www.facebook.com/duhoctoancaufastgo"
          target="_blank"
          rel="noopener noreferrer"
          class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-[#F37021] text-white font-semibold transition-colors"
        >
          Fanpage Facebook
        </a>
      </div>
    </footer>`;

  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.classList.contains("hidden");
      mobileNav.classList.toggle("hidden", isOpen);
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  if (isHome) {
    const navLinks = document.querySelectorAll("[data-nav-link]");
    function syncHashNav() {
      const hashKey = (window.location.hash || "#products").replace("#", "");
      navLinks.forEach((link) => {
        const isMatch = link.dataset.navLink === hashKey;
        link.className = link.className
          .split(" ")
          .filter(
            (c) =>
              ![
                "bg-[#0B2863]/10",
                "text-[#0B2863]",
                "font-bold",
                "ring-1",
                "ring-[#0B2863]/20",
                "text-slate-700",
              ].includes(c),
          )
          .join(" ");
        link.classList.add(
          ...(isMatch ? activeCls.split(" ") : ["text-slate-700"]),
        );
        if (isMatch) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    }
    window.addEventListener("hashchange", syncHashNav);
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileNav) {
          mobileNav.classList.add("hidden");
          mobileMenuBtn?.setAttribute("aria-expanded", "false");
        }
      });
    });
  }
})();
