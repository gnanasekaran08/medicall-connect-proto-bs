/**
 * Shared navbar + footer. Expects <div id="site-navbar"></div> and <div id="site-footer"></div>.
 * Set on <body>: data-assets="" for site root pages, data-assets="../" for exhibitor/* pages.
 * Optional: data-page="home|search|about|..." for active link styling.
 */
(function () {
  function prefix() {
    return document.body.getAttribute("data-assets") || "";
  }
  function h(path) {
    return prefix() + path;
  }

  function readList(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function mountNavbar() {
    var el = document.getElementById("site-navbar");
    if (!el) return;
    var page = document.body.getAttribute("data-page") || "";
    var compareN = readList("medicall_compare").length;
    var shortN = readList("medicall_shortlist").length;

    el.innerHTML =
      '<nav class="navbar navbar-expand-lg navbar-light border-bottom navbar-sticky sticky-top z-3">' +
      '<div class="container">' +
      '<a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="' +
      h("index.html") +
      '">' +
      '<img src="' +
      h("assets/img/medicall-logo.png") +
      '" alt="Medicall" height="36">' +
      '<span>Medi<span class="text-primary">call</span></span></a>' +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">' +
      '<span class="navbar-toggler-icon"></span></button>' +
      '<div class="collapse navbar-collapse" id="mainNav">' +
      '<form class="d-flex mx-lg-3 my-2 my-lg-0 flex-grow-1" action="' +
      h("search.html") +
      '" method="get" role="search">' +
      '<div class="input-group w-100" style="max-width:520px">' +
      '<input type="search" name="q" class="form-control rounded-start-pill ps-3" placeholder="Search products or exhibitors…" aria-label="Search">' +
      '<button class="btn btn-primary rounded-end-pill px-4" type="submit">Search</button></div></form>' +
      '<ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">' +
      '<li class="nav-item"><a class="nav-link ' +
      (page === "search" ? "active fw-semibold" : "") +
      '" href="' +
      h("search.html?expo=Chennai+2026") +
      '">Chennai 2026</a></li>' +
      '<li class="nav-item dropdown">' +
      '<a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Categories</a>' +
      '<ul class="dropdown-menu dropdown-menu-end shadow" style="max-height:70vh;overflow:auto;min-width:280px">' +
      (window.MEDICALL_DATA
        ? window.MEDICALL_DATA.categories
            .map(function (c) {
              return (
                '<li><a class="dropdown-item" href="' +
                h("search.html?category=" + encodeURIComponent(c)) +
                '">' +
                c +
                "</a></li>"
              );
            })
            .join("")
        : "") +
      '<li><hr class="dropdown-divider"></li>' +
      '<li><a class="dropdown-item fw-semibold text-primary" href="' +
      h("search.html") +
      '">View all categories</a></li></ul></li>' +
      '<li class="nav-item dropdown">' +
      '<a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Editions</a>' +
      '<ul class="dropdown-menu dropdown-menu-end shadow">' +
      (window.MEDICALL_DATA
        ? window.MEDICALL_DATA.expoEditions
            .map(function (e) {
              return (
                '<li><a class="dropdown-item" href="' +
                h("search.html?expo=" + encodeURIComponent(e.name)) +
                '">' +
                e.name +
                "</a></li>"
              );
            })
            .join("")
        : "") +
      "</ul></li>" +
      '<li class="nav-item"><a class="nav-link ' +
      (page === "hub" ? "active" : "") +
      '" href="' +
      h("knowledge-hub.html") +
      '">K-Hub</a></li>' +
      '<li class="nav-item"><a class="nav-link ' +
      (page === "about" ? "active" : "") +
      '" href="' +
      h("about.html") +
      '">About</a></li>' +
      '<li class="nav-item"><a class="nav-link ' +
      (page === "faq" ? "active" : "") +
      '" href="' +
      h("faq.html") +
      '">FAQ</a></li>' +
      '<li class="nav-item"><a class="nav-link position-relative" href="' +
      h("profile.html") +
      '" title="Shortlist">' +
      '<span aria-hidden="true">♥</span> Shortlist' +
      (shortN
        ? ' <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">' +
          shortN +
          "</span>"
        : "") +
      "</a></li>" +
      '<li class="nav-item"><a class="nav-link btn btn-sm ' +
      (compareN ? "btn-primary" : "btn-outline-secondary") +
      " ms-lg-1\" href=\"" +
      h("compare.html") +
      '">Compare' +
      (compareN ? ' <span class="badge text-bg-light text-dark">' + compareN + "</span>" : "") +
      "</a></li>" +
      '<li class="nav-item"><a class="btn btn-outline-secondary btn-sm ms-lg-2" href="' +
      h("exhibitor/index.html") +
      '">Exhibitor Login</a></li>' +
      '<li class="nav-item ms-lg-2"><a class="btn btn-primary btn-sm rounded-circle fw-bold" style="width:2.25rem;height:2.25rem;line-height:2rem" href="' +
      h("profile.html") +
      '" title="Profile">AR</a></li>' +
      "</ul></div></div></nav>";
  }

  function mountFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.innerHTML =
      '<footer class="bg-dark text-white-50 mt-5">' +
      '<div class="container py-5">' +
      '<div class="row g-4">' +
      '<div class="col-md-4">' +
      '<div class="d-flex align-items-center gap-2 mb-3">' +
      '<img src="' +
      h("assets/img/medicall-logo.png") +
      '" alt="" height="36">' +
      '<span class="fs-5 fw-bold text-white">Medi<span class="text-primary">call</span></span></div>' +
      "<p class=\"small\">India's leading curated B2B discovery platform for medical equipment.</p></div>" +
      '<div class="col-md-2">' +
      '<h6 class="text-white text-uppercase small fw-bold mb-3">Quick links</h6>' +
      '<ul class="list-unstyled small">' +
      '<li><a class="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="' +
      h("search.html") +
      '">Browse products</a></li>' +
      '<li><a class="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="' +
      h("search.html?tab=exhibitors") +
      '">Browse exhibitors</a></li>' +
      '<li><a class="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="' +
      h("knowledge-hub.html") +
      '">Knowledge Hub</a></li>' +
      '<li><a class="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="' +
      h("about.html") +
      '">About Us</a></li></ul></div>' +
      '<div class="col-md-3">' +
      '<h6 class="text-white text-uppercase small fw-bold mb-3">Expo editions</h6>' +
      '<ul class="list-unstyled small">' +
      '<li><a class="link-light" href="' +
      h("search.html?expo=Chennai+2026") +
      '">Chennai 2026</a></li>' +
      '<li><a class="link-light" href="' +
      h("search.html?expo=Delhi+2025") +
      '">Delhi 2025</a></li>' +
      '<li><a class="link-light" href="' +
      h("search.html?expo=Chennai+2024") +
      '">Chennai 2024</a></li></ul></div>' +
      '<div class="col-md-3">' +
      '<h6 class="text-white text-uppercase small fw-bold mb-3">Contact</h6>' +
      '<ul class="list-unstyled small">' +
      "<li>info@medicall.in</li><li>+91 44 2345 6789</li><li>Chennai, India</li></ul></div></div>" +
      '<hr class="border-secondary my-4">' +
      '<p class="small text-center mb-0">© 2026 Medicall. All rights reserved.</p></div></footer>';
  }

  function ensureBootstrapIcons() {
    if (document.querySelector("link[data-medicall-icons]")) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";
    l.setAttribute("data-medicall-icons", "1");
    document.head.appendChild(l);
  }

  function liftHelpFab() {
    var fab = document.getElementById("medicall-help-fab");
    if (!fab) return;
    var n = readList("medicall_compare").length;
    fab.style.bottom = n ? "5.75rem" : "1rem";
  }

  function mountHelpWidget() {
    if (document.body.getAttribute("data-no-help") === "true") return;
    if (document.getElementById("medicall-help-fab")) return;
    ensureBootstrapIcons();
    var wrap = document.createElement("div");
    wrap.innerHTML =
      '<button type="button" id="medicall-help-fab" class="btn btn-primary rounded-pill shadow-lg position-fixed end-0 me-3 d-flex align-items-center gap-2 fw-semibold" style="bottom:1rem;z-index:1080" data-bs-toggle="modal" data-bs-target="#medicallHelpModal">' +
      '<i class="bi bi-question-circle fs-5"></i><span class="d-none d-md-inline pe-1">Need any help?</span></button>' +
      '<div class="modal fade" id="medicallHelpModal" tabindex="-1" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered"><div class="modal-content rounded-4">' +
      '<div class="modal-header border-0 pb-0"><h2 class="modal-title h5">Need any help?</h2><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>' +
      '<div class="modal-body pt-2"><p class="small text-muted">Leave your details — our team will reach out (prototype).</p>' +
      '<input type="text" class="form-control mb-2" placeholder="Your name" id="helpName">' +
      '<input type="text" class="form-control mb-2" placeholder="Email or phone" id="helpContact">' +
      '<textarea class="form-control mb-3" rows="3" placeholder="How can we help you?" id="helpMsg"></textarea>' +
      '<button type="button" class="btn btn-primary w-100 rounded-pill" id="helpSubmit"><i class="bi bi-send me-1"></i>Submit</button>' +
      '<div class="alert alert-success mt-3 d-none" id="helpThanks" role="alert">Thank you! A team member will contact you shortly.</div></div></div></div></div>';
    document.body.appendChild(wrap);
    liftHelpFab();
    window.addEventListener("medicall-storage", liftHelpFab);
    var submitBtn = document.getElementById("helpSubmit");
    if (!submitBtn) return;
    submitBtn.addEventListener("click", function () {
      document.getElementById("helpThanks").classList.remove("d-none");
      setTimeout(function () {
        var elModal = document.getElementById("medicallHelpModal");
        var inst = typeof bootstrap !== "undefined" && elModal ? bootstrap.Modal.getInstance(elModal) : null;
        if (inst) inst.hide();
        document.getElementById("helpThanks").classList.add("d-none");
        document.getElementById("helpName").value = "";
        document.getElementById("helpContact").value = "";
        document.getElementById("helpMsg").value = "";
      }, 2200);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountNavbar();
    mountFooter();
    mountHelpWidget();
  });
})();
