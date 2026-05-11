/** localStorage: compare tray + shortlist (same keys as a simple convention) */
(function () {
  var K_COMPARE = "medicall_compare";
  var K_SHORT = "medicall_shortlist";
  var MAX_COMPARE = 4;

  function parse(key) {
    try {
      var x = localStorage.getItem(key);
      return x ? JSON.parse(x) : [];
    } catch (e) {
      return [];
    }
  }

  function save(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr));
  }

  window.MEDICALL_STORAGE = {
    getCompare: function () {
      return parse(K_COMPARE);
    },
    getShortlist: function () {
      return parse(K_SHORT);
    },
    inCompare: function (id) {
      return this.getCompare().some(function (x) {
        return x.id === id;
      });
    },
    inShortlist: function (id) {
      return this.getShortlist().some(function (x) {
        return x.id === id;
      });
    },
    toggleCompare: function (id, name) {
      var list = this.getCompare();
      var i = list.findIndex(function (x) {
        return x.id === id;
      });
      if (i >= 0) {
        list.splice(i, 1);
        save(K_COMPARE, list);
        return { added: false, list: list };
      }
      if (list.length >= MAX_COMPARE) {
        return { added: false, list: list, error: "You can compare up to " + MAX_COMPARE + " products." };
      }
      list.push({ id: id, name: name });
      save(K_COMPARE, list);
      return { added: true, list: list };
    },
    toggleShortlist: function (id, name) {
      var list = this.getShortlist();
      var i = list.findIndex(function (x) {
        return x.id === id;
      });
      if (i >= 0) {
        list.splice(i, 1);
      } else {
        list.push({ id: id, name: name });
      }
      save(K_SHORT, list);
      return list;
    },
  };

  function notifyStorage() {
    window.dispatchEvent(new CustomEvent("medicall-storage"));
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".medicall-compare-toggle");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var id = btn.getAttribute("data-id");
    var name = btn.getAttribute("data-name");
    var r = window.MEDICALL_STORAGE.toggleCompare(id, name);
    if (r.error) {
      alert(r.error);
      return;
    }
    var on = window.MEDICALL_STORAGE.inCompare(id);
    btn.classList.toggle("btn-primary", on);
    btn.classList.toggle("btn-outline-dark", !on);
    btn.innerHTML = on ? '<i class="bi bi-link-45deg"></i> Added' : '<i class="bi bi-link-45deg"></i> Compare';
    notifyStorage();
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".medicall-shortlist-toggle");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var id = btn.getAttribute("data-id");
    var name = btn.getAttribute("data-name");
    window.MEDICALL_STORAGE.toggleShortlist(id, name);
    var on = window.MEDICALL_STORAGE.inShortlist(id);
    btn.classList.toggle("text-danger", on);
    btn.innerHTML = on ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
    notifyStorage();
  });
})();
