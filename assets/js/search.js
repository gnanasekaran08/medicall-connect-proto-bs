/**
 * Search / browse — behaviour aligned with React SearchResults.tsx (filters, taxonomy, tabs).
 */
(function () {
  var ALL = "";
  var PAGE_SIZE = 12;

  function esc(s) {
    return window.MEDICALL_HELPERS ? window.MEDICALL_HELPERS.escapeHtml(s) : String(s);
  }

  function readUrl() {
    var p = new URLSearchParams(window.location.search);
    var expos = p.getAll("expo");
    if (!expos.length && p.get("expo")) expos = [p.get("expo")];
    return {
      q: (p.get("q") || "").trim(),
      category: p.get("category") || ALL,
      subs: p.getAll("sub"),
      subsubs: p.getAll("subsub"),
      tab: p.get("tab") === "exhibitors" ? "exhibitors" : "products",
      expos: expos,
      halls: p.getAll("hall"),
      vendorCats: p.getAll("vctype"),
      locations: p.getAll("vloc"),
    };
  }

  function writeUrl(st) {
    var p = new URLSearchParams();
    if (st.q) p.set("q", st.q);
    if (st.category) p.set("category", st.category);
    st.subs.forEach(function (s) {
      p.append("sub", s);
    });
    st.subsubs.forEach(function (s) {
      p.append("subsub", s);
    });
    if (st.tab === "exhibitors") p.set("tab", "exhibitors");
    st.expos.forEach(function (e) {
      p.append("expo", e);
    });
    st.halls.forEach(function (h) {
      p.append("hall", h);
    });
    st.vendorCats.forEach(function (x) {
      p.append("vctype", x);
    });
    st.locations.forEach(function (x) {
      p.append("vloc", x);
    });
    var qs = p.toString();
    history.replaceState(null, "", qs ? window.location.pathname + "?" + qs : window.location.pathname);
  }

  function searchBaseList(products, q, expos, halls) {
    var list = products.slice();
    if (q) {
      var t = q.toLowerCase();
      list = list.filter(function (p) {
        return p.name.toLowerCase().indexOf(t) >= 0 || p.vendor.toLowerCase().indexOf(t) >= 0;
      });
    }
    if (expos.length)
      list = list.filter(function (p) {
        return expos.indexOf(p.expo) >= 0;
      });
    if (halls.length)
      list = list.filter(function (p) {
        return halls.indexOf(p.hall) >= 0;
      });
    return list;
  }

  function categoryCountsMap(base) {
    var m = {};
    base.forEach(function (p) {
      m[p.category] = (m[p.category] || 0) + 1;
    });
    return m;
  }

  function vendorSetForCategory(productsAll, cat, subs, subsubs, isOther) {
    if (cat === ALL) return null;
    var names = new Set();
    productsAll.forEach(function (p) {
      if (p.category !== cat) return;
      if (isOther) {
        if (subs.length && subs.indexOf(p.subCategory) < 0) return;
        if (subsubs.length && (!p.subSubCategory || subsubs.indexOf(p.subSubCategory) < 0)) return;
      } else if (subs.length && subs.indexOf(p.subCategory) < 0) return;
      names.add(p.vendor);
    });
    return names;
  }

  function filterProducts(products, st, node) {
    var list = products.slice();
    var isOther = node && node.hasNestedChildren;

    if (st.category !== ALL) {
      list = list.filter(function (p) {
        return p.category === st.category;
      });
      if (isOther) {
        if (st.subs.length) list = list.filter(function (p) { return st.subs.indexOf(p.subCategory) >= 0; });
        if (st.subsubs.length)
          list = list.filter(function (p) {
            return p.subSubCategory && st.subsubs.indexOf(p.subSubCategory) >= 0;
          });
      } else if (st.subs.length) {
        list = list.filter(function (p) { return st.subs.indexOf(p.subCategory) >= 0; });
      }
    }

    if (st.q) {
      var t = st.q.toLowerCase();
      list = list.filter(function (p) {
        return p.name.toLowerCase().indexOf(t) >= 0 || p.vendor.toLowerCase().indexOf(t) >= 0;
      });
    }
    if (st.expos.length)
      list = list.filter(function (p) { return st.expos.indexOf(p.expo) >= 0; });
    if (st.halls.length)
      list = list.filter(function (p) { return st.halls.indexOf(p.hall) >= 0; });
    return list;
  }

  function filterVendors(vendorsList, productsAll, st, node) {
    var isOther = node && node.hasNestedChildren;
    var nameSet = vendorSetForCategory(productsAll, st.category, st.subs, st.subsubs, isOther);

    return vendorsList.filter(function (v) {
      if (nameSet && !nameSet.has(v.name)) return false;
      if (st.q && v.name.toLowerCase().indexOf(st.q.toLowerCase()) < 0) return false;
      if (st.expos.length && !st.expos.some(function (e) { return v.editions.indexOf(e) >= 0; }))
        return false;
      if (st.halls.length && st.halls.indexOf(v.hall) < 0) return false;
      if (st.vendorCats.length && st.vendorCats.indexOf(v.type) < 0) return false;
      if (st.locations.length && st.locations.indexOf(v.location) < 0) return false;
      return true;
    });
  }

  function subCountsFor(products, category) {
    var o = {};
    products
      .filter(function (p) { return p.category === category; })
      .forEach(function (p) {
        o[p.subCategory] = (o[p.subCategory] || 0) + 1;
      });
    return o;
  }

  function renderPagination(container, current, totalPages, onChange) {
    if (totalPages <= 1) {
      container.innerHTML = "";
      return;
    }
    var ul = document.createElement("nav");
    ul.setAttribute("aria-label", "Page navigation");
    var inner = document.createElement("ul");
    inner.className = "pagination justify-content-center flex-wrap mt-4 gap-1";
    function pageItem(html, disabled, page) {
      var li = document.createElement("li");
      li.className = "page-item" + (disabled ? " disabled" : "");
      var a = document.createElement("a");
      a.className = "page-link rounded-pill px-3";
      a.href = "#";
      a.innerHTML = html;
      if (!disabled) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          onChange(page);
        });
      }
      li.appendChild(a);
      return li;
    }
    inner.appendChild(pageItem("&laquo;", current === 1, current - 1));
    for (var pg = 1; pg <= totalPages; pg++) {
      inner.appendChild(
        (function (pnum) {
          var li = document.createElement("li");
          li.className = "page-item" + (pnum === current ? " active" : "");
          var a = document.createElement("a");
          a.className = "page-link rounded-pill px-3";
          a.href = "#";
          a.textContent = String(pnum);
          a.addEventListener("click", function (e) {
            e.preventDefault();
            onChange(pnum);
          });
          li.appendChild(a);
          return li;
        })(pg),
      );
    }
    inner.appendChild(pageItem("&raquo;", current === totalPages, current + 1));
    ul.appendChild(inner);
    container.innerHTML = "";
    container.appendChild(ul);
  }

  function syncActionButtons(root) {
    if (!root) return;
    root.querySelectorAll(".medicall-compare-toggle").forEach(function (btn) {
      var id = btn.getAttribute("data-id");
      if (window.MEDICALL_STORAGE.inCompare(id)) {
        btn.classList.add("btn-primary");
        btn.classList.remove("btn-outline-dark");
        btn.innerHTML = '<i class="bi bi-link-45deg"></i> Added';
      } else {
        btn.classList.add("btn-outline-dark");
      }
    });
    root.querySelectorAll(".medicall-shortlist-toggle").forEach(function (btn) {
      var id = btn.getAttribute("data-id");
      if (window.MEDICALL_STORAGE.inShortlist(id)) {
        btn.classList.add("text-danger");
        btn.innerHTML = '<i class="bi bi-heart-fill"></i>';
      } else {
        btn.innerHTML = '<i class="bi bi-heart"></i>';
      }
    });
  }

  function renderSidebarInto(el, st, data, base, catCounts, subCounts, subSubCounts, isFiltering, visibleTax, idSuffix) {
    if (!el) return;
    idSuffix = idSuffix || "";
    var node = st.category ? data.getCategoryNode(st.category) : null;
    var isOther = node && node.hasNestedChildren;
    var allCatsOpen = !!(st.q || st.category);

    var expoBlock = '<h3 class="h6 fw-bold mb-2 mt-1">Expo edition</h3><div class="small">';
    data.expoEditions.forEach(function (e) {
      var eid = "x_" + e.name.replace(/\W/g, "_") + idSuffix;
      var checked = st.expos.indexOf(e.name) >= 0 ? " checked" : "";
      expoBlock +=
        '<div class="form-check mb-1">' +
        '<input class="form-check-input medicall-filter-expo" type="checkbox" value="' +
        esc(e.name) +
        '" id="' +
        eid +
        '"' +
        checked +
        ">" +
        '<label class="form-check-label" for="' +
        eid +
        '">' +
        esc(e.name) +
        "</label></div>";
    });
    expoBlock += "</div>";

    var hallBlock = '<h3 class="h6 fw-bold mb-2 mt-3 pt-3 border-top">Hall number</h3><div class="small">';
    data.halls.forEach(function (h) {
      var id = "h_" + h.replace(/\s/g, "") + idSuffix;
      var checked = st.halls.indexOf(h) >= 0 ? " checked" : "";
      hallBlock +=
        '<div class="form-check mb-1">' +
        '<input class="form-check-input medicall-filter-hall" type="checkbox" value="' +
        esc(h) +
        '"' +
        checked +
        ' id="' +
        id +
        '">' +
        '<label class="form-check-label" for="' +
        id +
        '">' +
        esc(h) +
        "</label></div>";
    });
    hallBlock += "</div>";

    var catHeader =
      '<h3 class="h6 fw-bold mb-2 mt-3 pt-3 border-top">Product category</h3>' +
      '<button type="button" class="btn btn-link text-decoration-none p-0 w-100 text-start d-flex align-items-center justify-content-between medicall-toggle-allcats mb-2">' +
      '<span><i class="bi ' +
      (allCatsOpen ? "bi-chevron-down" : "bi-chevron-right") +
      ' me-1"></i>All Categories</span>' +
      "<span class=\"text-muted small\">(" +
      base.length +
      ")</span></button>";

    var treeClass = allCatsOpen ? "" : "d-none ";
    var tree = '<div class="' + treeClass + 'medicall-cat-tree border-start ms-1 ps-2">';

    tree +=
      '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start rounded medicall-show-all ' +
      (st.category === ALL ? "bg-danger bg-opacity-10 text-primary fw-semibold" : "text-muted") +
      '">Show all</button>';

    visibleTax.forEach(function (c) {
      var count = catCounts[c.name] || 0;
      var active = st.category === c.name;
      var cnode = data.getCategoryNode(c.name);
      var isO = cnode && cnode.hasNestedChildren;
      var subC = subCounts;
      var visibleSubs = cnode
        ? cnode.subCategories.filter(function (s) {
            if (!isFiltering) return true;
            if (isO) {
              return (s.children || []).some(function (ss) {
                return ((subSubCounts[s.name] || {})[ss.name] || 0) > 0;
              });
            }
            return (subC[s.name] || 0) > 0;
          })
        : [];

      tree +=
        '<div class="mb-0">' +
        '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start rounded d-flex justify-content-between align-items-start medicall-set-cat ' +
        (active ? "bg-danger bg-opacity-10 text-primary fw-semibold" : "") +
        '" data-category="' +
        esc(c.name) +
        '">' +
        '<span class="text-truncate"><i class="bi bi-chevron-right me-1 small medicall-chevron' +
        (active ? " medicall-chevron-open" : "") +
        '"></i>' +
        esc(c.name) +
        "</span>" +
        '<span class="text-muted small flex-shrink-0">(' +
        count +
        ")</span></button>";

      if (active && visibleSubs.length) {
        tree += '<div class="ms-2 ps-2 border-start mt-1 mb-2">';
        tree +=
          '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start small medicall-clear-subs ' +
          (st.subs.length === 0 ? "fw-semibold text-primary" : "text-muted") +
          '">All sub-categories <span class="text-muted">(' +
          count +
          ")</span></button>";

        if (isO) {
          visibleSubs.forEach(function (sub) {
            var subActive = st.subs.indexOf(sub.name) >= 0;
            var totalProducts = (sub.children || []).reduce(function (acc, cc) {
              return acc + ((subSubCounts[sub.name] || {})[cc.name] || 0);
            }, 0);
            var visibleSubSubs = (sub.children || []).filter(function (ss) {
              if (!isFiltering) return true;
              return ((subSubCounts[sub.name] || {})[ss.name] || 0) > 0;
            });

            tree +=
              '<div class="mb-1">' +
              '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start small d-flex justify-content-between medicall-toggle-sub ' +
              (subActive ? "text-primary fw-semibold" : "") +
              '" data-sub="' +
              esc(sub.name) +
              '">' +
              '<span><i class="bi bi-chevron-right me-1 medicall-chevron' +
              (subActive ? " medicall-chevron-open" : "") +
              '"></i>' +
              esc(sub.name) +
              "</span>" +
              '<span class="text-muted">(' +
              totalProducts +
              ")</span></button>";

            if (subActive && visibleSubSubs.length) {
              tree += '<div class="ms-2 ps-2 border-start">';
              visibleSubSubs.forEach(function (ss) {
                var cnt = (subSubCounts[sub.name] || {})[ss.name] || 0;
                var ssAct = st.subsubs.indexOf(ss.name) >= 0;
                tree +=
                  '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start small medicall-toggle-subsub ' +
                  (ssAct ? "text-primary fw-semibold" : "") +
                  '" data-sub="' +
                  esc(sub.name) +
                  '" data-subsub="' +
                  esc(ss.name) +
                  '">' +
                  '<span class="text-truncate">' +
                  esc(ss.name) +
                  '</span> <span class="text-muted">(' +
                  cnt +
                  ")</span></button>";
              });
              tree += "</div>";
            }
            tree += "</div>";
          });
        } else {
          visibleSubs.forEach(function (s) {
            var cnt = subC[s.name] || 0;
            var subActive = st.subs.indexOf(s.name) >= 0;
            tree +=
              '<button type="button" class="btn btn-sm btn-link text-decoration-none py-1 px-2 w-100 text-start small d-flex justify-content-between medicall-toggle-sub ' +
              (subActive ? "text-primary fw-semibold" : "") +
              '" data-sub="' +
              esc(s.name) +
              '">' +
              '<span class="text-truncate">' +
              esc(s.name) +
              '</span><span class="text-muted">(' +
              cnt +
              ")</span></button>";
          });
        }
        tree += "</div>";
      }
      tree += "</div>";
    });

    tree += "</div>";

    var vendorExtra = "";
    if (st.tab === "exhibitors") {
      vendorExtra =
        '<h3 class="h6 fw-bold mb-2 mt-3 pt-3 border-top">Nature of business</h3><div class="small">' +
        ["Local Dealer/Distributor", "Local Manufacturer", "International Manufacturer"]
          .map(function (t) {
            var id = "vc_" + t.replace(/\W/g, "") + idSuffix;
            var ch = st.vendorCats.indexOf(t) >= 0 ? " checked" : "";
            return (
              '<div class="form-check mb-1">' +
              '<input class="form-check-input medicall-filter-vctype" type="checkbox" value="' +
              esc(t) +
              '"' +
              ch +
              ' id="' +
              id +
              '"><label class="form-check-label" for="' +
              id +
              '">' +
              esc(t) +
              "</label></div>"
            );
          })
          .join("") +
        "</div>" +
        '<h3 class="h6 fw-bold mb-2 mt-3">Location</h3><div class="small" style="max-height:180px;overflow:auto">' +
        ["Pan India", "Chennai", "Bangalore", "Delhi", "Hyderabad", "Mumbai", "Kolkata", "Pune", "Coimbatore"]
          .map(function (loc) {
            var id = "vl_" + loc.replace(/\s/g, "") + idSuffix;
            var ch = st.locations.indexOf(loc) >= 0 ? " checked" : "";
            return (
              '<div class="form-check mb-1">' +
              '<input class="form-check-input medicall-filter-vloc" type="checkbox" value="' +
              esc(loc) +
              '"' +
              ch +
              ' id="' +
              id +
              '"><label class="form-check-label" for="' +
              id +
              '">' +
              esc(loc) +
              "</label></div>"
            );
          })
          .join("") +
        "</div>";
    }

    el.innerHTML = expoBlock + hallBlock + (st.tab === "products" ? catHeader + tree : "") + vendorExtra;
  }

  var pageState = { productPage: 1, vendorPage: 1 };

  function main() {
    var data = window.MEDICALL_DATA;
    if (!data || !data.taxonomy || !data.taxonomy.length) {
      console.error("MEDICALL_TAXONOMY must load before data.js");
      return;
    }

    var st = readUrl();
    var node = st.category ? data.getCategoryNode(st.category) : null;
    var isOther = node && node.hasNestedChildren;

    var base = searchBaseList(data.products, st.q, st.expos, st.halls);
    var catCounts = categoryCountsMap(base);
    var isFiltering = !!(st.q || st.expos.length || st.halls.length);
    var visibleTax = isFiltering ? data.taxonomy.filter(function (c) { return (catCounts[c.name] || 0) > 0; }) : data.taxonomy.slice();

    var subCounts = st.category !== ALL ? subCountsFor(base, st.category) : {};
    var subSubCountsInner = {};
    base
      .filter(function (p) { return p.category === "Other Departments"; })
      .forEach(function (p) {
        if (!p.subSubCategory) return;
        if (!subSubCountsInner[p.subCategory]) subSubCountsInner[p.subCategory] = {};
        var bucket = subSubCountsInner[p.subCategory];
        bucket[p.subSubCategory] = (bucket[p.subSubCategory] || 0) + 1;
      });
    var subSubCounts = subSubCountsInner;

    var filteredProducts = filterProducts(data.products, st, node);
    var filteredVendors = filterVendors(data.vendors, data.products, st, node);

    var totalInCategory =
      st.category === ALL ? data.products.length : data.products.filter(function (p) { return p.category === st.category; }).length;

    /* Heading */
    var hEl = document.getElementById("search-heading");
    var subEl = document.getElementById("search-subheading");
    if (hEl) {
      if (st.q) {
        hEl.innerHTML = 'Results for <span class="text-primary">&quot;' + esc(st.q) + '&quot;</span>';
      } else if (st.category === ALL) {
        hEl.textContent = "All products";
      } else {
        hEl.textContent = st.category;
      }
    }
    if (subEl) {
      if (st.tab === "products") {
        if (st.category === ALL) {
          subEl.textContent = filteredProducts.length + " products across all categories";
        } else {
          subEl.textContent =
            "Showing " +
            filteredProducts.length +
            " of " +
            totalInCategory +
            " products in " +
            st.category;
        }
      } else {
        subEl.textContent = filteredVendors.length + " exhibitors";
      }
    }

    /* Segmented tabs */
    var tabBar = document.getElementById("search-tab-bar");
    if (tabBar) {
      var pBase = new URLSearchParams(window.location.search);
      pBase.delete("tab");
      var qsProd = pBase.toString();
      pBase.set("tab", "exhibitors");
      var qsExh = pBase.toString();
      tabBar.innerHTML =
        '<a href="search.html' +
        (qsProd ? "?" + qsProd : "") +
        '" class="medicall-tab btn btn-sm rounded-pill px-4 py-2 fw-semibold small ' +
        (st.tab === "products" ? "bg-white shadow-sm" : "text-muted") +
        '">Products <span class="opacity-75">' +
        filteredProducts.length +
        "</span></a>" +
        '<a href="search.html?' +
        qsExh +
        '" class="medicall-tab btn btn-sm rounded-pill px-4 py-2 fw-semibold small ms-1 ' +
        (st.tab === "exhibitors" ? "bg-white shadow-sm" : "text-muted") +
        '">Exhibitors <span class="opacity-75">' +
        filteredVendors.length +
        "</span></a>";
    }

    renderSidebarInto(document.getElementById("sidebar-filters-desktop"), st, data, base, catCounts, subCounts, subSubCounts, isFiltering, visibleTax, "");
    renderSidebarInto(document.getElementById("sidebar-filters-mobile"), st, data, base, catCounts, subCounts, subSubCounts, isFiltering, visibleTax, "_m");

    var grid = document.getElementById("search-grid");
    var emptyEl = document.getElementById("search-empty");
    var pagEl = document.getElementById("search-pagination");

    if (st.tab === "products") {
      if (totalInCategory === 0 && st.category !== ALL) {
        grid.classList.add("d-none");
        emptyEl.classList.remove("d-none");
        emptyEl.innerHTML =
          '<div class="border border-2 border-dashed rounded-4 py-5 text-center text-muted">No products in this category yet.</div>';
        if (pagEl) pagEl.innerHTML = "";
        bindSidebarActions();
        return;
      }
      if (!filteredProducts.length) {
        grid.classList.add("d-none");
        emptyEl.classList.remove("d-none");
        emptyEl.innerHTML =
          '<div class="border border-2 border-dashed rounded-4 py-5 text-center text-muted">' +
          "<p>No products match these filters.</p>" +
          '<button type="button" class="btn btn-link fw-semibold p-0 medicall-clear-subs">Clear sub-category filter</button></div>';
        if (pagEl) pagEl.innerHTML = "";
        bindSidebarActions();
        return;
      }
      emptyEl.classList.add("d-none");
      grid.classList.remove("d-none");

      var tp = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
      if (pageState.productPage > tp) pageState.productPage = tp;
      var slice = filteredProducts.slice((pageState.productPage - 1) * PAGE_SIZE, pageState.productPage * PAGE_SIZE);

      grid.innerHTML = slice
        .map(function (p) {
          return window.MEDICALL_HELPERS.productCardHtml(p, {});
        })
        .join("");
      syncActionButtons(grid);
      renderPagination(pagEl, pageState.productPage, tp, function (p) {
        pageState.productPage = p;
        main();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    } else {
      if (!filteredVendors.length) {
        grid.classList.add("d-none");
        emptyEl.classList.remove("d-none");
        emptyEl.innerHTML =
          '<div class="border border-2 border-dashed rounded-4 py-5 text-center text-muted">No exhibitors match your filters.</div>';
        if (pagEl) pagEl.innerHTML = "";
        bindSidebarActions();
        return;
      }
      emptyEl.classList.add("d-none");
      grid.classList.remove("d-none");
      var tv = Math.max(1, Math.ceil(filteredVendors.length / PAGE_SIZE));
      if (pageState.vendorPage > tv) pageState.vendorPage = tv;
      var vslice = filteredVendors.slice((pageState.vendorPage - 1) * PAGE_SIZE, pageState.vendorPage * PAGE_SIZE);
      grid.innerHTML = vslice
        .map(function (v) {
          return vendorCardBootstrap(v);
        })
        .join("");
      renderPagination(pagEl, pageState.vendorPage, tv, function (p) {
        pageState.vendorPage = p;
        main();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    bindSidebarActions();
  }

  function vendorCardBootstrap(v) {
    return (
      '<div class="col">' +
      '<a href="vendor.html?id=' +
      encodeURIComponent(v.id) +
      '" class="card h-100 text-decoration-none text-dark border shadow-sm rounded-4 p-4 card-hover">' +
      '<div class="d-flex gap-3">' +
      '<div class="rounded-4 bg-danger bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0" style="width:56px;height:56px">' +
      '<span class="fs-5 fw-bold text-primary">' +
      esc(v.name.charAt(0)) +
      "</span></div>" +
      '<div class="min-w-0">' +
      '<h2 class="h6 fw-bold mb-1 text-truncate">' +
      esc(v.name) +
      "</h2>" +
      '<p class="small text-muted mb-1">' +
      esc(v.type) +
      "</p>" +
      '<p class="small text-muted mb-2">' +
      esc(v.location) +
      " · since " +
      v.since +
      "</p>" +
      '<div class="d-flex flex-wrap gap-1">' +
      '<span class="badge rounded-pill text-bg-light border text-primary small">' +
      esc(v.hall) +
      '</span><span class="badge rounded-pill medicall-badge-stall small">' +
      esc("Stall " + v.stall) +
      "</span></div></div></div></a></div>"
    );
  }

  function bindSidebarActions() {
    document.querySelectorAll(".medicall-toggle-allcats").forEach(function (btn) {
      btn.onclick = function () {
        var tree = btn.nextElementSibling;
        if (!tree || !tree.classList.contains("medicall-cat-tree")) return;
        tree.classList.toggle("d-none");
        var ic = btn.querySelector(".bi");
        if (ic) {
          ic.classList.toggle("bi-chevron-down");
          ic.classList.toggle("bi-chevron-right");
        }
      };
    });

    document.querySelectorAll(".medicall-show-all").forEach(function (btn) {
      btn.onclick = function () {
        var st = readUrl();
        pageState.productPage = 1;
        st.category = ALL;
        st.subs = [];
        st.subsubs = [];
        writeUrl(st);
        main();
      };
    });

    document.querySelectorAll(".medicall-set-cat").forEach(function (btn) {
      btn.onclick = function () {
        var st = readUrl();
        var cat = btn.getAttribute("data-category") || "";
        pageState.productPage = 1;
        if (!cat) return;
        if (st.category === cat) {
          st.category = ALL;
          st.subs = [];
          st.subsubs = [];
        } else {
          st.category = cat;
          st.subs = [];
          st.subsubs = [];
        }
        writeUrl(st);
        main();
      };
    });

    document.querySelectorAll(".medicall-clear-subs").forEach(function (btn) {
      btn.onclick = function () {
        var st = readUrl();
        st.subs = [];
        st.subsubs = [];
        pageState.productPage = 1;
        writeUrl(st);
        main();
      };
    });

    document.querySelectorAll(".medicall-toggle-sub").forEach(function (btn) {
      btn.onclick = function () {
        var st = readUrl();
        var sub = btn.getAttribute("data-sub");
        if (!sub) return;
        var i = st.subs.indexOf(sub);
        var node = st.category ? window.MEDICALL_DATA.getCategoryNode(st.category) : null;
        var isOther = node && node.hasNestedChildren;

        if (isOther) {
          if (i >= 0) {
            var toRemove = sub;
            st.subs = st.subs.filter(function (x) { return x !== toRemove; });
            var subMeta = node.subCategories.find(function (s) { return s.name === sub; });
            var childNames = (subMeta && subMeta.children) ? subMeta.children.map(function (c) { return c.name; }) : [];
            st.subsubs = st.subsubs.filter(function (ss) { return childNames.indexOf(ss) < 0; });
          } else {
            st.subs.push(sub);
          }
        } else {
          if (i >= 0) st.subs = st.subs.filter(function (x) { return x !== sub; });
          else st.subs.push(sub);
        }
        pageState.productPage = 1;
        writeUrl(st);
        main();
      };
    });

    document.querySelectorAll(".medicall-toggle-subsub").forEach(function (btn) {
      btn.onclick = function () {
        var st = readUrl();
        var ss = btn.getAttribute("data-subsub");
        if (!ss) return;
        var i = st.subsubs.indexOf(ss);
        if (i >= 0) st.subsubs = st.subsubs.filter(function (x) { return x !== ss; });
        else st.subsubs.push(ss);
        pageState.productPage = 1;
        writeUrl(st);
        main();
      };
    });

    function syncChecks(className, key) {
      document.querySelectorAll(className).forEach(function (cb) {
        cb.onchange = function () {
          var st = readUrl();
          var v = cb.value;
          var arr = st[key];
          var idx = arr.indexOf(v);
          if (cb.checked && idx < 0) arr.push(v);
          if (!cb.checked && idx >= 0) arr.splice(idx, 1);
          pageState.productPage = 1;
          pageState.vendorPage = 1;
          writeUrl(st);
          main();
        };
      });
    }

    syncChecks(".medicall-filter-expo", "expos");
    syncChecks(".medicall-filter-hall", "halls");
    syncChecks(".medicall-filter-vctype", "vendorCats");
    syncChecks(".medicall-filter-vloc", "locations");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("search-grid")) return;
    pageState.productPage = 1;
    pageState.vendorPage = 1;
    main();
    window.addEventListener("popstate", main);
  });
})();
