/** Shared helpers for static pages */
(function () {
  function escapeHtml(s) {
    if (!s) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Line above product name = sub-category (matches React ProductCard). */
  function productCardHtml(p, opts) {
    opts = opts || {};
    var prefix = opts.prefix || "";
    var wrapStart = opts.noCol ? "" : '<div class="col">';
    var wrapEnd = opts.noCol ? "" : "</div>";
    var label = (p.subCategory || p.category || "").toUpperCase();
    var rc = typeof p.reviewCount === "number" ? p.reviewCount : 0;
    var indian = p.origin === "Indian" && !p.badge;

    return (
      wrapStart +
      '<div class="card h-100 border rounded-4 shadow-sm overflow-hidden medicall-product-card">' +
      '<div class="position-relative">' +
      '<a href="' +
      prefix +
      "product.html?id=" +
      encodeURIComponent(p.id) +
      '" class="ratio ratio-4x3 bg-light d-flex align-items-center justify-content-center text-decoration-none text-muted user-select-none" style="background:linear-gradient(145deg,#f4f4f4,#fafafa)">' +
      '<span class="display-6 opacity-25">🏥</span></a>' +
      (p.badge
        ? '<span class="badge bg-primary position-absolute top-0 start-0 m-2 rounded-pill">' + escapeHtml(p.badge) + "</span>"
        : "") +
      (indian
        ? '<span class="badge rounded-pill medicall-made-in-india position-absolute top-0 start-0 m-2">MADE IN INDIA</span>'
        : "") +
      '<button type="button" class="btn btn-light border-0 bg-white bg-opacity-90 shadow-sm position-absolute top-0 end-0 m-2 rounded-circle medicall-shortlist-toggle p-0 d-flex align-items-center justify-content-center" style="width:34px;height:34px" data-id="' +
      escapeHtml(p.id) +
      '" data-name="' +
      escapeHtml(p.name) +
      '" title="Shortlist" aria-label="Shortlist">' +
      '<i class="bi bi-heart"></i></button></div>' +
      '<div class="card-body d-flex flex-column pt-2 pb-3 px-3">' +
      '<div class="medicall-subcat-label small fw-bold mb-1">' +
      escapeHtml(label) +
      "</div>" +
      '<h3 class="h6 fw-bold mb-1"><a class="stretched-link text-dark text-decoration-none" href="' +
      prefix +
      "product.html?id=" +
      encodeURIComponent(p.id) +
      '">' +
      escapeHtml(p.name) +
      "</a></h3>" +
      '<p class="small text-muted mb-1">by <a class="text-muted text-decoration-none position-relative" style="z-index:2" href="' +
      prefix +
      "vendor.html?id=" +
      encodeURIComponent(p.vendorId) +
      '">' +
      escapeHtml(p.vendor) +
      "</a></p>" +
      '<div class="small text-muted mb-2">' +
      '<span class="text-warning"><i class="bi bi-star-fill"></i></span> ' +
      p.rating.toFixed(1) +
      (rc ? ' <span class="text-muted">(' + rc + ")</span>" : "") +
      "</div>" +
      (p.hall
        ? '<div class="d-flex flex-wrap gap-1 mb-3">' +
          '<span class="badge rounded-pill medicall-badge-hall small">' +
          escapeHtml(p.hall) +
          '</span><span class="badge rounded-pill medicall-badge-stall small">' +
          escapeHtml("Stall " + p.stall) +
          "</span></div>"
        : '<div class="mb-3"></div>') +
      '<div class="d-flex gap-2 mt-auto">' +
      '<button type="button" class="btn btn-sm btn-outline-dark flex-grow-1 rounded-pill py-2 medicall-compare-toggle" data-id="' +
      escapeHtml(p.id) +
      '" data-name="' +
      escapeHtml(p.name) +
      '"><i class="bi bi-link-45deg"></i> Compare</button>' +
      '<a class="btn btn-sm btn-dark flex-grow-1 rounded-pill py-2 position-relative" style="z-index:2" href="' +
      prefix +
      "product.html?id=" +
      encodeURIComponent(p.id) +
      '">View</a></div></div></div>' +
      wrapEnd
    );
  }

  function vendorCardHtml(v, opts) {
    opts = opts || {};
    var prefix = opts.prefix || "";
    return (
      '<div class="col-md-6 col-lg-4">' +
      '<div class="card h-100 border shadow-sm">' +
      '<div class="card-body">' +
      '<div class="d-flex justify-content-between align-items-start mb-2">' +
      '<h3 class="h5 mb-0"><a href="' +
      prefix +
      "vendor.html?id=" +
      encodeURIComponent(v.id) +
      '">' +
      escapeHtml(v.name) +
      "</a></h3>" +
      '<span class="badge bg-light text-dark">★ ' +
      v.rating +
      "</span></div>" +
      '<p class="small text-muted mb-2">' +
      escapeHtml(v.type) +
      " · " +
      escapeHtml(v.location) +
      "</p>" +
      '<p class="small mb-3">' +
      escapeHtml(v.briefDescription.substring(0, 120)) +
      "…</p>" +
      '<a class="btn btn-sm btn-primary" href="' +
      prefix +
      "vendor.html?id=" +
      encodeURIComponent(v.id) +
      '">View profile</a></div></div></div>'
    );
  }

  window.MEDICALL_HELPERS = {
    escapeHtml: escapeHtml,
    productCardHtml: productCardHtml,
    vendorCardHtml: vendorCardHtml,
  };
})();
