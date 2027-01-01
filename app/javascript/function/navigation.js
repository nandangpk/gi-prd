function prefixesOf(link) {
  return (link.getAttribute("data-prefixes") || "").split(/\s+/).filter(Boolean)
}

function prefixMatches(pathname, prefix) {
  if (prefix === "/") return pathname === "/"
  return pathname === prefix || pathname.startsWith(`${prefix}/`)
}

function setActiveSidebar(pathname) {
  let best = null
  let bestLength = -1
  document.querySelectorAll("#sidebar-menu a[data-prefixes]").forEach((link) => {
    prefixesOf(link).forEach((prefix) => {
      if (prefixMatches(pathname, prefix) && prefix.length > bestLength) {
        best = link.closest("li")
        bestLength = prefix.length
      }
    })
  })
  document.querySelectorAll("#sidebar-menu li").forEach((item) => item.classList.remove("active"))
  if (!best) return

  best.classList.add("active")
  const submenu = best.closest("li.submenu")
  if (!submenu || submenu === best) return

  submenu.classList.add("active")
  const toggle = submenu.querySelector(":scope > a")
  const list = submenu.querySelector(":scope > ul")
  if (toggle) toggle.classList.add("subdrop")
  if (list) list.style.display = "block"
}

function sameOrigin(href) {
  try {
    return new URL(href, window.location.origin).origin === window.location.origin
  } catch (_error) {
    return false
  }
}

window.loadPage = function (url, pushState = true) {
  const root = document.getElementById("root-content")
  if (!root) {
    window.location.href = url
    return
  }

  root.innerHTML = "<div class='w-100 d-flex justify-content-center mt-5'><div class='spinner-border text-primary'></div></div>"
  if (pushState) window.history.pushState({}, "", url)
  setActiveSidebar(new URL(url, window.location.origin).pathname)

  $.ajax({
    url: url,
    dataType: "html",
    headers: { "X-Requested-With": "XMLHttpRequest" },
    success: function (html) {
      root.innerHTML = html
      if (window.feather) window.feather.replace()
    },
    error: function () {
      window.location.href = url
    }
  })
}

$(document).on("click", "a[href]", function (event) {
  if (!document.getElementById("root-content")) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const href = this.getAttribute("href")
  if (!href || href.startsWith("#") || href.startsWith("javascript:") || this.target === "_blank" || this.classList.contains("external-link")) return
  if (this.closest(".dataTables_paginate")) return
  if (!sameOrigin(href)) return

  event.preventDefault()
  window.loadPage(href)
})

window.addEventListener("popstate", function () {
  if (!document.getElementById("root-content")) return
  window.loadPage(window.location.href, false)
})
