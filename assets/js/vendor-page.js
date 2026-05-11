(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var id = new URLSearchParams(window.location.search).get("id");
    var v = id && window.MEDICALL_DATA ? window.MEDICALL_DATA.getVendor(id) : null;
    var root = document.getElementById("vendor-root");
    if (!root) return;
    if (!v) {
      root.innerHTML =
        '<div class="alert alert-warning">Exhibitor not found. <a href="search.html?tab=exhibitors">Browse exhibitors</a></div>';
      return;
    }
    var esc = window.MEDICALL_HELPERS.escapeHtml;
    var products = window.MEDICALL_DATA.productsByVendor(v.id);
    root.innerHTML =
      '<nav aria-label="breadcrumb" class="mb-4"><ol class="breadcrumb">' +
      '<li class="breadcrumb-item"><a href="index.html">Home</a></li>' +
      '<li class="breadcrumb-item"><a href="search.html?tab=exhibitors">Exhibitors</a></li>' +
      '<li class="breadcrumb-item active">' +
      esc(v.name) +
      "</li></ol></nav>" +
      '<div class="row g-4">' +
      '<div class="col-lg-8">' +
      '<div class="d-flex align-items-start gap-3 mb-3">' +
      '<div class="rounded-4 bg-light border flex-shrink-0 d-flex align-items-center justify-content-center" style="width:88px;height:88px"><span class="display-6">🏢</span></div>' +
      "<div><h1 class=\"h2 mb-1\">" +
      esc(v.name) +
      '</h1><p class="text-muted mb-0">' +
      esc(v.type) +
      " · ★ " +
      v.rating +
      "</p>" +
      '<p class="small mt-2">' +
      esc(v.briefDescription) +
      "</p></div></div>" +
      '<div class="row row-cols-2 g-2 small mb-4">' +
      '<div class="col"><div class="p-3 border rounded-3 bg-white"><div class="text-muted">Hall / Stall</div><strong>' +
      esc(v.hall) +
      " · " +
      esc(v.stall) +
      "</strong></div></div>" +
      '<div class="col"><div class="p-3 border rounded-3 bg-white"><div class="text-muted">Location</div><strong>' +
      esc(v.location) +
      "</strong></div></div>" +
      '<div class="col"><div class="p-3 border rounded-3 bg-white"><div class="text-muted">Member since</div><strong>' +
      v.since +
      "</strong></div></div>" +
      '<div class="col"><div class="p-3 border rounded-3 bg-white"><div class="text-muted">Editions</div><strong>' +
      v.editions.length +
      "+</strong></div></div></div>" +
      "<h2 class=\"h5\">Products (" +
      products.length +
      ")</h2>" +
      '<div class="row g-3">' +
      products
        .map(function (p) {
          return (
            '<div class="col-md-6">' +
            '<div class="card h-100"><div class="card-body">' +
            '<a class="fw-semibold" href="product.html?id=' +
            encodeURIComponent(p.id) +
            '">' +
            esc(p.name) +
            "</a>" +
            '<p class="small text-muted mb-0 mt-1">' +
            esc(p.category) +
            "</p></div></div></div>"
          );
        })
        .join("") +
      "</div></div>" +
      '<div class="col-lg-4">' +
      '<div class="card border-0 shadow-sm">' +
      '<div class="card-body">' +
      '<h2 class="h6">Contact</h2>' +
      '<p class="small text-muted">Use Book meeting or Send inquiry from any product page.</p>' +
      '<a class="btn btn-primary w-100 mb-2" href="search.html?q=' +
      encodeURIComponent(v.name) +
      '">View products in search</a></div></div></div></div>';
  });
})();
