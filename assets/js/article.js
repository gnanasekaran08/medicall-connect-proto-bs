(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var id = new URLSearchParams(window.location.search).get("id");
    var a = id && window.MEDICALL_DATA ? window.MEDICALL_DATA.getArticle(id) : null;
    var root = document.getElementById("article-root");
    if (!root) return;
    if (!a) {
      root.innerHTML =
        '<div class="alert alert-warning">Article not found. <a href="knowledge-hub.html">Knowledge Hub</a></div>';
      return;
    }
    var esc = window.MEDICALL_HELPERS.escapeHtml;
    root.innerHTML =
      '<nav aria-label="breadcrumb" class="mb-4"><ol class="breadcrumb">' +
      '<li class="breadcrumb-item"><a href="index.html">Home</a></li>' +
      '<li class="breadcrumb-item"><a href="knowledge-hub.html">Knowledge Hub</a></li>' +
      '<li class="breadcrumb-item active">' +
      esc(a.title) +
      "</li></ol></nav>" +
      '<span class="badge bg-primary mb-2">' +
      esc(a.category) +
      "</span>" +
      '<h1 class="display-6 fw-semibold">' +
      esc(a.title) +
      "</h1>" +
      '<p class="text-muted small">' +
      esc(a.author) +
      " · " +
      esc(a.date) +
      "</p>" +
      '<div class="ratio ratio-21x9 bg-light rounded-4 d-flex align-items-center justify-content-center display-4 text-muted my-4">📰</div>' +
      '<p class="lead">' +
      esc(a.excerpt) +
      "</p>" +
      "<p>This is a static prototype page. Replace this block with your CMS or server-rendered article body.</p>";
  });
})();
