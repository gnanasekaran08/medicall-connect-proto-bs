(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var id = new URLSearchParams(window.location.search).get("id");
    var p = id && window.MEDICALL_DATA ? window.MEDICALL_DATA.getProduct(id) : null;
    var root = document.getElementById("product-root");
    if (!root) return;
    if (!p) {
      root.innerHTML =
        '<div class="alert alert-warning">Product not found. <a href="search.html">Back to search</a></div>';
      return;
    }
    var v = window.MEDICALL_DATA.getVendor(p.vendorId);
    var similar = window.MEDICALL_DATA.similarProducts(p.id, p.category, 4);
    var more = window.MEDICALL_DATA.productsByVendor(p.vendorId).filter(function (x) {
      return x.id !== p.id;
    }).slice(0, 4);

    var esc = window.MEDICALL_HELPERS.escapeHtml;
    root.innerHTML =
      '<nav aria-label="breadcrumb" class="mb-4"><ol class="breadcrumb">' +
      '<li class="breadcrumb-item"><a href="index.html">Home</a></li>' +
      '<li class="breadcrumb-item"><a href="search.html">Products</a></li>' +
      '<li class="breadcrumb-item active" aria-current="page">' +
      esc(p.name) +
      "</li></ol></nav>" +
      '<div class="row g-4">' +
      '<div class="col-lg-5">' +
      '<div class="ratio ratio-1x1 bg-light rounded-4 d-flex align-items-center justify-content-center display-1 text-muted">🏥</div></div>' +
      '<div class="col-lg-4">' +
      '<span class="badge rounded-pill text-bg-light border text-primary mb-2">' +
      esc(p.category) +
      "</span>" +
      '<h1 class="h2">' +
      esc(p.name) +
      "</h1>" +
      '<p class="mb-2"><a href="vendor.html?id=' +
      encodeURIComponent(p.vendorId) +
      '">' +
      esc(p.vendor) +
      "</a></p>" +
      '<p class="small text-muted">Contact exhibitor for pricing & quotation</p>' +
      '<p class="text-muted">' +
      esc(p.description) +
      "</p>" +
      '<ul class="small">' +
      p.features
        .map(function (f) {
          return "<li>" + esc(f) + "</li>";
        })
        .join("") +
      "</ul>" +
      '<div class="d-flex flex-wrap gap-2 mt-3">' +
      '<button type="button" class="btn btn-outline-dark medicall-compare-toggle" data-id="' +
      esc(p.id) +
      '" data-name="' +
      esc(p.name) +
      '"><i class="bi bi-link-45deg"></i> Compare</button>' +
      '<button type="button" class="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#modalShortlist">Shortlist</button>' +
      '<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalMeeting">Book meeting</button>' +
      '<button type="button" class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalInquiry">Send inquiry</button></div></div>' +
      '<div class="col-lg-3">' +
      '<div class="card border-0 bg-light">' +
      '<div class="card-body">' +
      '<h2 class="h6">Exhibitor</h2>' +
      "<p><strong>" +
      esc(v.name) +
      "</strong><br><span class=\"small text-muted\">" +
      esc(v.hall) +
      " · Stall " +
      esc(v.stall) +
      "</span></p>" +
      '<a class="btn btn-sm btn-outline-primary w-100" href="vendor.html?id=' +
      encodeURIComponent(v.id) +
      '">View exhibitor</a></div></div></div></div>' +
      '<div class="row mt-5"><div class="col-lg-8">' +
      '<h2 class="h5 mb-3">Specifications</h2>' +
      '<table class="table table-bordered bg-white"><tbody>' +
      p.specs
        .map(function (row) {
          return "<tr><th class=\"w-25\">" + esc(row[0]) + "</th><td>" + esc(row[1]) + "</td></tr>";
        })
        .join("") +
      "</tbody></table>" +
      '<p class="small text-muted">Certifications: ' +
      esc(p.certifications.join(", ")) +
      "</p></div></div>" +
      '<h2 class="h5 mt-5 mb-3">More from ' +
      esc(p.vendor) +
      "</h2>" +
      '<div class="row g-3" id="more-vendor">' +
      more
        .map(function (x) {
          return (
            '<div class="col-6 col-md-3">' +
            '<div class="card h-100"><div class="card-body p-3">' +
            '<a class="stretched-link fw-semibold small" href="product.html?id=' +
            encodeURIComponent(x.id) +
            '">' +
            esc(x.name) +
            "</a></div></div></div>"
          );
        })
        .join("") +
      "</div>" +
      '<h2 class="h5 mt-5 mb-3">Similar products</h2>' +
      '<div class="row g-3">' +
      similar
        .map(function (x) {
          return (
            '<div class="col-6 col-md-3">' +
            '<div class="card h-100"><div class="card-body p-3">' +
            '<a class="stretched-link fw-semibold small" href="product.html?id=' +
            encodeURIComponent(x.id) +
            '">' +
            esc(x.name) +
            "</a></div></div></div>"
          );
        })
        .join("") +
      "</div>";

    var btn = root.querySelector(".medicall-compare-toggle");
    if (btn && window.MEDICALL_STORAGE.inCompare(p.id)) {
      btn.classList.add("btn-primary");
      btn.classList.remove("btn-outline-dark");
      btn.innerHTML = '<i class="bi bi-link-45deg"></i> Added';
    }

    document.getElementById("modalMeetingTitle") &&
      (document.getElementById("modalMeetingTitle").textContent = "Book meeting — " + p.vendor);
    document.getElementById("modalInquiryTitle") &&
      (document.getElementById("modalInquiryTitle").textContent = "Inquiry — " + p.vendor);
  });
})();
