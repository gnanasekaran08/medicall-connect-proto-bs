(function () {
  function esc(s) {
    return window.MEDICALL_HELPERS ? window.MEDICALL_HELPERS.escapeHtml(s) : s;
  }

  function render() {
    var tbody = document.querySelector("#compare-table tbody");
    if (!tbody) return;
    var rows = window.MEDICALL_STORAGE.getCompare();
    if (!rows.length) {
      tbody.innerHTML =
        '<tr><td colspan="4" class="text-center text-muted py-5">No products yet. Add up to four from search or product pages.</td></tr>';
      return;
    }
    tbody.innerHTML = rows
      .map(function (r) {
        var p = window.MEDICALL_DATA.getProduct(r.id);
        if (!p)
          return (
            "<tr><td>" +
            esc(r.name) +
            '</td><td colspan="2" class="text-muted">Details unavailable</td><td><button type="button" class="btn btn-sm btn-outline-danger medicall-remove-compare" data-id="' +
            esc(r.id) +
            '">Remove</button></td></tr>'
          );
        return (
          "<tr><td><a href=\"product.html?id=" +
          encodeURIComponent(p.id) +
          '">' +
          esc(p.name) +
          "</a></td><td>" +
          esc(p.vendor) +
          "</td><td>" +
          esc(p.category) +
          '</td><td><button type="button" class="btn btn-sm btn-outline-danger medicall-remove-compare" data-id="' +
          esc(p.id) +
          '">Remove</button></td></tr>'
        );
      })
      .join("");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".medicall-remove-compare");
    if (!b) return;
    var id = b.getAttribute("data-id");
    var list = window.MEDICALL_STORAGE.getCompare().filter(function (x) {
      return x.id !== id;
    });
    localStorage.setItem("medicall_compare", JSON.stringify(list));
    render();
  });

  document.addEventListener("DOMContentLoaded", render);
})();
