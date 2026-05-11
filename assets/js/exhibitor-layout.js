(function () {
  var items = [
    { label: "Dashboard", path: "index.html" },
    { label: "My Profile", path: "profile.html" },
    { label: "Products", path: "products.html" },
    { label: "Meetings", path: "meetings.html" },
    { label: "Inquiries", path: "inquiries.html" },
    { label: "Reviews", path: "reviews.html", badge: "2" },
  ];

  document.addEventListener("DOMContentLoaded", function () {
    var nodes = document.querySelectorAll(".js-exhibitor-sidebar");
    if (!nodes.length) return;
    var file = window.location.pathname.split("/").pop() || "index.html";

    var html =
      '<div class="p-4 border-bottom border-light border-opacity-25">' +
      '<a href="index.html" class="d-flex align-items-center gap-2 text-white text-decoration-none">' +
      '<img src="../assets/img/medicall-logo.png" alt="" height="36">' +
      '<div><div class="fw-bold">Medi<span class="text-primary">call</span></div>' +
      '<div class="small text-white-50">Exhibitor Portal</div></div></a></div>' +
      '<nav class="nav flex-column p-3 gap-1">' +
      items
        .map(function (it) {
          var active = it.path === file;
          return (
            '<a class="nav-link rounded px-3 py-2 d-flex align-items-center justify-content-between ' +
            (active ? "bg-primary text-white" : "text-white-50") +
            '" href="' +
            it.path +
            '">' +
            "<span>" +
            it.label +
            "</span>" +
            (it.badge
              ? '<span class="badge bg-danger rounded-pill">' + it.badge + "</span>"
              : "") +
            "</a>"
          );
        })
        .join("") +
      "</nav>" +
      '<div class="p-3 mt-auto border-top border-light border-opacity-25">' +
      '<a class="nav-link text-white-50 small" href="../index.html">← Back to Visitor Platform</a></div>';

    nodes.forEach(function (el) {
      el.innerHTML = html;
    });
  });
})();
