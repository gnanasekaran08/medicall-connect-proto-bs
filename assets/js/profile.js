(function () {
  function esc(s) {
    return window.MEDICALL_HELPERS.escapeHtml(s);
  }

  function renderShortlist(container) {
    if (!container) return;
    var rows = window.MEDICALL_STORAGE.getShortlist();
    if (!rows.length) {
      container.innerHTML = "<p class=\"text-muted\">No shortlisted products.</p>";
      return;
    }
    container.innerHTML =
      '<div class="row g-3">' +
      rows
        .map(function (r) {
          var p = window.MEDICALL_DATA.getProduct(r.id);
          return (
            '<div class="col-md-4">' +
            '<div class="card h-100"><div class="card-body">' +
            (p
              ? '<a class="fw-semibold" href="product.html?id=' +
                encodeURIComponent(p.id) +
                '">' +
                esc(p.name) +
                "</a>"
              : "<span>" + esc(r.name) + "</span>") +
            '<button type="button" class="btn btn-link btn-sm text-danger float-end medicall-remove-short" data-id="' +
            esc(r.id) +
            '">Remove</button></div></div></div>'
          );
        })
        .join("") +
      "</div>";
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".medicall-remove-short");
    if (!b) return;
    var id = b.getAttribute("data-id");
    window.MEDICALL_STORAGE.toggleShortlist(id, "");
    renderShortlist(document.getElementById("shortlist-root"));
  });

  document.addEventListener("shown.bs.tab", function (e) {
    if (e.target && e.target.getAttribute("data-bs-target") === "#pane-shortlist-tab") {
      renderShortlist(document.getElementById("shortlist-root"));
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    renderShortlist(document.getElementById("shortlist-root"));
  });
})();
