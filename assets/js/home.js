(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var el = document.getElementById("home-products");
    if (!el || !window.MEDICALL_DATA || !window.MEDICALL_HELPERS) return;
    var slice = window.MEDICALL_DATA.products.slice(0, 8);
    el.innerHTML =
      '<div class="d-flex gap-3 flex-nowrap overflow-auto scrollbar-hide pb-2">' +
      slice
        .map(function (p) {
          return (
            '<div class="flex-shrink-0" style="width:260px;max-width:85vw">' +
            window.MEDICALL_HELPERS.productCardHtml(p, { noCol: true }) +
            "</div>"
          );
        })
        .join("") +
      "</div>";
    el.querySelectorAll(".medicall-compare-toggle").forEach(function (btn) {
      var id = btn.getAttribute("data-id");
      if (window.MEDICALL_STORAGE.inCompare(id)) {
        btn.classList.add("btn-primary");
        btn.classList.remove("btn-outline-dark");
        btn.innerHTML = '<i class="bi bi-link-45deg"></i> Added';
      } else btn.classList.add("btn-outline-dark");
    });
    el.querySelectorAll(".medicall-shortlist-toggle").forEach(function (btn) {
      var id = btn.getAttribute("data-id");
      if (window.MEDICALL_STORAGE.inShortlist(id)) {
        btn.classList.add("text-danger");
        btn.innerHTML = '<i class="bi bi-heart-fill"></i>';
      }
    });
  });
})();
